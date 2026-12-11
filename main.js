/* ==========================================================================
   EBR Game Studio — Dil, Tema, Split-Spine, Modal, SSS & Etkileşimler
   ========================================================================== */

// Gerçek oyun ekran görüntülerini veya kısa MP4/WebM önizleme kliplerini buradan ekleyebilirsin.
const GAME_DATA = {
  "creator-clicker": {
    colorClass: "game-title-ember",
    accentVar: "var(--ember)",
    cover: "assets/games/creator-clicker.jpg",
    gallery: [
      "assets/games/creator-clicker.jpg"
      // Örnek ekstra ekran görüntüsü: "assets/games/creator-clicker-2.jpg"
    ],
    previewVideo: "", // Örnek: "assets/games/creator-clicker-clip.mp4"
    playUrl: "https://play.google.com/store/apps/details?id=com.ebrgamestudio.creatorclicker",
    privacyUrl: "https://ebrark26.github.io/creator-clicker-privacy/",
    tr: {
      title: "Viral Fenomen: Idle Tycoon",
      meta: "Idle Tycoon · Android · Ücretsiz",
      desc:
        "Sıfırdan bir içerik üretici kanalı kurup ekipmanını adım adım yükselttiğin, izlenmeleri katlayarak kendi medya stüdyonu büyüttüğün tempolu idle tycoon oyunu.",
      features: [
        "Mikrofondan kameraya onlarca stüdyo ekipmanı yükseltmesi",
        "Çevrimdışı gelir akışı ve hızlı kanal büyüme döngüsü",
        "Türkçe ve İngilizce tam arayüz desteği"
      ]
    },
    en: {
      title: "Creator Clicker: Idle Empire",
      meta: "Idle Tycoon · Android · Free",
      desc:
        "Start a content channel from scratch, upgrade your studio gear step by step, and scale viewership into a full creative empire.",
      features: [
        "Dozens of studio gear upgrades from mics to full camera rigs",
        "Offline progression and brisk channel growth loops",
        "Full English and Turkish localization"
      ]
    }
  },
  shipshape: {
    colorClass: "game-title-gold",
    accentVar: "var(--gold)",
    cover: "assets/games/inplace.jpg",
    gallery: [
      "assets/games/inplace.jpg"
    ],
    previewVideo: "",
    playUrl: "https://play.google.com/store/apps/details?id=com.ebrark.inplace",
    privacyUrl: "https://ebrark26.github.io/inplace-privacy/",
    tr: {
      title: "Derle Topla: Düzen Bulmacası",
      meta: "Bulmaca · Android · Ücretsiz",
      desc:
        "Dağınık eşyaları doğru yerlerine yerleştirerek düzen kurduğun, sakin temposu ve dokunsal yerleşme hissiyle öne çıkan rahatlatıcı bulmaca oyunu.",
      features: [
        "Tek elle kolayca oynanan dokunsal sürükle-bırak mekaniği",
        "Her bölümde farklı oda ve raf düzenleme bulmacaları",
        "Acele ettirmeyen, sakin ve odaklanmayı kolaylaştıran tempo"
      ]
    },
    en: {
      title: "Shipshape: Tidy Up Puzzle",
      meta: "Puzzle · Android · Free",
      desc:
        "A calm, tactile organizing puzzle where every object clicks neatly into where it belongs — designed as a quiet mental reset.",
      features: [
        "Smooth one-handed drag-and-snap puzzle controls",
        "Distinct shelves, desks, and room layouts across levels",
        "Relaxed pacing with zero timer pressure"
      ]
    }
  }
};

const translations = {
  tr: {
    nav_games: "Oyunlar",
    nav_indev: "Geliştiriliyor",
    nav_studio: "Stüdyo",
    nav_faq: "SSS",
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
    details_btn: "Detaylar",
    privacy_link: "Gizlilik Politikası ↗",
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
    sim_targets: "Android · Steam · App Store",
    devlog_title: "Stüdyo Günlüğü",
    log1_date: "Ara 2026",
    log1_text: "ebrgamestudio.com yeni kimliğiyle yayında.",
    log2_date: "Kas 2026",
    log2_text: "Gizli Simülasyon Oyunu #1 çekirdek sistem döngüsü ve denge testleri sürüyor.",
    log3_date: "Eki 2026",
    log3_text: "Derle Topla: Düzen Bulmacası ve Viral Fenomen: Idle Tycoon Google Play'de yayında.",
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
    sec_faq: "Sık Sorulan Sorular",
    faq_sub: "Kısa yanıtlar",
    faq1_q: "Oyunlarınız ücretsiz mi?",
    faq1_a:
      "Evet, şu an Google Play'de yayında olan tüm mobil oyunlarımız ücretsiz olarak indirilebilir ve oynanabilir.",
    faq2_q: "App Store ve Steam sürümleri ne zaman çıkacak?",
    faq2_a:
      "Mevcut oyunların iOS uyarlamaları ve yeni simülasyon projelerimizin Steam sürümleri geliştirme takvimimizde yer alıyor; hazır oldukça buradan duyuracağız.",
    faq3_q: "Hata bildirimi veya öneri için nasıl ulaşabilirim?",
    faq3_a:
      "Oyun adı ve cihaz bilginizle birlikte doğrudan ebrgamestudio@gmail.com adresine e-posta gönderebilirsiniz; tüm geri bildirimleri okuyoruz.",
    faq4_q: "Oyuncu verileri nasıl işleniyor?",
    faq4_a:
      "Bu web sitesi çerez kullanmaz veya kişisel veri toplamaz. Oyunlarımızın ayrıntılı veri ve gizlilik politikalarına alt kısımdaki bağlantılardan ulaşabilirsiniz.",
    footer_privacy: "Gizlilik Politikaları",
    send_email_btn: "E-posta Gönder",
    copy_btn: "Kopyala",
    copied_btn: "Kopyalandı",
    theme_to_light: "Açık temaya geç",
    theme_to_dark: "Koyu temaya geç",
    scroll_top_label: "Sayfanın başına dön",
    toast_secret: "EBR — Çekirdek tasarım modülü açıldı."
  },
  en: {
    nav_games: "Games",
    nav_indev: "In Development",
    nav_studio: "Studio",
    nav_faq: "FAQ",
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
    details_btn: "Details",
    privacy_link: "Privacy Policy ↗",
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
    sim_targets: "Android · Steam · App Store",
    devlog_title: "Studio Log",
    log1_date: "Dec 2026",
    log1_text: "ebrgamestudio.com launched with our new studio identity.",
    log2_date: "Nov 2026",
    log2_text: "Secret Simulation Game #1 core systems loop and balance testing underway.",
    log3_date: "Oct 2026",
    log3_text: "Shipshape: Tidy Up Puzzle and Creator Clicker: Idle Empire live on Google Play.",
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
    sec_faq: "Frequently Asked Questions",
    faq_sub: "Quick answers",
    faq1_q: "Are your games free to play?",
    faq1_a:
      "Yes — all of our released mobile titles on Google Play are free to download and play.",
    faq2_q: "When are App Store and Steam releases coming?",
    faq2_a:
      "iOS ports and Steam editions for our upcoming simulation titles are on our roadmap and will be announced here as each milestone nears release.",
    faq3_q: "How can I report a bug or send feedback?",
    faq3_a:
      "Email us directly at ebrgamestudio@gmail.com with the game name and your device details — we read every message.",
    faq4_q: "How is player data handled?",
    faq4_a:
      "This website uses no tracking cookies and collects no personal data. Individual game privacy policies are linked directly in the footer below.",
    footer_privacy: "Privacy Policies",
    send_email_btn: "Send Email",
    copy_btn: "Copy",
    copied_btn: "Copied",
    theme_to_light: "Switch to light theme",
    theme_to_dark: "Switch to dark theme",
    scroll_top_label: "Back to top",
    toast_secret: "EBR — Core design module unlocked."
  }
};

let currentLang = "tr";
let activeModalGameId = null;

function prefersReducedMotion() {
  return (
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).catch(() => copyTextFallback(text));
  }
  copyTextFallback(text);
  return Promise.resolve();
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
    // Sessizce geç
  }
  document.body.removeChild(area);
}

function syncControlLabels() {
  const dict = translations[currentLang];
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    const isLight = document.documentElement.dataset.theme === "light";
    themeBtn.setAttribute("aria-label", isLight ? dict.theme_to_dark : dict.theme_to_light);
  }
  const topBtn = document.getElementById("scroll-top-btn");
  if (topBtn) {
    topBtn.setAttribute("aria-label", dict.scroll_top_label);
  }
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

  syncControlLabels();

  if (activeModalGameId) {
    renderModalContent(activeModalGameId);
  }

  try {
    localStorage.setItem("ebr_lang", safeLang);
  } catch {
    // Sessizce geç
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

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const isLight = document.documentElement.dataset.theme === "light";
    if (isLight) {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = "light";
    }
    syncControlLabels();
    try {
      localStorage.setItem("ebr_theme", isLight ? "dark" : "light");
    } catch {
      // Sessizce geç
    }
  });
}

function initSpineAccordion() {
  const panels = Array.from(document.querySelectorAll(".spine-panel"));
  if (!panels.length) return;

  const activate = (target) => {
    panels.forEach((panel) => {
      const open = panel === target;
      panel.classList.toggle("is-open", open);
      panel.setAttribute("aria-expanded", String(open));
    });
  };

  panels.forEach((panel) => {
    panel.addEventListener("click", () => activate(panel));
    panel.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate(panel);
      }
    });
  });
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copy-btn");
  if (!copyBtn) return;

  let resetTimer;
  copyBtn.addEventListener("click", () => {
    copyText("ebrgamestudio@gmail.com");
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
    { threshold: 0.08 }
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

function initScrollTop() {
  const btn = document.getElementById("scroll-top-btn");
  if (!btn) return;

  const update = () => {
    btn.hidden = window.scrollY < 420;
  };

  window.addEventListener("scroll", update, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
  update();
}

function initCardSpotlights() {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll("[data-spotlight]").forEach((card) => {
    const media = card.querySelector(".media-crop img");
    const emblem = card.querySelector(".iso-emblem");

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

      if (emblem) {
        const ry = (x / rect.width - 0.5) * 14;
        const rx = (y / rect.height - 0.5) * -14;
        emblem.style.setProperty("--rx", `${rx.toFixed(1)}deg`);
        emblem.style.setProperty("--ry", `${ry.toFixed(1)}deg`);
      }
    });

    card.addEventListener("mouseleave", () => {
      if (media) {
        media.style.setProperty("--px", "0px");
        media.style.setProperty("--py", "0px");
      }
      if (emblem) {
        emblem.style.setProperty("--rx", "0deg");
        emblem.style.setProperty("--ry", "0deg");
      }
    });
  });
}

function initLogoSnap() {
  if (prefersReducedMotion()) return;
  const brand = document.querySelector(".brand-link");
  if (brand) brand.classList.add("logo-snap");
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;

  const closeDrawer = () => {
    drawer.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  };

  btn.addEventListener("click", () => {
    const opening = drawer.hidden;
    drawer.hidden = !opening;
    btn.setAttribute("aria-expanded", String(opening));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      closeDrawer();
    }
  });
}

function initScrollspy() {
  const navItems = Array.from(document.querySelectorAll('.nav-links .nav-item[href^="#"]'));
  if (!navItems.length || !("IntersectionObserver" in window)) return;

  const map = new Map();
  navItems.forEach((link) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) map.set(target, link);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navItems.forEach((n) => n.classList.remove("active"));
        const activeLink = map.get(entry.target);
        if (activeLink) activeLink.classList.add("active");
      });
    },
    { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
  );

  map.forEach((_, section) => observer.observe(section));
}

function renderModalContent(gameId) {
  const game = GAME_DATA[gameId];
  if (!game) return;
  const copy = game[currentLang] || game.tr;

  const modalDialog = document.querySelector(".game-modal");
  if (modalDialog && game.accentVar) {
    modalDialog.style.setProperty("--modal-accent", game.accentVar);
  }

  const heroImg = document.getElementById("modal-hero-img");
  const thumbsWrap = document.getElementById("modal-thumbs");
  const metaEl = document.getElementById("modal-meta");
  const titleEl = document.getElementById("modal-title");
  const descEl = document.getElementById("modal-desc");
  const featuresEl = document.getElementById("modal-features");
  const playLink = document.getElementById("modal-play-link");
  const privacyLink = document.getElementById("modal-privacy-link");

  heroImg.src = game.cover;
  heroImg.alt = copy.title;

  thumbsWrap.innerHTML = "";
  if (game.gallery && game.gallery.length > 1) {
    thumbsWrap.hidden = false;
    game.gallery.forEach((src, index) => {
      const tBtn = document.createElement("button");
      tBtn.type = "button";
      tBtn.className = `modal-thumb-btn${index === 0 ? " active" : ""}`;
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${copy.title} ${index + 1}`;
      tBtn.appendChild(img);
      tBtn.addEventListener("click", () => {
        heroImg.src = src;
        thumbsWrap.querySelectorAll(".modal-thumb-btn").forEach((b) => b.classList.remove("active"));
        tBtn.classList.add("active");
      });
      thumbsWrap.appendChild(tBtn);
    });
  } else {
    thumbsWrap.hidden = true;
  }

  metaEl.textContent = copy.meta;
  titleEl.textContent = copy.title;
  titleEl.className = `modal-title ${game.colorClass}`;
  descEl.textContent = copy.desc;

  featuresEl.innerHTML = "";
  copy.features.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    featuresEl.appendChild(li);
  });

  playLink.href = game.playUrl;
  privacyLink.href = game.privacyUrl;
}

function initGameModal() {
  const modal = document.getElementById("game-modal");
  const closeBtn = document.getElementById("modal-close");
  if (!modal || !closeBtn) return;

  const openModal = (gameId) => {
    if (!GAME_DATA[gameId]) return;
    activeModalGameId = gameId;
    renderModalContent(gameId);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    activeModalGameId = null;
    document.body.classList.remove("modal-open");
  };

  document.querySelectorAll("[data-game]").forEach((trigger) => {
    trigger.addEventListener("click", () => openModal(trigger.dataset.game));
    if (trigger.getAttribute("role") === "button") {
      trigger.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openModal(trigger.dataset.game);
        }
      });
    }
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}

function initHoverVideos() {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll(".media-crop[data-game]").forEach((box) => {
    const data = GAME_DATA[box.dataset.game];
    if (!data || !data.previewVideo) return;

    let video = null;
    box.addEventListener("mouseenter", () => {
      if (!video) {
        video = document.createElement("video");
        video.className = "hover-video";
        video.src = data.previewVideo;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        box.appendChild(video);
      }
      video.play().then(() => box.classList.add("video-playing")).catch(() => {});
    });

    box.addEventListener("mouseleave", () => {
      box.classList.remove("video-playing");
      if (video) video.pause();
    });
  });
}

function initEasterEgg() {
  const emblem = document.getElementById("studio-emblem");
  const toast = document.getElementById("studio-toast");
  if (!emblem || !toast) return;

  let clicks = 0;
  let clickTimer;
  let toastTimer;
  let typed = "";

  const trigger = () => {
    const cube = emblem.querySelector(".iso-cube");
    if (cube && !prefersReducedMotion()) {
      cube.classList.remove("cube-spin");
      void cube.offsetWidth;
      cube.classList.add("cube-spin");
    }
    toast.textContent = translations[currentLang].toast_secret;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3500);
  };

  emblem.addEventListener("click", () => {
    clicks += 1;
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => {
      clicks = 0;
    }, 1200);
    if (clicks >= 3) {
      clicks = 0;
      trigger();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.target && /input|textarea/i.test(event.target.tagName)) return;
    if (event.key.length !== 1) return;
    typed = (typed + event.key.toLowerCase()).slice(-3);
    if (typed === "ebr") {
      typed = "";
      trigger();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  initThemeToggle();
  initSpineAccordion();
  initCopyEmail();
  initScrollReveal();
  initScrollProgress();
  initScrollTop();
  initCardSpotlights();
  initLogoSnap();
  initMobileMenu();
  initScrollspy();
  initGameModal();
  initHoverVideos();
  initEasterEgg();
});
