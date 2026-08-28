/*
  Smart Campus Navigation
  app.js
*/

const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const suggestions = document.getElementById("suggestions");
const categoryGrid = document.getElementById("categoryGrid");
const homeView = document.getElementById("homeView");
const resultsView = document.getElementById("resultsView");
const detailView = document.getElementById("detailView");
const resultsList = document.getElementById("resultsList");
const resultsTitle = document.getElementById("resultsTitle");
const resultsCount = document.getElementById("resultsCount");
const backBtn = document.getElementById("backBtn");
const hero = document.getElementById("hero");
const destinationBanner = document.getElementById("destinationBanner");
const infoGrid = document.getElementById("infoGrid");
const stepsTimeline = document.getElementById("stepsTimeline");
const qrUrl = document.getElementById("qrUrl");
const copyLinkBtn = document.getElementById("copyLinkBtn");

let currentView = "home";
let previousView = "home";
let currentResults = [];
let selectedItem = null;

const categories = [
  { name: "Library", icon: "📚" },
  { name: "Lab", icon: "🧪" },
  { name: "Office", icon: "🏢" },
  { name: "Classroom", icon: "🎓" },
  { name: "Rest Room", icon: "👥" },
  { name: "Auditorium", icon: "🎭" },
  { name: "Department", icon: "🏫" },
  { name: "Faculty Room", icon: "👔" },
];

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/[&<>"']/g, function (character) {
      const characters = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };
      return characters[character];
    });
}

function setView(view) {
  currentView = view;
  homeView.hidden = view !== "home";
  resultsView.hidden = view !== "results";
  detailView.hidden = view !== "detail";
  backBtn.hidden = view === "home";
  hero.hidden = view === "detail";
  suggestions.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showHome() {
  currentView = "home";
  previousView = "home";
  selectedItem = null;
  currentResults = [];
  searchInput.value = "";
  suggestions.hidden = true;
  history.replaceState({ view: "home" }, "", window.location.pathname + window.location.search);
  setView("home");
}

function renderCategories() {
  categoryGrid.innerHTML = categories.map(function (category) {
    return `
      <button class="cat-btn" type="button" data-category="${escapeHTML(category.name)}">
        <div class="cat-btn-icon">${category.icon}</div>
        <span>${escapeHTML(category.name)}</span>
      </button>
    `;
  }).join("");
}

function showSearchSuggestions(query) {
  const cleanQuery = String(query || "").trim();
  if (!cleanQuery) {
    suggestions.hidden = true;
    suggestions.innerHTML = "";
    return;
  }

  const items = getSearchSuggestions(cleanQuery, 7);
  if (items.length === 0) {
    suggestions.innerHTML = '<div class="sugg-no-results">No matching rooms found</div>';
    suggestions.hidden = false;
    return;
  }

  suggestions.innerHTML = items.map(function (item, index) {
    const room = item["Room Number"] || "Room";
    const name = item["Department/room name"] || "Unnamed room";
    const floor = item["Floor"] || "";

    return `
      <button class="suggestion-item" type="button" data-suggestion="${index}">
        <div class="sugg-icon">⌖</div>
        <div>
          <div class="sugg-room">${escapeHTML(room)}</div>
          <div class="sugg-name">${escapeHTML(name)}</div>
        </div>
        <div class="sugg-floor">${escapeHTML(floor)}</div>
      </button>
    `;
  }).join("");

  suggestions.hidden = false;
  suggestions.querySelectorAll("[data-suggestion]").forEach(function (button) {
    button.addEventListener("click", function () {
      openRoomDetail(items[Number(button.dataset.suggestion)]);
      suggestions.hidden = true;
    });
  });
}

function runSearch() {
  const query = searchInput.value.trim();
  if (!query) {
    showHome();
    return;
  }

  const results = searchCampus(query);
  renderSearchResults(results, 'Results for "' + query + '"');
}

function renderSearchResults(items, title) {
  currentResults = items;
  resultsTitle.textContent = title;
  resultsCount.textContent = items.length;

  if (items.length === 0) {
    resultsList.innerHTML = `
      <div class="no-results">
        <h3>No locations found</h3>
        <p>Try searching with a room number, department name, laboratory or facility.</p>
      </div>
    `;
    previousView = "home";
    setView("results");
    return;
  }

  resultsList.innerHTML = items.map(function (item, index) {
    const floor = floorClass(item["Floor"]);
    const room = item["Room Number"] || "Room";
    const roomName = item["Department/room name"] || "Unnamed room";
    const block = item["Block"] || "";
    const floorName = item["Floor"] || "";
    const side = String(item["Side"] || "").trim();

    return `
      <button class="location-card" type="button" data-result="${index}">
        <div class="card-accent accent-${floor}"></div>
        <div class="card-body">
          <div class="card-room">${escapeHTML(room)}</div>
          <div class="card-name">${escapeHTML(roomName)}</div>
          <div class="card-meta">
            ${block ? `<span class="meta-pill">${escapeHTML(block)}</span>` : ""}
            ${floorName ? `<span class="meta-pill">${escapeHTML(floorName)} Floor</span>` : ""}
            ${side ? `<span class="meta-pill">${escapeHTML(side)}</span>` : ""}
          </div>
        </div>
        <div class="card-chevron">›</div>
      </button>
    `;
  }).join("");

  resultsList.querySelectorAll("[data-result]").forEach(function (button) {
    button.addEventListener("click", function () {
      openRoomDetail(items[Number(button.dataset.result)]);
    });
  });

  previousView = "home";
  setView("results");
}

function renderNavigationSteps(item) {
  const steps = buildNavigationSteps(item);
  stepsTimeline.innerHTML = steps.map(function (step, index) {
    let dotContent = index;
    if (step.type === "start") dotContent = "●";
    if (step.type === "end") dotContent = "✓";

    let textClass = "";
    if (step.type === "start") textClass = "start-text";
    else if (step.type === "end") textClass = "end-text";

    return `
      <div class="step-row">
        <div class="step-spine">
          <div class="step-dot ${step.type}">${dotContent}</div>
          ${index < steps.length - 1 ? '<div class="step-line"></div>' : ""}
        </div>
        <div class="step-content">
          <div class="step-text ${textClass}">${escapeHTML(step.text)}</div>
          ${step.sub ? `<div class="step-sub">${escapeHTML(step.sub)}</div>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

function openRoomDetail(item, addHistory = true) {
  if (!item) return;
  previousView = currentView === "results" ? "results" : "home";
  selectedItem = item;

  const room = item["Room Number"] || "Room";
  const roomName = item["Department/room name"] || "Unnamed room";
  const block = item["Block"] || "-";
  const floor = item["Floor"] || "-";
  const side = String(item["Side"] || "").trim() || "-";

  destinationBanner.innerHTML = `
    <div class="dest-eyebrow">Your Destination</div>
    <div class="dest-name">${escapeHTML(roomName)}</div>
    <div class="dest-room-badge">⌖ <span>${escapeHTML(room)}</span></div>
  `;

  infoGrid.innerHTML = `
    <div class="info-card"><div class="info-card-label">Block</div><div class="info-card-value">${escapeHTML(block)}</div></div>
    <div class="info-card"><div class="info-card-label">Floor</div><div class="info-card-value">${escapeHTML(floor)}</div></div>
    <div class="info-card"><div class="info-card-label">Side</div><div class="info-card-value">${escapeHTML(side)}</div></div>
    <div class="info-card"><div class="info-card-label">Room</div><div class="info-card-value">${escapeHTML(room)}</div></div>
  `;

  renderNavigationSteps(item);
  qrUrl.textContent = destinationUrl(item);
  setView("detail");

  if (addHistory) {
    history.pushState({ view: "detail", room }, "", "#room=" + encodeURIComponent(room));
  }
}

function loadPageFromUrl() {
  const roomNumber = getRoomNumberFromUrl();
  if (!roomNumber) {
    setView("home");
    return;
  }

  const room = findRoom(roomNumber);
  if (room) {
    previousView = "home";
    openRoomDetail(room, false);
  } else {
    setView("home");
  }
}

categoryGrid.addEventListener("click", function (event) {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  searchInput.value = button.dataset.category;
  renderSearchResults(categorySearch(button.dataset.category), button.dataset.category);
});

searchInput.addEventListener("input", function () {
  showSearchSuggestions(searchInput.value);
});

searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    suggestions.hidden = true;
    runSearch();
  }
});

clearSearch.addEventListener("click", function () {
  searchInput.value = "";
  suggestions.hidden = true;
  suggestions.innerHTML = "";
  showHome();
  searchInput.focus();
});

document.addEventListener("click", function (event) {
  if (!event.target.closest(".search-wrapper")) {
    suggestions.hidden = true;
  }
});

backBtn.addEventListener("click", function () {
  if (currentView === "detail" && previousView === "results") {
    setView("results");
    previousView = "home";
    return;
  }
  if (currentView === "results") {
    showHome();
    return;
  }
  showHome();
});

copyLinkBtn.addEventListener("click", async function () {
  if (!selectedItem) return;
  const success = await copyDestinationLink(selectedItem);
  if (success) {
    const originalText = copyLinkBtn.textContent;
    copyLinkBtn.textContent = "Copied!";
    setTimeout(function () {
      copyLinkBtn.textContent = originalText;
    }, 1200);
  }
});

window.addEventListener("popstate", function () {
  const roomNumber = getRoomNumberFromUrl();
  if (roomNumber) {
    const room = findRoom(roomNumber);
    if (room) {
      openRoomDetail(room, false);
      return;
    }
  }
  setView("home");
});

function initializeApp() {
  renderCategories();
  loadPageFromUrl();
}

initializeApp();