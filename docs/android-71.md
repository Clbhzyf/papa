# Tost İskelesi 7.1 · Mutfak sesleri

[Ses önizlemesi](ses-onizleme-v7.1.wav) · [Test APK’sı](../Tost-Iskelesi-v7.1.apk) · [İmzalı AAB](../Tost-Iskelesi-v7.1.aab) · [Web paketi](../Tost-Iskelesi-v7.1-web.zip)

## Uygulama

Video Project 1.mp4 kaydını dinleyerek istasyonlardaki seslerin zamanlamasını ve yoğunluğunu inceledim. Videonun kendisi veya ses kanalı ElevenLabs'a gönderilmedi. Referans oyun içeriği yeni ses dosyalarına eklenmedi.

| Kayıt aralığı | Oyundaki ses |
| --- | --- |
| 00:21–00:42 | Sipariş sırasında bas, ahşap vurmalılar ve hafif yazma sesleri |
| 01:22–01:36 | Sos sıkma, tostu kapatma ve sıcak yüzeye bırakma |
| 01:36–02:16 | Dört saniyelik cızırtı döngüsü, çevirme vurgusu ve kesim |
| 02:20–02:56 | Yağ kabarcıkları, sepetin metal sesi ve tabağa dökülen patatesler |
| 02:57–03:08 | Parmağın hareketine bağlı garnitür serpiştirme |
| 03:13–03:25 | Serviste ritim geçişi, puanlar, müşteri tepkisi ve bahşiş |

Eleven Music v2 ile 32 saniyelik bir enstrümantal parça üretildi. ElevenLabs Sound Effects v2 ile beş farklı efekt için üretilen 20 seçenekten sekizi seçildi. [Kayıt listesi](ses-kaynaklari.json) her seçimin modelini, istemini, üretim kimliğini ve SHA-256 özetini içerir. Sesler `sound-bank.js` içinde saklanır. `sound.js` müziği, ritim vurgularını, kısık ses geçişlerini ve ses efektlerini yönetir. Mola menüsünden müziği ayrı kapatabilirsin. Önizlemede oyun akışı hızlandırılmıştır.

## Ticari kullanım kontrolü

18 Aralık 2026 tarihindeki üretim için hangi abonelik planının geçerli olduğunu bağlantı üzerinden doğrulayamadım. Ticari yayından önce üretim tarihini kapsayan hesap veya fatura kaydını kontrol et. [ElevenLabs yayın koşullarına](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform) göre ücretsiz planda üretilen kayıtlar sonradan ücretli plana geçilse bile ticari olarak kullanılamaz. Ücretli planlar için de beta istisnaları ve ürüne özel şartlar geçerlidir. [Müzik şartlarındaki](https://elevenlabs.io/music-terms) Indie Game tanımı ve Ek A tablosu üzerinden oyun, yayıncı ve plan uygunluğunu ayrıca değerlendir. Ticari yayın izni doğrulanmadı.

## Testler

İskele ve Klasik modlarında Chrome ile dokunma simülasyonu yapıldı. Ses çıkışı müzik, ızgara ve kızartma sırasında ölçüldü. Mola, dikey ekran ve sessiz modda çıkışın kesildiği doğrulandı. Müzik kapalıyken tek sepetin yağdan kaldırılması ve geri indirilmesi sınandı. Kapı zili ayarı ve çevrimdışı oynanış test edildi. Fiziksel telefon testi ve mağaza yüklemesi yapılmadı.

Sürüm kodu 15, hedef API 36. APK ve AAB imzaları doğrulandı. `tests/package.ps1` ses kayıtlarını üretim listesiyle, paket içeriklerini kaynak dosyalarla karşılaştırır.

| Dosya | SHA-256 |
| --- | --- |
| APK | 93841FD1E37A8C288FDA0DB90ABE9DD9C74CA826591DF7CA02762CCFF93F028B |
| AAB | B4ACAFC2B8FD2AF67A750A7F79ADCCC4B90A8805AC8BC66EB9EB2D4ABCF84FC7 |
| Web ZIP | 61FFF3D48DC2D7AA7D6C5A7AA91CCC657EC19DC18D0DFBA677E6828A52DCA6AF |
