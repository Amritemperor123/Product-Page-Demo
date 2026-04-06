const storageKeys = {
  colour: "atelier-form:selected-colour",
  size: "atelier-form:selected-size",
};

const product = {
  colours: [
    { id: "rose", name: "Rose Clay", hex: "#c98972", label: "Warm rose with terracotta depth", image: "./assets/product-rose.svg" },
    { id: "sage", name: "Sage Mist", hex: "#a1aa8a", label: "Muted sage with grey undertone", image: "./assets/product-sage.svg" },
    { id: "midnight", name: "Midnight Ink", hex: "#27354b", label: "Deep navy with a soft black cast", image: "./assets/product-midnight.svg" },
    { id: "sand", name: "Soft Sand", hex: "#d8c2a7", label: "Light oat neutral for easy layering", image: "./assets/product-sand.svg" },
    { id: "ivory", name: "Winter Ivory", hex: "#efe6d8", label: "Clean cream with warm undertones", image: "./assets/product-ivory.svg" },
  ],
  sizes: ["XS", "S", "M", "L", "XL"],
  gallery: [
    { src: "./assets/product-rose.svg", alt: "Soft Weave Mockneck in Rose Clay, front view", colourId: "rose" },
    { src: "./assets/product-sage.svg", alt: "Soft Weave Mockneck in Sage Mist, front view", colourId: "sage" },
    { src: "./assets/product-midnight.svg", alt: "Soft Weave Mockneck in Midnight Ink, front view", colourId: "midnight" },
    { src: "./assets/product-sand.svg", alt: "Soft Weave Mockneck in Soft Sand, front view", colourId: "sand" },
    { src: "./assets/product-ivory.svg", alt: "Soft Weave Mockneck in Winter Ivory, front view", colourId: "ivory" },
    { src: "./assets/product-detail-knit.svg", alt: "Close-up detail of the brushed knit texture" },
    { src: "./assets/product-detail-collar.svg", alt: "Close-up detail of the mockneck collar construction" },
  ],
};

const pairWellProducts = [
  { title: "Tapered Wool Trouser", price: "$142.00", image: "./assets/pair-trouser.svg" },
  { title: "Cityline Loafer", price: "$168.00", image: "./assets/pair-loafer.svg" },
  { title: "Contour Belt", price: "$46.00", image: "./assets/pair-belt.svg" },
  { title: "Structured Coat", price: "$220.00", image: "./assets/pair-coat.svg" },
];

const relatedProducts = [
  { title: "Rib Column Cardigan", price: "$136.00", image: "./assets/related-cardigan.svg", badge: "Popular" },
  { title: "Compact Knit Shell", price: "$84.00", image: "./assets/related-shell.svg", badge: "New" },
  { title: "Merino Lounge Pant", price: "$112.00", image: "./assets/related-pant.svg" },
  { title: "Cocoon Jersey Dress", price: "$154.00", image: "./assets/related-dress.svg", badge: "Bestseller" },
];

const state = {
  selectedColourId: localStorage.getItem(storageKeys.colour) || "rose",
  selectedSize: localStorage.getItem(storageKeys.size) || "M",
  selectedImageIndex: 0,
  compareSelections: ["rose", "sage"],
};

const elements = {
  mainImage: document.getElementById("mainProductImage"),
  thumbnailList: document.getElementById("thumbnailList"),
  colourSwatches: document.getElementById("colourSwatches"),
  sizeOptions: document.getElementById("sizeOptions"),
  selectionSummary: document.getElementById("selectionSummary"),
  compareSelector: document.getElementById("compareSelector"),
  comparePreview: document.getElementById("comparePreview"),
  pairWellRow: document.getElementById("pairWellRow"),
  relatedGrid: document.getElementById("relatedGrid"),
  tabButtons: document.querySelectorAll(".tab-button"),
  tabPanels: document.querySelectorAll(".tab-panel"),
  modals: document.querySelectorAll(".modal"),
};

const getColourById = (colourId) => product.colours.find((colour) => colour.id === colourId);
const getImageIndexForColour = (colourId) => product.gallery.findIndex((item) => item.colourId === colourId);

function setMainImage(index) {
  const image = product.gallery[index];
  if (!image) return;

  state.selectedImageIndex = index;
  elements.mainImage.src = image.src;
  elements.mainImage.alt = image.alt;

  document.querySelectorAll(".thumbnail-button").forEach((button, buttonIndex) => {
    const isActive = buttonIndex === index;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
}

function updateSelectionSummary() {
  const colour = getColourById(state.selectedColourId);
  elements.selectionSummary.textContent = `${colour.name} / ${state.selectedSize}`;
}

function renderGallery() {
  elements.thumbnailList.innerHTML = "";

  product.gallery.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "thumbnail-button";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-label", item.alt);
    button.setAttribute("aria-selected", "false");

    const image = document.createElement("img");
    image.src = item.src;
    image.alt = "";

    button.appendChild(image);
    button.addEventListener("click", () => setMainImage(index));
    elements.thumbnailList.appendChild(button);
  });
}

function renderColourSwatches() {
  elements.colourSwatches.innerHTML = "";

  product.colours.forEach((colour) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "swatch-button";
    button.dataset.colourId = colour.id;
    button.innerHTML = `<span class="swatch-dot" style="background:${colour.hex}"></span><span>${colour.name}</span>`;

    button.addEventListener("click", () => {
      state.selectedColourId = colour.id;
      localStorage.setItem(storageKeys.colour, colour.id);
      renderColourSwatches();
      updateSelectionSummary();

      const colourImageIndex = getImageIndexForColour(colour.id);
      if (colourImageIndex >= 0) setMainImage(colourImageIndex);
    });

    button.classList.toggle("is-active", state.selectedColourId === colour.id);
    elements.colourSwatches.appendChild(button);
  });
}

function renderSizes() {
  elements.sizeOptions.innerHTML = "";

  product.sizes.forEach((size) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "size-button";
    button.textContent = size;
    button.classList.toggle("is-active", size === state.selectedSize);

    button.addEventListener("click", () => {
      state.selectedSize = size;
      localStorage.setItem(storageKeys.size, size);
      renderSizes();
      updateSelectionSummary();
    });

    elements.sizeOptions.appendChild(button);
  });
}

function renderCompareChoices() {
  elements.compareSelector.innerHTML = "";

  product.colours.forEach((colour) => {
    const label = document.createElement("label");
    label.className = "compare-choice";
    label.classList.toggle("is-active", state.compareSelections.includes(colour.id));
    label.innerHTML = `
      <input type="checkbox" value="${colour.id}" ${state.compareSelections.includes(colour.id) ? "checked" : ""} />
      <span class="compare-dot" style="background:${colour.hex}"></span>
      <span>${colour.name}</span>
    `;

    label.addEventListener("click", () => {
      const isSelected = state.compareSelections.includes(colour.id);
      state.compareSelections = isSelected
        ? state.compareSelections.filter((id) => id !== colour.id)
        : [...state.compareSelections, colour.id];

      renderCompareChoices();
      renderComparePreview();
    });

    elements.compareSelector.appendChild(label);
  });
}

function renderComparePreview() {
  elements.comparePreview.innerHTML = "";

  const selections = state.compareSelections.map(getColourById).filter(Boolean);
  if (selections.length === 0) {
    elements.comparePreview.innerHTML = '<p class="modal-copy">Select at least one colour to preview it here.</p>';
    return;
  }

  selections.forEach((colour) => {
    const item = document.createElement("article");
    item.className = "compare-preview-item";
    item.innerHTML = `
      <div class="compare-preview-swatch" style="background:${colour.hex}"></div>
      <h3>${colour.name}</h3>
      <p>${colour.label}</p>
    `;
    elements.comparePreview.appendChild(item);
  });
}

function renderProductCards(target, items, isPairRow = false) {
  target.innerHTML = "";

  items.forEach((item) => {
    const article = document.createElement("article");
    article.className = isPairRow ? "pair-card" : "product-card";
    article.innerHTML = `
      <div style="position:relative">
        ${item.badge ? `<span class="badge">${item.badge}</span>` : ""}
        <img src="${item.image}" alt="${item.title}" />
      </div>
      <div class="${isPairRow ? "pair-card-body" : "product-card-body"}">
        <h3>${item.title}</h3>
        <p>${item.price}</p>
        <div class="card-footer">
          <span>Effortless styling piece</span>
          <button class="secondary-button" type="button">Add to Cart</button>
        </div>
      </div>
    `;
    target.appendChild(article);
  });
}

function setupTabs() {
  elements.tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const activeTab = button.dataset.tab;

      elements.tabButtons.forEach((tabButton) => {
        const isActive = tabButton === button;
        tabButton.classList.toggle("is-active", isActive);
        tabButton.setAttribute("aria-selected", String(isActive));
      });

      elements.tabPanels.forEach((panel) => {
        const isActive = panel.id === `tab-${activeTab}`;
        panel.classList.toggle("is-active", isActive);
        panel.hidden = !isActive;
      });
    });
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close")?.focus();
}

function closeModal(modal) {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");

  if (!document.querySelector(".modal.is-open")) {
    document.body.style.overflow = "";
  }
}

function setupModals() {
  document.getElementById("sizeChartButton").addEventListener("click", () => openModal("sizeChartModal"));
  document.getElementById("compareColoursButton").addEventListener("click", () => openModal("compareColoursModal"));

  elements.modals.forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target instanceof HTMLElement && event.target.hasAttribute("data-close-modal")) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    const activeModal = document.querySelector(".modal.is-open");
    if (activeModal) closeModal(activeModal);
  });
}

function initialize() {
  renderGallery();
  renderColourSwatches();
  renderSizes();
  renderCompareChoices();
  renderComparePreview();
  renderProductCards(elements.pairWellRow, pairWellProducts, true);
  renderProductCards(elements.relatedGrid, relatedProducts);
  updateSelectionSummary();
  setupTabs();
  setupModals();

  const initialImageIndex = getImageIndexForColour(state.selectedColourId);
  setMainImage(initialImageIndex >= 0 ? initialImageIndex : 0);
}

initialize();
