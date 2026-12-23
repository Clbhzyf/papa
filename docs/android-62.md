# Tost İskelesi 6.2

[Android test APK’sı](../Tost-Iskelesi-v6.2.apk) · [İmzalı AAB](../Tost-Iskelesi-v6.2.aab) · [Web paketi](../Tost-Iskelesi-v6.2-web.zip)

İskele ve Klasik modlarında öğretici yalnızca ilk günün ilk fişinde görünür. [İkinci siparişe](ikinci-siparis-v6.2.jpg) geçtiğinde adım adım yönlendirme kalkar. [Gün sonu dükkânından](dukkan-v6.2.jpg) ₺30 karşılığında Kapı zili satın alındığında müşteri geliş sesi ve Sipariş sekmesinde sıra sayısı açılır. Zil, ses ayarına uyar.

Sürüm kodu 11. Hedef API 36. [İmzalama ve test düzeni](android-60.md) korundu. `node tests/doorbell.cjs` öğreticiyi ve zil satın alımını, `node tests/cooking-display.cjs` ise [6.1 sürümündeki](android-61.md) pişirme göstergelerini iki modda da denetler. Fiziksel telefon testi ve mağaza yüklemesi yapılmadı.

| Dosya | SHA-256 |
| --- | --- |
| APK | 8B29D8BCD4D8F796BEDD8A25D38ACE24C8544E23D01C7B27B58B22EF3132356E |
| AAB | 4A3B47E076996D3F5787CD58EAFEA0CC545FF4BF04D6172AE6BB95DF7A2DE7EB |
| Web ZIP | 805087A4755BF7D65C3D1367CD351A1D218CE7058E406270385CDBBDAE89D204 |
