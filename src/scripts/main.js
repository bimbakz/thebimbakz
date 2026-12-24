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
      d: "M20 11.8a8 8 0 0 1-11.8 7L4 20l1.3-4a8 8 0 1 1 14.7-4.2z",
    });
    appendSvgEl(svg, "path", {
      d: "M9.3 8.9c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.1.1-.1.3 0 .5.4.8 1.1 1.5 1.9 1.9.2.1.4.1.5 0l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.6.3-1.6.5-2.6.1a9.4 9.4 0 0 1-4.1-4.1c-.4-1-.2-2 .1-2.6z",
    });
  },
  email: (svg) => {
    appendSvgEl(svg, "rect", { x: "3", y: "5", width: "18", height: "14", rx: "2.5" });
    appendSvgEl(svg, "path", { d: "M4 7l8 6 8-6" });
  },
});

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
  svg.setAttribute("stroke-width", "1.7");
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
  svg.setAttribute("stroke-width", "1.7");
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
 * Формирует безопасную ссылку WhatsApp из международного номера (только цифры).
 */
function buildWhatsAppUrl(rawNumber) {
  if (typeof rawNumber !== "string") return null;
  const trimmed = rawNumber.trim();
  if (!trimmed) return null;
  if (!/^[1-9]\d{7,14}$/.test(trimmed)) return null;
  return `https://wa.me/${trimmed}`;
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

/**
 * Разрешает только локальные относительные пути к изображениям портфолио.
 */
function sanitizeLocalAssetPath(rawPath) {
  if (typeof rawPath !== "string") return null;
  const trimmed = rawPath.trim();
  if (!trimmed) return null;
  if (/^(?:[a-z]+:|\/\/)/i.test(trimmed)) return null;
  if (trimmed.includes("..")) return null;
  if (!/^assets\/[a-zA-Z0-9._\-/]+$/.test(trimmed)) return null;
  return trimmed;
}

function buildContactItems() {
  const { contacts, contactVisibility } = SITE_CONFIG;
  const items = [];

  if (contactVisibility.instagram) {
    const href = sanitizeHttpsUrl(contacts.INSTAGRAM_URL);
    if (href) {
      items.push({
        key: "instagram",
        name: "Instagram",
        desc: "Основной профиль и серии",
        href,
        external: true,
      });
    }
  }

  if (contactVisibility.telegram) {
    const href = sanitizeHttpsUrl(contacts.TELEGRAM_URL);
    if (href) {
      items.push({
        key: "telegram",
        name: "Telegram",
        desc: "Прямая связь и сотрудничество",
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
        desc: "Cinematic-ролики и видеоконтент",
        href,
        external: true,
      });
    }
  }

  if (contactVisibility.whatsapp) {
    const href = buildWhatsAppUrl(contacts.WHATSAPP_NUMBER);
    if (href) {
      items.push({
        key: "whatsapp",
        name: "WhatsApp",
        desc: "Дополнительный способ связи",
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
        desc: "Для деловых предложений",
        href,
        external: false,
      });
    }
  }

  return items;
}

function renderContacts() {
  const container = document.getElementById("contacts-grid");
  if (!container) return;

  const items = buildContactItems();
  container.textContent = "";

  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "contacts-empty";
    const text = document.createElement("p");
    text.textContent =
      "Контакты появятся здесь после заполнения ссылок в файле конфигурации src/config.js.";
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

    const desc = document.createElement("span");
    desc.className = "contact-desc";
    desc.textContent = item.desc;

    meta.appendChild(name);
    meta.appendChild(desc);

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

function renderPortfolio() {
  const container = document.getElementById("portfolio-grid");
  if (!container) return [];

  const validItems = SITE_CONFIG.portfolio
    .map((entry) => {
      const src = sanitizeLocalAssetPath(entry.src);
      if (!src) return null;
      return {
        src,
        alt: typeof entry.alt === "string" && entry.alt.trim() ? entry.alt.trim() : "Автомобильная фотография the.bimbakz",
        title: typeof entry.title === "string" ? entry.title.trim() : "",
        orientation: entry.orientation === "portrait" ? "portrait" : "landscape",
      };
    })
    .filter(Boolean);

  container.textContent = "";
  const fragment = document.createDocumentFragment();

  validItems.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `portfolio-item portfolio-item--${item.orientation}`;
    button.setAttribute("data-index", String(index));
    button.setAttribute(
      "aria-label",
      item.title ? `Открыть фото: ${item.title}` : `Открыть фото ${index + 1}`
    );

    const img = document.createElement("img");
    img.className = "portfolio-image";
    img.src = item.src;
    img.alt = item.alt;
    img.loading = "lazy";
    img.decoding = "async";

    const caption = document.createElement("span");
    caption.className = "portfolio-caption";

    const title = document.createElement("span");
    title.className = "portfolio-title";
    title.textContent = item.title || `Кадр ${String(index + 1).padStart(2, "0")}`;

    const expand = document.createElement("span");
    expand.className = "portfolio-expand";
    expand.textContent = "Открыть";

    caption.appendChild(title);
    caption.appendChild(expand);

    button.appendChild(img);
    button.appendChild(caption);
    fragment.appendChild(button);
  });

  container.appendChild(fragment);
  return validItems;
}

function setupLightbox(items) {
  const modal = document.getElementById("lightbox");
  const image = document.getElementById("lightbox-image");
  const caption = document.getElementById("lightbox-caption");
  const counter = document.getElementById("lightbox-counter");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const grid = document.getElementById("portfolio-grid");

  if (!modal || !image || !caption || !counter || !prevBtn || !nextBtn || !grid) return;
  if (items.length === 0) return;

  let currentIndex = 0;
  let lastTrigger = null;

  const updateSlide = (index) => {
    const total = items.length;
    currentIndex = (index + total) % total;
    const current = items[currentIndex];
    image.src = current.src;
    image.alt = current.alt;
    caption.textContent = current.title || `Кадр ${String(currentIndex + 1).padStart(2, "0")}`;
    counter.textContent = `${currentIndex + 1} / ${total}`;
    const single = total <= 1;
    prevBtn.hidden = single;
    nextBtn.hidden = single;
  };

  const open = (index, trigger) => {
    lastTrigger = trigger || null;
    updateSlide(index);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    const closeBtn = modal.querySelector(".lightbox-close");
    if (closeBtn instanceof HTMLElement) closeBtn.focus();
  };

  const close = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    if (lastTrigger instanceof HTMLElement) lastTrigger.focus();
  };

  grid.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest("[data-index]") : null;
    if (!target) return;
    const idx = Number.parseInt(target.getAttribute("data-index") || "", 10);
    if (Number.isInteger(idx) && idx >= 0 && idx < items.length) {
      open(idx, target);
    }
  });

  modal.querySelectorAll("[data-lightbox-close]").forEach((el) => {
    el.addEventListener("click", close);
  });

  prevBtn.addEventListener("click", () => updateSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => updateSlide(currentIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft" && items.length > 1) updateSlide(currentIndex - 1);
    if (event.key === "ArrowRight" && items.length > 1) updateSlide(currentIndex + 1);
  });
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

function setCurrentYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setCurrentYear();
  renderContacts();
  const portfolioItems = renderPortfolio();
  setupLightbox(portfolioItems);
  setupReveal();
});
