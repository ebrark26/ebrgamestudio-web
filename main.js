/* ==========================================================================
   EBR Game Studio — Dil Geçişi, E-posta Kopyalama & Scroll Reveal
   ========================================================================== */

const translations = {
  tr: {
    nav_games: "Oyunlar",
    nav_indev: "Geliştiriliyor",
    nav_studio: "Stüdyo",
    nav_contact: "İletişim",
    hero_title: "Mobil oyunlar tasarlıyor ve geliştiriyoruz.",
    hero_sub: "İstanbul merkezli bağımsız oyun stüdyosu.",
    hero_stats: "2 Yayınlanan · 2 Simülasyon Geliştiriliyor",
    hero_cta: "Oyunlara Bak",
    sec_games: "Oyunlar",
    g1_desc:
      "Sıfırdan içerik kanalı kurup ekipmanını yükselttiğin, izlenmeleri büyüterek kendi stüdyonu yönettiğin mobil idle tycoon oyunu.",
    g2_desc:
      "Eşyaları doğru yerine yerleştirip düzen kurduğun, sakin temposu ve dokunsal hissiyle öne çıkan mobil bulmaca oyunu.",
    g2_tag: "Bulmaca",
    game_platform: "Android · Ücretsiz",
    privacy_link: "Gizlilik Politikası",
    sec_indev: "Geliştiriliyor",
    indev_sub: "Yeni projeler",
    sim1_stage: "Aktif Geliştirme",
    sim1_title: "İsimsiz Simülasyon #1",
    sim1_desc:
      "Derin sistem etkileşimleri ve uzun soluklu ilerleme üzerine kurulu yeni mobil simülasyon projemiz aktif geliştirme aşamasında.",
    sim2_stage: "Erken Geliştirme",
    sim2_title: "İsimsiz Simülasyon #2",
    sim2_desc:
      "Farklı bir dünya ve mekanik düzeni kuran ikinci simülasyon oyunumuz çekirdek tasarım ve prototip sürecinde.",
    sec_studio: "Stüdyo",
    studio_body:
      "EBR Game Studio, İstanbul merkezli bağımsız bir mobil oyun stüdyosu. Derinliği olan sistemleri sade, akıcı ve mobilde oynaması gerçekten keyifli oyunlara dönüştürmeye odaklanıyoruz. Tüm projelerimizi kendi içimizde tasarlayıp geliştiriyoruz.",
    fact1_k: "Odak",
    fact1_v: "Simülasyon, Tycoon & Bulmaca",
    fact2_k: "Platform",
    fact3_k: "Konum",
    fact3_v: "İstanbul, Türkiye",
    fact4_k: "İletişim",
    footer_privacy: "Gizlilik Politikaları",
    copy_btn: "Kopyala",
    copied_btn: "Kopyalandı"
  },
  en: {
    nav_games: "Games",
    nav_indev: "In Development",
    nav_studio: "Studio",
    nav_contact: "Contact",
    hero_title: "We design and build mobile games.",
    hero_sub: "Independent game studio based in Istanbul.",
    hero_stats: "2 Released · 2 Simulations in Development",
    hero_cta: "View Games",
    sec_games: "Games",
    g1_desc:
      "A mobile idle tycoon where you start a channel from scratch, upgrade your gear, and grow your own studio.",
    g2_desc:
      "A calm, tactile mobile puzzle about placing every piece where it naturally belongs.",
    g2_tag: "Puzzle",
    game_platform: "Android · Free",
    privacy_link: "Privacy Policy",
    sec_indev: "In Development",
    indev_sub: "Upcoming titles",
    sim1_stage: "In Production",
    sim1_title: "Unannounced Simulation #1",
    sim1_desc:
      "A new mobile simulation built around layered systems and long-term progression, currently in active production.",
    sim2_stage: "Early Development",
    sim2_title: "Unannounced Simulation #2",
    sim2_desc:
      "Our second simulation project, set in a distinct world, currently in core design and systems prototyping.",
    sec_studio: "Studio",
    studio_body:
      "EBR Game Studio is an independent mobile game studio based in Istanbul. We focus on turning deep systems into clean, responsive games that genuinely feel good to play on mobile. Everything is designed and built in-house.",
    fact1_k: "Focus",
    fact1_v: "Simulation, Tycoon & Puzzle",
    fact2_k: "Platform",
    fact3_k: "Location",
    fact3_v: "Istanbul, Turkey",
    fact4_k: "Contact",
    footer_privacy: "Privacy Policies",
    copy_btn: "Copy",
    copied_btn: "Copied"
  }
};

let currentLang = "tr";

function applyLanguage(lang) {
  const safeLang = translations[lang] ? lang : "tr";
  currentLang = safeLang;
  const dict = translations[safeLang];

  document.documentElement.lang = safeLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === safeLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  try {
    localStorage.setItem("ebr_lang", safeLang);
  } catch {
    // Depolama erişimi kapalıysa sessizce devam et
  }
}

function initLanguage() {
  let saved = "tr";
  try {
    const stored = localStorage.getItem("ebr_lang");
    if (stored && translations[stored]) {
      saved = stored;
    }
  } catch {
    saved = "tr";
  }

  applyLanguage(saved);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });
}

function copyTextFallback(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand("copy");
  } catch {
    // Kopyalama desteklenmiyorsa sessizce geç
  }
  document.body.removeChild(area);
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copy-btn");
  if (!copyBtn) return;

  let resetTimer;
  copyBtn.addEventListener("click", () => {
    const email = "ebrgamestudio@gmail.com";
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).catch(() => copyTextFallback(email));
    } else {
      copyTextFallback(email);
    }

    copyBtn.textContent = translations[currentLang].copied_btn;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyBtn.textContent = translations[currentLang].copy_btn;
    }, 1600);
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  initCopyEmail();
  initScrollReveal();
});
