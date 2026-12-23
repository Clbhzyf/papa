# Tost İskelesi 7.16 · Yayın öncesi doğrulama

**21 Aralık 2026** · Windows x64, Steam mağaza hazırlığı ve ortak oyun varlıkları

**Karar**  
7.16 Windows paketini temiz bir klasörden çalıştırıp Steam kısayolunun hedefini güncelledim. Steam istemcisinden başlatma testi 7.15 ile yapıldı. Dokuz ses kaydının üretim tarihi, ödenmiş ElevenLabs Starter aboneliğiyle örtüşüyor. Yayın kararı için müzikte bireysel kullanım ve bağımsız oyun koşulları, simgedeki benzerlikler ve Steamworks üzerinden dağıtım testi açık. Bu ön inceleme hukuki görüş veya marka kullanım izni sağlamaz.

## Ad araştırması

| Kaynak | Sorgu | Gözlem |
|---|---|---|
| [TÜRKPATENT](https://www.turkpatent.gov.tr/research) | Tüm tipler ve tüm sınıflar, “içinde geçen” | Tost İskelesi, Tostİskelesi, Tost İskele ve İskele Tost ayrı ayrı arandı. Her birinde “Sonuç bulunamadı” yanıtı alındı. |
| TÜRKPATENT | İskelesi, 09 ve 41 | Ünye İskelesi, Eski Büyükdere İskelesi, Tarihi Moda İskelesi, İnşaatiskelesi ve Şarap İskelesi göründü. |
| [TMview](https://www.tmdn.org/tmview/#/tmview/results?page=1&pageSize=30&criteria=C&basicSearch=Tost%20%C4%B0skelesi) | Tost İskelesi, içerir | Satır bulunmadı. |
| [Steam mağazası](https://store.steampowered.com/search/?term=Tost%20%C4%B0skelesi) | Tost İskelesi | Arayüz sıfır eşleşme gösterdi. Bu yalnızca mağaza aramasıdır. |

## Uygulama simgesi

Kullanıcının izniyle yalnızca [512 piksel simge](../assets/icon-512.png) TMview’e yüklendi. Turkuaz fonda beyaz aşçı şapkası, kapalı gözler ve gülen bir tost dilimi var. [Steam kapağındaki can simitli amblem](store/capsules/header.png) ayrı bir çizimdir ve bu taramaya dahil edilmedi.

TMview görsel sorgusu 983 aday döndürdü. 09 ve 41 sınıf filtrelerinin ardından 111 aday kaldı. Genel aramanın ve filtreli aramanın ilk 30’ar kartını inceledim. İki sayfa bazı ortak kayıtlar içeriyordu. Tüm sonuçlar tek tek taranmadı. Sıralama ve kayıt sayısı ihlal ölçütü olarak kullanılmadı.

| Kayıt | Sicildeki durum ve kapsam | İlgili benzerlik ve fark |
|---|---|---|
| [Türkiye, lokma’m, 2025/082604](https://www.turkpatent.gov.tr/research) | Tescil no. 2025 082604. 35, 38, 41 ve 42. 41. sınıfta eğlence hizmetleri de yer alıyor. Arama kutusuna `lokma'm` yazıp bu numaranın “Detay” düğmesini aç. | TMview’de görsel yüklenmediği için ulusal kaydı açtım. İkisinde de aşçı şapkalı ve gülümseyen bir ekmek dilimi var. Bu çizimde büyük açık gözler, kollar, ayaklar ve kahverengi bir şapka bulunuyor. |
| [Brezilya, 930327250](https://www.tmdn.org/tmview/#/tmview/detail/BR500000930327250) | Tescilli, 09. Bilgisayar ve mobil oyun yazılımı açıkça listelenmiş. | Benzer yüzlü ekmek fikri. İnce kol ve bacaklar, küçük gözler, şapkasız tasarım. |
| [Güney Kore, 4020260078223](https://www.tmdn.org/tmview/#/tmview/detail/KR402026000078223) | Başvuru, 09. Etkileşimli bilgisayar eğlence yazılımı dahil. | Açık renk ekmek, küçük yüz ve yanaklar. Elinde yumurta tutuyor, ayakları var. |
| [Avustralya, 2691282](https://www.tmdn.org/tmview/#/tmview/detail/AU500000002691282) | Yayımlanmış başvuru, 09 ve 41. İndirilebilir görseller, emojiler ve çevrimiçi eğlence dahil. | Şapkasız, büyük açık gözlü, gülen bir ekmek. |

**Öneri**  
Öncelikle Türkiye’deki figürü ve Brezilya’daki oyun yazılımı kapsamını hedef ülkelerle birlikte bir marka vekiline göster. İsimde doğrudan eşleşme çıkmaması simgeyi, karakterleri, arayüzü veya ticari kullanımın tamamını güvenceye almaz. Benzer sonuçlar da tek başına ihlal kanıtı oluşturmaz. [WIPO ön araştırma rehberi](https://www.wipo.int/en/web/madrid-system/check-availability) ve [EUIPO marka araştırması](https://www.euipo.europa.eu/en/trade-marks/before-applying/availability).

## Müzik ve efektler

- ElevenLabs’te “Tost İskelesi · Mutfak sesleri ve müzik” çalışmasının altı düğümünde [kaynak listesindeki](../docs/ses-kaynaklari.json) dokuz üretimi kontrol ettim. Her birinin kimliği ve modeli eşleşti. Dokuzunun da durumu `completed` ve üretim zamanı 18 Aralık 2026 saat 14.56.52 UTC. Listede 32 saniyelik bir enstrümantal Eleven Music v2 parçası ve sekiz Sound Effects v2 efekti var. Kaynak listesine sağlayıcının `created_at` değerlerini ekledim. Yeni üretim yapılmadı.
- Windows oyun arşivindeki dokuz sesin SHA-256 değerleri yerel kaynak listesiyle aynı. Aynı ses bankası Android ile web paketlerinde de bulunuyor. Fragmanın [ayrı müzik betiği](store/score.cjs) var.
- Aynı çalışma alanının [abonelik ekranı](https://elevenlabs.io/app/subscription/creative) ve ödenmiş Starter faturası 17 Aralık 2026 – 17 Ocak 2027 dönemini doğruluyor. Dokuz üretim bu aralıkta. Faturayı, kişisel bilgileri veya özel ödeme bağlantılarını proje içine kaydetmedim.
- [Genel yayın koşulları](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform) ücretli dönemde üretilen içerikler için ticari kullanıma izin veriyor. Beta hizmetleri kapsam dışında. Üçüncü kişilerin hakları ve ürüne özel hükümler geçerli. [ElevenCreative Ek 4 §2](https://elevenlabs.io/creative-terms) efektlerin oyuna entegre edilmesini kapsıyor. Efektleri ayrı ses dosyaları, örnek paketi veya ses kütüphanesi olarak dağıtma.
- [Eleven Music koşulları](https://elevenlabs.io/music-terms) §4.7, §4.8 ve Ek A uyarınca Starter bireysel kullanım içindir. Bağımsız oyunlarda müziğin kullanımına izin verilir. Bu planda müziği bağımsız olarak akış servislerine dağıtma hakkı yok. [Music v2 ürün duyurusu](https://elevenlabs.io/blog/introducing-music-v2) da ticari kullanım olanağını belirtiyor.
- Bağımsız oyun tanımı iki sınır içeriyor. Oyunun ticari çıkışından itibaren tüm sürümleri ve indirilebilir içerikleriyle toplam geliri **500.000 ABD dolarının altında** olmalı. İlgili geliştiricinin veya yayıncının son tamamlanmış mali yıldaki tüm oyun gelirleri **1 milyon ABD dolarının altında** olmalı. Bağlı şirketler ve tüm kazanç yolları hesaba katılır. Platform, mağaza ve dağıtım ücretleri, iadeler ve ters ibrazlar düşülür. Koşullar sonradan kaybolursa §4.7 uyarınca uygun plan edinmek için 60 gün tanınır. Bireysel kullanım statüsü ve gelirler doğrulanmadı. Yayından önce bunları kontrol et ve [Steam içerik anketini](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) güncel tut.

## Windows ve Steam

- [7.16 değişiklikleri ve test sonuçları](../docs/android-716.md) ekmek dönüşünü, tost seçimini ve yeni paket özetlerini içeriyor.
- [ZIP](../Tost-Iskelesi-v7.16-Windows-x64.zip) yeni, boş ve Türkçe karakter içeren bir test yoluna açıldı. İçindeki 73 dosya [özet listesiyle](windows.files.json) eşleşti. [Denetim betiği](../tests/steam-audit.cjs) uygulama arşivindeki 50 dosyayı da beklenen listeyle karşılaştırdı. Ortak içerik dosyalarını, dokuz ses özetini ve Nunito lisansını doğruladı. Referans oyun dosyalarına ait bilinen adlar taranan metinlerde bulunmadı. Bu test çizimlerin özgünlüğünü ölçmez.
- [Oynanış testi](../tests/steam.cjs) ZIP’ten çıkarılan EXE ile ayrı bir kayıt profilinde geçti. Fare, fiş, klavye, tam ekran, ızgara, çift sepet, ilk servis ve yeniden başlatma sınandı. Testte 55 ₺ ve 100 XP korundu. Pişirme saati kontrollü ilerletildi. Testin ses çıkışı kapalıydı.
- Windows Authenticode denetimi `NotSigned` sonucunu verdi. Kullanıcı ve yerel bilgisayarın kişisel sertifika depolarında kod imzalama sertifikası bulunmadı. İmza eklenmedi.
- 7.15 testinde Steam kütüphanesine `TostIskelesi` adıyla [Steam dışı kısayol](https://help.steampowered.com/en/faqs/view/4B8B-9697-2338-40EC) ekledim. İlk açılışta şef seçimine girip kayıt başlatmadan geri döndüm. Oyna satırının görünmeyen alanı Tam ekran ve Çıkış düğmelerini kapatıyordu. [Windows stilini](desktop/pc.css) düzelttim ve testi genişlettim. Yeni paketle Steam’de Oyna → Çalışıyor → Oyna geçişini, fareyle tam ekranı açıp kapatmayı ve menüden çıkışı doğruladım.
- Steam testi sırasında EXE yanında `debug.log` oluştu. Günlükte Crashpad bağlantı uyarısı vardı. Oyun açıldı ve normal kapandı. ZIP, günlük oluşturulmadan önce temiz derlemeden hazırlandı. [SteamPipe şablonuna](steam-pipe.vdf.in) yalnızca kökteki `debug.log` için [FileExclusion](https://partner.steamgames.com/doc/sdk/uploading) ekledim. Geçici bir kopyada betik 73 dosyayı günlük varken de yokken de doğruladı. Alt klasöre eklenen fazladan dosyayı reddetti.
- [Yerel hazırlık betiği](steam-pipe.ps1) yalnızca sınama değerleriyle geçici dizinde çalıştırıldı. Steamworks kaydı, gerçek AppID ve Windows DepotID bulunmuyor. SteamCMD çalıştırılmadı. Gerçek depodan temiz kurulum ve güncelleme testi bekliyor. Ödeme, yükleme ve yayın yapılmadı. [Hazırlık rehberi](README.md).

Proje kökünde tekrarlanabilir kontroller

```powershell
node .\tests\steam-audit.cjs
.\tests\package.ps1
node .\tests\steam.cjs
Get-AuthenticodeSignature -LiteralPath .\steam\windows\TostIskelesi.exe
```

Windows ZIP SHA-256 `701460DB3DDA1154A44730D1DEECDDD07545A98C21CB5C6CEDBE824C820FCEED`
