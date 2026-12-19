package com.studifyca.app;

import android.app.AppOpsManager;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Process;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONObject;

/** Exposed to the web app as window.StudifyAndroid */
public class Bridge {
    private final Activity a;
    private final WebView w;
    private volatile boolean updating = false;

    Bridge(Activity a) { this(a, null); }
    Bridge(Activity a, WebView w) { this.a = a; this.w = w; }

    private void emitUpdate(String state, int percent, String error) {
        if (w == null) return;
        try {
            JSONObject o = new JSONObject();
            o.put("state", state);
            o.put("percent", percent);
            if (error != null) o.put("error", error);
            final String js = "window.__stApkUpd && window.__stApkUpd(" + o.toString() + ")";
            w.post(() -> { try { w.evaluateJavascript(js, null); } catch (Exception ignored) { } });
        } catch (Exception ignored) { }
    }

    @JavascriptInterface public void openUrl(String url) {
        try { a.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception ignored) { }
    }

    @JavascriptInterface public String fcmToken() {
        return a.getSharedPreferences("studify_fcm", Context.MODE_PRIVATE).getString("token", "");
    }

    @JavascriptInterface public String version() { return "1.0.0"; }

    @JavascriptInterface public int versionCode() {
        try {
            PackageInfo pi = a.getPackageManager().getPackageInfo(a.getPackageName(), 0);
            return (int) (Build.VERSION.SDK_INT >= 28 ? pi.getLongVersionCode() : pi.versionCode);
        } catch (Exception e) { return 2; }
    }

    @JavascriptInterface public boolean canInstallApk() {
        return Build.VERSION.SDK_INT < 26 || a.getPackageManager().canRequestPackageInstalls();
    }

    @JavascriptInterface public void openInstallSettings() {
        if (Build.VERSION.SDK_INT >= 26) {
            try {
                a.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + a.getPackageName())).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            } catch (Exception ignored) { }
        }
    }

    @JavascriptInterface public String downloadAndInstallUpdate(final String apkUrl) {
        if (!canInstallApk()) return "permission";
        if (updating) return "busy";
        final String target = (apkUrl != null && apkUrl.startsWith("https://"))
                ? apkUrl
                : "https://studify.studifyca-official.workers.dev/download/Studify%20CA.apk";
        updating = true;
        emitUpdate("downloading", 0, null);
        new Thread(() -> {
            HttpURLConnection conn = null;
            try {
                String cur = target;
                for (int r = 0; r < 6; r++) {
                    conn = (HttpURLConnection) new URL(cur).openConnection();
                    conn.setConnectTimeout(15000);
                    conn.setReadTimeout(30000);
                    conn.setInstanceFollowRedirects(false);
                    int code = conn.getResponseCode();
                    if (code == 301 || code == 302 || code == 303 || code == 307 || code == 308) {
                        String loc = conn.getHeaderField("Location");
                        conn.disconnect();
                        if (loc == null) throw new Exception("Redirect without location");
                        cur = new URL(new URL(cur), loc).toString();
                        continue;
                    }
                    break;
                }
                if (conn == null || conn.getResponseCode() >= 400) {
                    throw new Exception("HTTP " + (conn == null ? 0 : conn.getResponseCode()));
                }
                long total = conn.getContentLengthLong();
                File tmp = new File(a.getCacheDir(), "studify-update.apk.part");
                File dst = new File(a.getCacheDir(), "studify-update.apk");
                if (tmp.exists()) tmp.delete();
                try (InputStream in = conn.getInputStream(); FileOutputStream out = new FileOutputStream(tmp)) {
                    byte[] buf = new byte[16384];
                    long got = 0;
                    int n, lastPct = -1;
                    while ((n = in.read(buf)) > 0) {
                        out.write(buf, 0, n);
                        got += n;
                        if (total > 0) {
                            int pct = (int) Math.min(99, (got * 100L) / total);
                            if (pct != lastPct && (pct - lastPct >= 2 || pct >= 99)) {
                                lastPct = pct;
                                emitUpdate("downloading", pct, null);
                            }
                        }
                    }
                }
                if (dst.exists()) dst.delete();
                if (!tmp.renameTo(dst)) throw new Exception("Save failed");
                emitUpdate("installing", 100, null);
                Uri uri = Uri.parse("content://" + a.getPackageName() + ".apkprovider/update.apk");
                Intent i = new Intent(Intent.ACTION_VIEW);
                i.setDataAndType(uri, "application/vnd.android.package-archive");
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                a.startActivity(i);
            } catch (Exception e) {
                emitUpdate("error", 0, e.getMessage());
            } finally {
                updating = false;
                if (conn != null) try { conn.disconnect(); } catch (Exception ignored) { }
            }
        }).start();
        return "started";
    }

    @JavascriptInterface public void notify(String title, String body) {
        Notifier.show(a, (int) (System.currentTimeMillis() % 100000) + 100, title, body);
    }

    @JavascriptInterface public boolean notificationsAllowed() {
        if (Build.VERSION.SDK_INT >= 33) return a.checkSelfPermission("android.permission.POST_NOTIFICATIONS") == PackageManager.PERMISSION_GRANTED;
        return true;
    }

    @JavascriptInterface public void requestNotifications() {
        if (Build.VERSION.SDK_INT >= 33) a.requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 11);
    }

    @JavascriptInterface public void schedule(int id, double atMs, String title, String body) {
        Alarms.set(a, id, (long) atMs, title, body);
    }

    @JavascriptInterface public void cancel(int id) { Alarms.cancel(a, id); }

    @JavascriptInterface public boolean hasUsageAccess() {
        AppOpsManager ops = (AppOpsManager) a.getSystemService(Context.APP_OPS_SERVICE);
        int mode = ops.checkOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS, Process.myUid(), a.getPackageName());
        return mode == AppOpsManager.MODE_ALLOWED;
    }

    @JavascriptInterface public void openUsageSettings() {
        a.startActivity(new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
    }

    @JavascriptInterface public boolean hasOverlay() { return Settings.canDrawOverlays(a); }

    @JavascriptInterface public void openOverlaySettings() {
        a.startActivity(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + a.getPackageName())).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
    }

    /** JSON array of {pkg,name} for apps with a launcher icon (excluding Studify CA). */
    @JavascriptInterface public String listApps() {
        JSONArray arr = new JSONArray();
        try {
            PackageManager pm = a.getPackageManager();
            Intent q = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
            List<ResolveInfo> l = pm.queryIntentActivities(q, 0);
            Set<String> seen = new HashSet<>();
            for (ResolveInfo r : l) {
                String p = r.activityInfo.packageName;
                if (p.equals(a.getPackageName()) || !seen.add(p)) continue;
                arr.put(new JSONObject().put("pkg", p).put("name", String.valueOf(r.loadLabel(pm))));
            }
        } catch (Exception ignored) { }
        return arr.toString();
    }

    @JavascriptInterface public void setBlocked(String jsonArray) {
        Set<String> s = new HashSet<>();
        try {
            JSONArray j = new JSONArray(jsonArray);
            for (int i = 0; i < j.length(); i++) s.add(j.getString(i));
        } catch (Exception ignored) { }
        BlockerService.sp(a).edit().putStringSet("apps", s).apply();
    }

    @JavascriptInterface public void setAllowed(String jsonArray) {
        Set<String> s = new HashSet<>();
        try {
            JSONArray j = new JSONArray(jsonArray);
            for (int i = 0; i < j.length(); i++) s.add(j.getString(i));
        } catch (Exception ignored) { }
        BlockerService.sp(a).edit().putStringSet("allowed", s).apply();
    }

    @JavascriptInterface public String getAllowed() {
        return new JSONArray(BlockerService.sp(a).getStringSet("allowed", new HashSet<String>())).toString();
    }

    /** Useful apps installed on this phone: clock, calculator, notes, docs/PDF, contacts, messages, payments. */
    @JavascriptInterface public String defaultAllowed() {
        String[] known = {"com.google.android.deskclock", "com.android.deskclock", "com.oneplus.deskclock", "com.coloros.alarmclock", "com.oplus.alarmclock", "com.sec.android.app.clockpackage", "com.miui.clock",
                "com.google.android.calculator", "com.android.calculator2", "com.oneplus.calculator", "com.coloros.calculator", "com.oplus.calculator", "com.sec.android.app.popupcalculator", "com.miui.calculator",
                "com.google.android.contacts", "com.android.contacts", "com.google.android.apps.messaging", "com.android.mms",
                "com.google.android.apps.docs", "com.google.android.apps.docs.editors.docs", "com.google.android.keep", "com.adobe.reader", "com.microsoft.office.onenote", "com.google.android.apps.books",
                "com.google.android.apps.nbu.paisa.user", "com.phonepe.app", "net.one97.paytm"};
        JSONArray out = new JSONArray();
        PackageManager pm = a.getPackageManager();
        for (String k : known) {
            try { pm.getPackageInfo(k, 0); out.put(k); } catch (Exception ignored) { }
        }
        return out.toString();
    }

    @JavascriptInterface public String getBlocked() {
        return new JSONArray(BlockerService.sp(a).getStringSet("apps", new HashSet<String>())).toString();
    }

    /** Starts blocking. Returns "ok" or the name of the missing permission ("usage" / "overlay"). */
    @JavascriptInterface public String startBlock() {
        if (!hasUsageAccess()) return "usage";
        if (!hasOverlay()) return "overlay";
        BlockerService.start(a);
        return "ok";
    }

    @JavascriptInterface public void stopBlock() { BlockerService.stop(a); }

    /** Names of blocked apps opened since the last call (cleared on read). */
    @JavascriptInterface public String takeDistractions() {
        SharedPreferences p = BlockerService.sp(a);
        String q = p.getString("queue", "[]");
        p.edit().putString("queue", "[]").apply();
        return q;
    }

    /** Web tells us a study session is running (true) or finished (false). */
    @JavascriptInterface public void setSession(boolean on) {
        SharedPreferences p = BlockerService.sp(a);
        boolean was = p.getBoolean("session", false);
        SharedPreferences.Editor ed = p.edit().putBoolean("session", on);
        if (on && !was) ed.putString("usage", "{}");
        ed.apply();
    }

    /** JSON [{name,secs}] of apps used during the current session, biggest first. */
    @JavascriptInterface public String sessionUsage() {
        JSONArray out = new JSONArray();
        try {
            JSONObject u = new JSONObject(BlockerService.sp(a).getString("usage", "{}"));
            PackageManager pm = a.getPackageManager();
            java.util.List<JSONObject> l = new java.util.ArrayList<>();
            JSONArray names = u.names();
            if (names != null) for (int i = 0; i < names.length(); i++) {
                String k = names.getString(i);
                String nm = k;
                try { nm = String.valueOf(pm.getApplicationLabel(pm.getApplicationInfo(k, 0))); } catch (Exception ignored) { }
                l.add(new JSONObject().put("name", nm).put("secs", u.getLong(k) / 1000));
            }
            java.util.Collections.sort(l, (x, y) -> Long.compare(y.optLong("secs"), x.optLong("secs")));
            for (JSONObject o : l) if (o.optLong("secs") >= 5) out.put(o);
        } catch (Exception ignored) { }
        return out.toString();
    }

    /** Popular distracting apps that are installed on this phone. */
    @JavascriptInterface public String defaultBlocked() {
        String[] known = {"com.instagram.android", "com.google.android.youtube", "com.whatsapp", "com.whatsapp.w4b", "com.facebook.katana", "com.snapchat.android", "com.twitter.android", "com.zhiliaoapp.musically", "com.netflix.mediaclient", "in.startv.hotstar", "com.reddit.frontpage", "com.pinterest", "com.telegram.messenger", "org.telegram.messenger", "com.facebook.orca", "com.mxtech.videoplayer.ad", "com.jio.media.ondemand", "tv.twitch.android.app", "com.discord", "com.roposo.android", "in.mohalla.sharechat", "com.moj.android"};
        JSONArray out = new JSONArray();
        PackageManager pm = a.getPackageManager();
        for (String k : known) {
            try { pm.getPackageInfo(k, 0); out.put(k); } catch (Exception ignored) { }
        }
        return out.toString();
    }

    @JavascriptInterface public void openBatterySettings() {
        try {
            a.startActivity(new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + a.getPackageName())).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        } catch (Exception e) {
            try { a.startActivity(new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception ignored) { }
        }
    }

    @JavascriptInterface public int distractionsToday() {
        String day = new java.text.SimpleDateFormat("yyyyMMdd", java.util.Locale.US).format(new java.util.Date());
        return BlockerService.sp(a).getInt("v_" + day, 0);
    }

    @JavascriptInterface public boolean isBlocking() { return BlockerService.wanted(a); }
}
