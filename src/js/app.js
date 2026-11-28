import { projects } from "../data/projects.js";
import { profile } from "../data/profile.js";
import { skillGroups } from "../data/skills.js";
import { services } from "../data/services.js";
import { translations } from "../data/translations.js";

const preferenceKey = "yousef-portfolio-preferences";
const palettes = ["#4c8dff", "#8a65e8", "#32b99a", "#ec812a", "#d84d83"];
const fontChoices = ["Cairo", "Noto Sans Arabic", "Tajawal", "DM Sans"];
const initialPreferences = { theme: "dark", color: "#32b99a", font: "Cairo", language: "en" };
let preferences = readPreferences();
let t = (key) => translations[preferences.language]?.[key] ?? translations.en[key] ?? key;

function readPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey) || "{}");
    return {
      theme: saved.theme === "light" ? "light" : "dark",
      color: palettes.includes(saved.color) ? saved.color : initialPreferences.color,
      font: fontChoices.includes(saved.font) ? saved.font : initialPreferences.font,
      language: saved.language === "ar" ? "ar" : "en",
    };
  } catch {
    return { ...initialPreferences };
  }
}

function savePreferences() {
  try { localStorage.setItem(preferenceKey, JSON.stringify(preferences)); } catch { /* Preferences still apply for this visit. */ }
}

const externalLink = (url, label, className = "") => {
  if (!url) return "";
  return `<a${className ? ` class="${className}"` : ""} href="${escapeAttribute(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function escapeAttribute(value = "") {
  return escapeHtml(value);
}

function renderProjects() {
  const container = document.querySelector("#project-grid");
  container.innerHTML = projects.map((project) => {
    const technologies = (project.technologies ?? []).filter(Boolean);
    const features = (project.features ?? []).filter(Boolean);
    const links = [
      project.liveUrl ? externalLink(project.liveUrl, t("liveDemo")) : "",
      project.githubUrl ? externalLink(project.githubUrl, t("github")) : "",
    ].filter(Boolean).join("");
    const fallbackLinks = links || `<span class="empty-link">${escapeHtml(t("linksSoon"))}</span>`;
    const imageAlt = preferences.language === "ar" ? (project.imageAltAr || project.imageAlt) : project.imageAlt;
    const image = project.image
      ? `<img src="${escapeAttribute(project.image)}" alt="${escapeAttribute(imageAlt || `${project.title} project screenshot`)}" loading="lazy" />`
      : `<div class="image-placeholder" role="img" aria-label="${escapeAttribute(t("projectImageMissing"))}"><span class="placeholder-symbol" aria-hidden="true">▧</span><span>${escapeHtml(t("projectImageMissing"))}</span></div>`;

    const category = preferences.language === "ar" ? (project.categoryAr || project.category) : project.category;
    const description = preferences.language === "ar" ? (project.descriptionAr || project.description) : project.description;
    const projectFeatures = preferences.language === "ar" ? (project.featuresAr || features) : features;
    return `<article class="project-card" data-category="${escapeAttribute(category || "")}">
      <div class="project-image">${image}</div>
      <div class="project-card-body">
        <div class="project-meta"><span>${escapeHtml(category || t("project"))}</span>${project.featured ? `<span class="featured-label">${escapeHtml(t("featured"))}</span>` : ""}</div>
        <h3>${escapeHtml(project.title)}</h3>
        <p class="project-description">${escapeHtml(description || t("project"))}</p>
        ${projectFeatures.length ? `<ul class="project-features">${projectFeatures.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>` : ""}
        ${technologies.length ? `<div class="project-tags" aria-label="${escapeAttribute(t("technologies"))}">${technologies.map((technology) => `<span>${escapeHtml(technology)}</span>`).join("")}</div>` : ""}
        <div class="project-links">${fallbackLinks}</div>
      </div>
    </article>`;
  }).join("");
}

function renderSkills() {
  const skillLabels = {
    "Responsive design": "skillResponsive", "UI implementation": "skillUiImplementation", "MVC architecture": "skillMvc",
    "REST APIs": "skillRest", Authentication: "skillAuth", CRUD: "skillCrud", "Database design": "skillDatabaseDesign",
  };
  document.querySelector("#skills-grid").innerHTML = skillGroups.map((group) => `
    <article class="skill-group">
      <h3>${escapeHtml(preferences.language === "ar" ? (group.titleAr || t(`group${group.title}`)) : group.title)}</h3><p>${escapeHtml(preferences.language === "ar" ? (group.descriptionAr || t(`group${group.title}Description`)) : group.description || "")}</p>
      <div class="skill-list">${group.skills.map((skill) => `<span class="skill-chip">${escapeHtml(preferences.language === "ar" && skillLabels[skill] ? t(skillLabels[skill]) : skill)}</span>`).join("")}</div>
    </article>`).join("");
}

function renderServices() {
  document.querySelector("#service-grid").innerHTML = services.map((service) => `
    <article class="service-card"><span class="service-mark" aria-hidden="true">${escapeHtml(service.mark || "•")}</span>
      <div><h3>${escapeHtml(preferences.language === "ar" ? service.titleAr || service.title : service.title)}</h3><p>${escapeHtml(preferences.language === "ar" ? service.descriptionAr || service.description : service.description)}</p></div>
    </article>`).join("");
}

function renderSocialLinks() {
  const socialLinks = profile.socialLinks ?? [];
  const labelKeys = { GitHub: "socialGithub", WhatsApp: "socialWhatsApp", Instagram: "socialInstagram", Facebook: "socialFacebook" };
  const links = socialLinks.map(({ label, url }) => externalLink(url, t(labelKeys[label] || label))).filter(Boolean).join("");
  document.querySelector("#hero-social").innerHTML = links;
  const actions = [
    externalLink(profile.github, t("socialGithub"), "button button-primary"),
    externalLink(profile.whatsapp, t("messageWhatsApp"), "button button-quiet"),
  ].filter(Boolean).join("");
  document.querySelector("#contact-actions").innerHTML = actions;
}

function applyPalette(color) {
  const normalized = color.replace("#", "");
  const rgb = [0, 2, 4].map((offset) => parseInt(normalized.slice(offset, offset + 2), 16)).join(",");
  document.documentElement.style.setProperty("--cyan", color);
  document.documentElement.style.setProperty("--accent-rgb", rgb);
  document.querySelectorAll(".color-option").forEach((button) => {
    button.style.setProperty("--swatch", button.dataset.color);
    const selected = button.dataset.color.toLowerCase() === color.toLowerCase();
    button.setAttribute("aria-pressed", String(selected));
    const colorName = button.dataset.colorName;
    const label = t(colorName);
    button.setAttribute("aria-label", label);
    button.title = label;
  });
}

function applyFont(font) {
  const safeFont = fontChoices.includes(font) ? font : initialPreferences.font;
  const fontStack = `"${safeFont}", sans-serif`;
  document.documentElement.style.setProperty("--font-body", fontStack);
  document.documentElement.style.setProperty("--font-display", fontStack);
  document.documentElement.style.setProperty("--font-arabic", safeFont === "DM Sans" ? '"Noto Sans Arabic", sans-serif' : fontStack);
  document.querySelector(".font-select").value = safeFont;
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll("[data-theme-choice]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme));
  });
  document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#f3f6fa" : "#0b1018";
}

function applyLanguage(language) {
  preferences.language = language === "ar" ? "ar" : "en";
  t = (key) => translations[preferences.language]?.[key] ?? translations.en[key] ?? key;
  const isArabic = preferences.language === "ar";
  document.documentElement.lang = preferences.language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-language-choice]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.languageChoice === preferences.language));
  });
  document.title = isArabic ? "يوسف أحمد — مطور ويب متكامل" : "Yousef Ahmed — Full Stack Web Developer";
  const description = isArabic
    ? "يوسف أحمد مطور ويب متكامل متخصص في PHP وLaravel، يطور تجارب ويب عملية من الواجهة إلى قاعدة البيانات."
    : "Yousef Ahmed is a full stack web developer specializing in PHP and Laravel, building thoughtful web experiences from interface to database.";
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = description;
  document.querySelector('meta[property="og:locale"]').content = isArabic ? "ar_EG" : "en_US";
  renderProjects();
  renderSkills();
  renderServices();
  renderSocialLinks();
}

function setupSettings() {
  const dialog = document.querySelector(".settings-dialog");
  const opener = document.querySelector(".settings-trigger");
  const closeButton = document.querySelector(".settings-close");
  opener.addEventListener("click", () => { dialog.showModal(); closeButton.focus(); });
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
  dialog.addEventListener("close", () => opener.focus());
  document.querySelectorAll("[data-theme-choice]").forEach((button) => button.addEventListener("click", () => {
    preferences.theme = button.dataset.themeChoice; applyTheme(preferences.theme); savePreferences();
  }));
  document.querySelectorAll(".color-option").forEach((button) => button.addEventListener("click", () => {
    preferences.color = button.dataset.color; applyPalette(preferences.color); savePreferences();
  }));
  document.querySelector(".font-select").addEventListener("change", (event) => {
    preferences.font = event.target.value; applyFont(preferences.font); savePreferences();
  });
  document.querySelectorAll("[data-language-choice]").forEach((button) => button.addEventListener("click", () => {
    applyLanguage(button.dataset.languageChoice); savePreferences();
  }));
}

function setupNavigation() {
  const header = document.querySelector(".site-header");
  const menu = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  const navAnchors = [...links.querySelectorAll('a[href^="#"]')];
  const closeMenu = () => {
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", t("openMenu"));
    links.classList.remove("is-open");
  };

  menu.addEventListener("click", () => {
    const expanded = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!expanded));
    menu.setAttribute("aria-label", expanded ? t("openMenu") : t("closeMenu"));
    links.classList.toggle("is-open", !expanded);
  });
  navAnchors.forEach((anchor) => anchor.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });

  const sections = navAnchors.map((anchor) => document.querySelector(anchor.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navAnchors.forEach((anchor) => {
          if (anchor.getAttribute("href") === `#${entry.target.id}`) anchor.setAttribute("aria-current", "location");
          else anchor.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    sections.forEach((section) => observer.observe(section));
  }

  const progress = document.querySelector(".scroll-progress");
  let ticking = false;
  const updateScroll = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { window.requestAnimationFrame(updateScroll); ticking = true; }
  }, { passive: true });
  window.addEventListener("resize", updateScroll);
  updateScroll();
}

renderProjects();
renderSkills();
renderServices();
renderSocialLinks();
applyPalette(preferences.color);
applyFont(preferences.font);
applyTheme(preferences.theme);
applyLanguage(preferences.language);
setupSettings();
setupNavigation();
