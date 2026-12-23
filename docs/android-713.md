# Tost İskelesi 7.13

Bu sayfada 7.13 sürümünün kayıtları yer alır. [Güncel paketler](android-715.md).

## Huawei P20 Lite performans testi

Android 9, WebView 101, 60 Hz. Ekran 2280 × 1080 piksel. Oyunda çentik dışında kalan 2190 × 1080 pikselin tamamı kullanıldı. Ekran ölçeği 3 ve oyun alanı 730 × 360 CSS pikseli olarak korundu.

| Sahne | [7.12 son test](android-712.md) FPS | 7.13 FPS | Android penceresi FPS | 7.13 karelerin %95’i | 7.13 en uzun kare |
| --- | ---: | ---: | ---: | ---: | ---: |
| Salon | 57,4 | 56,7 | 56,7 | 17 ms | 151 ms |
| Sipariş alma | 55,5 | 56,5 | 57,9 | 17 ms | 133 ms |
| Hazırlık | 52,7 | 57,8 | 57,8 | 17 ms | 117 ms |
| Peynir sürükleme | 57,7 | 57,7 | 57,2 | 17 ms | 117 ms |
| Izgara | 59,0 | 54,4 | 54,9 | 17 ms | 217 ms |
| Çift sepet | 56,5 | 50,4 | 52,7 | 33 ms | 450 ms |
| Fiş taşıma | 52,1 | 46,9 | 51,3 | 34 ms | 233 ms |
| Hızlı mutfak geçişleri | 40,7 | 55,7 | 55,7 | 17 ms | 183 ms |

Sabit 60 FPS sağlanamadı. Her iki sürümün FPS sütunları sayfadaki görüntü yenileme çağrılarının ortalamasını verir. Son iki sütun aynı çağrıların aralıklarını gösterir. Android penceresi sütunu telefondaki pencere karelerinin ayrı ölçümüdür. Kısa süreli takılmalar ortalama FPS’de zor görülebildiği için en uzun kareyi de ekledik.

Hızlı geçişlerde kare aralığının yüzde 95’lik değeri 67 ms’den 17 ms’ye indi. En uzun aralık 317 ms’den 183 ms’ye, hazırlıkta ise 333 ms’den 117 ms’ye düştü. Bu testte ilk iki geçişte 67 ve 183 ms’lik beklemeler kaldı. Sonraki altı geçişte 50 ms’nin üzerinde aralık kaydedilmedi.

Izgara, çift sepet ve fiş taşıma ortalamaları 7.12’nin son ölçümüne göre daha düşük. En büyük gecikme çift sepet sahnesinde 450 ms oldu. Hazırlık ve hızlı geçişlerdeki iyileşmeyi önceliklendirdik. Başka bir denemede eski istasyonları bellekten çıkarmak çift sepeti hızlandırdı, ancak hızlı geçişlerde 483 ms’ye varan takılmalar getirdi. Bu yöntemi pakete almadık.

## Test koşulları

- [Android ölçüm betiği](../tests/frames.ps1) ayrı bir test uygulaması kurar. Deneme sonunda bu uygulamayı kaldırır. Oyuncunun kaydına erişmez.
- [Ölçüm akışı](../tests/frames.js) sahne başında 500 ms bekler, ardından yaklaşık 4,3 saniye ölçer. Son bölümde 5,2 saniye boyunca yaklaşık 670 ms arayla hazırlık, ızgara ve patates arasında sekiz geçiş yapar. İlk yükleme ve bu yarım saniyelik süre ortalamaya girmez. Hızlı geçişler bölümünde geçişlerin kendisi ölçüme dahildir.
- Tabloda son oyun koduyla alınan ölçüm yer alıyor. Deneme sürümlerindeki en yüksek değerler seçilmedi. Isınma ve arka plan yükü sonuçları etkileyebilir. Bu sonuçlar tek telefondaki kısa oturumu kapsar.
- [Tarayıcı karşılaştırması](../tests/station-perf.cjs) aynı çözünürlükte ilk girişi, sandviç hazırlamayı, üç mutfak arasında dönüşleri ve salon dahil geçişleri ayrı ayrı ölçer. Bilgisayarın ekran yenileme hızı ve işlemcisi telefondan farklıdır.

## Neler değişti

- Android'de istasyonların görüntüleri ayrı tutuluyor. Sipariş veya yemek durumu değişince değişmeden kalan ekranlar yeniden kullanılabiliyor. Yeni müşteri geldiğinde salon güncelleniyor. Pişme ve müşteri sabrı geçen gerçek zamana göre ilerliyor.
- Aynı rafta bir malzeme eklendiğinde, taşındığında veya geri alındığında yalnızca ilgili katman değişiyor. Pişirme sepetlerinden birini kaldırmak veya indirmek diğer sepeti yeniden oluşturmuyor.
- Öğretici elin hareketi, tarif fişi ve pişme çubukları ayrı güncelleniyor. Tostun üst kabuğu aynı vektör çizimini ve sürekli değişen kızarma yoğunluğunu koruyor. Çözünürlük, malzeme sayısı ve animasyon adımları azaltılmadı.

## Doğrulama

[Dokunma ve istasyon testleri](../tests/mobile-gpu.cjs), [ekran yönü ve duraklatma](../tests/landscape.cjs), [fiş hareketleri](../tests/tickets.cjs), [malzeme hareketleri](../tests/motion.cjs), [beş yatay ekran boyutu](../tests/tour.cjs), 18 oyun kuralı testi ve [20 günlük akış](../tests/tour-days.cjs) geçti.

Telefonda ölçülen oyun kodu ile paketlenen 44 kaynak dosyası karşılaştırıldı. Ölçüm betiği test uygulamasında dosyanın sonuna eklenmişti. Test uygulaması kaldırıldı. Mevcut oyun 7.13 APK’sıyla güncellendi. Telefonun yatayda uygulamayı açtığı, sürüm kodunun 27 olduğu ve kurulu APK’nın SHA-256 değerinin aşağıdaki paketle eşleştiği doğrulandı.

Sürüm kodu 27, hedef SDK 36. Android paketlerinde 44 oyun dosyası, web paketinde 46 dosya ve dokuz ses örneği doğrulandı. AAB yükleme anahtarıyla imzalandı. Mağazaya gönderilmedi.

| Paket | SHA-256 |
| --- | --- |
| APK | `2F24C686C72335239ECB9351B1E937FFD87F2E3E454B9197B998D41B224EF382` |
| AAB | `F6809AFDC406A36549F119EC572B610DEF9F51BA84C922F1259EC56FC128D541` |
| Web ZIP | `5D3E539125F198EBF676C82CA710C1D05587ABF6E4CCA1ABCC3C183F3B2424DC` |
