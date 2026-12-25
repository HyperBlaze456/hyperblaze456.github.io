(() => {
  const html = document.documentElement;
  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
  const themeBtn = document.getElementById("theme-toggle");
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const talkRows = Array.from(document.querySelectorAll(".talk-row"));
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function applyLang(lang) {
    const valid = ["bi", "ko", "en"].includes(lang) ? lang : "bi";
    html.setAttribute("data-lang", valid);
    html.setAttribute("lang", valid === "en" ? "en" : "ko");
    langButtons.forEach((btn) => {
      const isActive = btn.dataset.langTarget === valid;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    try {
      localStorage.setItem("hb-portfolio-lang", valid);
    } catch (_) {}
  }

  function applyTheme(theme) {
    const valid = theme === "dark" ? "dark" : "light";
    html.setAttribute("data-theme", valid);
    if (themeBtn) {
      themeBtn.textContent = valid === "dark" ? "☀" : "☾";
      themeBtn.setAttribute(
        "aria-label",
        valid === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    try {
      localStorage.setItem("hb-portfolio-theme", valid);
    } catch (_) {}
  }

  function applyTalkFilter(category) {
    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.filter === category;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    talkRows.forEach((row) => {
      const match = category === "all" || row.dataset.category === category;
      row.classList.toggle("hidden", !match);
    });
  }

  // Initialize language
  let savedLang = "bi";
  try {
    savedLang = localStorage.getItem("hb-portfolio-lang") || "bi";
  } catch (_) {}
  applyLang(savedLang);

  // Initialize theme
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("hb-portfolio-theme");
  } catch (_) {}
  if (!savedTheme) {
    savedTheme =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  }
  applyTheme(savedTheme);

  // Event listeners
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.langTarget));
  });

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyTalkFilter(btn.dataset.filter));
  });

  // Active section highlight in nav
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
