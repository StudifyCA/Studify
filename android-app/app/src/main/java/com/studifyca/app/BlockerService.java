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
            h.postDelayed(this, 1000);
        }
    };

    private long lastTick = 0;

    private String labelOf(String pkg) {
        try { return String.valueOf(getPackageManager().getApplicationLabel(getPackageManager().getApplicationInfo(pkg, 0))); }
        catch (Exception e) { return pkg; }
    }

    private void check() {
        if (!wanted(this)) { running = false; stopSelf(); return; }
        UsageStatsManager um = (UsageStatsManager) getSystemService(Context.USAGE_STATS_SERVICE);
        long now = System.currentTimeMillis();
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

        if (fg.equals(getPackageName())) return;
        Set<String> blocked = p.getStringSet("apps", new HashSet<String>());
        if (blocked.contains(fg) && now - lastShown > 1500) {
            lastShown = now;
            String label = labelOf(fg);
            String day = new java.text.SimpleDateFormat("yyyyMMdd", java.util.Locale.US).format(new java.util.Date(now));
            p.edit().putInt("v_" + day, p.getInt("v_" + day, 0) + 1).apply();
            try {
                org.json.JSONArray q = new org.json.JSONArray(p.getString("queue", "[]"));
                if (q.length() < 20) q.put(label);
                p.edit().putString("queue", q.toString()).apply();
            } catch (Exception ignored) { }
            Notifier.show(this, 9001, "Focus broken: " + label, "You opened " + label + " during study time. Come back to Studify CA and finish your block.");
            Intent b = new Intent(this, BlockActivity.class);
            b.putExtra("label", label);
            b.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            b.putExtra("pkg", fg);
            try { startActivity(b); } catch (Exception ignored) { }
        }
    }

    @Override public void onDestroy() { running = false; h.removeCallbacksAndMessages(null); super.onDestroy(); }
}
