package com.studifyca.app;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

public class BlockActivity extends Activity {
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setBackgroundColor(Color.parseColor("#0b1020"));
        root.setPadding(60, 60, 60, 60);

        TextView t = new TextView(this);
        t.setText("Focus mode is ON");
        t.setTextColor(Color.WHITE);
        t.setTextSize(26);
        t.setGravity(Gravity.CENTER);
        root.addView(t);

        TextView s = new TextView(this);
        String lb = getIntent().getStringExtra("label");
        s.setText((lb != null ? lb + " is blocked" : "This app is blocked") + " while your study timer is running. Go back to your chapter.");
        s.setTextColor(Color.parseColor("#aab4d4"));
        s.setTextSize(16);
        s.setGravity(Gravity.CENTER);
        s.setPadding(0, 24, 0, 40);
        root.addView(s);

        Button go = new Button(this);
        go.setText("Back to Studify CA");
        go.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) {
                Intent i = new Intent(BlockActivity.this, MainActivity.class);
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
                startActivity(i);
                finish();
            }
        });
        root.addView(go);
        setContentView(root);
    }

    @Override
    public void onBackPressed() {
        Intent home = new Intent(Intent.ACTION_MAIN);
        home.addCategory(Intent.CATEGORY_HOME);
        home.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        startActivity(home);
        finish();
    }
}
