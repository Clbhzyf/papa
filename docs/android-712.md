# Tost İskelesi 7.12

Bu sayfada 7.12 sürümünün kayıtları yer alır. [Güncel paketler](android-715.md).

## Huawei P20 Lite performans testi

Aynı telefonda Android 9, Chrome WebView 101, Mali-T830 ve 60 Hz ekranla ölçüldü. Telefonun çözünürlüğü 2280 × 1080 piksel. Oyunun çentik dışındaki 2190 × 1080 piksellik alanı korundu.

Tablo, oyun sayfasındaki `requestAnimationFrame` çağrıları arasından hesaplanan saniye başına ortalama kare sayısını gösterir. Son sütun ikinci 7.12 ölçümündeki kare aralıklarının yüzde 95’inin aşmadığı süreyi verir. Düşük süre daha akıcı görüntü anlamına gelir.

| Sahne | 7.11 FPS | 7.12 ilk test | 7.12 tekrar | %95 kare aralığı |
| --- | ---: | ---: | ---: | ---: |
| Salon | 8,9 | 56,9 | 57,4 | 17 ms |
| Sipariş alma | 7,8 | 56,7 | 55,5 | 17 ms |
| Hazırlık ekranı | 59,2 | 50,2 | 52,7 | 17 ms |
| Peynir sürükleme | 58,9 | 56,5 | 57,7 | 17 ms |
| Izgara | 58,3 | 58,4 | 59,0 | 17 ms |
| Çift sepetle kızartma | 27,9 | 53,9 | 56,5 | 17 ms |
| Fiş taşıma | 37,7 | 53,0 | 52,1 | 33 ms |
| Hızlı istasyon geçişleri | 17,7 | 42,8 | 40,7 | 67 ms |

Sabit 60 FPS elde edilmedi. Hazırlık ekranında 7.11’in ortalaması daha yüksekti. 7.12 testlerinde hazırlık ekranında 333 ms, hızlı istasyon geçişinde 317 ms ve fiş taşırken 200 ms’ye varan tekil gecikmeler görüldü. İkinci çalıştırmada Android pencere karelerinin ortalaması salon için 57,4, sipariş için 57,2, hızlı geçiş için 43,8 FPS oldu. Pencere ve sayfa farklı anlarda kare üretebilir.

## Ölçüm yöntemi

- [Telefon testi](../tests/frames.ps1) bu proje klasöründe PowerShell üzerinden çalıştırılır. USB bağlantısı açık tek bir Android test telefonu gerektirir. Derleme araçlarının konumları parametrelerle değiştirilebilir.
- Test, uygulamanın ayrı bir paketini kurar ve bitince bu paketi kaldırır. Oyuncunun kayıt alanına erişmez. Performans sayacı dağıtılan oyuna dahil edilmez.
- [Test akışı](../tests/frames.js) her sahnede yarım saniye bekler. Görüntü yenilemelerini görünür kılmak için 4 piksellik hareketli bir işaret kullanır. Her sahne yaklaşık 4,3 saniye sürer. Son bölümde 5,2 saniye boyunca yaklaşık 670 ms’de bir istasyon değiştirir. Sürüklemeler aynı yolu izleyen programlı dokunma olaylarıyla oluşturulur.
- 7.11 için bir başlangıç ölçümü, 7.12 için iki tam ölçüm alındı. Bunlar tek cihazda kısa süreli sonuçlardır. Uzun oturumlarda ısınma ve farklı telefonlarda performans değişebilir.

## Yapılan düzeltmeler

- Eski WebView’de karakterlerin hareketli parçaları ayrı katmanlara ayrıldı. Salon arka planı aynı özgün çizimin önceden işlenmiş sürümünü kullanıyor.
- Malzemelerin sabit çizimleri tekrar kullanılıyor. Aynı mutfakta değişiklik olmadan sekme değiştirilirse en fazla üç istasyon korunuyor. Malzeme veya sipariş değişince bu görünümler temizleniyor.
- Pişme göstergeleri ekran yenilemesine göre güncelleniyor. Süre geçen gerçek zamandan hesaplanıyor. Duraklatma, ekran çevirme ve arka plana geçişte saat duruyor.
- Fiş sürüklenirken sabit hedeflerin konumu tekrar ölçülmüyor. Bırakma anında hedef yeniden denetleniyor. Sos ve garnitür hareketi yalnızca yeni parçaları çiziyor ve iptal edilince önceki kaplama korunuyor.

## Doğrulama

[Eski WebView için kontroller](../tests/mobile-gpu.cjs), [yatay ekran](../tests/landscape.cjs), [fiş hareketleri](../tests/tickets.cjs), [serbest mutfak](../tests/free-kitchen.cjs) ve [zil](../tests/doorbell.cjs) testleri geçti. 18 oyun kuralı testi ve beş ekran boyutunda sipariş akışı da geçti.

Sürüm kodu 26, hedef SDK 36. Android paketlerinde 44 oyun dosyası, web paketinde 46 dosya ve 9 ses örneği doğrulandı. Test APK’sı var olan uygulama güncellenerek telefona kuruldu. Kurulu dosyanın SHA-256 değeri karşılaştırıldı. Oyun kayıtlı oturumun duraklatma ekranında açıldı. AAB yükleme anahtarıyla imzalandı ve mağazaya gönderilmedi.

| Paket | SHA-256 |
| --- | --- |
| APK | `98200B5551A21E73646FBB00482DB336C68A1154B326685A047CA533CFE4EF68` |
| AAB | `987FD258F73FB0C3778F0A9101597EDB7AE5053471CF351A1162AEA8FCC7A261` |
| Web ZIP | `9AFE1D3756704868FACB29E76F5591061687615A3D2F1AC72FE185D09948DECB` |
