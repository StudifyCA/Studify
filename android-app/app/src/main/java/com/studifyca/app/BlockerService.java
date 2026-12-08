package com.studifyca.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.app.usage.UsageEvents;
import android.app.usage.UsageStatsManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.content.pm.ResolveInfo;
import android.view.inputmethod.InputMethodInfo;
import android.view.inputmethod.InputMethodManager;
import java.util.List;
import java.util.HashSet;
import java.util.Set;

/** Foreground service: while study focus is ON, shows BlockActivity when a blocked app comes to the front. */
public class BlockerService extends Service {
    static final String CH = "studify_focus";
    private final Handler h = new Handler(Looper.getMainLooper());
    private String lastPkg = "";
    private long lastShown = 0;
    private boolean running = false;

    static SharedPreferences sp(Context c) { return c.getSharedPreferences("studify_block", Context.MODE_PRIVATE); }
    static boolean wanted(Context c) { return sp(c).getBoolean("on", false); }

    static void start(Context c) {
        sp(c).edit().putBoolean("on", true).apply();
        Intent i = new Intent(c, BlockerService.class);
        try {
            if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i); else c.startService(i);
        } catch (Exception ignored) { }
    }

    static void stop(Context c) {
        sp(c).edit().putBoolean("on", false).apply();
        c.stopService(new Intent(c, BlockerService.class));
    }

    @Override public IBinder onBind(Intent i) { return null; }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26 && nm.getNotificationChannel(CH) == null) {
            nm.createNotificationChannel(new NotificationChannel(CH, "Study focus", NotificationManager.IMPORTANCE_LOW));
        }
        Intent open = new Intent(this, MainActivity.class);
        PendingIntent pi = PendingIntent.getActivity(this, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(this, CH) : new Notification.Builder(this);
        b.setSmallIcon(android.R.drawable.ic_lock_idle_lock).setContentTitle("Study focus is ON")
                .setContentText("Distracting apps are blocked. Tap to open Studify CA.").setContentIntent(pi).setOngoing(true);
        try {
            if (Build.VERSION.SDK_INT >= 34) startForeground(7, b.build(), android.content.pm.ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
            else startForeground(7, b.build());
        } catch (Exception e) { stopSelf(); return START_NOT_STICKY; }
        if (!running) { running = true; h.post(tick); }
        return START_STICKY;
    }

    private final Runnable tick = new Runnable() {
        @Override public void run() {
            if (!running) return;
            try { check(); } catch (Exception ignored) { }
            h.postDelayed(this, 400);
        }
    };

    private long lastTick = 0;
    private View overlay = null;
    private String overlayPkg = "";
    private Set<String> launchable = new HashSet<>();
    private Set<String> essential = new HashSet<>();
    private long refreshedAt = 0;

    private String labelOf(String pkg) {
        try { return String.valueOf(getPackageManager().getApplicationLabel(getPackageManager().getApplicationInfo(pkg, 0))); }
        catch (Exception e) { return pkg; }
    }

    /** Which packages have a launcher icon (user-facing apps) and which must never be blocked. */
    private void refreshSets(long now) {
        if (now - refreshedAt < 60000 && !launchable.isEmpty()) return;
        refreshedAt = now;
        try {
            android.content.pm.PackageManager pm = getPackageManager();
            Set<String> l = new HashSet<>();
            for (ResolveInfo r : pm.queryIntentActivities(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER), 0)) l.add(r.activityInfo.packageName);
            launchable = l;
            Set<String> e = new HashSet<>();
            e.add(getPackageName());
            for (ResolveInfo r : pm.queryIntentActivities(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME), 0)) e.add(r.activityInfo.packageName);
            for (ResolveInfo r : pm.queryIntentActivities(new Intent(Intent.ACTION_DIAL), 0)) e.add(r.activityInfo.packageName);
            InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
            for (InputMethodInfo i : imm.getEnabledInputMethodList()) e.add(i.getPackageName());
            String[] fixed = {"android", "com.android.systemui", "com.android.settings", "com.android.phone", "com.android.incallui", "com.android.server.telecom", "com.google.android.dialer", "com.android.emergency", "com.google.android.permissioncontroller", "com.android.permissioncontroller", "com.google.android.packageinstaller", "com.android.packageinstaller"};
            for (String f : fixed) e.add(f);
            essential = e;
        } catch (Exception ignored) { }
    }

    private boolean shouldBlock(String pkg, Set<String> allowed) {
        if (pkg == null || pkg.length() == 0) return false;
        if (essential.contains(pkg)) return false;
        if (!launchable.contains(pkg)) return false;
        return !allowed.contains(pkg);
    }

    private void showOverlay(String label, String pkg) {
        hideOverlay();
        try {
            LinearLayout root = new LinearLayout(this);
            root.setOrientation(LinearLayout.VERTICAL);
            root.setGravity(Gravity.CENTER);
            root.setBackgroundColor(Color.parseColor("#0b1020"));
            root.setPadding(60, 60, 60, 60);
            root.setClickable(true);
            TextView t = new TextView(this);
            t.setText("Focus mode is ON");
            t.setTextColor(Color.WHITE);
            t.setTextSize(26);
            t.setGravity(Gravity.CENTER);
            root.addView(t);
            TextView s = new TextView(this);
            s.setText(label + " is blocked while your study timer is running. Go back to your chapter.");
            s.setTextColor(Color.parseColor("#aab4d4"));
            s.setTextSize(16);
            s.setGravity(Gravity.CENTER);
            s.setPadding(0, 24, 0, 40);
            root.addView(s);
            Button go = new Button(this);
            go.setText("Back to Studify CA");
            go.setOnClickListener(new View.OnClickListener() {
                @Override public void onClick(View v) {
                    Intent i = new Intent(BlockerService.this, MainActivity.class);
                    i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
                    startActivity(i);
                    hideOverlay();
                }
            });
            root.addView(go);
            int type = Build.VERSION.SDK_INT >= 26 ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY : WindowManager.LayoutParams.TYPE_PHONE;
            WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
                    WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.MATCH_PARENT, type,
                    WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
                    PixelFormat.OPAQUE);
            ((WindowManager) getSystemService(Context.WINDOW_SERVICE)).addView(root, lp);
            overlay = root;
            overlayPkg = pkg;
        } catch (Exception e) {
            overlay = null;
            Intent b = new Intent(this, BlockActivity.class);
            b.putExtra("label", label);
            b.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            try { startActivity(b); } catch (Exception ignored) { }
        }
    }

    private void hideOverlay() {
        if (overlay != null) {
            try { ((WindowManager) getSystemService(Context.WINDOW_SERVICE)).removeView(overlay); } catch (Exception ignored) { }
            overlay = null;
            overlayPkg = "";
        }
    }

    private void check() {
        if (!wanted(this)) { running = false; hideOverlay(); stopSelf(); return; }
        UsageStatsManager um = (UsageStatsManager) getSystemService(Context.USAGE_STATS_SERVICE);
        long now = System.currentTimeMillis();
        refreshSets(now);
        UsageEvents ev = um.queryEvents(now - 5000, now);
        UsageEvents.Event e = new UsageEvents.Event();
        String fg = null;
        while (ev.hasNextEvent()) {
            ev.getNextEvent(e);
            if (e.getEventType() == UsageEvents.Event.MOVE_TO_FOREGROUND) fg = e.getPackageName();
        }
        if (fg != null) lastPkg = fg; else fg = lastPkg;
        if (fg == null || fg.length() == 0) return;
        SharedPreferences p = sp(this);
        Set<String> allowed = p.getStringSet("allowed", new HashSet<String>());

        // keep the cover up only while the blocked app is still in front
        if (overlay != null && !fg.equals(overlayPkg)) hideOverlay();

        // usage for this study session
        if (p.getBoolean("session", false) && lastTick > 0) {
            long dt = Math.min(3000, now - lastTick);
            try {
                org.json.JSONObject u = new org.json.JSONObject(p.getString("usage", "{}"));
                u.put(fg, u.optLong(fg, 0) + dt);
                p.edit().putString("usage", u.toString()).apply();
            } catch (Exception ignored) { }
        }
        lastTick = now;

        if (overlay == null && shouldBlock(fg, allowed)) {
            String label = labelOf(fg);
            String day = new java.text.SimpleDateFormat("yyyyMMdd", java.util.Locale.US).format(new java.util.Date(now));
            if (now - lastShown > 4000) {
                p.edit().putInt("v_" + day, p.getInt("v_" + day, 0) + 1).apply();
                try {
                    org.json.JSONArray q = new org.json.JSONArray(p.getString("queue", "[]"));
                    if (q.length() < 20) q.put(label);
                    p.edit().putString("queue", q.toString()).apply();
                } catch (Exception ignored) { }
                Notifier.show(this, 9001, "Focus broken: " + label, "You opened " + label + " during study time. Come back to Studify CA and finish your block.");
            }
            lastShown = now;
            showOverlay(label, fg);
        }
    }

    @Override public void onDestroy() { running = false; hideOverlay(); h.removeCallbacksAndMessages(null); super.onDestroy(); }
}
