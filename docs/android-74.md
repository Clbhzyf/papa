# Tost İskelesi 7.4

[Android test APK’sı](../Tost-Iskelesi-v7.4.apk) · [İmzalı Play AAB’si](../Tost-Iskelesi-v7.4.aab) · [Web paketi](../Tost-Iskelesi-v7.4-web.zip)

[Izgaradaki tostların](dort-tost-v7.4.jpg) her birinin ayrı bir harfi, pişirme hedefi ve iki yüzü için ayrı süreleri vardır. [Servis ekranında](tost-secimi-v7.4.jpg) seçilen tost ve müşteri birbirinden bağımsızdır. Tostun hangi müşteriye gittiği teslim anında kesinleşir. Puanlama müşterinin istediği malzemeleri ve pişirme derecesini kullanır. Başka bir hedef seçerek müşteri isteğini değiştiremezsin.

Fişte üstte üç bölme, ortada alttan üste dizilen beş malzeme satırı, altta ekmek, peynir ve renkli pişirme göstergesi bulunur. Üst raydaki küçük fişler dokunarak veya sürükleyerek seçilebilir. Videodaki görüntüler pakete alınmadı. Simgeler oyunun kendi çizimleridir.

## Kontroller

- Android uygulama kimliği `com.tostiskelesi.oyun`, sürüm kodu 18, hedef API 36, en düşük API 26.
- APK v2 ve v3 imzaları ve AAB imzası doğrulandı. Android paketlerinde 43, web paketinde 45 oyun dosyası ve 9 ses kaydı kontrol edildi.
- Chrome dokunma simülasyonunda 568×320, 640×360, 844×390, 915×412 ve 1024×768 ekranlarında tam servis sınandı. Üç boyutta aynı fişle dört tost yapılıp kayıt yeniden açıldı. B tostu ikinci müşteriye, A tostu ilk müşteriye verildi. İkisinde de hazırlık ve ızgara 100 puan aldı.
- 14 oyun kuralı testi, 7.3 kayıtlarının yeni düzene taşınması ve yanlış eşleştirmede puan kaybı dahil başarıyla tamamlandı.
- Fiziksel telefon testi ve Play Console’a yükleme yapılmadı. [Cihaz testi](../tests/device.ps1), [ses kaynakları](android-71.md) ve [yayın kontrolü](yayin.md).

## SHA-256

| Dosya | Özet |
| --- | --- |
| APK | `2315CE80596720A2393A6AA8CE42136783E965318C28BF295E997CF19DD502DF` |
| AAB | `235646D52109859F0A6A64AE75BEDD3584B169398DC6DECC0209ADD70E50B0BE` |
| Web ZIP | `5153C7946C4940001B63A396162DF9CCBD12D603AF7B400AC2EBFD44B581E19C` |
