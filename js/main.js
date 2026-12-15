document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileMenu();
  initWeaponMetaGrid();
  initLoadoutPresets();
  initContactForm();
});

// 1. Pengaturan Tema Gelap / Terang (Default: dark cyber arena)
function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("pg3d-theme") || "dark";

  applyTheme(savedTheme, toggleBtn);

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const nextTheme = current === "dark" ? "light" : "dark";
    applyTheme(nextTheme, toggleBtn);
    localStorage.setItem("pg3d-theme", nextTheme);
  });
}

function applyTheme(theme, button) {
  document.documentElement.setAttribute("data-theme", theme);
  if (button) {
    button.textContent = theme === "dark" ? "Mode Terang" : "Mode Gelap";
  }
}

// 2. Menu Navigasi Mobile
function initMobileMenu() {
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// 3. Render, Filter Slot & Pencarian Senjata Meta di index.html
function initWeaponMetaGrid() {
  const grid = document.getElementById("weapon-grid");
  const filterButtons = document.querySelectorAll(".filter-btn[data-slot]");
  const searchInput = document.getElementById("weapon-search");

  if (!grid || typeof WEAPON_META === "undefined") return;

  let activeSlot = "all";
  let searchQuery = "";

  const updateGrid = () => {
    const filtered = WEAPON_META.filter((item) => {
      const matchSlot = activeSlot === "all" || item.slot === activeSlot;
      const text = `${item.name} ${item.slotLabel} ${item.style} ${item.delay} ${item.note}`.toLowerCase();
      const matchQuery = text.includes(searchQuery.toLowerCase());
      return matchSlot && matchQuery;
    });

    renderWeaponCards(grid, filtered);
  };

  updateGrid();

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeSlot = btn.dataset.slot || "all";
      updateGrid();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value.trim();
      updateGrid();
    });
  }
}

function renderWeaponCards(container, items) {
  container.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Senjata tidak ditemukan untuk filter atau kata kunci tersebut.";
    container.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";

    const topRow = document.createElement("div");
    topRow.className = "card-top";

    const slotTag = document.createElement("span");
    slotTag.className = "card-tag";
    slotTag.textContent = item.slotLabel;

    const tierBadge = document.createElement("span");
    tierBadge.className = item.tier === "A" ? "tier-badge tier-a" : "tier-badge";
    tierBadge.textContent = `Tier ${item.tier}`;

    topRow.append(slotTag, tierBadge);

    const title = document.createElement("h3");
    title.textContent = item.name;

    const desc = document.createElement("p");
    desc.textContent = item.note;

    const specs = document.createElement("div");
    specs.className = "meta-specs";

    const stylePill = document.createElement("span");
    stylePill.className = "spec-pill";
    stylePill.textContent = item.style;

    const delayPill = document.createElement("span");
    delayPill.className = "spec-pill";
    delayPill.textContent = `Delay: ${item.delay}`;

    specs.append(stylePill, delayPill);
    card.append(topRow, title, desc, specs);
    container.appendChild(card);
  });
}

// 4. Switcher Preset Loadout di pages/loadout.html
function initLoadoutPresets() {
  const container = document.getElementById("loadout-container");
  const presetButtons = document.querySelectorAll(".filter-btn[data-preset]");

  if (!container || typeof LOADOUT_PRESETS === "undefined") return;

  const renderPreset = (key) => {
    const preset = LOADOUT_PRESETS[key];
    if (!preset) return;

    container.innerHTML = "";

    const title = document.createElement("h2");
    title.className = "section-title";
    title.textContent = preset.title;

    const desc = document.createElement("p");
    desc.style.color = "var(--text-secondary)";
    desc.style.marginTop = "0.4rem";
    desc.textContent = preset.description;

    const slotsGrid = document.createElement("div");
    slotsGrid.className = "loadout-slots";

    preset.slots.forEach((entry) => {
      const box = document.createElement("div");
      box.className = "slot-item";

      const slotName = document.createElement("div");
      slotName.className = "slot-name";
      slotName.textContent = entry.slot;

      const weaponName = document.createElement("div");
      weaponName.className = "slot-weapon";
      weaponName.textContent = entry.weapon;

      const slotNote = document.createElement("div");
      slotNote.className = "slot-note";
      slotNote.textContent = entry.note;

      box.append(slotName, weaponName, slotNote);
      slotsGrid.appendChild(box);
    });

    container.append(title, desc, slotsGrid);
  };

  renderPreset("catspam");

  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPreset(btn.dataset.preset);
    });
  });
}

// 5. Formulir Usulan Meta di pages/kontak.html
function initContactForm() {
  const form = document.getElementById("contact-form");
  const alertBox = document.getElementById("form-alert");

  if (!form || !alertBox) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const playerInput = document.getElementById("player-name");
    const weaponInput = document.getElementById("weapon-name");
    const player = playerInput ? playerInput.value.trim() : "Player";
    const weapon = weaponInput ? weaponInput.value.trim() : "Senjata";

    alertBox.textContent = `Terima kasih, ${player}! Rekomendasi senjata "${weapon}" berhasil dicatat (simulasi lokal).`;
    alertBox.classList.add("show");
    form.reset();
  });
}
