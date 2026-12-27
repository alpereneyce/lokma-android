package com.lokma.gunluk;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import android.graphics.Color;
public class MainActivity extends Activity {
 WebView view;
 @Override public void onCreate(Bundle state){
  super.onCreate(state);
  getWindow().setStatusBarColor(Color.rgb(246,246,248));
  getWindow().getDecorView().setSystemUiVisibility(8192);
  view=new WebView(this);
  setContentView(view);
  WebSettings s=view.getSettings();
  s.setJavaScriptEnabled(true);
  s.setDomStorageEnabled(true);
  s.setAllowFileAccess(false);
  s.setAllowContentAccess(false);
  s.setBlockNetworkLoads(true);
  view.setWebChromeClient(new WebChromeClient());
  view.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req){return true;}
  });
  try(java.io.InputStream in=getAssets().open("index.html")){
   java.io.ByteArrayOutputStream out=new java.io.ByteArrayOutputStream();
   byte[] buf=new byte[8192];int n;
   while((n=in.read(buf))!=-1)out.write(buf,0,n);
   view.loadDataWithBaseURL("https://appassets.androidplatform.net/",out.toString("UTF-8"),"text/html","UTF-8",null);
  }catch(Exception e){throw new IllegalStateException(e);}
 }
 @Override public void onBackPressed(){
  view.evaluateJavascript("(function(){if(document.querySelector('dialog[open]')){document.querySelector('dialog').close();return true}if(typeof tab!='undefined'&&tab){tab=0;render();return true}return false})()", new ValueCallback<String>(){
   public void onReceiveValue(String val){if(!"true".equals(val))finish();}
  });
 }
}
