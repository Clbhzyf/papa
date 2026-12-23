# Tost İskelesi 7.3

[Android test APK’sı](../Tost-Iskelesi-v7.3.apk) · [İmzalı Play AAB’si](../Tost-Iskelesi-v7.3.aab) · [Web paketi](../Tost-Iskelesi-v7.3-web.zip) · [İki sepet](serbest-sepetler-v7.3.jpg)

Sipariş ekranındaki “Fişe dön” ve ızgaradaki “Hazırla” düğmeleri kaldırıldı. İstasyonlara alt sekmelerden geçilir. Sipariş öncesi mutfak kullanılabilir. Sepetler fişe bağlı değildir. Tabağa bırakma anında seçili fiş belirleyicidir. 7.2 kayıtlarındaki pişen veya kaldırılmış patatesler aynı sepette, tabağa alınan patatesler aynı fişte kalır.

Yanlış tost, patates veya garnitür seçimi servisi engellemez. Garnitürsüz teslim de mümkündür. Siparişten farklı yemeklerde müşteri memnuniyet eşiği 80 olduğu için toplam puan en fazla 79 olur. Bahşiş toplam puandan hesaplanır. Örneğin sadece patates türünün yanlış olduğu, kalan işlemlerin kusursuz tamamlandığı testte 79 puan ve ₺10 bahşiş alındı.

## Kontroller

- Android uygulama kimliği `com.tostiskelesi.oyun`, sürüm kodu 17, hedef API 36, en düşük API 26.
- APK v2 ve v3 imzaları, AAB imzası ve paket yapısı doğrulandı. APK ve AAB’de 43, web paketinde 45 oyun dosyası ile 9 ses kaydı kontrol edildi.
- Chrome simülasyonunda 568×320, 640×360, 844×390, 915×412 ve 1024×768 ekranlarında siparişten servise kadar akış sınandı. 12 oyun kuralı testi geçti.
- Fiziksel telefon testi ve Play Console’a yükleme yapılmadı. [Cihaz testi](../tests/device.ps1), [ses kaynakları](android-71.md) ve [yayın kontrolü](yayin.md) belgelerine bakabilirsin.

## SHA-256

| Dosya | Özet |
| --- | --- |
| APK | `79B029034C186381741243DF14DA95C7A0B97C481A126000344239934E81045F` |
| AAB | `60746208E15C138660664394B1DFCC41350E593038F3954F78A78427ADB8A88F` |
| Web ZIP | `50512F995B85C87D3D62D201B9FD256BEEE7048CAD5B42106263F03572DC9AF8` |
