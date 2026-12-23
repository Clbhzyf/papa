# Tost İskelesi 7.8

Bu sayfada 7.8 sürümünde yenilenen ızgara göstergesi ve o sürümün test sonuçları yer alır. [Güncel paketler](android-715.md).

## Izgarayı okuma

Her ızgara gözünün altında tek bir kadran var. [Alt yarı](izgara-alt-v7.8.jpg) ızgaraya değen yüzün, üst yarı görünen yüzün rengini gösterir. Tosta her dokunduğunda [renkler yer değiştirir](izgara-iki-yuz-v7.8.jpg). İki yüzün ısı aldığı süreler ayrı ayrı korunur.

Dış halkadaki beyaz ibre toplam pişme süresine göre saat yönünde ilerler. Fişin altındaki renkli dilim, ibrenin ulaşması gereken bölgeyi gösterir.

| Pişirme derecesi | Renk | Halkanın bölgesi |
| --- | --- | --- |
| Az | Sarı | Sağ |
| Orta | Turuncu | Alt |
| İyi | Kahverengi | Sol |

[İki yüz ve halka](izgara-dengeli-v7.8.jpg) fişin rengine geldiğinde tostu kesim tahtasına sürükle. Bir yüz yanarsa o yarı kararır ve kadranın kenarı kırmızı olur. Yanma eşiği üç pişirme derecesi için ortaktır. Puan hâlâ her yüzün müşterinin istediği dereceye yakınlığına ve kesime bağlıdır.

[Oynanış önizlemesi](oynanis-v7.webp) · [Salon](android-77.md) · [Patates tezgâhı](android-76.md) · [Tost malzemeleri](android-75.md)

## Kontroller

- Android uygulama kimliği `com.tostiskelesi.oyun`, sürüm kodu 22, hedef API 36, en düşük API 26. APK v2 ve v3 imzaları ile AAB imzası doğrulandı. Derleyici mevcut Android kodunda eski bir API kullanıldığını bildirdi.
- [Paket denetimi](../tests/package.ps1) Android paketlerinin her birinde 43, web paketinde 45 dosyayı ve 9 ses kaydını doğruladı.
- [Gösterge testi](../tests/cooking-display.cjs) üst ve alt renkleri, art arda dokunmaları, ibreyi, yanık uyarısını ve boş gözleri kontrol etti. 18 oyun kuralı testi geçti. 20 günlük denemede 113 sipariş tamamlandı.
- Chrome dokunma simülasyonunda 568×320, 640×360, 844×390, 915×412 ve 1024×768 ekranlarında ilk sipariş tamamlandı. Fiziksel cihaz testi ve Play Console’a yükleme yapılmadı. [Cihaz testi](../tests/device.ps1) · [Yayın kontrolü](yayin.md)

## SHA-256

| Dosya | Özet |
| --- | --- |
| APK | `1CD7648A384B1230E832F95CC864034C822102EF4FECC3B6B8EC569AE51BCA14` |
| AAB | `8C6919A0E003BEA243360C9808DE0A534926F3C2015C6B034C655FA3E3F3B44E` |
| Web ZIP | `DC98044B71D2228122A7FCA2819E6C464F93D7AB4146F8C9DDBBE2977D2C8F17` |
