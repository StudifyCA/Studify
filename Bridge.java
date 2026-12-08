package com.studifyca.app;

import android.app.AppOpsManager;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Process;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONObject;

/** Exposed to the web app as window.StudifyAndroid */
public class Bridge {
    private final Activity a;
    Bridge(Activity a) { this.a = a; }

    @JavascriptInterface public void openUrl(String url) {
        try { a.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception ignored) { }
    }

    @JavascriptInterface public String fcmToken() {
        return a.getSharedPreferences("studify_fcm", Context.MODE_PRIVATE).getString("token", "");
    }

    @JavascriptInterface public String version() { return "1.0.0"; }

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

    @JavascriptInterface public int distractionsToday() {
        String day = new java.text.SimpleDateFormat("yyyyMMdd", java.util.Locale.US).format(new java.util.Date());
        return BlockerService.sp(a).getInt("v_" + day, 0);
    }

    @JavascriptInterface public boolean isBlocking() { return BlockerService.wanted(a); }
}
