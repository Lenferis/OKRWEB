const images = [
  {
    title: "Гірський світанок",
    url: "https://picsum.photos/id/10/900/600",
    description: "Ранковий туман над лісовими схилами та гірським озером."
  },
  {
    title: "Узбережжя океану",
    url: "https://picsum.photos/id/11/900/600",
    description: "Спокійна водна гладь та кам'янистий берег на заході сонця."
  },
  {
    title: "Північний пляж",
    url: "https://picsum.photos/id/12/900/600",
    description: "Піщана коса та хвилі прохолодного північного моря."
  },
  {
    title: "Скелястий берег",
    url: "https://picsum.photos/id/13/900/600",
    description: "Масивні прибережні скелі під відкритим небом."
  },
  {
    title: "Морський прибій",
    url: "https://picsum.photos/id/14/900/600",
    description: "Хвилі розбиваються об каміння біля самого берега."
  },
  {
    title: "Водоспад у лісі",
    url: "https://picsum.photos/id/15/900/600",
    description: "Потік кришталевої води серед моху та зелених дерев."
  },
  {
    title: "Далекий горизонт",
    url: "https://picsum.photos/id/16/900/600",
    description: "Панорама океану з високого оглядового майданчика."
  },
  {
    title: "Стежка в парку",
    url: "https://picsum.photos/id/17/900/600",
    description: "Тиха алея серед густої літньої зелені."
  },
  {
    title: "Ранкова роса",
    url: "https://picsum.photos/id/18/900/600",
    description: "Сонячні промені пробиваються крізь високу траву."
  },
  {
    title: "Стовбури дерев",
    url: "https://picsum.photos/id/19/900/600",
    description: "Фактура кори старих дерев у природному заповіднику."
  }
];

const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeModal = document.getElementById("closeModal");

function renderGallery() {
  gallery.innerHTML = "";
  for (let i = 0; i < images.length; i++) {
    const item = images[i];
    gallery.innerHTML += `
      <div class="card" data-index="${i}">
        <img src="${item.url}" alt="${item.title}">
        <div class="card-body">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      </div>
    `;
  }

  const cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    card.addEventListener("click", function () {
      const idx = this.getAttribute("data-index");
      openModal(images[idx]);
    });
  });
}

function openModal(image) {
  modalImg.src = image.url;
  modalImg.alt = image.title;
  modalTitle.innerHTML = image.title;
  modalDesc.innerHTML = image.description;
  modal.classList.add("open");
}

closeModal.addEventListener("click", function () {
  modal.classList.remove("open");
});

modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.classList.remove("open");
  }
});

renderGallery();