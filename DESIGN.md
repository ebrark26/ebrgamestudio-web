# EBR Game Studio — Design System & Anti-Slop Guide

Bu doküman `ebrgamestudio.com` sitesinin görsel kimliğini ve tasarım kurallarını sabitler.

## 1. Renk Paleti
- **Ana Zemin (`--bg`):** `#131210`
- **Kart / Panel Yüzeyi (`--surface`):** `#1B1916` (Hover: `#22201C`)
- **Footer Zemini (`--footer`):** `#171512`
- **Ana Yazı (`--ink`):** `#ECE6DC` / **Bölüm Başlığı (`--heading-accent`):** `#F08A54`
- **Oyun Başlığı Renkleri:** `#F2864B` (`Viral Fenomen` / `Gizli Simülasyon #1`) · `#EBC074` (`Derle Topla` / `Gizli Simülasyon #2`)
- **Marka Vurgu Rengi (`--accent`):** `#DF612D`

## 2. Tipografi & Konum
- **Başlıklar:** `Archivo` (`600`, `700`, `800`) · **Gövde:** `DM Sans` (`400`, `500`, `600`)
- **Konum / Dil:** `Türkiye` / `Turkey` (TR + EN)

## 3. Dosyalar & Sayfalar
- **`index.html` / `style.css` / `main.js`:** Ana vitrin, Oyun Detay Modalı, Geliştirme Günlüğü, mobil çekmece menü, scrollspy ve ince Easter egg.
- **`press.html`:** Basın & yayıncı kiti (logolar, renk paleti, görseller).
- **`404.html`:** Özel koyu tema 404 sayfası.
- **`app-ads.txt`:** AdMob & Google Play doğrulama dosyası.

## 4. Oyun Görselleri ve Hover Videosu Ekleme
- Statik görselleri değiştirmek için `assets/hero-studio.jpg`, `assets/games/creator-clicker.jpg`, `assets/games/inplace.jpg` dosyalarını aynı isimle değiştir.
- Oyun detay modalına ekstra ekran görüntüleri (`gallery: [...]`) veya kart hover'ına sessiz oynanış videosu (`previewVideo: "assets/games/..."`) eklemek için `main.js` içindeki `GAME_DATA` alanını doldurman yeterli.
