# Tost İskelesi 7.2

[Android test APK’sı](../Tost-Iskelesi-v7.2.apk) · [İmzalı Play AAB’si](../Tost-Iskelesi-v7.2.aab) · [Web paketi](../Tost-Iskelesi-v7.2-web.zip) · [Açılış ekranı](baslangic-v7.jpg)

Üç dosya aynı oyunu içerir. Klasik modun menüleri, ayrı oyun akışı ve kullanılmayan görselleri paketlerden çıkarıldı. Tarayıcıdaki eski `?classic` bağlantısı da İskele’yi açar. İskele kaydı aynı tarayıcı profilinde ve aynı adreste veya Android uygulaması güncellendiğinde kullanılmaya devam eder. Eski Klasik kaydını oyun okumaz, değiştirmez veya silmez.

## Doğrulama

- Android uygulama kimliği `com.tostiskelesi.oyun`, sürüm kodu 16, hedef API 36 ve en düşük API 26.
- Test APK’sında v2 ve v3 imzaları doğrulandı. Play yükleme anahtarıyla imzalanan AAB’nin imzası ve paket yapısı denetlendi. Play Console’a yükleme yapılmadı.
- `tests/package.ps1` ile Android paketlerinde 43, web paketinde 45 dosya ve 9 ses kaydı doğrulandı. [Ses kayıtları ve lisans koşulları](android-71.md) ile [yayın kontrolü](yayin.md) geçerlidir.
- Chrome dokunma simülasyonunda 568×320, 640×360, 844×390, 915×412 ve 1024×768 ekranlarda ilk servis tamamlandı. Eski bağlantı, mola, kayıt, çevrimdışı yükleme, ses, ekran yönü ve dört oyun günü sınandı.
- Fiziksel telefon testi yapılmadı. [Cihaz testi betiği](../tests/device.ps1) doğrulanmış test APK’sını USB üzerinden kurar ve yatay açılışı kontrol eder.

## SHA-256

| Dosya | Özet |
| --- | --- |
| APK | `A26B10DB0A8C2CB893AA880B369DF492E6D319C45909B8CD4FF4322E2EA70AAB` |
| AAB | `C78F2BED4CBE3943BC5ECB6B6DC694946ED6096300411756D8C3FF6B9F4014CA` |
| Web ZIP | `D53985E130D46002717F5A38663544A53B0403F8FA1A4D3CB4F90E0804263332` |
