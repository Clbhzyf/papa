# Tost İskelesi 7.6

Bu sayfa 7.6 sürümünde eklenen sos ve garnitürlerin takvimini ve o sürümün test sonuçlarını içerir. [Güncel paketler](android-715.md).

## Patates tezgâhı

[İlk gün](soslar-1-v7.6.jpg) ranch, ketçap, mayonez, barbekü, rende çedar ve çıtır sucuk kullanabilirsin. Altı boş göz sonraki günlerde dolar. Şişeler üst iki sırada, kepçeler alt iki sırada durur. Yeni ürünler açıldığında diğerlerinin yeri değişmez.

| Gün | Yeni ürün | Uygulama |
| --- | --- | --- |
| 2 | Çedar sos | Şişe |
| 4 | Jalapeño | Kepçe |
| 7 | Beyaz peynir | Kepçe |
| 10 | Acı sos | Şişe |
| 14 | Çıtır soğan | Kepçe |
| 18 | Zeytin halkaları | Kepçe |

[Gün kartında](yeni-sos-v7.6.jpg) o gün açılan tost ve patates ürünleri birlikte görünür. Günün ilk müşterisi yeni ürünleri ister. [Tost malzemelerinin takvimi](android-75.md#tezgâhın-gelişimi) aynı kaldı. Eski bir kaydı açtığında o güne kadarki soslar ve garnitürler otomatik gelir. Alınmış siparişler korunur.

[Tezgâhtan](soslar-18-v7.6.jpg) istediğin şişeyi veya kepçeyi patatesin üstüne sürükle ve [yüzeye yay](jalapeno-v7.6.jpg). Başka bir ürün seçip uygularsan önceki silinir. Teslimde patatesin türü, pişme derecesi, seçtiğin ürün ve dağılımı puana yansır.

## Doğrulama

- Android uygulama kimliği `com.tostiskelesi.oyun`, sürüm kodu 20, hedef API 36, en düşük API 26. APK v2 ve v3 imzaları ile AAB imzası doğrulandı. Derleyici, Android uygulamasının eski bir API kullandığını bildirdi.
- [Paket denetimi](../tests/package.ps1) Android paketlerinin her birinde 43, web paketinde 45 dosyayı ve 9 ses kaydını doğruladı.
- [Dokunma testi](../tests/sides.cjs) Chrome’da 568×320, 640×360, 844×390, 915×412 ve 1024×768 boyutlarında yeni gözlerin kullanılabildiğini kontrol etti. Altı yeni ürünü 844×390 boyutunda sürükleyerek uyguladı. [20 günlük denemede](../tests/tour-days.cjs) 113 sipariş tamamlandı. 16 oyun kuralı testi geçti.
- Fiziksel cihaz testi ve Play Console’a yükleme yapılmadı. [Cihaz testi](../tests/device.ps1) · [Ses kaynakları](android-71.md) · [Yayın kontrolü](yayin.md)

## SHA-256

| Dosya | Özet |
| --- | --- |
| APK | `E2B80D7B42335F5B30B64F0DDA2B170F5D83F06B0BDBDFBEC07329B68CAA846E` |
| AAB | `1E02FEA40992571C84E50155B45FB0E17E750A8BF72BCE4F74C21FAB7E025294` |
| Web ZIP | `4D9B1F3431B1ACDB15BD7C62DEBEBCFBD26189BD883534643598F58ED0BA1DC5` |
