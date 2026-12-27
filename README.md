# Lokma

Android için Türkçe, çevrimdışı kalori ve öğün günlüğü. Gıdayı seçip kaç gram yediğinizi yazdığınızda Lokma kaloriyi, karbonhidratı, proteini ve yağı hesaplar.

**[Android APK dosyasını indir](https://github.com/alpereneyce/lokma-android/raw/refs/heads/main/Lokma.apk)** · [Web sürümünün kaynak kodu](Lokma.html)

<img src="screen.png" width="320" alt="Lokma ana ekranında haftalık takvim, kalan kalori sayacı, öğünler ve su takibi">

## İlk kayıt

1. Android 8.0 veya üstünde güncel Android System WebView ile APK dosyasını açıp yükleyin.
2. Profil simgesinden günlük hedeflerinizi düzenleyin.
3. Bir öğünün **+** düğmesine dokunun. Örneğin **Tavuk göğsü (ızgara)** seçip **150 g** girin. Lokma 100 gramdaki 165 kcal değerini kullanarak **247,5 kcal** hesaplar.
4. **Kaydet** düğmesine dokunun. Kaydı düzenlemek veya silmek için günlük listesinde üzerine dokunun.

## Özellikler

- Animasyonlu sayaç günlük hedefe girilen aktivite kalorisini ekler ve tüketilen enerjiyi çıkarır.
- 80’den fazla gıda arasında arama yapılabilir. Paketli ürünler 100 gramlık etiket değerleriyle eklenebilir.
- Kahvaltı, öğle, akşam ve atıştırmalıklar ayrı izlenir.
- Takvimden geçmiş günlere ulaşılabilir. İlerleme ekranı son yedi günü ve kayıtlı günlerin ortalamasını gösterir.
- Su takibi, günlük kayıt serisi ve porsiyonu değiştirilebilen üç tarif içerir.

Gıda değerleri yaklaşık, başlangıç hedefleri örnektir. Pişirme yöntemi ve marka değerleri değiştirebilir.

## Veri ve gizlilik

Android uygulaması internet izni istemez. Veriler cihazdaki WebView yerel depolamasında kalır. Uygulama kaldırılırsa veya verileri temizlenirse kayıtlar silinebilir. Web ve Android kayıtları birbirinden bağımsızdır.

## Geliştirme

- **MainActivity.java** yerel HTML dosyasını Android WebView içinde açar ve geri tuşunu yönetir.
- **Lokma.html** arayüzü, gıda listesini ve hesaplamaları içerir. Değişiklikleri Android derlemesinden önce **assets/index.html** dosyasına kopyalayın.
- **AndroidManifest.xml** ve **res/** uygulama ayarlarını ve simgeyi içerir.
- **Lokma.apk** imzalı Android 1.0 paketidir. Paket adı **com.lokma.gunluk**. Derleme için JDK 17, Android SDK Platform 35 ve Build Tools 35 kullanıldı. Kaynaklar AAPT2 ile paketlendi, Java kodu javac ve D8 ile derlendi, APK zipalign ve apksigner ile hazırlandı. İmzalama anahtarı depoya dahil değildir.
- Masaüstünde **Lokma.html** doğrudan açılabilir. İsteğe bağlı olarak Node.js ile **server.cjs** çalıştırılarak HTML dosyası yerel ağda sunulabilir.

APK imzası doğrulandı. Web arayüzünde gram hesabı ve kayıtların korunması test edildi. Fiziksel Android cihaz testi henüz yapılmadı.
