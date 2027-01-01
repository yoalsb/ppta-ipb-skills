const WEB_GUIDES = {
  gemini: [
    'Unduh paket skill (<code>.zip</code>) dari repositori GitHub di bawah.',
    'Buka <a href="https://gemini.google.com" target="_blank" rel="noopener noreferrer">gemini.google.com</a>, lalu masuk ke <strong>Settings → Skills</strong> (atau menu <strong>Skills</strong> di sidebar).',
    'Pilih <strong>Upload</strong> dan unggah berkas <code>.zip</code>. Setelah aktif, panggil dengan <code>/ppta-ipb-2026</code> atau tanyakan langsung.'
  ],
  "claude-web": [
    'Unduh paket skill (<code>.zip</code>) dari repositori GitHub di bawah.',
    'Buka <a href="https://claude.ai" target="_blank" rel="noopener noreferrer">claude.ai</a>, lalu masuk ke <strong>Settings → Customize → Skills</strong>.',
    'Klik tombol tambah (<strong>+</strong>) → <strong>Upload a skill</strong>, unggah berkas <code>.zip</code>, lalu aktifkan skill.'
  ],
  chatgpt: [
    'Unduh paket skill (<code>.zip</code>) dari repositori GitHub di bawah.',
    'Buka <a href="https://chatgpt.com" target="_blank" rel="noopener noreferrer">chatgpt.com</a>, lalu masuk ke menu <strong>Skills</strong> di sidebar atau Settings.',
    'Pilih <strong>Create / Upload Skill</strong> dan unggah berkas <code>.zip</code>. Panggil di obrolan dengan <code>@ppta-ipb-2026</code>.'
  ]
};

const AGENT_PATHS = {
  antigravity: {
    unix: { global: "~/.gemini/config/skills/ppta-ipb-2026", project: ".agents/skills/ppta-ipb-2026" },
    win: { global: "$HOME\\.gemini\\config\\skills\\ppta-ipb-2026", project: ".agents\\skills\\ppta-ipb-2026" }
  },
  claude: {
    unix: { global: "~/.claude/skills/ppta-ipb-2026", project: ".claude/skills/ppta-ipb-2026" },
    win: { global: "$HOME\\.claude\\skills\\ppta-ipb-2026", project: ".claude\\skills\\ppta-ipb-2026" }
  },
  cursor: {
    unix: { global: "~/.cursor/skills/ppta-ipb-2026", project: ".agents/skills/ppta-ipb-2026" },
    win: { global: "$HOME\\.cursor\\skills\\ppta-ipb-2026", project: ".agents\\skills\\ppta-ipb-2026" }
  },
  codex: {
    unix: { global: "~/.codex/skills/ppta-ipb-2026", project: ".agents/skills/ppta-ipb-2026" },
    win: { global: "$HOME\\.codex\\skills\\ppta-ipb-2026", project: ".agents\\skills\\ppta-ipb-2026" }
  },
  gemini: {
    unix: { global: "~/.gemini/skills/ppta-ipb-2026", project: ".gemini/skills/ppta-ipb-2026" },
    win: { global: "$HOME\\.gemini\\skills\\ppta-ipb-2026", project: ".gemini\\skills\\ppta-ipb-2026" }
  },
  windsurf: {
    unix: { global: "~/.codeium/windsurf/skills/ppta-ipb-2026", project: ".windsurf/skills/ppta-ipb-2026" },
    win: { global: "$HOME\\.codeium\\windsurf\\skills\\ppta-ipb-2026", project: ".windsurf\\skills\\ppta-ipb-2026" }
  }
};

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("Disalin ke papan klip.");
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "absolute";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast("Disalin ke papan klip.");
    } catch {
      showToast("Gagal menyalin otomatis. Silakan salin manual.");
    }
    document.body.removeChild(area);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Theme toggle (light / dark)
  const themeBtn = document.getElementById("theme-toggle");
  function syncThemeLabel() {
    if (!themeBtn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-label", isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
    themeBtn.setAttribute("title", isDark ? "Mode terang" : "Mode gelap");
  }
  syncThemeLabel();
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const nextDark = document.documentElement.getAttribute("data-theme") !== "dark";
      if (nextDark) {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("ppta-theme", nextDark ? "dark" : "light");
      } catch {}
      syncThemeLabel();
    });
  }

  // Optical scroll reveals
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    reveals.forEach((el) => {
      if (!el.classList.contains("is-in")) io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-copy");
      if (val) copyText(val);
    });
  });

  // Primary mode switcher (Ask AI / Gemini & Web / Manual)
  const modeBtns = document.querySelectorAll(".mode-btn");
  const modePanels = {
    ask: document.getElementById("panel-ask"),
    web: document.getElementById("panel-web"),
    manual: document.getElementById("panel-manual")
  };

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-mode");
      modeBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      Object.entries(modePanels).forEach(([key, panel]) => {
        if (panel) panel.hidden = key !== mode;
      });
    });
  });

  // Web platform switcher (Gemini / Claude.ai / ChatGPT)
  const webBtns = document.querySelectorAll(".web-btn");
  const webSteps = document.getElementById("web-steps");
  webBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-web");
      const steps = WEB_GUIDES[key];
      if (!steps || !webSteps) return;
      webBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      webSteps.innerHTML = steps.map((item) => `<li>${item}</li>`).join("");
    });
  });

  // Manual CLI switcher
  let currentAgent = "antigravity";
  let currentOs = "unix";
  let currentScope = "global";
  const installCmd = document.getElementById("install-cmd");
  const installCopyBtn = document.getElementById("install-copy-btn");
  const installHint = document.getElementById("install-hint");

  function renderInstall() {
    const path = AGENT_PATHS[currentAgent][currentOs][currentScope];
    const quoted = currentOs === "win" ? `"${path}"` : path;
    const cmd = `git clone https://github.com/yoalsb/ppta-ipb-skills.git ${quoted}`;
    installCmd.textContent = cmd;
    installCopyBtn.setAttribute("data-copy", cmd);
    const aliasNote = currentAgent === "gemini"
      ? " (juga mengenali alias <code>.agents/skills/</code>)"
      : "";
    installHint.innerHTML = `Lokasi target: <code>${path}</code>${aliasNote}. Jalankan <code>git pull</code> di dalamnya untuk memperbarui.`;
  }

  document.querySelectorAll(".agent-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentAgent = btn.getAttribute("data-agent");
      document.querySelectorAll(".agent-btn").forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      renderInstall();
    });
  });

  document.querySelectorAll("[data-os]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentOs = btn.getAttribute("data-os");
      document.querySelectorAll("[data-os]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderInstall();
    });
  });

  document.querySelectorAll("[data-scope]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentScope = btn.getAttribute("data-scope");
      document.querySelectorAll("[data-scope]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderInstall();
    });
  });
});
