# EBR Game Studio — Design System & Anti-Slop Guide

Bu doküman `ebrgamestudio.com` sitesinin görsel kimliğini ve tasarım kurallarını sabitler.

## 1. Renk Paleti & Çift Tema
- **Koyu Tema (varsayılan):** Zemin `#131210` · Kart `#1B1916` · Yazı `#ECE6DC` · Vurgu `#DF612D`
- **Sıcak Kağıt Açık Tema (`[data-theme="light"]`):** Zemin `#F5F0E6` · Kart `#ECE5D8` · Yazı `#1A1815` · Vurgu `#C94E1E`
- **Oyun Alt Vurguları & Modal:** `#F2864B` (`Viral Fenomen` / `Gizli Simülasyon #1`) · `#EBC074` (`Derle Topla` / `Gizli Simülasyon #2`)

## 2. Tipografi & Konum
- **Başlıklar:** `Archivo` (`600`, `700`, `800`) · **Gövde:** `DM Sans` (`400`, `500`, `600`)
- **Konum / Dil:** `Türkiye` / `Turkey` (TR + EN)

## 3. Dosyalar & Sayfalar
- **`index.html` / `style.css` / `main.js`:** Ana vitrin, Çift Tema (Koyu / Sıcak Açık), Split-Spine Akordeon, Oyun Detay Modalı, Stüdyo Günlüğü, SSS Akordeonu, 3D İzometrik `E` eğimi, mobil çekmece menü, scrollspy ve Yukarı Çık butonu.
- **`404.html`:** Tema uyumlu özel 404 sayfası.
- **`app-ads.txt`:** AdMob & Google Play doğrulama dosyası.

## 4. Oyun Görselleri ve Hover Videosu Ekleme
- Statik görselleri değiştirmek için `assets/hero-studio.jpg`, `assets/games/creator-clicker.jpg`, `assets/games/inplace.jpg` dosyalarını aynı isimle değiştir.
- Oyun detay modalına ekstra ekran görüntüleri (`gallery: [...]`) veya kart hover'ına sessiz oynanış videosu (`previewVideo: "assets/games/..."`) eklemek için `main.js` içindeki `GAME_DATA` alanını doldurman yeterli.
