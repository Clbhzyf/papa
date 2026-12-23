# Tost İskelesi 7.16 · Windows ve Steam

[21 Aralık 2026 tarihli marka, ses lisansı ve paket doğrulaması](dogrulama.md)

[Windows oyununu aç](windows/TostIskelesi.exe) · [Taşınabilir ZIP](../Tost-Iskelesi-v7.16-Windows-x64.zip) · [Fragman](store/Tost-Iskelesi-Oynanis.mp4) · [Mağaza yazıları](store/magaza.md)

**Durum**  
Steam kütüphanesindeki `TostIskelesi` kısayolu 7.15 sürümünde sınandı. Kısayolun açtığı dosya 7.16 sürümüne güncellendi. Fareyle tam ekran, pencereye dönüş ve çıkış testleri geçti. Steamworks kaydı, AppID ve Windows DepotID bekleniyor. Steam üzerinden temiz kurulum ve güncelleme testleri henüz yapılamadı. Ödeme, yükleme ve yayın yapılmadı.

## Bilgisayarda oyna

Bu bilgisayarda `steam\windows\TostIskelesi.exe` dosyasını aç. Başka bir bilgisayarda ZIP’in **tümünü** boş bir klasöre çıkarıp aynı EXE’yi başlat. Tek başına EXE yeterli olmaz. Kurulum klasörü yaklaşık 361 MiB yer kaplar. Windows uygulamasında yayıncı imzası yoktur.

| Kontrol | İşlev |
|---|---|
| Fare | Ekmeği seç, malzemeleri ve üst dilimi sürükle. Tostu ızgaraya bırak, tıklayarak çevir. |
| Fiş | Üstten tutup sağdaki pime sürükle. Sipariş hazır olunca yeşil servis tutucusuna bırak. |
| Patates | Sepete tıklayarak yağdan kaldır veya geri indir. Sepeti tabağa sürükle. |
| 1 / 2 / 3 / 4 | Sipariş / Hazırlık / Izgara / Patates |
| Esc | Oyun sırasında mola ver veya devam et |
| F11 veya Alt + Enter | Tam ekran ile pencere arasında geç |
| M | Başlıkta veya oyun sırasında sesi aç ya da kapat |

Pencere odağını kaybettiğinde aktif oyun duraklar. Kayıt, aynı Windows kullanıcısında `%APPDATA%\Tost Iskelesi` altında yerel olarak saklanır. Bilgisayardaki ilerleme telefon ve tarayıcı kayıtlarından ayrıdır. Bu sürümde çevrimdışı tek oyunculu oyun, Türkçe arayüz ve fare kontrolleri var. Steamworks API, başarımlar, Steam Cloud, oyun kumandası, başka diller ve macOS/Linux sürümleri eklenmedi.

## Steamworks’e ilk kayıt

1. [Steamworks’e giriş yap](https://partner.steamgames.com/). Kimlik, banka, vergi ve sözleşme işlemlerini hesabın sahibi olarak Valve’ın sayfasında tamamla. Bu bilgileri, Steam Guard kodunu veya şifreni proje dosyalarına yazma.
2. [Steam Direct ücretini](https://partner.steamgames.com/doc/gettingstarted/appfee) ve tahsil edilecek tutarı ödeme ekranında kontrol et. Valve her yeni ürün için 100 ABD doları veya yerel karşılığını belirtiyor. [İlk yayınlar için takvim](https://partner.steamgames.com/doc/gettingstarted/onboarding) ücretin ödenmesinden sonra en az 21 gün ve herkese açık “Yakında” sayfası için en az iki hafta öngörüyor. İki koşulu ayrı takip et.
3. Uygulamayı oluşturunca panelden gerçek **AppID** ve Windows içeriği için **DepotID** değerlerini al. DepotID’yi tahmin etme. İlgili depoyu test ve mağaza paketlerine bağla. Windows x64 başlatma seçeneğinde çalıştırılabilir dosya `TostIskelesi.exe`, argümanlar boş ve çalışma dizini oyun kökü olsun.
4. [Mağaza ve sürüm incelemesi](https://partner.steamgames.com/doc/store/review_process) için açıklamayı, görselleri, içerik anketini, fiyatı, geliştirici ve yayıncı adlarını, destek bilgilerini, çıkış tarihini ve gerçek sistem gereksinimlerini tamamla. Hedef sistem Windows 10/11 x64. Farklı bilgisayarlarda ölçmeden bir minimum işlemci, RAM veya ekran kartı ilan etme.

## Mağaza dosyaları

| Steam alanı | Hazır dosya |
|---|---|
| Açıklama ve içerik anketi için taslak | [Türkçe metin](store/magaza.md) |
| Gameplay fragmanı | [32 saniye, 1920 × 1080, H.264, 30 fps, AAC stereo](store/Tost-Iskelesi-Oynanis.mp4) |
| Screenshots | [Oyundan alınan sekiz adet 1920 × 1080 PNG](store/screenshots/) |
| Header Capsule ve Library Header | [920 × 430](store/capsules/header.png) |
| Small Capsule | [462 × 174](store/capsules/small.png) |
| Main Capsule | [1232 × 706](store/capsules/main.png) |
| Vertical Capsule | [748 × 896](store/capsules/vertical.png) |
| Library Capsule | [600 × 900](store/capsules/library-capsule.png) |
| Library Hero | [3840 × 1240, yazısız](store/capsules/library-hero.png) |
| Library Logo | [1280 × 544, saydam PNG](store/capsules/library-logo.png) |

Fragman 7.15 sürümünde kaydedildi. 7.16 sürümünde tost köşelerindeki harfler kaldırıldı ve sağ ekmek artık sürükleme sırasında dönüyor. Beklemeler kısaltıldı, bazı geçişler hızlandırıldı. Fragman müziği [ayrı bir betikle](store/score.cjs) üretildi ve oyun içindeki ses kayıtları videoya eklenmedi. Oyunun sesleri önceki sürümle aynı kaldı.

Valve’ın [mağaza görselleri](https://partner.steamgames.com/doc/store/assets/standard), [kütüphane görselleri](https://partner.steamgames.com/doc/store/assets/libraryassets) ve [fragman](https://partner.steamgames.com/doc/store/trailer) yönergelerini yükleme anında panelle karşılaştır. Fragmanı **Gameplay** olarak sınıflandır, en az beş ekran görüntüsü ekle ve yaşa uygunluk seçeneklerini içerikle karşılaştır. Kütüphanede logo konumunu farklı pencere genişliklerinde önizle.

## Ticari yayından önce

- [İçerik envanterini ve marka ön taramasını](../docs/yayin.md) gözden geçir. Ad ve logo için hedef ülkelerdeki haklar ile görsel benzerlik incelemesi açık. Referans oyunun adı, görüntüsü, kayıtları ve eski arşivler mağaza tanıtımına veya depoya girmemeli.
- [Dokuz ElevenLabs kaydı](../docs/ses-kaynaklari.json) ücretli Starter döneminde üretildi. [Lisans incelemesinde](dogrulama.md#müzik-ve-efektler) belirtilen bireysel kullanım ve bağımsız oyun koşullarını yayıncı ve gelir bilgileriyle doğrula. Sesleri oyun içinde kullan. Ayrı bir ses paketi olarak dağıtma. Görsellerin üretim kayıtlarını ve koşullarını sakla.
- [Steam içerik anketinde](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) oyuncuya ulaşan, önceden üretilmiş yapay zekâ destekli görsel ve sesleri bildir. Oyun sırasında canlı üretim yok. Mağaza metnindeki taslağı güncel içerik listesine göre kontrol et.
- Electron ve Chromium lisansları oyun klasöründe, Nunito lisansı oyun arşivindeki `game/assets/OFL.txt` dosyasında bulunur. Dağıtımda bu dosyaları koru.

## SteamPipe için yerel hazırlık

[Şablon](steam-pipe.vdf.in) yalnızca `steam\windows` içeriğini alır. [Hazırlık betiği](steam-pipe.ps1) klasördeki dosyaları [SHA-256 listesiyle](windows.files.json) karşılaştırır. Fazladan, eksik veya değişmiş bir dosya olursa durur. Betik Steam’e bağlanmaz. Hiçbir VDF bir dalı kendiliğinden canlıya almaz.

Proje kökünde PowerShell ile gerçek numaraları soran şu komutları çalıştır.

```powershell
$appId = Read-Host 'AppID'
$depotId = Read-Host 'Windows DepotID'
.\steam\steam-pipe.ps1 -AppId $appId -DepotId $depotId
```

Bu adım `steam\scripts\tost-preview.vdf` üretir. [SteamPipe yükleme kılavuzundaki](https://partner.steamgames.com/doc/sdk/uploading) Steamworks SDK ContentBuilder ile SteamCMD’yi aç. Yetkili hesapla etkileşimli oturum açtıktan sonra `run_app_build` komutuna betiğin yazdırdığı tam VDF yolunu çift tırnak içinde ver. İlk çıktıda `Preview` değeri 1 olduğu için yalnızca önizleme alınır. `steam\build-cache` altındaki manifesti ve günlükleri kontrol et.

Depoya yükleme kararı verildiğinde aynı PowerShell oturumunda ayrı bir ayar dosyası oluştur.

```powershell
.\steam\steam-pipe.ps1 -AppId $appId -DepotId $depotId -Upload
```

Bu da yalnızca `steam\scripts\tost-upload.vdf` dosyasını hazırlar. Bu ikinci dosyayı SteamCMD’de `run_app_build` ile çalıştırmak gerçek yüklemeyi başlatır. Her yükleme öncesi betiği yeniden çalıştır. ZIP’i, ana proje klasörünü, mağaza görsellerini veya Android paketlerini depoya ekleme.

Önce kapalı test dalına ata. Steam istemcisinden temiz kurulum, ilk açılış, istasyon geçişleri, fare sürüklemesi, tam ekran, Alt+Tab, ses, kayıt ve güncelleme sonrası devam testlerini yap. Sonra varsayılan dalı ve mağaza sayfasını incelemeye hazırla. [Yayın akışında](https://partner.steamgames.com/doc/store/releasing) mağaza ve oyun için ayrı onaylar gerekir. Yayın tarihini onaylardan ve bekleme sürelerinden sonra kesinleştir.

## Yeniden derleme ve kontroller

Bu sürümdeki oyun dosyaları [paket listesinden](../paket.json) alındı. [Derleme betiği](build.ps1) APK, AAB ve web paketleriyle kaynak uyumunu denetler. Kilitli Node bağımlılıklarını geçici klasöre kurar ve Electron 45.8.2 Windows x64 indirmesini SHA-256 ile kontrol eder. Bilgisayar kontrolleri yalnızca paket kopyasına eklenir.

Windows x64, PowerShell, Node.js 22.12 veya üzeri ve npm gerekir. Oyun testi için Node’un erişebildiği Playwright, kapakları üretmek için ayrıca Chrome gerekir. Yeni çıktıyı var olan klasöre yazmaz. Aşağıdaki deneme derlemesi için kullanılmayan bir hedef seç.

```powershell
$hedef = Join-Path $env:TEMP ('Tost-PC-' + [guid]::NewGuid())
.\steam\build.ps1 -Destination $hedef
$env:ISKELE_EXE = Join-Path $hedef 'TostIskelesi.exe'
node .\tests\steam.cjs
Remove-Item Env:ISKELE_EXE
```

Yeni paket doğrulanınca oyun kapalıyken hedef klasörü ve yanındaki `.files.json` dosyasını birlikte `steam/windows` ve `steam/windows.files.json` olarak güncelle. Eski sürümün üzerine karışık kopyalama yapma. Sürüm değişirse paket bilgisini, derleme betiğini ve VDF açıklamasını birlikte güncelle.

Taşınabilir ZIP’i oyunu ilk kez çalıştırmadan önce temiz derleme klasöründen oluştur. Steam’den oynarken EXE yanında `debug.log` oluşabiliyor. SteamPipe şablonu ve denetim betikleri yalnızca bu günlüğü kapsam dışında tutar. Diğer dosyalar manifestle eşleşmeli.

[Windows testi](../tests/steam.cjs) geçici bir kayıt profiliyle ilk servisi, klavyeyi, fareyi ve yeniden açılışı denetler. Pişirme aşamalarında oyun saati kontrollü ilerletilir. Ses çıkışı testte kapalıdır. Bu bir performans veya Steam istemcisi testi değildir. `node tests/steam.cjs --screenshots` dört tostlu senaryoyu da oynar ve mağaza görüntülerini yeniler. `node steam/store/render.cjs` mağaza çizimlerini yeniden oluşturur. `node steam/store/score.cjs "$env:TEMP\iskele-fragman.wav"` fragmanın 32 saniyelik özgün müziğini yeni bir WAV dosyasına yazar.
