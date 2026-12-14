(() => {
  const categoryToggle = document.querySelector(".category-toggle");
  const categoryOptions = document.querySelector(".category-options");
  const filterButton = document.querySelector(".filter");
  const workoutCards = Array.from(document.querySelectorAll(".workout-card"));
  const moreButton = document.querySelector(".more");
  const filterEmpty = document.querySelector("#filter-empty");
  const cardsContainer = document.querySelector(".cards");

  const searchWords = {
    spine: "спина",
    press: "пресс",
    core: "кора",
    legs: "выпады",
    cardio: "кардио"
  };

  function applySelectedCategory() {
    const category = categoryToggle.dataset.category || "all";
    const searchWord = searchWords[category];
    let moreIsExpanded = moreButton.getAttribute("aria-expanded") === "true";

    if (category === "all" && !moreIsExpanded) {
      moreIsExpanded = true;
      moreButton.setAttribute("aria-expanded", "true");
      moreButton.setAttribute("aria-label", "Свернуть дополнительные тренировки");
      moreButton.classList.add("is-expanded");
      cardsContainer.classList.add("is-expanded");
      moreButton.querySelector(".more-label").textContent = "свернуть";
    }

    workoutCards.forEach((card) => {
      const title = card.querySelector("h3").textContent.trim().toLocaleLowerCase("ru-RU");
      const matchesName = category === "all" || (searchWord && title.includes(searchWord));
      const shouldShow = Boolean(matchesName) && (
        category !== "all" || !card.classList.contains("extra-workout") || moreIsExpanded
      );
      card.hidden = !shouldShow;
    });

    moreButton.hidden = category !== "all";
    filterEmpty.hidden = Array.from(workoutCards).some((card) => !card.hidden);
  }

  // Фильтр срабатывает после выбора категории и по кнопке «Фильтровать».
  categoryOptions.querySelectorAll("button[data-category]").forEach((option) => {
    option.addEventListener("click", applySelectedCategory);
  });
  filterButton.addEventListener("click", applySelectedCategory);
})();
