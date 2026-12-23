# Tost İskelesi 7.10

Bu sayfada 7.10 sürümünün kayıtları yer alır. [Güncel paketler](android-715.md).

## Fişi sağdaki pime asma

[Fişin hareketini izle](fis-v7.10.webp)

1. [Üst raydaki fişi](fis-ray-v7.9.jpg) tutup sağ üstteki metal pime sürükle. Fişin etrafında sarı çizgi belirdiğinde bırak. [Büyük fiş](fis-pim-v7.9.jpg) açılır ve önceki fiş raya döner.
2. Küçük fişe dokunduğunda, tıkladığında veya fareyi üzerinde tuttuğunda boyutu ve seçili müşteri aynı kalır. Fişi rayda taşıyabilirsin. Pimin altına veya açık fişin ortasına bırakırsan fiş geri döner.
3. Servis için seçili fişi yeşil tutucuya sürükle. Seçili fiş üst raydaysa onu doğrudan tutucuya taşıyabilirsin.

## Doğrulama

- [Fiş testi](../tests/tickets.cjs) Chrome’da 568×320, 640×360, 844×390, 915×412 ve 1024×768 boyutlarında dokunmayı, tıklamayı ve pime sürüklemeyi doğruladı. İptal, kayıt yükleme ve doğru müşteriye servis senaryoları da geçti.
- [Tost seçimi](../tests/toast-choice.cjs), [gün ilerlemesi](../tests/tour-days.cjs), [kapı zili](../tests/doorbell.cjs) ve [18 oyun testi](../tests/game.test.cjs) geçti.
- Android sürüm kodu 24, hedef SDK 36. APK test imzası ve AAB yükleme imzası doğrulandı. [Paket testi](../tests/package.ps1) Android paketlerinin her birinde 43 oyun dosyasını, web paketinde 45 dosyayı ve 9 ses örneğini doğruladı.
- Bu sürüm fiziksel telefonda denenmedi ve mağazaya yüklenmedi.

## SHA-256

| Paket | Özet |
| --- | --- |
| APK | `378FDFEC5014B3F425CCEB60C4273E9DAD204E2E213F1683472682B7471B65CC` |
| AAB | `ECC1D9248550B6201BCD93DEFB562C378F01ED34FD8267AA2BC0883626BC7AEF` |
| Web ZIP | `C9BCEE419CC28DA86E87575C8598D9C577ADAB7EC849B66F62582F7240E5312C` |
