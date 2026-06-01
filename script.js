const CARS = [
  { id: 1, name: "Porsche 911 Carrera", category: "sport", year: 2023, power: "385 л.с.", mileage: "12 000 км", price: "14 200 000" },
  { id: 2, name: "Ferrari Roma", category: "sport", year: 2022, power: "620 л.с.", mileage: "8 500 км", price: "24 500 000" },
  { id: 3, name: "BMW M4 Competition", category: "sport", year: 2024, power: "510 л.с.", mileage: "3 200 км", price: "9 800 000" },
  { id: 4, name: "Range Rover Sport", category: "suv", year: 2023, power: "400 л.с.", mileage: "18 000 км", price: "11 400 000" },
  { id: 5, name: "Toyota Land Cruiser 300", category: "suv", year: 2022, power: "299 л.с.", mileage: "45 000 км", price: "7 200 000" },
  { id: 6, name: "Mercedes GLE 450", category: "suv", year: 2024, power: "367 л.с.", mileage: "5 100 км", price: "10 600 000" },
  { id: 7, name: "BMW 5 Series", category: "sedan", year: 2023, power: "249 л.с.", mileage: "22 000 км", price: "5 900 000" },
  { id: 8, name: "Audi A6", category: "sedan", year: 2022, power: "245 л.с.", mileage: "31 000 км", price: "4 200 000" },
  { id: 9, name: "Toyota Camry", category: "sedan", year: 2024, power: "181 л.с.", mileage: "9 000 км", price: "3 100 000" },
  { id: 10, name: "Mercedes S-Class", category: "luxury", year: 2023, power: "367 л.с.", mileage: "14 000 км", price: "12 800 000" },
  { id: 11, name: "Bentley Continental GT", category: "luxury", year: 2021, power: "550 л.с.", mileage: "19 000 км", price: "18 900 000" },
  { id: 12, name: "Rolls-Royce Ghost", category: "luxury", year: 2022, power: "571 л.с.", mileage: "11 000 км", price: "28 000 000" },
  { id: 13, name: "Tesla Model S Plaid", category: "electric", year: 2024, power: "1020 л.с.", mileage: "6 000 км", price: "9 500 000" },
  { id: 14, name: "Porsche Taycan", category: "electric", year: 2023, power: "476 л.с.", mileage: "15 000 км", price: "8 700 000" },
  { id: 15, name: "BMW iX", category: "electric", year: 2024, power: "523 л.с.", mileage: "4 500 км", price: "7 400 000" },
  { id: 16, name: "Ford Mustang 1967", category: "classic", year: 1967, power: "289 л.с.", mileage: "89 000 км", price: "4 800 000" },
  { id: 17, name: "Mercedes 280 SL", category: "classic", year: 1971, power: "170 л.с.", mileage: "62 000 км", price: "6 200 000" },
];

const CATEGORY_LABELS = {
  sport: "Спорткар",
  suv: "Внедорожник",
  sedan: "Седан",
  luxury: "Люкс",
  electric: "Электро",
  classic: "Классика",
};

const grid = document.getElementById("car-grid");
const filterBtns = document.querySelectorAll(".filter-btn");
const categoryCards = document.querySelectorAll(".category-card[data-filter]");

function orderCar(name) {
  const form = document.getElementById("contact-form");
  openTelegramOrder({
    name: form?.querySelector('[name="name"]')?.value.trim() || "",
    phone: form?.querySelector('[name="phone"]')?.value.trim() || "",
    car: name,
    message: form?.querySelector('[name="message"]')?.value.trim() || "",
  });
}

function renderCars(filter = "all") {
  const filtered =
    filter === "all" ? CARS : CARS.filter((c) => c.category === filter);

  grid.innerHTML = filtered
    .map(
      (car) => `
    <article class="car-card reveal" data-category="${car.category}">
      <div class="car-image car-image--${car.category}" role="img" aria-label="${car.name}">
        <span class="car-badge">${CATEGORY_LABELS[car.category]}</span>
      </div>
      <div class="car-body">
        <h3>${car.name}</h3>
        <div class="car-specs">
          <span>${car.year}</span>
          <span>${car.power}</span>
          <span>${car.mileage}</span>
        </div>
        <p class="car-price">${car.price} <span>₽</span></p>
        <button type="button" class="btn btn-order" data-car="${car.name.replace(/"/g, "&quot;")}">
          Заказать в Telegram
        </button>
      </div>
    </article>
  `
    )
    .join("");

  grid.querySelectorAll(".btn-order").forEach((btn) => {
    btn.addEventListener("click", () => orderCar(btn.dataset.car));
  });

  observeReveals(grid.querySelectorAll(".reveal"));
}

function setFilter(filter) {
  filterBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });
  grid.style.opacity = "0";
  grid.style.transform = "translateY(8px)";
  setTimeout(() => {
    renderCars(filter);
    grid.style.opacity = "";
    grid.style.transform = "";
  }, 200);
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

categoryCards.forEach((card) => {
  const filter = card.dataset.filter;
  card.addEventListener("click", (e) => {
    e.preventDefault();
    setFilter(filter);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  });
});

function observeReveals(elements) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

observeReveals(document.querySelectorAll(".reveal"));

const header = document.querySelector(".header");
window.addEventListener(
  "scroll",
  () => header.classList.toggle("scrolled", window.scrollY > 40),
  { passive: true }
);

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn?.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
  });
});

const form = document.getElementById("contact-form");
const formHint = document.getElementById("form-hint");

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = {
    name: form.name.value.trim(),
    phone: form.phone.value.trim(),
    car: form.car?.value.trim() || "",
    message: form.message.value.trim(),
  };

  if (!data.name || !data.phone) return;

  openTelegramOrder(data);

  if (formHint) {
    formHint.hidden = false;
    formHint.textContent =
      "Открылся Telegram — проверьте текст и нажмите «Отправить». Заявка придёт вам в @qvvantum.";
  }

  form.reset();
});

renderCars();
