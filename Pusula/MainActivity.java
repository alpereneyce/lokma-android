package tr.pusula.kocum;
import android.webkit.*;
public class MainActivity extends android.app.Activity {
 public void onCreate(android.os.Bundle state){
  super.onCreate(state);
  WebView web=new WebView(this);
  web.setBackgroundColor(0xff0b141e);
  web.getSettings().setJavaScriptEnabled(true);
  web.getSettings().setDomStorageEnabled(true);
  web.setWebChromeClient(new WebChromeClient());
  web.setWebViewClient(new WebViewClient(){
   public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
  });
  android.widget.FrameLayout root=new android.widget.FrameLayout(this);
  root.addView(web);
  if(android.os.Build.VERSION.SDK_INT>=35)
   root.setOnApplyWindowInsetsListener((v,insets)->{
    android.graphics.Insets i=insets.getInsets(android.view.WindowInsets.Type.systemBars()|android.view.WindowInsets.Type.ime()|android.view.WindowInsets.Type.displayCutout());
    v.setPadding(i.left,i.top,i.right,i.bottom);
    return insets;
   });
  setContentView(root);
  web.loadUrl("file:///android_asset/index.html");
 }
}

