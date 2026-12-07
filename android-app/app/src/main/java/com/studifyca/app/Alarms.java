package com.studifyca.app;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import org.json.JSONArray;
import org.json.JSONObject;

/** Schedules one-time notifications and keeps them across reboot. */
public class Alarms {
    static SharedPreferences sp(Context c) { return c.getSharedPreferences("studify_alarms", Context.MODE_PRIVATE); }

    static PendingIntent pi(Context c, int id, String title, String body) {
        Intent i = new Intent(c, AlarmReceiver.class);
        i.putExtra("id", id).putExtra("title", title).putExtra("body", body);
        return PendingIntent.getBroadcast(c, id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    public static void set(Context c, int id, long atMs, String title, String body) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent p = pi(c, id, title, body);
        try { am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, atMs, p); }
        catch (SecurityException e) { am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, atMs, p); }
        try {
            JSONObject all = new JSONObject(sp(c).getString("all", "{}"));
            JSONObject o = new JSONObject();
            o.put("at", atMs).put("title", title).put("body", body);
            all.put(String.valueOf(id), o);
            sp(c).edit().putString("all", all.toString()).apply();
        } catch (Exception ignored) { }
    }

    public static void cancel(Context c, int id) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        am.cancel(pi(c, id, "", ""));
        drop(c, id);
    }

    public static void drop(Context c, int id) {
        try {
            JSONObject all = new JSONObject(sp(c).getString("all", "{}"));
            all.remove(String.valueOf(id));
            sp(c).edit().putString("all", all.toString()).apply();
        } catch (Exception ignored) { }
    }

    public static void restore(Context c) {
        try {
            JSONObject all = new JSONObject(sp(c).getString("all", "{}"));
            JSONArray names = all.names();
            if (names == null) return;
            long now = System.currentTimeMillis();
            for (int k = 0; k < names.length(); k++) {
                String key = names.getString(k);
                JSONObject o = all.getJSONObject(key);
                if (o.getLong("at") > now) set(c, Integer.parseInt(key), o.getLong("at"), o.getString("title"), o.getString("body"));
                else drop(c, Integer.parseInt(key));
            }
        } catch (Exception ignored) { }
    }
}
