(() => {
  let images = [];

  const state = {
    currentPage: 1,
    perPage: 6,
    activeIndex: 0,
    effect: "slide",
    swiper: null
  };

  const gallery = document.getElementById("gallery");
  const pageInfo = document.getElementById("pageInfo");
  const pagination = document.getElementById("pagination");
  const modal = document.getElementById("modal");
  const swiperWrapper = document.getElementById("swiperWrapper");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const closeModalBtn = document.getElementById("closeModal");
  const effectSwitcher = document.getElementById("effectSwitcher");

  function isSafeUrl(url) {
    return typeof url === "string" && (url.startsWith("http://") || url.startsWith("https://"));
  }

  function createCard(item, index) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.dataset.index = index;

    const imgWrap = document.createElement("div");
    imgWrap.className = "card-img-wrap";

    const img = document.createElement("img");
    img.src = isSafeUrl(item.url) ? item.url : "";
    img.alt = item.title;
    img.loading = "lazy";
    img.onerror = () => {
      img.style.visibility = "hidden";
    };

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const desc = document.createElement("p");
    desc.textContent = item.description;

    imgWrap.appendChild(img);
    body.append(title, desc);
    card.append(imgWrap, body);
    return card;
  }

  function renderGallery() {
    const totalPages = Math.max(1, Math.ceil(images.length / state.perPage));
    const start = (state.currentPage - 1) * state.perPage;
    const pageItems = images.slice(start, start + state.perPage);

    pageInfo.textContent = `Сторінка ${state.currentPage} з ${totalPages} (всього фото: ${images.length})`;

    const fragment = document.createDocumentFragment();
    pageItems.forEach((item, idx) => {
      fragment.appendChild(createCard(item, start + idx));
    });

    gallery.replaceChildren(fragment);
    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    const fragment = document.createDocumentFragment();

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "page-btn";
    prevBtn.textContent = "<";
    prevBtn.disabled = state.currentPage === 1;
    prevBtn.dataset.page = state.currentPage - 1;
    fragment.appendChild(prevBtn);

    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = i === state.currentPage ? "page-btn active" : "page-btn";
      btn.textContent = i;
      btn.dataset.page = i;
      fragment.appendChild(btn);
    }

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "page-btn";
    nextBtn.textContent = ">";
    nextBtn.disabled = state.currentPage === totalPages;
    nextBtn.dataset.page = state.currentPage + 1;
    fragment.appendChild(nextBtn);

    pagination.replaceChildren(fragment);
  }

  function buildSlides() {
    const fragment = document.createDocumentFragment();

    images.forEach((item) => {
      const slide = document.createElement("div");
      slide.className = "swiper-slide";

      const img = document.createElement("img");
      img.src = isSafeUrl(item.url) ? item.url : "";
      img.alt = item.title;
      img.loading = "lazy";

      slide.appendChild(img);
      fragment.appendChild(slide);
    });

    swiperWrapper.replaceChildren(fragment);
  }

  function updateModalCaption(index) {
    const item = images[index];
    if (!item) return;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.description;
  }

  function getEffectOptions(effect) {
    if (effect === "fade") {
      return {
        effect: "fade",
        fadeEffect: { crossFade: true }
      };
    }
    if (effect === "zoom") {
      return {
        effect: "creative",
        creativeEffect: {
          prev: { opacity: 0, scale: 0.85 },
          next: { opacity: 0, scale: 1.15 }
        }
      };
    }
    return { effect: "slide" };
  }

  function initSwiper(startIndex) {
    if (state.swiper) {
      state.swiper.destroy(true, true);
    }

    state.swiper = new Swiper(".gallery-swiper", {
      ...getEffectOptions(state.effect),
      initialSlide: startIndex,
      loop: true,
      speed: 350,
      observer: true,
      observeParents: true,
      keyboard: {
        enabled: true
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
      },
      pagination: {
        el: ".swiper-pagination",
        type: "fraction"
      },
      on: {
        slideChange(swiper) {
          state.activeIndex = swiper.realIndex;
          updateModalCaption(swiper.realIndex);
        }
      }
    });

    updateModalCaption(startIndex);
  }

  function openModal(index) {
    state.activeIndex = index;
    modal.classList.add("open");
    document.body.classList.add("no-scroll");
    initSwiper(index);
    closeModalBtn.focus();
  }

  function closeModal() {
    modal.classList.remove("open");
    document.body.classList.remove("no-scroll");

    const targetPage = Math.floor(state.activeIndex / state.perPage) + 1;
    if (targetPage !== state.currentPage) {
      state.currentPage = targetPage;
      renderGallery();
    }
  }

  gallery.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    openModal(Number(card.dataset.index));
  });

  pagination.addEventListener("click", (e) => {
    const btn = e.target.closest(".page-btn");
    if (!btn || btn.disabled) return;
    state.currentPage = Number(btn.dataset.page);
    renderGallery();
  });

  effectSwitcher.addEventListener("click", (e) => {
    const btn = e.target.closest(".effect-btn");
    if (!btn) return;

    const newEffect = btn.dataset.effect;
    if (newEffect === state.effect) return;

    state.effect = newEffect;
    effectSwitcher.querySelectorAll(".effect-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });

    initSwiper(state.activeIndex);
  });

  closeModalBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  async function loadImages() {
    try {
      const response = await fetch("./assets/images.json");
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("Невірний формат JSON");
      }

      images = data;
      buildSlides();
      renderGallery();
    } catch (err) {
      pageInfo.textContent = "Не вдалося завантажити images.json (запустіть проєкт через Live Server)";
      console.error("Помилка завантаження images.json:", err);
    }
  }

  loadImages();
})();