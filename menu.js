const sections = document.querySelector("#menu-sections");
const filters = document.querySelector(".filters");
const search = document.querySelector("#search");
const isStaffMenu = document.body.dataset.priceTier === "staff";
let activeCategory = "all";

const normalize = (value) => value.trim().toLowerCase().normalize("NFD")
  .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
  .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي");

for (const category of window.menuData) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter";
  button.dataset.category = category.id;
  button.setAttribute("aria-pressed", "false");
  button.textContent = category.name;
  filters.append(button);
}

function renderMenu() {
  const query = normalize(search.value);
  let count = 0;
  sections.replaceChildren();

  for (const category of window.menuData) {
    if (activeCategory !== "all" && category.id !== activeCategory) continue;
    const products = category.products.filter((product) => normalize(product.name).includes(query));
    if (!products.length) continue;

    const section = document.createElement("section");
    section.className = "category";
    section.dataset.category = category.id;
    section.setAttribute("aria-labelledby", `heading-${category.id}`);
    const heading = document.createElement("h2");
    heading.id = `heading-${category.id}`;
    heading.className = "category-title";
    heading.textContent = category.name;
    const grid = document.createElement("div");
    grid.className = "product-grid";
    const columnRows = Math.ceil(products.length / 2);
    grid.style.setProperty("--product-rows", columnRows);

    for (const [index, product] of products.entries()) {
      const card = document.createElement("article");
      card.className = "product";
      if (index === columnRows) card.classList.add("is-column-start");
      if (product.image) {
        const image = document.createElement("img");
        image.className = "product-image";
        image.src = product.image;
        image.alt = "";
        image.width = 64;
        image.height = 64;
        image.loading = "lazy";
        image.decoding = "async";
        image.addEventListener("error", () => { image.hidden = true; });
        card.append(image);
      }
      const name = document.createElement("h3");
      const nameText = document.createElement("bdi");
      nameText.textContent = product.name;
      name.append(nameText);
      const price = document.createElement("p");
      price.className = "price";
      const amount = document.createElement("span");
      const displayPrice = isStaffMenu ? (product.staffPrice ?? product.price) : product.price;
      amount.textContent = displayPrice;
      const currency = document.createElement("span");
      currency.className = "currency";
      currency.textContent = "ج.م";
      price.setAttribute("aria-label", `${displayPrice} جنيه مصري`);
      price.append(amount, " ", currency);
      card.append(name, price);
      grid.append(card);
      count++;
    }
    section.append(heading, grid);
    sections.append(section);
  }
  document.querySelector("#empty-state").hidden = count > 0;
  document.querySelector("#result-status").textContent = `${count} منتج`;
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  for (const filter of filters.querySelectorAll("button")) {
    const selected = filter === button;
    filter.classList.toggle("is-active", selected);
    filter.setAttribute("aria-pressed", String(selected));
  }
  renderMenu();
});

search.addEventListener("input", renderMenu);
renderMenu();
