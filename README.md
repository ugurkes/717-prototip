# 717 Grup — Öncesi / Sonrası Web Sitesi Prototipi

Görsel prototip. **`index.html`** dosyasına çift tıklayarak açın — kurulum, sunucu veya
internet bağlantısı gerekmez. Klasörü zip'leyip gönderirseniz karşı taraf da aynı şekilde açar.

---

## İçerik

| Klasör | Ne var |
|---|---|
| `index.html` | Kıyas giriş ekranı — iki versiyona ve sayfa sayfa karşılaştırmaya buradan girilir |
| `oncesi/` | Mevcut sitenin görsel klonu (5 sayfa). Kusurlar dahil korunmuştur |
| `sonrasi/` | Yenilenmiş kullanıcı deneyimi (5 sayfa) |
| `assets/` | CSS, JS, font, görsel, logo |
| `_ekran-goruntuleri/` | Öncesi/sonrası karşılaştırma görselleri |

Her iki versiyonun üstündeki koyu çubuktan aynı sayfanın diğer hâline tek tıkla geçilir.

---

## Bu bir prototiptir — çalışmayanlar

Form gönderimi, e-posta, CRM kaydı, gerçek WhatsApp entegrasyonu, backend ve analytics **yoktur**.
İletişim formu görsel olarak doğrulama yapar ve sahte bir başarı ekranı gösterir; hiçbir yere veri
göndermez. WhatsApp butonundaki numara yer tutucudur (`900000000000`).

---

## Doldurulması gereken yer tutucular

| Nerede | Şu an | Ne gerekiyor |
|---|---|---|
| Anasayfa · Rakamlar | 10+ / 40+ / 120K+ / 25+ | Gerçek değerler (sayfada "örnektir" notu var) |
| Hakkımızda · Rakamlar | 10+ / 40+ / 5+ | Gerçek değerler |
| Anasayfa · Referans | "Örnek Referans" + %38 / %92 / −%64 / 4,7 | Gerçek müşteri sözü ve metrikler |
| WhatsApp butonu | `wa.me/900000000000` | Gerçek WhatsApp Business numarası |
| İletişim · Harita | Ofis fotoğrafı | Gömülü harita (canlı sürümde) |

Hepsi ilgili HTML dosyasında düz metin olarak durur; değiştirmek birkaç dakikalık iştir.

---

## Karar bekleyen konu

**KVKK sayfasındaki bilgiler alt bilgiyle çelişiyor.** Mevcut sitede:

- Alt bilgi: **717 Bilişim Hiz. Tic. A.Ş.** · `iletisim@717grup.com`
- KVKK sayfası: **717 Bilişim Teknoloji ve Pazarlama A.Ş.** · `info@717grup.com`

"Sonrası" versiyonunda alt bilgideki kullanım esas alınıp tutarlı hale getirildi ve sayfaya bir not
düşüldü. Hangisinin doğru olduğu teyit edilmeli. ("Öncesi" klonunda çelişki olduğu gibi durur.)

---

## "Sonrası" versiyonunda ne değişti

**Anasayfa** 4 hizmet başlığından 9 bölüme çıktı: hero + çift CTA, pazaryeri şeridi, animasyonlu
rakamlar, hizmet kartları, 4 adımlı süreç, "Neden 717", referans, SSS, kapanış CTA.

**Çözümlerimiz** yapışkan içindekiler menüsü kazandı (mobilde yatay chip menü), her hizmet bloğunun
sonunda mikro-CTA var.

**İletişim** gerçek bir form düzenine kavuştu: inline doğrulama, Türkçe hata mesajları, TR telefon
maskesi, **KVKK onay kutusu** (mevcut sitede yok) ve gönderim sonrası başarı ekranı.

**Genel:** yapışkan header, çalışan mobil menü (Esc ile kapanır, odak tuzağı var), sabit WhatsApp
butonu, `prefers-reduced-motion` destekli scroll animasyonları, `lang="tr"`, sayfa başına özgün
başlık ve meta açıklama, 8px'lik tutarlı boşluk sistemi, klavyeyle tam gezinilebilirlik.

---

## Teknik notlar

Statik HTML + el yazımı CSS (token tabanlı). Build adımı, `node_modules`, çalışma zamanı
bağımlılığı yoktur. Font (Archivo) ve tüm görseller yereldir — dış istek yapılmaz.

Görseller WebP'ye çevrildi: **11,4 MB → 732 KB**. Proje toplamı 1,2 MB.

`assets/js/main.js` içindeki scroll animasyonu, sayaçlar ve benzeri modüller üç katmanlı güvenceyle
yazıldı: JavaScript çalışmazsa içerik gizlenmez, IntersectionObserver tetiklenmezse zamanlayıcı
devreye girer. Yani hiçbir senaryoda kullanıcı boş ekran görmez.

---

## "Öncesi" klonunda bilerek korunan kusurlar

Bunlar hata değil, mevcut sitenin birebir yansımasıdır:

- Mobilde hero başlığı ekrandan taşar (`white-space: nowrap`)
- Mobilde menü kontrolü görünmez
- İletişim sayfasında formun yerinde boş gri blok
- `lang="en"`, tüm sayfalarda aynı meta açıklama
- KVKK sayfasındaki unvan/e-posta çelişkisi

---

İçerik, logo ve görseller 717 Bilişim Hiz. Tic. A.Ş.'ye aittir.
