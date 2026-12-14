    document.querySelectorAll('.category-select').forEach((dropdown) => {
      const toggle = dropdown.querySelector('.category-toggle');
      const options = dropdown.querySelector('.category-options');
      toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!isOpen));
        dropdown.classList.toggle('is-open', !isOpen);
        options.hidden = isOpen;
      });
      options.querySelectorAll('button').forEach((option) => {
        option.addEventListener('click', () => {
          toggle.querySelector('span').textContent = option.textContent;
          toggle.dataset.category = option.dataset.category;
          toggle.setAttribute('aria-expanded', 'false');
          dropdown.classList.remove('is-open');
          options.hidden = true;
        });
      });
    });
    // Данные комплексов для главного слайдера.
    const heroSlides = [
      {
        title: "Рельефная спина",
        description: "Комплекс для укрепления мышц спины и улучшения осанки. Начните с лёгкой разминки плеч и шеи. Затем выполните тягу гантели в наклоне, упражнение «супермен» и сведение лопаток — по 3 подхода в комфортном темпе. Завершите тренировку мягкой растяжкой.",
        image: "assets/hero-photo.png"
      },
      {
        title: "Пилатес",
        description: "Комплекс для развития гибкости, укрепления мышц и улучшения осанки. Плавные движения, контроль дыхания и точная работа с телом помогут снять напряжение, обрести лёгкость и почувствовать гармонию в каждом движении.",
        image: "assets/pilates.png"
      }
    ];
    let activeHeroSlide = 0;
    const hero = document.querySelector(".hero");
    const heroTitle = document.querySelector("#hero-title");
    const heroDescription = document.querySelector("#hero-description");
    const heroButton = document.querySelector(".hero-button");

    // По стрелкам меняются фотография, название и описание комплекса.
    function showHeroSlide(direction) {
      activeHeroSlide = (activeHeroSlide + direction + heroSlides.length) % heroSlides.length;
      const slide = heroSlides[activeHeroSlide];
      heroTitle.textContent = slide.title;
      heroDescription.textContent = slide.description;
      hero.style.backgroundImage = `url("${slide.image}")`;
      heroButton.setAttribute("aria-label", `Открыть комплекс «${slide.title}»`);
    }

    document.querySelector(".hero-arrow.previous").addEventListener("click", () => showHeroSlide(-1));
    document.querySelector(".hero-arrow.next").addEventListener("click", () => showHeroSlide(1));

    // Логика кнопки разворота двух дополнительных тренировок.
    const moreButton = document.querySelector(".more");
    const extraWorkouts = document.querySelectorAll(".extra-workout");
    const moreLabel = moreButton.querySelector(".more-label");

    moreButton.addEventListener("click", () => {
      const isExpanded = moreButton.getAttribute("aria-expanded") === "true";
      extraWorkouts.forEach((card) => { card.hidden = isExpanded; });
      document.querySelector(".cards").classList.toggle("is-expanded", !isExpanded);
      moreButton.classList.toggle("is-expanded", !isExpanded);
      moreButton.setAttribute("aria-expanded", String(!isExpanded));
      moreButton.setAttribute("aria-label", isExpanded ? "Показать ещё тренировки" : "Свернуть дополнительные тренировки");
      moreLabel.textContent = isExpanded ? "ещё" : "свернуть";
    });
  
