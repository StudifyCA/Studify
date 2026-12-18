package com.studifyca.app;

import android.app.Activity;
import android.app.DownloadManager;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Bitmap;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.view.View;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.URLUtil;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

public class MainActivity extends Activity {
    static final String HOME = "https://studify.studifyca-official.workers.dev/";
    WebView web;
    ValueCallback<Uri[]> chooser;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        Notifier.ensureChannel(this);
        try {
            com.google.firebase.messaging.FirebaseMessaging.getInstance().getToken().addOnSuccessListener(t ->
                getSharedPreferences("studify_fcm", MODE_PRIVATE).edit().putString("token", t).apply());
        } catch (Exception ignored) { }
        web = new WebView(this);
        web.setBackgroundColor(0xFF0B1020);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setUserAgentString(s.getUserAgentString() + " StudifyApp/1.1");
        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true);
        web.addJavascriptInterface(new Bridge(this, web), "StudifyAndroid");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                String host = u.getHost() == null ? "" : u.getHost();
                String sch = u.getScheme() == null ? "" : u.getScheme();
                if (sch.equals("http") || sch.equals("https")) {
                    if (host.endsWith("studifyca-official.workers.dev") || host.endsWith("supabase.co")) return false;
                    openOut(u);
                    return true;
                }
                openOut(u);
                return true;
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) {
                    v.loadData("<html><body style='background:#0b1020;color:#fff;font-family:sans-serif;text-align:center;padding:60px 24px'>"
                            + "<h2>No internet</h2><p style='color:#aab4d4'>Check your connection and try again.</p>"
                            + "<button style='padding:12px 24px;border-radius:10px;border:0;background:#3b82f6;color:#fff;font-size:16px' onclick=\"location.href='" + HOME + "'\">Retry</button></body></html>",
                            "text/html", "utf-8");
                }
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (chooser != null) chooser.onReceiveValue(null);
                chooser = cb;
                try { startActivityForResult(p.createIntent(), 21); }
                catch (ActivityNotFoundException e) { chooser = null; return false; }
                return true;
            }
        });

        web.setDownloadListener((url, ua, cd, mime, len) -> {
            try {
                DownloadManager.Request req = new DownloadManager.Request(Uri.parse(url));
                req.setMimeType(mime);
                req.addRequestHeader("cookie", CookieManager.getInstance().getCookie(url));
                req.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
                req.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, URLUtil.guessFileName(url, cd, mime));
                ((DownloadManager) getSystemService(DOWNLOAD_SERVICE)).enqueue(req);
                Toast.makeText(this, "Downloading...", Toast.LENGTH_SHORT).show();
            } catch (Exception e) { openOut(Uri.parse(url)); }
        });

        if (Build.VERSION.SDK_INT >= 33) requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 11);

        String deep = authUrl(getIntent());
        if (deep != null) web.loadUrl(deep); else if (b != null) web.restoreState(b); else web.loadUrl(HOME);
    }

    /** Turns studifyca://auth?x#y (from Google sign-in) into a site URL the web app can read. */
    String authUrl(Intent i) {
        if (i == null || i.getData() == null || !"studifyca".equals(i.getData().getScheme())) return null;
        Uri d = i.getData();
        String q = d.getEncodedQuery(), f = d.getEncodedFragment();
        return HOME + "?auth=" + System.currentTimeMillis() + (q != null ? "&" + q : "") + (f != null ? "#" + f : "");
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        String deep = authUrl(i);
        if (deep != null) web.loadUrl(deep);
    }

    void openOut(Uri u) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
    }

    @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req == 21 && chooser != null) {
            chooser.onReceiveValue(android.webkit.WebChromeClient.FileChooserParams.parseResult(res, data));
            chooser = null;
        } else super.onActivityResult(req, res, data);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }

    void ensureBlocker() {
        try {
            if (BlockerService.wanted(this) && new Bridge(this, web).hasUsageAccess() && android.provider.Settings.canDrawOverlays(this)) BlockerService.start(this);
        } catch (Exception ignored) { }
    }

    @Override protected void onResume() { super.onResume(); ensureBlocker(); web.onResume(); web.evaluateJavascript("window.dispatchEvent(new Event('studify-native-resume'))", null); }
    @Override protected void onPause() { web.onPause(); super.onPause(); }
}
