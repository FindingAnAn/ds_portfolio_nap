const menu = document.querySelector("[data-nav-toggle]");
const navigation = document.querySelector("[data-nav]");

menu.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});

document.querySelector("[data-year]").textContent = new Date().getFullYear();

// Derive visible months from entries so each event needs only one category.
const filters = document.querySelectorAll(".tl-filter-btn");
for (const button of filters) {
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  button.addEventListener("click", () => {
    for (const option of filters) {
      option.classList.toggle("active", option === button);
      option.setAttribute("aria-pressed", String(option === button));
    }

    const filter = button.dataset.filter;
    for (const entry of document.querySelectorAll(".tl-entry")) {
      entry.hidden = filter !== "all" && entry.dataset.type !== filter;
    }
    for (const month of document.querySelectorAll(".tl-month-block")) {
      month.hidden = !month.querySelector(".tl-entry:not([hidden])");
    }
    for (const year of document.querySelectorAll(".tl-year-block")) {
      year.hidden = !year.querySelector(".tl-month-block:not([hidden])");
    }
  });
}
