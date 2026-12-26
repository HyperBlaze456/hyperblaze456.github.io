(() => {
  const html = document.documentElement;
  const viewTabs = Array.from(document.querySelectorAll(".view-tab"));
  const resumePanel = document.getElementById("view-resume");
  const archivePanel = document.getElementById("view-archive");
  const langButtons = Array.from(document.querySelectorAll("[data-lang-target]"));
  const themeBtn = document.getElementById("theme-toggle");
  const printBtn = document.getElementById("print-btn");

  function applyView(view, updateHash) {
    const target = view === "archive" ? "archive" : "resume";
    viewTabs.forEach((tab) => {
      const active = tab.dataset.view === target;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    if (resumePanel) resumePanel.hidden = target !== "resume";
    if (archivePanel) archivePanel.hidden = target !== "archive";
    if (updateHash) {
      const nextHash = target === "archive" ? "#archive" : "#resume";
      if (window.location.hash !== nextHash) {
        history.replaceState(null, "", nextHash);
      }
    }
  }

  function applyLang(lang) {
    const target = lang === "en" ? "en" : "ko";
    html.setAttribute("data-lang", target);
    html.setAttribute("lang", target);
    langButtons.forEach((btn) => {
      const active = btn.dataset.langTarget === target;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    try {
      localStorage.setItem("hb-cv-lang", target);
    } catch (_) {}
  }

  function applyTheme(theme) {
    const target = theme === "dark" ? "dark" : "light";
    html.setAttribute("data-theme", target);
    if (themeBtn) {
      themeBtn.textContent = target === "dark" ? "Light" : "Dark";
      themeBtn.setAttribute(
        "aria-label",
        target === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
    try {
      localStorage.setItem("hb-cv-theme", target);
    } catch (_) {}
  }

  // Init language (default KO)
  let savedLang = "ko";
  try {
    savedLang = localStorage.getItem("hb-cv-lang") || "ko";
  } catch (_) {}
  applyLang(savedLang);

  // Init theme (default light for resume clarity unless user toggled)
  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("hb-cv-theme") || "light";
  } catch (_) {}
  applyTheme(savedTheme);

  // Init view from URL hash
  const initialView = window.location.hash === "#archive" ? "archive" : "resume";
  applyView(initialView, false);

  // Listeners
  viewTabs.forEach((tab) => {
    tab.addEventListener("click", () => applyView(tab.dataset.view, true));
  });

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.langTarget));
  });

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  window.addEventListener("hashchange", () => {
    applyView(window.location.hash === "#archive" ? "archive" : "resume", false);
  });
})();
