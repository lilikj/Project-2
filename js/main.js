import { items } from "./data.js";

const savedKey = "project2.saved";
const themeKey = "project2.theme";

// Load this tab's saved project IDs and ignore entries that are no longer valid.
function readSavedIds() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(savedKey) || "[]");
    return new Set(Array.isArray(stored) ? stored.filter((id) => items.some((item) => item.id === id)) : []);
  } catch {
    // Unavailable or invalid tab storage should not stop the portfolio.
    return new Set();
  }
}

const savedIds = readSavedIds();

// Build an element with plain text content.
function textElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

// Create one project card from the data file.
function projectCard(item) {
  const column = document.createElement("div");
  column.className = `col-12 md:col-6 lg:col-${item.id === "soul-power-tour" || item.id === "swiftie-hub" ? 6 : 4}`;

  const card = document.createElement("article");
  card.className = "card h-100 work-card";
  card.dataset.itemId = item.id;

  const imageFrame = document.createElement("div");
  imageFrame.className = `ratio ratio-4x3 position-relative overflow-hidden work-image work-image--${item.id}${item.isPlaceholder ? " work-image--placeholder" : ""}`;
  if (item.video) {
    const video = document.createElement("video");
    video.className = "position-absolute top-0 start-0 w-100 h-100 object-fit-cover";
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.poster = item.image;
    video.src = item.video;
    video.setAttribute("aria-label", `${item.title} video`);
    imageFrame.append(video);
  } else {
    const image = document.createElement("img");
    image.className = "position-absolute top-0 start-0 w-100 h-100 object-fit-cover";
    image.src = item.image;
    image.alt = item.alt;
    image.loading = "lazy";
    imageFrame.append(image);
  }
  if (item.isPlaceholder) {
    imageFrame.append(textElement("span", "work-placeholder-label", "Reserved"));
  }

  const body = document.createElement("div");
  body.className = "card-body d-flex flex-column p-4";
  const meta = textElement("p", "eyebrow mb-2", `${item.category} · ${item.format}`);
  const title = textElement("h2", "h4 card-title", item.title);
  const description = textElement("p", "text-secondary", item.description);
  const actions = document.createElement("div");
  actions.className = "work-actions mt-auto";

  const details = document.createElement("a");
  details.className = "btn-solid theme-primary";
  details.href = `detail.html?id=${encodeURIComponent(item.id)}`;
  details.textContent = "Details";
  details.setAttribute("aria-label", `Details for ${item.title}`);

  const save = document.createElement("button");
  save.className = `btn-outline theme-primary save-button${savedIds.has(item.id) ? " is-saved" : ""}`;
  save.type = "button";
  save.dataset.id = item.id;
  save.setAttribute("aria-pressed", String(savedIds.has(item.id)));
  save.setAttribute("aria-label", savedIds.has(item.id) ? `Remove ${item.title} from saved projects` : `Save ${item.title}`);
  save.textContent = savedIds.has(item.id) ? "Saved" : "Save";

  actions.append(details, save);
  body.append(title, description, actions);
  if (!item.isPlaceholder) body.prepend(meta);
  card.append(imageFrame, body);
  column.append(card);
  return column;
}

// Create a category filter button.
function categoryButton(category, active = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `btn-outline theme-primary filter-btn${active ? " is-active" : ""}`;
  button.dataset.category = category;
  button.setAttribute("aria-pressed", String(active));
  button.textContent = category;
  return button;
}

// Wire up the searchable project grid and saved count.
function renderHub() {
  const grid = document.querySelector("#projectGrid");
  if (!grid) return;

  const filters = document.querySelector("#categoryFilters");
  const search = document.querySelector("#projectSearch");
  const resultCount = document.querySelector("#resultCount");
  const savedCount = document.querySelector("#savedCount");
  const emptyState = document.querySelector("#emptyState");
  let activeCategory = "All";

  const categories = ["All", ...new Set(items.map((item) => item.category))];
  filters.replaceChildren(...categories.map((category) => categoryButton(category, category === activeCategory)));

  // Apply the current search and category selection.
  function updateResults() {
    const query = search.value.trim().toLocaleLowerCase();
    const visibleItems = items.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const searchableText = `${item.title} ${item.category} ${item.description} ${item.format}`.toLocaleLowerCase();
      return matchesCategory && searchableText.includes(query);
    });
    grid.replaceChildren(...visibleItems.map(projectCard));
    resultCount.textContent = `Showing ${visibleItems.length} of ${items.length} projects`;
    emptyState.hidden = visibleItems.length > 0;
    if (savedCount) savedCount.textContent = String(savedIds.size);
  }

  filters.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");
    if (!button) return;
    activeCategory = button.dataset.category;
    filters.querySelectorAll(".filter-btn").forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    updateResults();
  });

  search.addEventListener("input", updateResults);
  grid.addEventListener("click", (event) => {
    const button = event.target.closest(".save-button");
    if (!button) return;
    const id = button.dataset.id;
    const project = items.find((item) => item.id === id);
    if (!project) return;
    if (savedIds.has(id)) savedIds.delete(id);
    else savedIds.add(id);
    try {
      sessionStorage.setItem(savedKey, JSON.stringify([...savedIds]));
    } catch {
      // Keep the current-page count working when browser storage is unavailable.
    }
    button.classList.toggle("is-saved", savedIds.has(id));
    button.setAttribute("aria-pressed", String(savedIds.has(id)));
    button.setAttribute("aria-label", savedIds.has(id) ? `Remove ${project.title} from saved projects` : `Save ${project.title}`);
    button.textContent = savedIds.has(id) ? "Saved" : "Save";
    if (savedCount) savedCount.textContent = String(savedIds.size);
  });

  updateResults();
}

// Build one label/value row for the project details.
function metadataRow(label, value) {
  const row = document.createElement("div");
  row.className = "metadata-row";
  row.append(textElement("dt", "", label), textElement("dd", "", value));
  return row;
}

// Fill the detail page from the selected project.
function renderDetail() {
  const content = document.querySelector("#detailContent");
  if (!content) return;

  const id = new URLSearchParams(window.location.search).get("id");
  const item = items.find((project) => project.id === id) || items[0];
  document.title = `${item.title} — Jingyuan Zheng`;
  document.querySelector("#detailTitle").textContent = item.title;
  document.querySelector("#detailCategory").textContent = `${item.category} · ${item.format}`;
  document.querySelector("#detailOverview").textContent = item.overview;
  document.querySelector("#detailExtra").textContent = item.extendedDescription;
  const detailImage = document.querySelector("#detailImage");
  const detailVideo = document.querySelector("#detailVideo");
  detailImage.src = item.image;
  detailImage.alt = item.alt;
  detailImage.hidden = Boolean(item.video);
  detailVideo.hidden = !item.video;
  if (item.video) {
    detailVideo.src = item.video;
    detailVideo.poster = item.image;
    detailVideo.setAttribute("aria-label", `${item.title} video`);
  }
  document.querySelector("#detailCaption").textContent = item.isPlaceholder ? "Placeholder" : item.title;
  const faq = document.querySelector("#detailFaqSection");
  faq.hidden = item.isPlaceholder;
  if (!item.isPlaceholder) {
    document.querySelector("#faqQuestion").textContent = item.faqQuestion;
    document.querySelector("#faqAnswer").textContent = item.faqAnswer;
  }

  const highlightList = document.querySelector("#detailHighlights");
  highlightList.replaceChildren(...item.highlights.map((highlight) => textElement("li", "", highlight)));
  document.querySelector("#detailHighlightsSection").hidden = item.highlights.length === 0;

  const meta = document.querySelector("#detailMetadata");
  meta.replaceChildren(metadataRow("Category", item.category), metadataRow("Format", item.format), metadataRow("Status", item.status));

  const readMore = document.querySelector("#readMoreButton");
  const extra = document.querySelector("#detailExtra");
  document.querySelector("#detailAboutSection").hidden = !item.extendedDescription;
  readMore.hidden = !item.extendedDescription;
  if (item.extendedDescription) {
    readMore.addEventListener("click", () => {
      const expanded = readMore.getAttribute("aria-expanded") !== "true";
      readMore.setAttribute("aria-expanded", String(expanded));
      readMore.textContent = expanded ? "Show less" : "Read more";
      extra.hidden = !expanded;
    });
  }

  document.querySelector("#backToWork").href = "index.html#work";
}

// Restore the chosen theme and handle theme changes.
function setupThemeToggle() {
  const button = document.querySelector("#themeToggle");
  if (!button) return;

  try {
    const savedTheme = sessionStorage.getItem(themeKey);
    if (savedTheme === "light" || savedTheme === "dark") document.documentElement.dataset.bsTheme = savedTheme;
  } catch {
    // Theme switching remains available when browser storage is unavailable.
  }

  // Keep the button text and state in sync with the page theme.
  function updateButton() {
    const dark = document.documentElement.dataset.bsTheme === "dark";
    button.textContent = dark ? "Light mode" : "Dark mode";
    button.setAttribute("aria-pressed", String(dark));
  }

  button.addEventListener("click", () => {
    const dark = document.documentElement.dataset.bsTheme !== "dark";
    document.documentElement.dataset.bsTheme = dark ? "dark" : "light";
    try {
      sessionStorage.setItem(themeKey, dark ? "dark" : "light");
    } catch {
      // The current page still updates without storage.
    }
    updateButton();
  });
  updateButton();
  const savedCount = document.querySelector("#savedCount");
  if (savedCount) savedCount.textContent = String(savedIds.size);
}

// Add the character count and local form confirmation.
function setupContactForm() {
  const form = document.querySelector("#contactForm");
  if (!form) return;

  const message = document.querySelector("#message");
  const count = document.querySelector("#characterCount");
  const status = document.querySelector("#formStatus");

  // Keep the displayed count in sync with the message field.
  function updateCount() {
    count.textContent = `${message.value.length} / ${message.maxLength} characters`;
  }

  message.addEventListener("input", updateCount);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const firstName = new FormData(form).get("firstName").trim();
    status.textContent = `Thanks, ${firstName}. Your note is ready in this demo; nothing was sent.`;
    status.hidden = false;
    form.reset();
    updateCount();
  });
  updateCount();
}

setupThemeToggle();
renderHub();
renderDetail();
setupContactForm();
