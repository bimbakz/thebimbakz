import { SITE_CONFIG } from "../config.js";

const SVG_NS = "http://www.w3.org/2000/svg";

const PLATFORM_ICONS = Object.freeze({
  instagram: (svg) => {
    appendSvgEl(svg, "rect", { x: "3", y: "3", width: "18", height: "18", rx: "5" });
    appendSvgEl(svg, "circle", { cx: "12", cy: "12", r: "4" });
    appendSvgEl(svg, "circle", { cx: "17.5", cy: "6.5", r: "1", fill: "currentColor", stroke: "none" });
  },
  telegram: (svg) => {
    appendSvgEl(svg, "path", {
      d: "M21 4L3.5 11.2c-.8.3-.8 1.5 0 1.8l4.5 1.5 1.8 5.4c.2.7 1.1.9 1.6.3l2.6-2.9 4.4 3.2c.6.4 1.5.1 1.7-.7L22 5.2c.1-.8-.4-1.4-1-1.2z",
    });
    appendSvgEl(svg, "path", { d: "M8 14.5L18.5 7.5" });
  },
  tiktok: (svg) => {
    appendSvgEl(svg, "path", {
      d: "M14 4v10.2a3.8 3.8 0 1 1-2.8-3.7",
    });
    appendSvgEl(svg, "path", {
      d: "M14 4c.4 2.4 2.1 4.1 4.5 4.4",
    });
  },
  whatsapp: (svg) => {
    appendSvgEl(svg, "path", {
      d: "M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9",
    });
    appendSvgEl(svg, "path", {
      d: "M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1",
    });
  },
  email: (svg) => {
    appendSvgEl(svg, "rect", { x: "3", y: "5", width: "18", height: "14", rx: "2.5" });
    appendSvgEl(svg, "path", { d: "M4 7l8 6 8-6" });
  },
});

const WHATSAPP_HOSTS = new Set(["wa.me", "api.whatsapp.com", "chat.whatsapp.com"]);

function appendSvgEl(parent, tag, attrs) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
  parent.appendChild(el);
  return el;
}

function createPlatformIcon(key) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  const draw = PLATFORM_ICONS[key];
  if (draw) {
    draw(svg);
  }
  return svg;
}

function createArrowIcon() {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "18");
  svg.setAttribute("height", "18");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.1");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  appendSvgEl(svg, "line", { x1: "7", y1: "17", x2: "17", y2: "7" });
  appendSvgEl(svg, "polyline", { points: "9 7 17 7 17 15" });
  return svg;
}

/**
 * Разрешает только безопасные HTTPS URL.
 */
function sanitizeHttpsUrl(rawValue) {
  if (typeof rawValue !== "string") return null;
  const trimmed = rawValue.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return null;
    if (!parsed.hostname || parsed.username || parsed.password) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

/**
 * Принимает либо прямую HTTPS-ссылку WhatsApp (wa.me, api.whatsapp.com, chat.whatsapp.com),
 * либо международный номер телефона (только цифры).
 */
function sanitizeWhatsAppUrl(rawValue) {
  if (typeof rawValue !== "string") return null;
  const trimmed = rawValue.trim();
  if (!trimmed) return null;

  if (/^[1-9]\d{7,14}$/.test(trimmed)) {
    return `https://wa.me/${trimmed}`;
  }

  const httpsUrl = sanitizeHttpsUrl(trimmed);
  if (!httpsUrl) return null;

  try {
    const parsed = new URL(httpsUrl);
    if (!WHATSAPP_HOSTS.has(parsed.hostname.toLowerCase())) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

/**
 * Разрешает только корректный mailto: URL или чистый email-адрес.
 */
function sanitizeEmailUrl(rawValue) {
  if (typeof rawValue !== "string") return null;
  const trimmed = rawValue.trim();
  if (!trimmed) return null;

  const candidate = trimmed.toLowerCase().startsWith("mailto:")
    ? trimmed.slice(7).trim()
    : trimmed;

  const email = candidate.split("?")[0].trim();
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) return null;
  return `mailto:${email}`;
}

function buildDirectContacts() {
  const { contacts, contactVisibility } = SITE_CONFIG;
  const items = [];

  if (contactVisibility.telegram) {
    const href = sanitizeHttpsUrl(contacts.TELEGRAM_URL);
    if (href) {
      items.push({
        key: "telegram",
        name: "Telegram",
        href,
        external: true,
      });
    }
  }

  if (contactVisibility.whatsapp) {
    const rawWa = contacts.WHATSAPP_URL || contacts.WHATSAPP_NUMBER || "";
    const href = sanitizeWhatsAppUrl(rawWa);
    if (href) {
      items.push({
        key: "whatsapp",
        name: "WhatsApp",
        href,
        external: true,
      });
    }
  }

  if (contactVisibility.email) {
    const href = sanitizeEmailUrl(contacts.EMAIL_URL);
    if (href) {
      items.push({
        key: "email",
        name: "Email",
        href,
        external: false,
      });
    }
  }

  return items;
}

function buildSocialItems() {
  const { contacts, contactVisibility } = SITE_CONFIG;
  const items = [];

  if (contactVisibility.instagram) {
    const href = sanitizeHttpsUrl(contacts.INSTAGRAM_URL);
    if (href) {
      items.push({
        key: "instagram",
        name: "Instagram",
        href,
        external: true,
      });
    }
  }

  if (contactVisibility.tiktok) {
    const href = sanitizeHttpsUrl(contacts.TIKTOK_URL);
    if (href) {
      items.push({
        key: "tiktok",
        name: "TikTok",
        href,
        external: true,
      });
    }
  }

  return items;
}

function renderCardGrid(containerId, items, emptyMessage) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.textContent = "";

  if (items.length === 0) {
    const section = container.closest("section");
    if (section && !emptyMessage) {
      section.hidden = true;
      return;
    }
    const empty = document.createElement("div");
    empty.className = "contacts-empty";
    const text = document.createElement("p");
    text.textContent = emptyMessage;
    empty.appendChild(text);
    container.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const item of items) {
    const link = document.createElement("a");
    link.className = "contact-card";
    link.href = item.href;
    if (item.external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    const iconWrap = document.createElement("span");
    iconWrap.className = "contact-icon";
    iconWrap.appendChild(createPlatformIcon(item.key));

    const meta = document.createElement("span");
    meta.className = "contact-meta";

    const name = document.createElement("span");
    name.className = "contact-name";
    name.textContent = item.name;

    meta.appendChild(name);

    const arrow = document.createElement("span");
    arrow.className = "contact-arrow";
    arrow.appendChild(createArrowIcon());

    link.appendChild(iconWrap);
    link.appendChild(meta);
    link.appendChild(arrow);
    fragment.appendChild(link);
  }

  container.appendChild(fragment);
}

function setupReveal() {
  const nodes = document.querySelectorAll(".reveal");
  if (nodes.length === 0) return;

  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );

  nodes.forEach((el) => observer.observe(el));
}

function setupHeaderAutoHide() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const mobileQuery = window.matchMedia("(max-width: 640px)");
  const fadeDistance = 140;
  const smoothing = 0.18;

  let targetProgress = 0;
  let currentProgress = 0;
  let headerHeight = header.offsetHeight || 54;
  let rafId = 0;

  const resetHeader = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    targetProgress = 0;
    currentProgress = 0;
    header.style.transform = "";
    header.style.opacity = "";
    header.style.pointerEvents = "";
  };

  const applyFrame = () => {
    const delta = targetProgress - currentProgress;
    if (Math.abs(delta) < 0.0008) {
      currentProgress = targetProgress;
      rafId = 0;
    } else {
      currentProgress += delta * smoothing;
      rafId = window.requestAnimationFrame(applyFrame);
    }

    const offsetPx = -(currentProgress * headerHeight);
    const easedOpacity = Math.max(0, 1 - Math.pow(currentProgress, 1.35));

    header.style.transform = `translate3d(0, ${offsetPx.toFixed(3)}px, 0)`;
    header.style.opacity = easedOpacity.toFixed(4);
    header.style.pointerEvents = currentProgress >= 0.96 ? "none" : "";
  };

  const syncTarget = () => {
    if (!mobileQuery.matches) {
      resetHeader();
      return;
    }

    const scrollY = Math.max(0, window.scrollY || 0);
    targetProgress = Math.min(1, scrollY / fadeDistance);

    if (!rafId) {
      rafId = window.requestAnimationFrame(applyFrame);
    }
  };

  const onResize = () => {
    headerHeight = header.offsetHeight || 54;
    syncTarget();
  };

  window.addEventListener("scroll", syncTarget, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", onResize);
  }

  // Первичная установка без рывка при загрузке не в начале страницы
  if (mobileQuery.matches) {
    const scrollY = Math.max(0, window.scrollY || 0);
    targetProgress = Math.min(1, scrollY / fadeDistance);
    currentProgress = targetProgress;
    applyFrame();
  }
}

function setCurrentYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setCurrentYear();
  renderCardGrid(
    "contacts-grid",
    buildDirectContacts(),
    "Контакты появятся после заполнения ссылок в src/config.js."
  );
  renderCardGrid(
    "social-grid",
    buildSocialItems(),
    ""
  );
  setupHeaderAutoHide();
  setupReveal();
});
