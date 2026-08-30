document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("searchInput");
  const button = document.getElementById("searchBtn");
  const cards = [...document.querySelectorAll(".template-item")];
  const empty = document.getElementById("noResults");

  function filterTemplates(term) {
    const q = term.trim().toLowerCase();
    let visible = 0;

    cards.forEach(card => {
      const name = (card.dataset.name || "").toLowerCase();
      const match = !q || name.includes(q);
      card.classList.toggle("d-none", !match);
      if (match) visible++;
    });

    empty.classList.toggle("d-none", visible !== 0);
  }

  button.addEventListener("click", () => filterTemplates(input.value));
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") filterTemplates(input.value);
  });

  document.querySelectorAll("[data-search]").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      input.value = link.dataset.search;
      filterTemplates(input.value);
      document.getElementById("themes").scrollIntoView({behavior:"smooth"});
    });
  });

  // Add a subtle shadow to the navbar after scrolling.
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("shadow-sm", window.scrollY > 10);
  });
});
