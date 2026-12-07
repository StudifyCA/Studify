package com.studifyca.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class AlarmReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        Notifier.show(c, i.getIntExtra("id", 1), i.getStringExtra("title"), i.getStringExtra("body"));
        Alarms.drop(c, i.getIntExtra("id", 1));
    }
}
