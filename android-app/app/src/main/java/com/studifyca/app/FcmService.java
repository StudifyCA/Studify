package com.studifyca.app;

import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;
import java.util.Map;

public class FcmService extends FirebaseMessagingService {
    @Override
    public void onNewToken(String token) {
        getSharedPreferences("studify_fcm", MODE_PRIVATE).edit().putString("token", token).apply();
    }

    @Override
    public void onMessageReceived(RemoteMessage m) {
        Map<String, String> d = m.getData();
        String title = d.get("title"), body = d.get("body");
        if (title == null && m.getNotification() != null) { title = m.getNotification().getTitle(); body = m.getNotification().getBody(); }
        if (title == null) title = "Studify CA";
        if (body == null) body = "";
        Notifier.show(this, (int) (System.currentTimeMillis() % 100000) + 1000, title, body);
    }
}
