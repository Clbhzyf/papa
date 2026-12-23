# Tost İskelesi 7.11

Bu sayfada 7.11 sürümünün kayıtları yer alır. [Güncel paketler](android-715.md).

## Huawei P20 Lite ile cihaz testi

[Telefondan alınan açılış görüntüsü](telefon-v7.11.png)

Android 9, API 28 ve Chrome WebView 101.0.4951.61 üzerinde USB üzerinden gönderilen dokunma ve sürükleme hareketleriyle test edildi. Ekran yatayda 2280 × 1080 piksel. Kamera çentiği için ayrılan bölümün yanında oyun 2190 × 1080 piksel kullanıyor.

- 7.10 sürümünde açılış kartı taşıyor ve ilerleme düğmesi görünmüyordu. Eski WebView için yerleşim, katmanlar, sürükleme ve animasyonlar uyarlandı. Başlığın okunabilirliği düzeltildi ve açılışta üstte boş şerit kalması önlendi.
- Kullanıcı kaydını korumak için ilk sipariş, yerel kayıt okuması ve yazması kapatılmış geçici derlemede oynandı. Fişe dokununca fiş rayda kaldı. Pime sürükleyince açıldı. Pimin altına bırakınca raya döndü.
- Peynir, hindi, domates ve hardal eklenip tost kapatıldı. İki yüz pişirildi ve tost kesildi. Patates sepeti yağdan kaldırıldı, tekrar indirildi ve tabağa taşındı. Çedar eklenip fiş yeşil tutucuya bırakıldı. Hazırlık ve ızgara 100, patates 95 puan aldı. Test adımları arasındaki bekleme nedeniyle sipariş süresi puanı 0, genel puan 84 oldu.
- Android geri tuşu düzeltildi. Geri tuşu ve uygulamayı arka plana alıp geri dönme ile duraklatma menüsünün açıldığı telefonda doğrulandı. Kısa ekranlar için duraklatma menüsü iki sütuna alındı.
- Son APK, uygulamayı kaldırmadan güncelleme olarak yüklendi. Kayıt okuma ve yazma açık. Mevcut açılış sahnesi ve ilerleme düğmesi telefonda doğrulandı. Kurulu APK ile aşağıdaki APK’nın SHA-256 değerleri aynı.
- Eski telefonda bazı geçişlerde takılma gözlendi. Büyük gölgeler ve hareketli efektler hafifletildi. Sabit kare hızı doğrulanmadı. Fiziksel iOS testi ve mağaza yüklemesi yapılmadı.

## Otomatik kontroller

[Oyun kuralları](../tests/game.test.cjs) için 18 test geçti. [Fiş](../tests/tickets.cjs), [malzeme ve hareket](../tests/motion.cjs), [tost seçimi](../tests/toast-choice.cjs), [pişme göstergeleri](../tests/cooking-display.cjs), [gün ilerlemesi](../tests/tour-days.cjs) ve [duraklatma](../tests/landscape.cjs) kontrolleri geçti. [Tarayıcı turu](../tests/tour.cjs) beş ekran boyutunda tamamlandı.

Sürüm kodu 25, hedef SDK 36. Test APK’sının v2 ve v3 imzaları ile AAB yükleme imzası doğrulandı. [Paket testi](../tests/package.ps1) her iki Android paketinde 43 oyun dosyasını, web paketinde 45 dosyayı ve 9 ses örneğini doğruladı.

## SHA-256

| Paket | Özet |
| --- | --- |
| APK | `0BB23E45A3FEB88131A0CF19CB114DE17ADEA2B8709FD51343B621D1A517BE01` |
| AAB | `655A32433371CF3E97D3698254D400018AF8273684772EA95C2F70599B0DEB45` |
| Web ZIP | `0437F4146C042EAB1CD3AE76085219111D148B94B56FDB6C03BE72D23B1F5C33` |
