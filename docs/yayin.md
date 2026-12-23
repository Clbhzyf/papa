# Tost İskelesi 7.16 Android ve web için yayın kontrolü

[Güncel ses ve simge araştırması](../steam/dogrulama.md) Android, web ve Windows sürümlerindeki ortak varlıkları da kapsar.

Bu belge teknik bir envanterdir. Ticari kullanım için hukuki onay veya marka araştırma raporu sağlamaz.

## Dağıtım sınırı

- Web için yalnızca **Tost-Iskelesi-v7.16-web.zip** içeriğini ayrı bir dizine çıkar. Eski sunucuya üstten kopyalama yapmak eski dosyaları erişilebilir bırakabilir.
- [Android 7.16](android-716.md) için iki çıktı var. **Tost-Iskelesi-v7.16.apk** yalnızca test içindir. **Tost-Iskelesi-v7.16.aab** ayrı bir yükleme anahtarıyla imzalandı. Play Console’a gönderilmedi.
- Kaydedilmiş üçüncü taraf web sayfası, kaynak klasörü, ekran kaydı, `arsiv-yayin-disi`, eski APK ve ZIP dosyaları, testler ve geliştirme belgeleri dağıtıma dahil edilmedi. Özellikle 4.x paketlerini ve eski tanıtım görsellerini yayımlama.
- Her iki derleme de [dosya listesini](../paket.json) kullanır. Yeni dosya eklerken kaynağını ve kullanım koşullarını kaydet. Önbellek sürümünü güncelle. Üç paket üzerinde [paket testini](../tests/package.ps1) çalıştır. Test dosya adlarını, kaynaklarla birebir eşleşmeyi ve belirli metin izlerini denetler. Görsel benzerliği veya hak sahipliğini değerlendirmez.

6.0 sürümündeki eklem hareketleri, yüz ayrıntıları, malzeme parçaları, el işareti ve mutfak araçları SVG, CSS ve JavaScript ile oluşturuldu. Video yalnızca hareket ve zamanlama incelemesinde kullanıldı. Dağıtım paketlerine kayıttan kare, ses veya orijinal oyuna ait bir dosya eklenmedi.

7.0 sürümünde [istasyonlar ve servis](android-70.md) için yeni çizimler, yerleşimler ve hareketler kodla üretildi. Video Project 1.mp4 yalnızca başvuru kaydı olarak incelendi.

## İçerik envanteri

| İçerik | Kaynak ve kullanım |
| --- | --- |
| İskele ve salon, mutfak eşyaları, ürünler, uygulama simgesi | Proje için görsel üretim aracıyla oluşturulan çizimler. [Üretim notlarında](gorseller.md) istemler yer alır. Paketler iskele, salon, kit, obj, food ve icon görsellerini içerir. Eski portre sayfaları dahil edilmedi. |
| Karakterler ve hareket | `cast.js` içindeki SVG çizimleri ve CSS animasyonları. Önceki konser karakterlerinin kodu çıkarıldı. |
| Arayüz ve öykü | İskele büfesini devralan şef, can simidi amblemi, sağda fiş, tezgâh ve istasyonlar. Sandviç hazırlama, zamanlama ve sürükleme kuralları korundu. |
| Ses | [7.1 sürümünde](android-71.md) üretilen 9 ElevenLabs kaydı ve Web Audio ile oluşturulan ek sesler. [Üretim tarihleri ve dosya özetleri](ses-kaynaklari.json) ödenmiş Starter dönemiyle karşılaştırıldı. Müzik için [bireysel kullanım ve bağımsız oyun koşullarını](../steam/dogrulama.md#müzik-ve-efektler) yayıncı ve gelir bilgileriyle doğrula. |
| Nunito | Copyright 2014 The Nunito Project Authors. SIL Open Font License 1.1 metni ve telif bildirimi her üç pakette de [assets/OFL.txt](../assets/OFL.txt) içinde bulunur. |

## TÜRKPATENT ön araştırması · 18 Aralık 2026

[TÜRKPATENT Marka Araştırma](https://www.turkpatent.gov.tr/research) formunda tüm marka tipleri ve “içinde geçen” seçeneği kullanıldı. Dinamik sonuçları yeniden görmek için aşağıdaki ifadeler ayrı ayrı sorgulanabilir.

| Arama ifadesi | Nice sınıfları | Formda görülen sonuç |
| --- | --- | --- |
| Tost İskelesi | Tümü | Sonuç bulunamadı |
| tost iskelesi | Tümü | Sonuç bulunamadı |
| Tost İskele | Tümü | Sonuç bulunamadı |
| Tostİskele | Tümü | Sonuç bulunamadı |
| İskele Tost | Tümü | Sonuç bulunamadı |
| İskelesi | 09 ve 41 | 5 kayıt |

09 ve 41 sınıfları yazılım ve eğlence ilgisi nedeniyle seçildi. Son sorguda Ünye İskelesi (2021/03910), Eski Büyükdere İskelesi (2015/56860), Tarihi Moda İskelesi (2013/108619), İnşaatiskelesi (2010/37553) ve Şarap İskelesi listelendi. Tarihi Moda İskelesi kaydında geçersiz ibaresi vardı. Diğer kayıtların geçerliliği ve mal veya hizmet kapsamı hakkında değerlendirme yapılmadı.

Bu bir kelime taramasıdır. Sonuçlar logo benzerliği, farklı yazılış ve ses benzerlikleri, diğer ülkelerdeki haklar veya kullanım serbestisi hakkında kesin hüküm vermez. Hiçbir tescil başvurusu yapılmadı.

## Yayın öncesi açık konular

1. Özellikle can simidi ve tost amblemi için görsel benzerlik araştırması ile hedef ülkelerdeki marka incelemesi açık kaldı.
2. Oluşturulan çizimler için üretim kayıtlarını ve geçerli kullanım koşullarını sakla. Görsellerin, karakterlerin ve ekranların toplam benzerliğini ticari dağıtım öncesi bir fikrî mülkiyet uzmanıyla değerlendir. [Telif Hakları Genel Müdürlüğü](https://telifhaklari.ktb.gov.tr/TR-332449/genel-sorular.html) eserlerin kullanımına ilişkin bilgi sunar.
3. Mağaza açıklaması ve tanıtımında kendi oyun adını, simgeni ve bu sürümden alınan görüntüleri kullan. Referans oyunun adı, logosu, ekran görüntüsü ve sesini tanıtıma ekleme. [Google Play fikrî mülkiyet politikası](https://support.google.com/googleplay/android-developer/answer/9888072?hl=tr) mağaza sayfası hazırlanırken de dikkate alınmalı.
4. Fiziksel cihazda çevrimdışı ilk açılışı, yön kilidini, okunabilirliği, sürüklemeyi ve kayıt geçişini dene. Otomatik testler Chrome'da çalışır.
