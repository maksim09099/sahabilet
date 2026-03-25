const trips = [
  {
    from: "Намцы",
    to: "Якутск",
    departure: "08:45",
    arrival: "10:15",
    departureStop: "Автовокзал",
    departureCity: "Намцы",
    arrivalStop: "Автовокзал",
    arrivalCity: "Якутск",
    duration: "1ч 30м в пути",
    dateLabel: "31 мар",
    seats: 45,
    price: 329,
    rating: 4.6
  },
  {
    from: "Якутск",
    to: "Мохсоголлох",
    departure: "19:00",
    arrival: "21:20",
    departureStop: "Автовокзал",
    departureCity: "Якутск",
    arrivalStop: "Мохсоголлох",
    arrivalCity: "Мохсоголлох",
    duration: "2ч 20м в пути",
    dateLabel: "31 мар",
    seats: 45,
    price: 393,
    rating: 4.8
  },
  {
    from: "Якутск",
    to: "Покровск",
    departure: "19:00",
    arrival: "20:50",
    departureStop: "Автовокзал",
    departureCity: "Якутск",
    arrivalStop: "Покровск",
    arrivalCity: "Покровск",
    duration: "1ч 50м в пути",
    dateLabel: "31 мар",
    seats: 45,
    price: 333,
    rating: 4.9
  },
  {
    from: "Якутск",
    to: "Нижний Бестях",
    departure: "07:30",
    arrival: "08:55",
    departureStop: "Автовокзал",
    departureCity: "Якутск",
    arrivalStop: "Речной вокзал",
    arrivalCity: "Нижний Бестях",
    duration: "1ч 25м в пути",
    dateLabel: "31 мар",
    seats: 18,
    price: 410,
    rating: 4.7
  },
  {
    from: "Мохсоголлох",
    to: "Якутск",
    departure: "06:50",
    arrival: "08:25",
    departureStop: "Центр",
    departureCity: "Мохсоголлох",
    arrivalStop: "Автовокзал",
    arrivalCity: "Якутск",
    duration: "1ч 35м в пути",
    dateLabel: "31 мар",
    seats: 12,
    price: 359,
    rating: 4.5
  },
  {
    from: "Покровск",
    to: "Якутск",
    departure: "12:40",
    arrival: "14:35",
    departureStop: "Центральная площадь",
    departureCity: "Покровск",
    arrivalStop: "Автовокзал",
    arrivalCity: "Якутск",
    duration: "1ч 55м в пути",
    dateLabel: "31 мар",
    seats: 14,
    price: 345,
    rating: 4.6
  }
];

const passengerMultipliers = {
  adult: 1,
  child: 0.75,
  student: 0.9,
  senior: 0.82
};

const passengerLabels = {
  adult: "1 взрослый",
  child: "1 ребенок",
  student: "1 студент",
  senior: "1 пенсионер"
};

const popularRoutes = document.getElementById("popularRoutes");
const ticketList = document.getElementById("ticketList");
const resultsSection = document.getElementById("results");
const resultsMeta = document.getElementById("resultsMeta");
const searchForm = document.getElementById("searchForm");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const dateInput = document.getElementById("date");
const passengersSelect = document.getElementById("passengers");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function formatPrice(value) {
  return `${new Intl.NumberFormat("ru-RU").format(value)}₽`;
}

function getTodayValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDateLabel(dateValue) {
  if (!dateValue) {
    return "сегодня";
  }

  const date = new Date(`${dateValue}T00:00:00`);
  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short"
  }).replace(".", "");
}

function createRouteCard(trip, multiplier = 1, dateLabel = trip.dateLabel) {
  const price = Math.round(trip.price * multiplier);
  const card = document.createElement("article");
  card.className = "route-card";

  card.innerHTML = `
    <div class="route-card__top">
      <span class="route-card__city">${trip.from}</span>
      <span class="route-card__rating">★ ${trip.rating.toFixed(1)}</span>
    </div>
    <div class="route-card__schedule">
      <div class="route-card__time-block">
        <span class="route-card__time">${trip.departure}</span>
        <span class="route-card__stop">${trip.departureStop}</span>
        <span class="route-card__location">${trip.departureCity}</span>
      </div>
      <div class="route-card__center">
        <span>${trip.duration}</span>
        <span>${dateLabel}</span>
      </div>
      <div class="route-card__time-block route-card__time-block--right">
        <span class="route-card__time">${trip.arrival}</span>
        <span class="route-card__stop">${trip.arrivalStop}</span>
        <span class="route-card__location">${trip.arrivalCity}</span>
      </div>
    </div>
    <div class="route-card__rail" aria-hidden="true"></div>
    <div class="route-card__bottom">
      <span class="route-card__meta">${trip.seats} мест</span>
      <strong class="route-card__price">${formatPrice(price)}</strong>
      <button class="route-card__action" type="button">Купить</button>
    </div>
  `;

  const button = card.querySelector(".route-card__action");
  button.addEventListener("click", () => {
    const passengerType = passengerLabels[passengersSelect.value] || passengerLabels.adult;
    window.alert(
      `Рейс выбран.\nМаршрут: ${trip.from} - ${trip.to}\nОтправление: ${trip.departure}\nПассажир: ${passengerType}\nСтоимость: ${formatPrice(price)}`
    );
  });

  return card;
}

function renderPopularRoutes() {
  popularRoutes.innerHTML = "";
  trips
    .slice()
    .sort((left, right) => right.rating - left.rating)
    .slice(0, 3)
    .forEach((trip) => {
      popularRoutes.appendChild(createRouteCard(trip));
    });
}

function renderSearchResults(event) {
  event.preventDefault();

  const multiplier = passengerMultipliers[passengersSelect.value] || 1;
  const dateLabel = formatDateLabel(dateInput.value);
  const matchingTrips = trips.filter((trip) => trip.from === fromSelect.value && trip.to === toSelect.value);

  ticketList.innerHTML = "";

  if (!matchingTrips.length) {
    const emptyCard = document.createElement("article");
    emptyCard.className = "route-card";
    emptyCard.innerHTML = `
      <div class="route-card__top">
        <span class="route-card__city">Маршрут не найден</span>
      </div>
      <p>Попробуйте изменить направление или выбрать другую дату поездки.</p>
    `;
    ticketList.appendChild(emptyCard);
    resultsMeta.textContent = "По выбранному направлению пока нет прямого рейса.";
  } else {
    matchingTrips.forEach((trip) => {
      ticketList.appendChild(createRouteCard(trip, multiplier, dateLabel));
    });

    resultsMeta.textContent = `${matchingTrips.length} рейс(а) по маршруту ${fromSelect.value} - ${toSelect.value} на ${dateLabel}.`;
  }

  resultsSection.hidden = false;
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function syncDateField() {
  const today = getTodayValue();
  dateInput.min = today;

  if (!dateInput.value) {
    dateInput.value = today;
  }
}

function toggleMenu() {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

searchForm.addEventListener("submit", renderSearchResults);
menuToggle.addEventListener("click", toggleMenu);

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 840) {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

syncDateField();
renderPopularRoutes();
