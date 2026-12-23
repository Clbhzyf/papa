# Tost İskelesi 6.0

[Android test APK’sı](../Tost-Iskelesi-v6.apk) · [Play yükleme paketi](../Tost-Iskelesi-v6.aab) · [Web paketi](../Tost-Iskelesi-v6-web.zip) · [Oynanış](oynanis-v6.webp) · [Sürükleme](surukle-v6.webp)

Oyun kimliği `com.tostiskelesi.oyun`, sürüm kodu 9, minimum Android API 26 ve hedef API 36. APK test anahtarıyla, AAB ise 5.1’deki yükleme anahtarıyla imzalandı. Yayın yapılmadı. [Anahtar yönetimi ve güvenli yedekleme](android-51.md) yönergeleri hâlâ geçerli. [Hak envanteri ve marka ön araştırması](yayin.md) ayrı tutuldu.

## İskele modunda yenilikler

- Altı müşteriye bakış hareketleri, göz renkleri, giysi ayrıntıları ve konuşma ritimleri eklendi. Kuyruğa gelenler el sallar, uzun süre bekleyenler sabırsızlanır. Kasiyer fişi yazarken deftere bakar. Tadımda müşteri öne eğilip bir lokma alır. Puanına göre ellerini kaldırır veya başını sallar.
- Sucuk, turşu ve zeytin birden fazla dilim halinde yerleşir. Domates, marul ve rende parçalarının inişi, bırakma yönüne göre değişir. Sosu sol dilimde gezdirdiğinde çizgi kaydedilir. Kısa bırakmada hazır sıkma hareketi devreye girer. Parça hareketleri oyun için modellenmiş 2D animasyonlardır.
- Turkuaz hazırlık tezgâhı, bakır tonlu ızgara ve mor fritöz ayrı görsel işaretler taşır. Erime, duman, kızarma, kesim ve sepet boşaltma aşamaları canlandırıldı. El ve oklar ipucu ayarından kapatılabilir. Yanlış malzemeler fişte çarpıyla, patatesin kaplanan bölgeleri yeşil göstergeyle işaretlenir.
- Yatay ekran ve kayıt anahtarları korundu. Klasik modun kendi kontrol ve tarif sistemi devam ediyor. Oynanış önizlemesinde süreler kısaltıldı.

## Kontroller

- Mobil Chrome simülasyonunda 568 × 320, 640 × 360, 844 × 390, 915 × 412 ve 1024 × 768 boyutlarında ilk servis sınandı. Yanlış hedef, dokunarak işlem atlama, sürükleme iptali, çoklu sipariş, yön değişimi, kayıt ve çevrimdışı devam etme de denetlendi.
- `tests/package.ps1` her Android paketinde 50 ve web paketinde 52 dosyayı kaynağıyla karşılaştırdı. AAB için imza kontrolü, bundletool validate ve evrensel APK üretimi geçti. Test APK’sı ve AAB’den test için üretilen APK’nın v2 ve v3 imzaları doğrulandı.
- ADB’ye bağlı yetkili bir USB telefonu bulunmadığı için fiziksel cihazda çalıştırılmadı. Tek test telefonu bağlandığında `./tests/device.ps1` 6.0 test sürümünün özetini kontrol eder, kurar, açar ve yönü denetler. Ardından dokunma, çentik, geri hareketi, ses ve kayıt kontrolleri gerekir.

## SHA-256

| Çıktı | Özet |
| --- | --- |
| APK | `DCFA6D9D62C8C6D46BE336A437DEFB169DCA429DDE405402F3AC86B0AC368CE3` |
| AAB | `09903F771B50F81BC302BF89C503ABC85962212FCF9524E20A4E112873EDA165` |
| Web ZIP | `A61B3BAD3617D56E35B9F41DF70C712440873760185D90CC179B36DB90864EE0` |
