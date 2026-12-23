# Tost İskelesi 7.7

Bu sayfada 7.7 sürümünde yenilenen salon ve o sürümün test sonuçları yer alır. [Güncel paketler](android-715.md).

## Sipariş salonu

[Salonda](salon-v7.jpg) yeni bir iskele manzarası var. Vapur ve martılar yavaşça ilerler. Cihazda hareket azaltma etkinse manzara sabit kalır. [Sipariş alırken](siparis-v7.jpg) ve [teslimde](servis-v7.jpg) arka plan yumuşar. [Yeni çizim](../assets/salon.svg) yerel dosyadan yüklenir. [Oynanış önizlemesi](oynanis-v7.webp) ilk siparişin tüm adımlarını gösterir.

[Tost malzemelerinin](android-75.md) ve [soslarla garnitürlerin](android-76.md) açılış günleri değişmedi. Kayıtlar ve teras seçeneği korunur.

## Kontroller

- Android uygulama kimliği `com.tostiskelesi.oyun`, sürüm kodu 21, hedef API 36, en düşük API 26. APK v2 ve v3 imzaları ve AAB imzası doğrulandı. Derleyici, mevcut Android kodunda eski bir API kullanıldığını bildirdi.
- [Paket testi](../tests/package.ps1) Android paketlerinin her birinde 43, web paketinde 45 dosyayı ve 9 ses kaydını doğruladı.
- [Salon testi](../tests/salon.cjs) çevrimdışı açılışı ve teras geçişini kontrol etti. [Dokunma simülasyonunda](../tests/tour.cjs) 568×320, 640×360, 844×390, 915×412 ve 1024×768 ekranlarında ilk sipariş tamamlandı. 20 günlük otomatik oyun testinde 113 sipariş tamamlandı. 16 oyun kuralı testi geçti.
- Fiziksel cihaz testi ve Play Console’a yükleme yapılmadı. [Cihaz testi](../tests/device.ps1) · [Ses kaynakları](android-71.md) · [Yayın kontrolü](yayin.md)

## SHA-256

| Dosya | Özet |
| --- | --- |
| APK | `DBDF58FC6D22D2466EB2186294C04C139B2A6ED076484D662C8F1F5E1C0ADF99` |
| AAB | `14EC73FCF92C2DEB7D66F113F9D6E4B3A69B137EBC9F1928502B872D19714375` |
| Web ZIP | `399D26E87E420E0CFED24B767C984533FEED84EDC40ABAD929350D02DE33C323` |
