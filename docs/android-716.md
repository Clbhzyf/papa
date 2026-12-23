# Tost İskelesi 7.16

[Android test APK’sı](../Tost-Iskelesi-v7.16.apk) · [İmzalı Play AAB’si](../Tost-Iskelesi-v7.16.aab) · [Web](../Tost-Iskelesi-v7.16-web.zip) · [Windows x64](../Tost-Iskelesi-v7.16-Windows-x64.zip)

## İlk açılış

[Şef düzenleme ekranında](sef-v7.16.png) yalnızca ad ve görünüm seçenekleri var. Pişirme süresi ilk oyunda normaldir. Süre ayarına mola menüsünden ulaşabilirsin. İlk açılış ve moladan süre değiştirme 568 × 320, 844 × 390 ve 1280 × 720 boyutlarında sınandı.

## Ekmeği kapatma

Sağ dilimi sola taşırken ekmek 180° döner ve peynirli yüz alta gelir. Dilimi geri çektiğinde hareket tersine döner. Sol dilimin dışında bırakırsan malzemeler olduğu yerde kalır. Hareketi azaltma ayarı açıksa ekmek ara dönüş olmadan yüz değiştirir.

![Hazırlık istasyonunda sağ dilimin dönüşü](ekmek-cevirme-v7.16.webp)

[Izgara](dort-tost-v7.16.jpg), kesme tahtası, tabak ve [tost seçimi](tost-secimi-v7.16.jpg) üzerindeki harfler kaldırıldı. Malzeme görselleri ve seçili tostun çerçevesi korundu. Sipariş numaraları ve müşteri seçimi değişmedi.

## Doğrulama

- [Dönüş testi](../tests/fold.cjs) 844 × 390, 730 × 360, 1280 × 720 ve 568 × 320 boyutlarında geçti. Dokunma, fare, iptal, geri çekme, eski WebView çizim yolu ve azaltılmış hareket ayarı sınandı.
- 18 oyun kuralı testi ve beş boyutta siparişten servise kadar dokunmatik akış geçti. Tek fişle dört tost pişirme ve iki müşteriye ters sırayla servis denemeleri üç boyutta geçti.
- Temiz klasöre açılan Windows paketinde 73 dosya ve uygulama arşivinde 50 dosya doğrulandı. Dört tost ve iki sepetli Windows testinde ilk servis 100 puan aldı. Oyunu yeniden açınca üç tost, 55 ₺ ve 100 XP korundu. Testte pişirme saati kontrollü ilerletildi ve ses çıkışı kapatıldı.
- Android sürüm kodu 31. APK v2 ve v3 imzaları ve AAB yapısı doğrulandı. İki paketin de imza sertifikaları kendi 7.15 karşılıklarıyla eşleşiyor. [Paket testi](../tests/package.ps1) Android paketlerinde 44’er, web paketinde 46 oyun dosyasını doğruladı. Dokuz sesin özeti eşleşti.
- Fiziksel telefon bağlı olmadığından 7.16 cihazda ölçülmedi. [Önceki performans ölçümleri](android-715.md) 7.15 sürümüne aittir. Mağazaya yükleme yapılmadı.

| Paket | SHA-256 |
| --- | --- |
| APK | `9836437340B7F0A36FBA58664241E3D93839EDDBB7E2A676B020ACAAE3756CD4` |
| AAB | `4E6D37E924C4030561755DC84EEB71368EEE2D186D914C4562BE483A92B211CA` |
| Web ZIP | `559ADE65C21AC0A461F906ECD32B90DDCD6C6FA478F1C89A035B2FC276CD351A` |
| Windows ZIP | `701460DB3DDA1154A44730D1DEECDDD07545A98C21CB5C6CEDBE824C820FCEED` |
