# Android 5.1 · 18 Aralık 2026

**Google Play için hazırlanan dosya** [Tost-Iskelesi-v5.1.aab](../Tost-Iskelesi-v5.1.aab) · **Yerel test** [Tost-Iskelesi-v5.1.apk](../Tost-Iskelesi-v5.1.apk)

Henüz mağazaya gönderilmedi. İlk Play yüklemesi varsayıldı. Daha önce bu paket adıyla bir uygulama kaydedildiyse Play Console’daki yükleme sertifikasını ve son sürüm kodunu karşılaştır. Eşleşmeyen anahtarla mevcut uygulamayı güncellemeye çalışma.

- Uygulama kimliği `com.tostiskelesi.oyun`, sürüm kodu 8, Android 8 ve üstü. [Play hedef API koşulları](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en-en) doğrultusunda derleme ve hedef API 36. Oyunun [yatay yönü](https://developer.android.com/develop/adaptive-apps/guides/app-orientation-aspect-ratio-resizability) için oyun kategorisi ve sensorLandscape tanımlandı.
- AAB imzası yerel yükleme anahtarıyla oluşturuldu. [Play App Signing](https://developer.android.com/studio/publish/app-signing) etkinleştirildiğinde Google, dağıtılacak APK’ları uygulama imzalama anahtarıyla imzalar. Play Console işlem ve sözleşmeleri bu çalışmanın dışında kaldı.
- [Yükleme sertifikası](../android/upload-cert.pem) yalnızca açık bilgidir. SHA-256 özeti `35:7A:93:10:AE:C4:D2:82:A0:2F:2A:BD:1E:06:43:59:49:62:10:B3:EB:AE:FD:E2:54:27:60:18:AA:88:B4:48`.
- Özel anahtar `%LOCALAPPDATA%\TostIskelesi\com.tostiskelesi.oyun\upload.p12` içinde. Parolayı Windows kullanıcısına bağlı DPAPI ile koruyan `upload.dpapi` aynı dizinde. İkisini de kimseyle paylaşma ve projeye ekleme. Bu Windows profiline erişim kaybolursa yerel parola çözülmeyebilir.
- **Taşınabilir yedek henüz oluşturulmadı.** Ayrı bir güvenli sürücüde yeni bir dosya yolu seçip PowerShell 7.4+ ile `./android/backup-upload.ps1 -Destination "E:\tost-upload.p12"` çalıştır. E sürücüsü örnektir. Yerel isteme güçlü, benzersiz bir parola gir ve ayrı bir yerde sakla. Parolayı sohbete yazma.

## Doğrulama

- JDK 17, Build Tools 36.0.0, Android 36 ve [bundletool](https://developer.android.com/tools/bundletool) 1.18.3 kullanıldı. AAB imzası jarsigner ile anahtar deposuna karşı sıkı doğrulamadan geçti. bundletool validate ve build-apks başarılı. Test anahtarıyla üretilen evrensel APK’nın v2 ve v3 imzaları doğrulandı.
- AAB ve test APK’sı içindeki 49’ar oyun dosyası ile web ZIP’indeki 51 dosya kaynakların SHA-256 değerleriyle eşleşti. [Marka taraması ve hak envanteri](yayin.md) ayrı tutulur.
- AAB’den üretilen evrensel APK’dan çıkarılan oyun dosyaları Chrome’da 844 × 390 boyutunda sınandı. İlk servis, sürükleme zorunluluğu, dikey ekranda duraklatma ve yataya dönüş geçti. Gerçek WebView çalışma testi bekliyor.
- AAB SHA-256 `0D9C98E5AF64BD64E531B30C1945F202EBCABDD5C1FB0A6643DAFDF8876310F3`
- APK SHA-256 `C99F6B489A793989FD81403C9C6274EBDD8DDEB0B9E38FE78FBB77891CA87346`

## Fiziksel telefon

ADB’ye bağlı yetkili Android telefon bulunamadı. Tek bir USB test telefonu bağlıyken proje kökünden `./tests/device.ps1` yerel test APK’sının özetini doğrular, yükler ve açar. Mevcut sürümü kaldırmaz. İmza çakışırsa durur. Oyunun ön planda olması ve yatay görünüm için kontrol yapar. Cihaza göre yön bilgisinin elle doğrulanması gerekebilir.

Telefonda ayrıca çevrimdışı açılışı, taşma ve çentikleri, kaşarın iki dilime sürüklenmesini, iki yüzün pişmesini, patatesle fiş teslimini, geri hareketiyle duraklatmayı ve yeniden açınca kaydın geri gelmesini denetle. İşin bitince test için açılan USB hata ayıklamayı kapatabilirsin.

## Tekrar derleme

PowerShell 7.4+ ile JAVA_HOME, ANDROID_HOME ve BUNDLETOOL_JAR ortam değişkenlerini kurulu araçlara yönelt. Proje kökünde `./android/build.ps1 -Release -Output "$PWD/yeni.aab"` mevcut yükleme anahtarını kullanır. Tekrar anahtar oluşturma. Test APK’sı için `./android/build.ps1 -Output "$PWD/yeni.apk"` çalışır. Yeni Play sürümünde önce sürüm kodunu artır. `./tests/package.ps1 -Apk yeni.apk -Bundle yeni.aab` dosyaları karşılaştırır.
