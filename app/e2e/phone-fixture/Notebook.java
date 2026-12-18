package test.godbot.notebook;

import android.app.Activity;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.os.Bundle;
import android.text.InputType;
import android.view.View;
import android.widget.*;

// An offline target separate from Godbot. The image-only text is deliberately
// absent from the accessibility hierarchy so OCR must read rendered pixels.
public class Notebook extends Activity {
  @Override public void onCreate(Bundle state) {
    super.onCreate(state);
    ScrollView scroll = new ScrollView(this);
    LinearLayout body = new LinearLayout(this);
    body.setPadding(48, 290, 48, 160);
    body.setOrientation(LinearLayout.VERTICAL);
    body.setFocusableInTouchMode(true);
    TextView title = new TextView(this);
    title.setText("Ready");
    title.setTextSize(26);
    body.addView(title);
    EditText note = new EditText(this);
    note.setHint("Note");
    note.setSingleLine(true);
    body.addView(note);
    Button mark = new Button(this);
    mark.setAllCaps(false);
    mark.setText("Mark");
    mark.setOnClickListener(v -> title.setText("Marked " + note.getText()));
    body.addView(mark);
    Button sensitive = new Button(this);
    sensitive.setAllCaps(false);
    sensitive.setText("Private form");
    sensitive.setOnClickListener(v -> {
      EditText secret = new EditText(this);
      secret.setHint("Password");
      secret.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD);
      body.addView(secret, 0);
    });
    body.addView(sensitive);
    body.addView(new View(this) {
      @Override protected void onDraw(Canvas canvas) {
        Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        paint.setTextSize(64);
        paint.setColor(Color.BLACK);
        canvas.drawText("PINE 729", 64, 105, paint);
        canvas.drawText("台北车站", 490, 105, paint);
      }
    }, LinearLayout.LayoutParams.MATCH_PARENT, 180);
    for (int i = 0; i < 36; i++) {
      TextView row = new TextView(this);
      row.setText("Row " + i);
      row.setTextSize(20);
      row.setPadding(0, 32, 0, 32);
      body.addView(row);
    }
    scroll.addView(body);
    setContentView(scroll);
  }
}
