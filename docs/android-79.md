# Tost İskelesi 7.9

Bu sayfada 7.9 sürümünün kayıtları yer alır. [Güncel paketler](android-715.md).

## Sipariş fişi nasıl kullanılır?

[Fişin hareketini izle](fis-v7.9.webp)

1. [Sağdaki fişin](fis-pim-v7.9.jpg) herhangi bir yerinden tutup üst raya taşı. Fiş küçülür ve [raya asılır](fis-ray-v7.9.jpg).
2. Küçük fişi sağa sola sürükleyerek sırasını değiştir. [Dört siparişi](fis-dort-v7.9.jpg) aynı anda asabilirsin. Sarı çerçeve, üzerinde çalıştığın siparişi gösterir.
3. Bir fişi büyütmek için sağdaki pime bırak. 7.9 sürümündeki dokunma kısayolu 7.10 sürümünde kaldırıldı. Açık olan diğer fiş raya döner. Fişi tezgâha bırakırsan eski konumuna gider.
4. Servis için seçili siparişin fişini patates istasyonundaki yeşil alana sürükle. Farklı müşteriye geçmek için önce o müşterinin fişini aç.

Üst bölümde sipariş numarası ile patates ve sos ya da garnitür simgeleri yer alır. Altta ekmek ve peynir, üstlerinde sırayla katmanlar bulunur. En alttaki renkli şerit ve kadran pişirme derecesini gösterir. Fişi taşımak siparişi, hazırlanmış malzemeleri veya pişme durumunu değiştirmez. Konumu oyunla birlikte kaydedilir.

[Izgara](android-78.md) · [Salon](android-77.md) · [Patates tezgâhı](android-76.md) · [Tost malzemeleri](android-75.md)

## Kontroller

- Android uygulama kimliği `com.tostiskelesi.oyun`, sürüm kodu 23, hedef API 36, en düşük API 26. APK v2 ve v3 imzaları ile AAB imzası doğrulandı. Derleyici mevcut Android kodunda eski bir API kullanıldığını bildirdi.
- [Paket denetimi](../tests/package.ps1) Android paketlerinin her birinde 43, web paketinde 45 dosyayı ve 9 ses kaydını doğruladı. Referans video dağıtım paketlerine eklenmedi.
- [Fiş testi](../tests/tickets.cjs) sürükleme, rayda sıralama, pime geri asma, yarıda kesilen hareket, kayıt yükleme ve doğru müşteriye teslimi sınadı. Dört fişin üstteki düğmelerle çakışmadığı 568×320, 640×360, 844×390, 915×412 ve 1024×768 boyutlarında kontrol edildi.
- Chrome dokunma simülasyonunda ilk sipariş beş boyutta tamamlandı. 20 günlük oyun denemesinde 113 sipariş teslim edildi. Fiziksel cihaz testi ve Play Console’a yükleme yapılmadı. [Cihaz testi](../tests/device.ps1) · [Yayın kontrolü](yayin.md)

## SHA-256

| Dosya | Özet |
| --- | --- |
| APK | `3365505D3ABCFD13323906D41C57A6D08DE35B6D078F27BC0384EFFAF3A779DE` |
| AAB | `5652FBA72E827557CDECE62ACBFE41B02C7DAFAC09AEE465595256DAAB4A823E` |
| Web ZIP | `829A0171B9DFED77E4C69B4FB96433A3E92CAB84AC8A45AD561EC79870E2D858` |
