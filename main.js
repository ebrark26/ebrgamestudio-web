/* ==========================================================================
   EBR Game Studio — Dil Geçişi, E-posta Kopyalama & Dokunsal Etkileşimler
   ========================================================================== */

const translations = {
  tr: {
    nav_games: "Oyunlar",
    nav_indev: "Geliştiriliyor",
    nav_studio: "Stüdyo",
    nav_contact: "İletişim",
    hero_title: "Kendine has dünyalar, akıcı oyunlar",
    hero_sub:
      "Türkiye merkezli bağımsız oyun stüdyosu — Android'de yayında, yakında Steam ve App Store'da.",
    hero_stats: "2 Yayınlanan · 2 Gizli Simülasyon",
    hero_cta: "Oyunlara Bak",
    sec_games: "Oyunlar",
    g1_title: "Viral Fenomen: Idle Tycoon",
    g1_desc:
      "Sıfırdan içerik kanalı kurup ekipmanını yükselttiğin, izlenmeleri büyüterek kendi stüdyonu yönettiğin mobil idle tycoon oyunu.",
    g2_title: "Derle Topla: Düzen Bulmacası",
    g2_desc:
      "Eşyaları doğru yerine yerleştirip düzen kurduğun, sakin temposu ve dokunsal hissiyle öne çıkan mobil bulmaca oyunu.",
    g2_tag: "Bulmaca",
    game_platform: "Android · Ücretsiz",
    soon_tag: "Yakında",
    sec_indev: "Geliştiriliyor",
    indev_sub: "Yeni projeler",
    sim1_stage: "Aktif Geliştirme",
    sim1_title: "Gizli Simülasyon Oyunu #1",
    sim1_desc:
      "Derin sistem etkileşimleri ve uzun soluklu ilerleme üzerine kurulu yeni simülasyon projemiz aktif geliştirme aşamasında.",
    sim2_stage: "Erken Geliştirme",
    sim2_title: "Gizli Simülasyon Oyunu #2",
    sim2_desc:
      "Farklı bir dünya ve mekanik düzeni kuran ikinci simülasyon oyunumuz çekirdek tasarım ve prototip sürecinde.",
    sec_studio: "Stüdyo",
    studio_body:
      "EBR Game Studio, Türkiye merkezli bağımsız bir oyun stüdyosu. Derinliği olan sistemleri sade, akıcı ve oynaması gerçekten keyifli oyunlara dönüştürmeye odaklanıyoruz. Tüm projelerimizi kendi içimizde tasarlayıp geliştiriyoruz.",
    fact1_k: "Odak",
    fact1_v: "Simülasyon, Tycoon & Bulmaca",
    fact2_k: "Platformlar",
    fact3_k: "Konum",
    fact3_v: "Türkiye",
    fact4_k: "İletişim",
    plat_steam: "Steam · Yakında",
    plat_appstore: "App Store · Yakında",
    footer_privacy: "Gizlilik Politikaları",
    send_email_btn: "E-posta Gönder",
    copy_btn: "Kopyala",
    copied_btn: "Kopyalandı"
  },
  en: {
    nav_games: "Games",
    nav_indev: "In Development",
    nav_studio: "Studio",
    nav_contact: "Contact",
    hero_title: "Distinct worlds, tactile games",
    hero_sub:
      "Independent game studio from Turkey — live on Android, coming soon to Steam & App Store.",
    hero_stats: "2 Released · 2 Secret Simulations",
    hero_cta: "View Games",
    sec_games: "Games",
    g1_title: "Creator Clicker: Idle Empire",
    g1_desc:
      "A mobile idle tycoon where you start a channel from scratch, upgrade your gear, and grow your own studio.",
    g2_title: "Shipshape: Tidy Up Puzzle",
    g2_desc:
      "A calm, tactile mobile puzzle about placing every piece where it naturally belongs.",
    g2_tag: "Puzzle",
    game_platform: "Android · Free",
    soon_tag: "Soon",
    sec_indev: "In Development",
    indev_sub: "Upcoming titles",
    sim1_stage: "In Production",
    sim1_title: "Secret Simulation Game #1",
    sim1_desc:
      "A new simulation project built around layered systems and long-term progression, currently in active production.",
    sim2_stage: "Early Development",
    sim2_title: "Secret Simulation Game #2",
    sim2_desc:
      "Our second simulation project, set in a distinct world, currently in core design and systems prototyping.",
    sec_studio: "Studio",
    studio_body:
      "EBR Game Studio is an independent game studio based in Turkey. We focus on turning deep systems into clean, responsive games that genuinely feel good to play. Everything is designed and built in-house.",
    fact1_k: "Focus",
    fact1_v: "Simulation, Tycoon & Puzzle",
    fact2_k: "Platforms",
    fact3_k: "Location",
    fact3_v: "Turkey",
    fact4_k: "Contact",
    plat_steam: "Steam · Soon",
    plat_appstore: "App Store · Soon",
    footer_privacy: "Privacy Policies",
    send_email_btn: "Send Email",
    copy_btn: "Copy",
    copied_btn: "Copied"
  }
};

let currentLang = "tr";

function prefersReducedMotion() {
  return (
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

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

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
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
    { threshold: 0.1 }
  );

  items.forEach((el) => observer.observe(el));
}

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    bar.style.width = `${pct.toFixed(1)}%`;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
}

function initCardSpotlights() {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll("[data-spotlight]").forEach((card) => {
    const media = card.querySelector(".media-crop img");

    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--mx", `${x.toFixed(0)}px`);
      card.style.setProperty("--my", `${y.toFixed(0)}px`);

      if (media) {
        const nx = (x / rect.width - 0.5) * -8;
        const ny = (y / rect.height - 0.5) * -6;
        media.style.setProperty("--px", `${nx.toFixed(1)}px`);
        media.style.setProperty("--py", `${ny.toFixed(1)}px`);
      }
    });

    card.addEventListener("mouseleave", () => {
      if (media) {
        media.style.setProperty("--px", "0px");
        media.style.setProperty("--py", "0px");
      }
    });
  });
}

function initLogoSnap() {
  if (prefersReducedMotion()) return;
  const brand = document.querySelector(".brand-link");
  if (!brand) return;
  brand.classList.add("logo-snap");
}

document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  initCopyEmail();
  initScrollReveal();
  initScrollProgress();
  initCardSpotlights();
  initLogoSnap();
});
