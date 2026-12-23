# Tost İskelesi 7.15

Bu ölçümler 7.15 sürümüne aittir. [Güncel paketler ve testler](android-716.md).

## Huawei P20 Lite ölçümleri

**60 FPS her sahnede sabit kalmadı.** Son testte dört tostun piştiği sahne 59,6 FPS’ye ulaştı. Dört tostu art arda çevirirken en uzun kare aralığı 284 ms’den 34 ms’ye indi. En ağır sahnede dört tost ve iki sepetle fiş sürüklerken oyun 37,1 FPS’de kaldı. Telefonun daha sıcak olduğu önceki testte dört tost pişerken 39,5 FPS ölçüldü.

| Sahne | 7.14 FPS | 7.15 son FPS | 7.15 sıcak FPS | Son Android FPS | Son p95, ms | Son en uzun, ms |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Salon | 56,7 | 56,5 | 57,2 | 56,7 | 17 | 183 |
| Sipariş | 56,9 | 56,7 | 57,2 | 57,6 | 17 | 150 |
| Hazırlık | 57,8 | 57,1 | 58,0 | 57,1 | 17 | 117 |
| Peynir sürükleme | 57,5 | 57,5 | 56,8 | 57,0 | 17 | 133 |
| Tek tost | 56,3 | 58,8 | 59,0 | 58,8 | 17 | 50 |
| Çift sepet | 58,6 | 58,5 | 57,8 | 58,8 | 17 | 67 |
| Fiş sürükleme | 56,3 | 56,8 | 55,4 | 59,3 | 17 | 34 |
| Hızlı geçişler | 58,2 | 58,2 | 57,8 | 58,2 | 17 | 50 |
| Dört tost | 39,5 | 59,6 | 39,5 | 59,6 | 17 | 17 |
| Dört tostu çevirme | 24,1 | 54,0 | 39,1 | 55,3 | 34 | 34 |
| Dört tost varken sepetleri kaldırıp indirme | 31,3 | 43,7 | 39,2 | 54,9 | 34 | 133 |
| Dört tost ve iki sepetle fiş sürükleme | 32,2 | 37,1 | 35,7 | 59,3 | 34 | 34 |
| Dolu mutfakta hızlı geçişler | — | 45,7 | 42,5 | 56,5 | 34 | 84 |

İlk üç FPS sütunu sayfanın `requestAnimationFrame` çağrılarını ölçüyor. Android sütunu telefonun uygulama penceresinde ürettiği karelerden hesaplandı. Örneğin dolu mutfakta fiş sürüklerken Android saniyede 59,3 kare ölçse de sayfa saniyede 37,1 defa güncellendi. Son iki sütun 7.15’in son testindeki sayfa kare aralıklarının yüzde 95’lik değerini ve en uzun aralığı gösteriyor.

- Aynı Huawei ANE-AL00, Android 9, WebView 101, 60 Hz. Ekran 2280 × 1080, oyun alanı 2190 × 1080 piksel, ölçek 3. Son 7.15 koşusu başlarken pil sıcaklığı 35 °C, önceki 7.15 koşusunda yaklaşık 39 °C idi. Tek cihazdaki kısa örnekler ısı, sistem yükü ve önbellek durumundan etkilenebilir.
- [7.14](android-714.md) için ilk tam yük testi, 7.15 için son tam yük testi ve daha sıcak cihazdaki önceki koşu kullanıldı. Dolu mutfakta geçiş ölçümünü ilk karşılaştırmadan sonra ekledik. Hızlı geçişler aynı ortalamada kaldı. Son testte hazırlık 0,7 FPS, salon ve sipariş 0,2 FPS, çift sepet 0,1 FPS daha düşük çıktı. Diğer sahnelerde her koşulda kayıp olmadığını söylemek için daha uzun test gerekir.
- [Android testi](../tests/frames.ps1) ayrı bir uygulama kurup işlem sonunda kaldırıyor. [Ölçüm akışı](../tests/frames.js) her sahnede 500 ms bekliyor. Normal ölçüm 4,3 saniye, sekiz çevirme 6,1 saniye, sepetleri sekiz kez kaldırıp indirme 5,8 saniye ve her hızlı geçiş dizisi 5,2 saniye sürüyor. İlk yüklemenin tamamı bu tablodaki ölçümlere dahil değil. [Son testin kare kayıtları](kareler-715.txt).

## Yapılan değişiklikler

- Tost ızgaraya geçtiğinde hazırlık ekranının fişi ve araçları korunuyor. Ekmek rafı yenileniyor. Tostu ızgaraya koymadan geri dönersen kapatılmış sandviç yerinde duruyor.
- Çevirme sırasında tostun görünen yüzü değişiyor. Alt katmanlar ve kadran yerinde kalıyor. Eski WebView sürümlerinde alt katmanların gölgesi, üst ekmek ve eriyen peynir ayrı çiziliyor. Kadran ibresi, pişirme hesabıyla aynı dönüm noktalarını kullanarak iki oyun güncellemesi arasında hareket ediyor.
- Sepeti kaldırıp indirirken aynı patates görseli, tel sepet ve ilerleme çubuğu kullanılıyor. Sepet yukarıdayken kabarcıklar görünmüyor ve pişme duruyor.
- Çözünürlük, malzeme çizimleri ve animasyon süreleri korundu. Sabit kare karşılaştırmasında ızgaradaki gölge ve kenarlarda küçük piksel farkları görüldü.

## Doğrulama

7.14’ten 7.15’e güncellemede oyun verileri silinmedi. Mevcut kayıt telefonda yatay mola ekranında açıldı. Kurulu APK’nın SHA-256 değeri aşağıdaki dosyayla eşleşti. Ölçülen uygulama ile paketteki 44 oyun dosyasını karşılaştırdık. Test uygulamasında yalnızca ölçüm için eklenen betik ayrıldı.

18 oyun kuralı testi, 18 Chrome test betiği, beş yatay boyuttaki sipariş akışı ve 20 günde 113 sipariş denemesi geçti. Kadran değişikliğinden sonra oyun kurallarını, dokunmayı, pişirmeyi ve istasyonları tekrar sınadık. Web güncellemesi etkinleşmeden yeniden yüklemek önceki sürümü açabildi. Yeni hizmet çalışanı etkinleştiğinde çevrimdışı açılışta kasa, ızgara ve iki sepetin durumu korundu.

Sürüm kodu 29, hedef SDK 36. APK v2 ve v3 imza testlerinden, AAB imza ve yapı doğrulamasından geçti. [Paket testi](../tests/package.ps1) her Android paketinde 44 oyun dosyasını, web paketinde 46 dosyayı ve dokuz ses örneğini doğruladı. İmzalar önceki sürümle uyumlu. Mağazaya yükleme yapılmadı.

| Paket | SHA-256 |
| --- | --- |
| APK | `F878AB74DF835E0F8B030EF78984A04D691DE1A05CF6D27A099E4E6E6057F9B1` |
| AAB | `47445E13120F0593FDE81FBF100BFFA5495655650233D07D232862ED11DBC173` |
| Web ZIP | `AB1667409A1F513279A186F58DEFD4D551A87323D595239C1D70AA88FE1E7509` |
