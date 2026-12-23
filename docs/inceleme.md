# Papa’s Cheeseria ve Tost İskelesi

## İncelemenin kapsamı

Flipline Studios, [Papa’s Cheeseria’yı 10 Haziran 2015’te yayımladı](https://www.flipline.com/blog/archives/5808). Bu inceleme, 2015 web sürümüne ilişkin stüdyo yazılarına, [oyunun tanıtımına](https://www.flipline.com/games/papascheeseria/info.html), [kullanıcının paylaştığı sayfaya](https://papas-cheeseria.com/) ve [ayrıntılı oynanış rehberine](https://www.culinaryschools.org/kids-games/papas-cheeseria/) dayanıyor.

Klasördeki ana HTML, iç içe iki sayfa üzerinden AwayFL yükleyicisine ulaşıyor. `Papa's Cheeseria_files/cheeseria.html` içinde `../../1109.swf` ve `assets/fonts.swf` isteniyor. Bu iki dosya yerel kayıtta yok. Orijinali bizzat oynayarak süre ölçmedim. Aşağıdaki saniyeler, puan ağırlıkları ve fiyatlar Tost İskelesi için belirlediğim tasarım değerleri.

## Bir siparişin yolculuğu

| Adım | Oyuncunun kararı | Geri bildirim ve baskı |
|---|---|---|
| Sipariş | Müşteriyi ne zaman dinlemeli, hangi fişi öne almalı? | Fiş, ekmeği, peyniri, iç malzemeleri, kızarma derecesini ve yan ürünü taşır. Yoğunlukta yanlış fişe bakmak birkaç istasyona birden hata taşır. |
| Hazırlama | Hangi ekmeği ve peyniri seçmeli, katmanları nereye koymalı? | İki ekmek dilimine peynir yerleştirilir. Ekler bir dilimde toplanır ve diğeriyle kapatılır. Malzemelerin ortalanması ve eşit dağıtılması el becerisi ister. |
| Izgara | Ne zaman çevirmeli ve ne zaman almalı? | Hedef az, orta veya iyi pişmiş olabilir. Gösterge ilerler, iki taraf renk değiştirir. Hedef sürenin yarısında çevirmek, iki tarafı dengeler. Tostu alırken kesme çizgisini ortalamak son bir hassasiyet görevi ekler. |
| Patates | Hangi kesim, ne zaman sepete girmeli, hangi soslar eklenmeli? | Patatesin ayrı pişme göstergesi vardır. Hazır sepet, tost gelene kadar süzülebilir. Bu sayede önceki adımlar sürerken yan ürüne başlanabilir. |
| Servis | Doğru tabak ile fiş eşleşiyor mu? | Orijinal oyunda dört istasyon bulunur. Son aşamada fiş, patates istasyonunda tabakla eşleştirilir. Bekleme ve ürün kalitesi müşterinin değerlendirmesini, dolayısıyla bahşişi etkiler. |

Izgara ayrıntıları için [Flipline’ın 1 Haziran 2015 tarihli gösterimi](https://www.flipline.com/blog/archives/5783), istasyon sırası ve servis için [Culinary Schools rehberi](https://www.culinaryschools.org/kids-games/papas-cheeseria/), fişin bölümleri için [Order Ticket](https://fliplinestudios.fandom.com/wiki/Order_Ticket) kullanıldı.

## Baskı nasıl doğuyor?

**İki farklı zaman ölçeği var.** Müşterinin beklemesi bütün sipariş boyunca birikir. Izgarada ise kısa bir gecikme tek yüzü bozabilir. Oyuncu, yeni müşteriyle konuşmadan önce pişen tostuna bakmayı öğrenir. İlk günlerde çoğunluğun orta derece istemesi ortak bir ritim kurar. Az ve iyi pişmiş talepleri geldikçe oyuncu her fişte hedefi tekrar okumak zorunda kalır. [Flipline’ın ızgara yazısı](https://www.flipline.com/blog/archives/5783) bu zorluk artışını ve sonradan alınabilen alarmları açıklar.

**Toplam süre tek başına yeterli değildir.** Bir tostun ilk yüzünü uzun süre bırakıp ikinci yüzünü hızlıca almak toplam süreyi tutturabilir. İki yüz arasında kalan renk farkı, çevirme hatasını görünür kılar. Oyuncu bir sonraki denemede hangi hareketi daha erken yapacağını bilir.

**Fiş, çalışma belleğinin yükünü azaltır.** İçeriğin simgelere çevrilmesi, iki sipariş arasında dönmeyi mümkün kılar. Buna karşılık peynir türü, miktar, sıra, hizalama ve yan ürün aynı anda takip edildiğinde sonucun neden düştüğü anlaşılmayabilir. Küçük ekranda parmak da hedefi örter. Tost İskelesi her katmanda işaret ve renk gösterir. Hatalı malzeme kapatmadan önce geri alınabilir.

## Neden sürükleyici, nerede yoruyor?

- **Kısa kararlar birbirine bağlanır.** Bekleyen bir tost, başka bir iş için birkaç saniye açar. Aynı sürede daha çok tabağı doğru çıkarabilmek öğrenmenin somut karşılığıdır.
- **Hata küçük ve okunabilirdir.** Bir sonraki siparişte erken çevirmenin telafisi hemen denenebilir. Çok sayıda farklı hata yalnızca tek yüzdeyle gösterilirse bu avantaj kaybolur.
- **İlerleme, tekrara amaç verir.** Özel tarifler ve günlük seçimler ödül beklentisi yaratır. [Resmî oyun sayfasında](https://www.flipline.com/games/papascheeseria/info.html) 40 özel tarif, mevsimsel malzemeler, farklı müşteriler ve yükseltmeler anlatılır. Her gün aynı el hareketlerini tekrarlamak zamanla yorucu olabilir.
- **Dikkat bölünmesi ustalık kadar sürtünme de yaratır.** Sipariş animasyonu sırasında kızaran ürüne yetişememek ya da küçük bir hedefe sos sürüklemek özellikle dokunmatik ekranda ağır gelebilir. Mobil oyunda müşteri konuşması bir dokunuşla fişe dönüşür. Hazırlık, sos ve servis aynı yöntemle yapılır.

## Tost İskelesi’nde alınan tasarım kararları

Bu oyun İstanbul kıyısında geçer. Altı yeni müşteri, üç ekmek, üç peynir, dört iç malzeme, üç patates kesimi ve üç sos bulunur. Her fişte peynir iki ayrı katmandır. Ekmek kapatıldığında üst dilim aynı türden otomatik eklenir. Sürüm 2’de malzemeler elle hizalanır, bıçak konumu ve sosun kapladığı alan puanı etkiler. Servis kendi ekranındadır.

İlk gün üç sipariş orta, az ve iyi pişmiş sırasıyla gelir. Her gün müşteri sayısı bir artarak altıya ulaşır. İkinci günden itibaren tarifler karışır. Aktif fiş sınırı üçtür. İlk siparişe kadar saat bekler. Normal müşteri aralığı başlangıçta 24 saniyedir ve 15 saniyeye kadar iner. Bekleyen iş kalmazsa sıradaki müşteri hemen gelir.

| İş | Merkez süre | Tam puan aralığı |
|---|---:|---:|
| Az pişmiş, tek yüz | 5 sn | 3,75–6,25 sn |
| Orta pişmiş, tek yüz | 7 sn | 5,75–8,25 sn |
| İyi pişmiş, tek yüz | 9 sn | 7,75–10,25 sn |
| Çubuk patates | 8 sn | 6,75–9,25 sn |
| Kıvırcık patates | 9 sn | 7,75–10,25 sn |
| Elma dilim patates | 10 sn | 8,75–11,25 sn |

**Örnek servis.** Ece’nin orta pişmiş tostunu ızgaraya koy. Altıncı saniyede çubuk patatesi başlat, yedinci saniyede tostu çevir. On dördüncü saniye civarında iki ürün de hazır olur. Önce tostu ızgaradan, ardından sepeti yağdan çıkar. Tostu ortadan kesip ketçabı yay. Süreleri çakıştırmak riskli gelirse patatesi bir iki saniye sonra başlatabilirsin.

## Puan ve ekonomi

- Hazırlıkta doğru konumdaki malzeme sayısı, istenen ve eklenen katman sayılarından büyük olana bölünür. Bu oran 40 temel puan ile hizalamadan gelen en fazla 60 puanın toplamıyla çarpılır. Fazladan peynir de puan düşürür.
- Izgara puanında her yüz %40, kesim %20 etkili olur. Erken alınan yüzde puan süreyle artar. Yeşil bölgede 100 olur. Bölgeden çıktıktan üç saniye sonra yüz yanar ve o yüzün puanı sıfırlanır.
- Patates türü 25, sos türü 10, doğru sosun dağılımı 15 ve kızartma 50 puan değerindedir.
- Hız, müşterinin kalan sabır oranının 165 ile çarpımıdır ve 100 ile sınırlıdır. Başlangıçta 120 saniye sabır vardır. İlerleyen günlerde 80 saniyeye kadar düşer. Süre bittiğinde oyuncu yine servis yapabilir.
- Genel puanda hazırlık ve ızgara ayrı ayrı %30, patates %25 ve hız %15 ağırlık taşır. Bahşiş, 20 ₺ ile genel puanın 100’e oranının küpü çarpılarak en yakın liraya yuvarlanır. Örneğin 80 puan 10 ₺, 100 puan 20 ₺ getirir.
- Menü satışı bir iç malzemede 25 ₺, iki malzemede 30 ₺, üç malzemede 35 ₺ tutar. Günlük kazanç satışlar, bahşişler ve özel tarif bonuslarının toplamıdır. Kasadan alınan geliştirmeler daha sonraki günlerde de kalır.

Her iki pişirme geliştirmesi ilgili hedef aralığının iki ucunu birer saniye genişletir. Rahat sıra, müşteri başına 15 saniye daha verir. Bu tercihler oyuncunun en sık yaşadığı soruna göre yararlı olur.

## Sürüm 2’de restoran yönetimi

Her teslimde kazanılan puan deneyime eklenir. Her 400 XP’de bir rütbe yükselir, 2000 XP’de baş şef olunur. İlk günün ardından sonraki günün ikinci müşterisine sunulacak özel tarif seçilebilir. Dört tarif sırasıyla 0, 450, 900 ve 1600 XP’de açılır. Özel tarifte en az 85 puan alınırsa o tarifin satış bonusu ödenir. Beş başarılı servise kadar her başarı bir sonraki bonusu 2 ₺ artırır.

85 puandan itibaren müşteri bir müdavim yıldızı kazanır. Sonraki başarılı serviste en fazla beş yıldızdan her biri için 1 ₺ ek bahşiş bırakır. Yıldızlı kavanoz başarılı servislerde 4 ₺ daha getirir. Teras açıldığında salon ile teras arasında geçiş yapılabilir. Kesim kılavuzu, hazırlık kalıbı ve hızlı fritöz sırasıyla kesim toleransını, hizalama toleransını ve patatesin hedef süresini değiştirir. Hızlı fritöz, tablodaki patates sürelerini %25 kısaltır.

## Sürüm 3’te aynı anda pişirme

Yeni bir tost ızgaraya girdiğinde, bekleyen müşteri yoksa ve üç fiş dolmamışsa sonraki müşteri en geç iki saniye içinde gelir. Müşterinin konuşması sürerken sipariş alınabilir. Oyuncu, sıcak yüzü çevirmeden önce yeni bir tost yapmaya zamanının yetip yetmediğine karar verir.

Izgarada üç ayrı göz vardır. Her tost kendi fiş numarasını, pişen yüzünü ve zaman göstergesini taşır. Dolu göze bırakılan tost tahtada kalır. Bir tostu çevirirken diğerlerinin süresi ilerler. İki yüz de tamamlandığında tost tahtaya alınır ve göz serbest kalır.

Her malzemenin katman konumuna ek olarak domates, sucuk, turşu ve zeytin dilimlerinin ayrı konumları tutulur. Bir dilim başlangıç noktasından ekmek genişliğinin %6,5’inden fazla uzaklaştığında fazla kısmı o katmanın hizalama puanını düşürür. Geri al işlemi son katmanla birlikte o katmandaki dilim ayarlarını da siler.
