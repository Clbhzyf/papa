# Tost İskelesi 7.14

Telefon tekrar bağlandığında 7.14 kuruldu ve ölçüldü. [Güncel paketler ve iki sürümün telefon karşılaştırması](android-715.md).

## Performans

**Sabit 60 FPS doğrulanmadı.** Bu sayfadaki ilk testler sırasında USB bağlantısı kesildi. Aşağıdaki telefon tablosu ara sürüme ait. 7.14’ün kurulumundan sonraki ölçümler [7.15 raporunda](android-715.md).

- Izgaraya tost bırakırken, çevirirken veya tahtaya alırken yalnızca ilgili gözü ve değişen araçları yeniliyoruz. Buhar hareketi üç ayrı çizim katmanında çalışıyor. Isı ve erime efektleri değiştiğinde tüm malzemelerin stili yeniden hesaplanmıyor.
- Fritözde bir sepeti tabağa aktarırken diğer sepetin ve tabaktaki tostun çizimleri korunuyor. İlerleme çubuklarını tarayıcı akıcı biçimde hareket ettiriyor. Sepet kaldırılınca gösterge pişirme saatinin gösterdiği değerde duruyor. Yağa dönünce oradan devam ediyor.
- Android’de sağdaki fiş taşınırken çizilmiş kâğıt parmağı takip ediyor. Küçük fiş raydan çıkarılırken veya fişin açılış animasyonu sürerken ayrı bir kâğıt kullanılıyor. İşaretli bırakma alanı yalnızca hedef değiştiğinde güncelleniyor.

## Bilgisayarda 7.13 ve 7.14

[Karşılaştırma betiği](../tests/station-perf.cjs) Chrome’da 730 × 360 CSS pikseli, 3× ekran ölçeği ve üç kat yavaşlatılmış ana iş parçacığıyla çalıştırıldı. Her iki sürümde de eski WebView için kullanılan kod ve stil kuralları etkinleştirildi. Her sürüm için iki koşunun sonuçları kullanıldı. Bilgisayarın ekran yenileme hızı ve grafik işlemcisi telefondan farklı.

| Sahne | Ana iş parçacığındaki toplam iş süresi, ms | Yerleşim hesabı sayısı | 33,5 ms’yi aşan kare sayısı | En uzun kare, ms |
| --- | ---: | ---: | ---: | ---: |
| Hazırlığa giriş ve ekmek | 605 → 486,5 | 4 → 4 | 2/2 → 2/2 | 133/125 → 134/117 |
| Katmanlar ve ızgaraya koyma | 1276,5 → 1248 | 106,5 → 67 | 9/8 → 9/9 | 108/133 → 92/108 |
| Üç çevirme ve kesme | 1213,5 → 921 | 187 → 8 | 4/4 → 2/2 | 133/125 → 125/160 |
| Çift sepet ve tabağa alma | 1566 → 1416 | 15 → 12 | 2/2 → 1/1 | 75/83 → 92/92 |
| Fiş sürükleme | 2839,5 → 2683,5 | 3 → 2 | 1/1 → 0/0 | 50/58 → 33/33 |
| Mutfağa ilk dönüş | 382 → 423,5 | 1 → 1 | 0/1 → 1/0 | 33/42 → 42/33 |
| Tekrarlı mutfak geçişleri | 1123 → 1232,5 | 0 → 0 | 0/0 → 0/0 | 33/33 → 33/33 |
| Salon dahil geçişler | 2027,5 → 2105,5 | 7 → 7 | 4/3 → 2/4 | 75/58 → 75/67 |

Oklar 7.13’ten 7.14’e değişimi gösterir. İlk iki sütundaki ölçümler iki koşunun ortalamasıdır. Son iki sütunda birinci ve ikinci koşu eğik çizgiyle ayrılmıştır. İş süresi, Chrome’un `TaskDuration` sayacının sahne boyunca artışıdır. Kare aralıkları `requestAnimationFrame` çağrılarından alındı. Fiş 4,3 saniye sürüklendi. Izgarada üç çevirme ve bir kesme yapıldı. Fritözde iki sepet dolduruldu, bir sepet kaldırıldı, indirildi ve tabağa alındı.

Ana iş parçacığındaki süre ızgarada yaklaşık %24, çift sepette %10, fiş sürüklemede %5,5 azaldı. Uzun kareler seyrekleşti ancak ızgarada 160 ms, fritözde 92 ms süren kareler de görüldü. Tekrarlı mutfak geçişlerinde her iki sürümde de en uzun kare 33 ms oldu. Bu geçişlerde toplam iş süresi yaklaşık %10 arttı. Salon dahil geçişlerin ortalaması 110,4 FPS’den 109,9 FPS’ye, hazırlığa giriş ortalaması 111,35 FPS’den 112,65 FPS’ye değişti. Bu kısa ölçümler diğer istasyonlarda performansın her cihazda korunacağını göstermeye yetmiyor.

## Huawei P20 Lite’ta ara sürüm

Android 9, WebView 101 ve 60 Hz ekran kullanıldı. [Ölçüm betiği](../tests/frames.ps1) oyun kaydını etkilemeyen ayrı bir test uygulamasında çalıştı. [Oyun akışı](../tests/frames.js) her sahnede 500 ms bekleyip yaklaşık 4,3 saniye ölçüm yaptı. Geçişler 5,2 saniye sürdü. Bu tablodaki 7.13 sonuçları bu çalışmanın başında yeniden ölçüldü. [Önceki ölçüm](android-713.md) ayrı bir oturuma ait.

| Sahne | 7.13 sayfa FPS | Ara sürüm sayfa FPS | 7.13 Android FPS | Ara sürüm Android FPS | Ara sürümde en uzun sayfa aralığı |
| --- | ---: | ---: | ---: | ---: | ---: |
| Salon | 57,2 | 57,4 | 57,1 | 57,4 | 167 ms |
| Sipariş alma | 56,7 | 56,7 | 57,2 | 57,2 | 167 ms |
| Hazırlık | 57,8 | 57,3 | 57,8 | 57,1 | 117 ms |
| Peynir sürükleme | 57,5 | 57,0 | 57,2 | 56,3 | 150 ms |
| Izgara | 56,3 | 55,1 | 56,5 | 55,8 | 200 ms |
| Çift sepet | 49,9 | 48,3 | 53,6 | 52,5 | 483 ms |
| Fiş sürükleme | 47,2 | 46,3 | 50,4 | 53,9 | 200 ms |
| Hızlı geçişler | 55,9 | 54,8 | 55,9 | 54,9 | 217 ms |

Sayfa FPS değeri tarayıcıdaki `requestAnimationFrame` çağrılarından, Android FPS değeri pencerenin kare zamanlarından hesaplandı. Fiş sürüklerken pencere ölçümü iyileşti. Izgarada ve çift sepette her iki ölçüm de geriledi. Çift sepette en uzun aralık 384 ms’den 483 ms’ye çıktı. Ölçümden sonra çubuk animasyonları, kızarma efektleri, çizim katmanları ve fiş hedeflerinin kontrolü değişti. Telefonda bu değişikliklerin etkisi henüz bilinmiyor.

## Kontroller

- 18 oyun kuralı testi ve 18 tarayıcı test betiği geçti. [Dokunmatik ekran testi](../tests/mobile-gpu.cjs) birinci sepetin durup devam etmesini, ikinci sepetin işlem boyunca korunmasını, fişin tutulduğu noktayı, hareket hâlindeki fişi yeniden yakalamayı ve sürükleme iptalini denetler. [Oynanış testi](../tests/tour.cjs) beş yatay ekran boyutunda tam sipariş sürecini sınar. [Uzun oyun testi](../tests/tour-days.cjs) 20 gün sürer.
- 2190 × 1080 çözünürlükte aynı oyun durumundaki ızgara, fritöz ve servis görüntüleri karşılaştırıldı. Ölçek, çizimler, malzeme sayısı ve oyundaki hareket süreleri korundu. Sabit kareler karşılaştırılırken hareketler test tarayıcısında durduruldu. Küçük piksel farkları vardı.
- Web güncellemesi etkinleşmeden hemen önce yapılan çevrimdışı açılışta eski kod bir kez yüklendi. Yeni önbelleği yöneten tarayıcı hizmeti etkinleştikten sonra yapılan üç denemede 7.14 çevrimdışı açıldı. Kayıtlı para, ızgaradaki tost, kaldırılmış sepet ve yağdaki ikinci sepet korundu.
- Sürüm kodu 28, hedef SDK 36. [Paket denetimi](../tests/package.ps1) Android çıktılarının her birinde 44 oyun dosyasını, web paketinde 46 dosyayı ve dokuz ses örneğini doğruladı. Test APK’sı v2 ve v3 imza kontrollerini geçti. AAB’nin imzası ve paket yapısı doğrulandı. Her iki paketin imza sertifikaları 7.13 ile eşleşiyor. Mağazaya gönderim yapılmadı.

| Paket | SHA-256 |
| --- | --- |
| APK | `CCED1A418258E3101E54C0925ABDB1F1124B962952A7DF5122DEE51019318621` |
| AAB | `C2FB95B18CC66BA0368E30C284159334B40EBD2AB141DFCD60F29457053217D5` |
| Web ZIP | `043920FA1922BD26937AFA930363966F1D68B6071CA2D928E68F502A156E6253` |
