# EBR Game Studio — Design System & Anti-Slop Guide

Bu doküman `ebrgamestudio.com` sitesinin görsel kimliğini ve tasarım kurallarını sabitler. Yeni bölüm, oyun veya görsel eklerken bu rehbere uyulur.

## 1. Renk Paleti
- **Ana Zemin (`--bg`):** `#131210` (Mat sıcak kömür — saf `#000000` ve mor/lacivert kullanılmaz)
- **Kart / Panel Yüzeyi (`--surface`):** `#1B1916` (Hover: `#22201C`)
- **Footer Zemini (`--footer`):** `#171512`
- **Ana Yazı (`--ink`):** `#ECE6DC` (Sıcak kemik beyazı)
- **İkincil Yazı (`--muted`):** `#9A9389`
- **Sessiz Meta Yazı (`--ash`):** `#666058`
- **Yapısal Çizgi (`--edge`):** `rgba(236, 230, 220, 0.08)`
- **Marka Vurgu Rengi (`--accent`):** `#DF612D` (Logodaki `R` harfinin turuncu karesinden gelir; sadece küçük vurgu kareleri, aktif dil çizgisi ve buton/link hover anlarında kullanılır)

## 2. Tipografi
- **Başlıklar:** `Archivo` (`600`, `700`, `800`), sıkı tracking (`-0.03em`)
- **Gövde Metni:** `DM Sans` (`400`, `500`, `600`), satır yüksekliği `1.65`
- **Tam Türkçe destekli (`ğ ü ş İ ı ö ç`)** — `Inter`, `Roboto` veya italik serif vurgu kelimesi kullanılmaz.

## 3. Logo & İkon Kullanımı
- **`assets/logo-ebr.svg` (`EBR GAME STUDIO`):** Header, footer, oyun açılış ekranları ve geniş banner alanları.
- **`assets/favicon-ebr.svg` (kare `E` + turuncu kare amblemi):** Tarayıcı sekmesi ikonu (favicon), mobil ana ekran ikonu ve sosyal medya / Play Store profil avatarları.

## 4. Anti-Slop Yasak Listesi
1. Başlık üstünde noktalı, tümü büyük harfli eyebrow (`● ... · 2026`) yok.
2. Başlık içinde tek kelimeyi renkli italik serif yapma hilesi yok.
3. `01 / 02 / 03` numaralı ajans başlıkları veya yapay 3 maddelik manifesto kartları yok.
4. Turuncu konturlu durum rozetleri (`[ YAYINDA · ANDROID ]`) veya ağır neon çerçeveler yok.
5. Arka planda CSS radial turuncu/mor glow topları yok.
6. Geliştirilmekte olan gizli oyunların adını veya oynanış fikrini ifşa eden metinler yok.

## 5. Oyun Görsellerini Değiştirme
Gerçek oyun görsellerini eklemek için sadece aynı dosya adıyla üzerine yazman yeterli:
- `assets/hero-studio.jpg` (Ana stüdyo kapak görseli — 16:9)
- `assets/games/creator-clicker.jpg` (Creator Clicker: Idle Empire — 16:9)
- `assets/games/inplace.jpg` (Yerli Yerinde / In Place — 16:9)
