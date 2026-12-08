
# Security Policy

## 1. Security Commitment

KOINCI dikembangkan dengan pendekatan offline-first
dan mengutamakan keamanan serta privasi pengguna.

Pengembang berkomitmen untuk melakukan pemeliharaan,
perbaikan kerentanan, dan peningkatan keamanan
aplikasi secara berkelanjutan.

## 2. Supported Versions

| Version | Security Support |
|---|---|
| 0.25.1 | Supported - Public Beta |
| Previous versions | Not supported |

Pengguna disarankan menggunakan versi terbaru
yang tersedia melalui kanal distribusi resmi.

## 3. Official Distribution

KOINCI didistribusikan melalui repository resmi:

https://github.com/DyoRizqal/koinci/releases

Pengembang tidak dapat menjamin integritas aplikasi
yang diperoleh dari sumber tidak resmi atau telah
dimodifikasi oleh pihak lain.

## 4. Application Signing

APK KOINCI v0.25.1 menggunakan tanda tangan digital
dengan spesifikasi berikut:

| Parameter | Specification |
|---|---|
| Signing Scheme | APK Signature Scheme v2 |
| Key Algorithm | RSA |
| Key Size | 2048-bit |
| Signature Verification | Verified |

### Signing Certificate SHA-256

524aad48879b5c1c7b2c84d77ac28bce2039a37e96721bf65aa97edcaf7210ed

Fingerprint tersebut dapat digunakan untuk
memverifikasi sertifikat penandatangan aplikasi.

## 5. Release Verification

Informasi verifikasi disediakan bersama rilis resmi:

- SHA256SUMS.txt
- SIGNATURE.txt
- SECURITY-REPORT.txt

Pengguna dapat membandingkan SHA-256 checksum APK
yang diunduh dengan checksum yang dipublikasikan
pada halaman release.

## 6. Malware Analysis

APK yang diperiksa melalui VirusTotal:

https://www.virustotal.com/gui/file/354a3763b065d36dfba189e5dfb52735192c7657b41a6969966b9e11a419a1b7/detection

Hasil pemeriksaan: 0 dari 67 mesin keamanan
mendeteksi file tersebut sebagai malware pada
saat pemeriksaan dilakukan.

Hasil tersebut hanya berlaku untuk file dengan
SHA-256 yang sesuai dan tidak merupakan jaminan
keamanan secara mutlak.

## 7. Reporting a Vulnerability

Apabila menemukan potensi kerentanan keamanan,
pengguna dapat menyampaikan laporan melalui
fitur private vulnerability reporting GitHub:

https://github.com/DyoRizqal/koinci/security

Informasi yang disarankan dalam laporan:

- Versi aplikasi.
- Versi Android.
- Deskripsi kerentanan.
- Langkah reproduksi.
- Potensi dampak.
- Bukti pendukung yang telah disamarkan.

Jangan mempublikasikan kerentanan sensitif,
data pribadi, atau informasi keuangan pengguna
melalui GitHub Issues.

## 8. Responsible Disclosure

Pengembang menghargai pelaporan kerentanan
yang dilakukan secara bertanggung jawab.

Pelapor diharapkan memberikan kesempatan kepada
pengembang untuk melakukan investigasi dan
perbaikan sebelum mempublikasikan informasi
kerentanan secara terbuka.

## 9. User Security Recommendations

- Unduh APK hanya melalui kanal resmi.
- Gunakan versi aplikasi terbaru.
- Jangan menonaktifkan Google Play Protect.
- Gunakan pengamanan perangkat Android.
- Lakukan backup data secara berkala.
- Jangan membagikan data keuangan pribadi.

## 10. Privacy Policy

Informasi mengenai pengelolaan data pengguna
tersedia pada dokumen berikut:

[Privacy Policy](./PRIVACY.md)

---

Maintained by DyoRizqal.

© 2026 KOINCI. All rights reserved.

Independently developed. Community supported.
