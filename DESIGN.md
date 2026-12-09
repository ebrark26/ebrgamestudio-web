# EBR Game Studio — Design System & Anti-Slop Guide

Bu doküman `ebrgamestudio.com` sitesinin görsel kimliğini ve tasarım kurallarını sabitler. Yeni bölüm, oyun veya görsel eklerken bu rehbere uyulur.

## 1. Renk Paleti
- **Ana Zemin (`--bg`):** `#131210` (Mat sıcak kömür — saf `#000000` ve mor/lacivert kullanılmaz)
- **Kart / Panel Yüzeyi (`--surface`):** `#1B1916` (Hover: `#22201C`)
- **Footer Zemini (`--footer`):** `#171512`
- **Ana Yazı (`--ink`):** `#ECE6DC` / **Başlık (`--heading-ink`):** `#F5EFE4`
- **Oyun Başlığı Renkleri:** `#F2864B` (`Creator Clicker`, aktif simülasyon) · `#EBC074` (`Yerli Yerinde / In Place`, erken simülasyon)
- **İkincil Yazı (`--muted`):** `#9A9389` / **Sessiz Meta (`--ash`):** `#666058`
- **Yapısal Çizgi (`--edge`):** `rgba(236, 230, 220, 0.08)`
- **Marka Vurgu Rengi (`--accent`):** `#DF612D` (Logodaki `R` karesi; başlık kenar çizgisi, CTA butonları, aktif dil çizgisi ve scroll çubuğunda kullanılır)

## 2. Tipografi
- **Başlıklar:** `Archivo` (`600`, `700`, `800`), sıkı tracking (`-0.03em`)
- **Gövde Metni:** `DM Sans` (`400`, `500`, `600`), satır yüksekliği `1.65`
- **Konum / Dil:** `Türkiye` / `Turkey` (TR + EN)

## 3. Logo & İkon Kullanımı
- **`assets/logo-ebr.svg` (`EBR GAME STUDIO`):** Header, footer ve geniş afiş/splash alanları.
- **`assets/mark-e.svg` (İzometrik `E` + turuncu merkez küpü):** Stüdyo bölümü, oyun/uygulama içi stüdyo amblemi ve ikon odaklı alanlar.
- **`assets/favicon-ebr.svg`:** Tarayıcı sekmesi (favicon) ve profil avatarları.

## 4. Platformlar & Gizlilik
- **Aktif Platform:** `Google Play` (oyun kartları ve stüdyo bölümü)
- **Yakında:** `Steam`, `App Store`
- **Gizlilik Politikaları:** Sadece footer'da yer alır (`creator-clicker-privacy`, `inplace-privacy`).

## 5. Anti-Slop & Hareket Kuralları
1. Başlık üstünde noktalı eyebrow (`● ... · 2026`), italik serif kelime veya `01/02/03` ajans numaraları yok.
2. Turuncu konturlu durum rozetleri veya CSS radial glow topları yok.
3. Geliştirilmekte olan gizli oyunların adını veya oynanış fikrini ifşa eden metinler yok.
4. Animasyonlar sadece dokunsal amaçlıdır (scroll ilerleme çizgisi, kart içi fare ışığı, logo kare tıklaması, izometrik küp süzülmesi); `prefers-reduced-motion: reduce` otomatik devre dışı bırakır.

## 6. Oyun Görsellerini Değiştirme
Gerçek oyun görsellerini eklemek için aynı dosya adıyla üzerine yazman yeterli:
- `assets/hero-studio.jpg` (16:9)
- `assets/games/creator-clicker.jpg` (16:9)
- `assets/games/inplace.jpg` (16:9)
