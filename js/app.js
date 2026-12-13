function createElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined && text !== null) el.textContent = text;
  return el;
}

function formatLabel(key) {
  return String(key || "")
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase())
    .trim();
}

function setupMobileNav() {
  const toggleBtn = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function renderProfile(profile) {
  const info = profile.personalInfo || {};

  document.title = info.fullName ? `${info.fullName}` : "Portfolio";
  document.getElementById("nav-brand").textContent = info.fullName || "Portfolio";
  document.getElementById("hero-name").textContent = info.fullName || "";
  document.getElementById("hero-title").textContent = info.title || "";

  // Hero photo: hide item completely if no photo is set or image fails to load
  const heroGrid = document.querySelector(".hero-grid");
  const photoWrap = document.getElementById("hero-photo-wrap");
  photoWrap.replaceChildren();
  photoWrap.hidden = true;
  heroGrid?.classList.add("no-photo");

  if (info.photo) {
    const img = document.createElement("img");
    img.className = "hero-photo";
    img.alt = info.fullName || "Profile photo";
    img.addEventListener("load", () => {
      photoWrap.hidden = false;
      heroGrid?.classList.remove("no-photo");
    });
    img.addEventListener("error", () => {
      photoWrap.replaceChildren();
      photoWrap.hidden = true;
      heroGrid?.classList.add("no-photo");
    });
    img.src = `images/${info.photo}`;
    photoWrap.appendChild(img);
  }

  // Hero action buttons
  const heroSocials = document.getElementById("hero-socials");
  heroSocials.replaceChildren();
  if (info.email) {
    const emailBtn = createElement("a", "btn btn-primary", "Contact Me");
    emailBtn.href = `mailto:${info.email}`;
    heroSocials.appendChild(emailBtn);
  }
  if (info.socials?.github) {
    const ghBtn = createElement("a", "btn", "GitHub");
    ghBtn.href = info.socials.github;
    ghBtn.target = "_blank";
    ghBtn.rel = "noopener noreferrer";
    heroSocials.appendChild(ghBtn);
  }
  if (info.socials?.linkedin) {
    const liBtn = createElement("a", "btn", "LinkedIn");
    liBtn.href = info.socials.linkedin;
    liBtn.target = "_blank";
    liBtn.rel = "noopener noreferrer";
    heroSocials.appendChild(liBtn);
  }

  // Services
  renderServices(profile.services || []);

  // Footer contact info

  const contactLinks = document.getElementById("contact-links");
  contactLinks.replaceChildren();
  if (info.email) {
    const el = createElement("a", "contact-link", "Contact Me");
    el.href = `mailto:${info.email}`;
    contactLinks.appendChild(el);
  }
  if (info.phone) {
    const el = createElement("a", "contact-link", info.phone);
    el.href = `tel:${info.phone.replace(/[^\d+]/g, "")}`;
    contactLinks.appendChild(el);
  }
  if (info.socials?.linkedin) {
    const el = createElement("a", "contact-link", "LinkedIn");
    el.href = info.socials.linkedin;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    contactLinks.appendChild(el);
  }
  if (info.socials?.github) {
    const el = createElement("a", "contact-link", "GitHub");
    el.href = info.socials.github;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    contactLinks.appendChild(el);
  }
}

function getServiceIcon(id) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "20");
  svg.setAttribute("height", "20");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const paths = {
    backend: [
      "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
      "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.42 1.09H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
    ],
    frontend: [
      "m16 18 6-6-6-6",
      "m8 6-6 6 6 6"
    ],
    android: [
      "M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
      "M12 17h.01"
    ],
    automation: [
      "M13 2 3 14h9l-1 8 10-12h-9l1-8Z"
    ]
  };

  (paths[id] || paths.backend).forEach((d) => {
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", d);
    svg.appendChild(path);
  });

  return svg;
}

function renderServices(services) {
  const container = document.getElementById("services-grid");
  if (!container) return;
  container.replaceChildren();

  (services || []).forEach((service) => {
    const card = createElement("article", "card service-card");

    const header = createElement("div", "service-card-header");
    const iconWrap = createElement("span", "service-icon");
    iconWrap.appendChild(getServiceIcon(service.id));
    header.appendChild(iconWrap);
    header.appendChild(createElement("h3", "service-title", service.title));
    card.appendChild(header);

    if (service.description) {
      card.appendChild(createElement("p", "service-desc", service.description));
    }

    card.appendChild(createElement("hr", "service-divider"));

    if (Array.isArray(service.skills) && service.skills.length > 0) {
      const list = createElement("ul", "pill-list");
      service.skills.forEach((skill) => {
        list.appendChild(createElement("li", "pill pill-neutral", skill));
      });
      card.appendChild(list);
    }

    container.appendChild(card);
  });
}

function createProjectCard(project) {
  const card = createElement("article", "card project-card");

  const mainPhoto = Array.isArray(project.photos) && project.photos.length > 0
    ? project.photos[0]
    : null;

  if (mainPhoto) {
    const mediaWrap = createElement("div", "project-media");
    const img = document.createElement("img");
    img.className = "project-photo";
    img.src = `images/${mainPhoto}`;
    img.alt = project.title || "Project photo";
    img.loading = "lazy";
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", `Enlarge ${project.title || "project"} photo`);
    img.addEventListener("click", () => {
      openLightbox(img.src, img.alt, project.title);
    });
    img.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(img.src, img.alt, project.title);
      }
    });
    img.addEventListener("error", () => {
      mediaWrap.remove();
    });
    mediaWrap.appendChild(img);
    card.appendChild(mediaWrap);
  }

  const body = createElement("div", "project-body");
  const info = createElement("div", "project-info");
  info.appendChild(createElement("h3", "card-title", project.title));

  const descText = project.shortDescription;
  if (descText) {
    info.appendChild(createElement("p", "project-desc", descText));
  }
  body.appendChild(info);

  if (project.link) {
    const linkBtn = createElement("a", "project-link-btn");
    linkBtn.href = project.link;
    linkBtn.target = "_blank";
    linkBtn.rel = "noopener noreferrer";
    linkBtn.setAttribute("aria-label", `Open ${project.title || "project"}`);

    const svgNS = "http://www.w3.org/2000/svg";
    const arrow = document.createElementNS(svgNS, "svg");
    arrow.setAttribute("viewBox", "0 0 24 24");
    arrow.setAttribute("width", "18");
    arrow.setAttribute("height", "18");
    arrow.setAttribute("fill", "none");
    arrow.setAttribute("stroke", "currentColor");
    arrow.setAttribute("stroke-width", "2.2");
    arrow.setAttribute("stroke-linecap", "round");
    arrow.setAttribute("stroke-linejoin", "round");
    arrow.setAttribute("aria-hidden", "true");

    ["M7 17 17 7", "M7 7h10v10"].forEach((d) => {
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", d);
      arrow.appendChild(path);
    });

    linkBtn.appendChild(arrow);
    body.appendChild(linkBtn);
  }

  card.appendChild(body);

  return card;
}

function renderProjects(projectsData) {
  const filtersContainer = document.getElementById("project-filters");
  const projectsContainer = document.getElementById("projects-container");
  const groupKeys = Object.keys(projectsData || {});

  let activeFilter = "all";

  function drawGroups() {
    projectsContainer.replaceChildren();
    const keysToShow = activeFilter === "all" ? groupKeys : [activeFilter];

    keysToShow.forEach((groupKey) => {
      const items = projectsData[groupKey] || [];
      if (items.length === 0) return;

      const groupSection = createElement("div", "project-group");
      groupSection.appendChild(
        createElement("h3", "project-group-title", formatLabel(groupKey))
      );

      const grid = createElement("div", "projects-grid");
      items.forEach((project) => {
        grid.appendChild(createProjectCard(project));
      });

      groupSection.appendChild(grid);
      projectsContainer.appendChild(groupSection);
    });
  }

  function drawFilters() {
    filtersContainer.replaceChildren();
    const filterOptions = ["all", ...groupKeys];

    filterOptions.forEach((key) => {
      const label = key === "all" ? "All" : formatLabel(key);
      const btn = createElement(
        "button",
        `filter-btn${activeFilter === key ? " is-active" : ""}`,
        label
      );
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(activeFilter === key));

      btn.addEventListener("click", () => {
        activeFilter = key;
        drawFilters();
        drawGroups();
      });

      filtersContainer.appendChild(btn);
    });
  }

  drawFilters();
  drawGroups();
}

async function fetchJson(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load ${path} (${response.status})`);
  }
  return response.json();
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";

  const toggleBtn = document.getElementById("theme-toggle");
  const toggleText = document.getElementById("theme-toggle-text");
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }
  if (toggleText) {
    toggleText.textContent = isDark ? "Light" : "Dark";
  }
}

function setupThemeToggle() {
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  applyTheme(initialTheme);

  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });
}

function openLightbox(src, alt, caption) {
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  if (!lightbox || !lightboxImg) return;

  lightboxImg.src = src;
  lightboxImg.alt = alt || "";
  if (lightboxCaption) {
    lightboxCaption.textContent = caption || "";
  }
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  if (!lightbox) return;

  lightbox.hidden = true;
  if (lightboxImg) lightboxImg.src = "";
  document.body.style.overflow = "";
}

function setupLightbox() {
  const lightbox = document.getElementById("photo-lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  if (!lightbox) return;

  closeBtn?.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

async function initPortfolio() {
  setupThemeToggle();
  setupMobileNav();
  setupLightbox();

  try {
    const [profile, projects] = await Promise.all([
      fetchJson("data/profile.json"),
      fetchJson("data/projects.json")
    ]);

    renderProfile(profile);
    renderProjects(projects);
  } catch (error) {
    console.error(error);
    const banner = document.getElementById("error-banner");
    banner.hidden = false;
    banner.textContent =`Could not load portfolio data`;
  }
}

document.addEventListener("DOMContentLoaded", initPortfolio);
