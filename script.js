const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Күнді таңдағанда бүгінгі күннен ертерек күндерді шектеу
const dateInput = document.getElementById("date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
dateInput.min = localToday;

// Оқу жобасына арналған демонстрациялық өтінім
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    return;
  }

  const formData = new FormData(bookingForm);
  const name = formData.get("fullName").trim();
  const city = formData.get("city");
  const date = formData.get("date");
  const people = formData.get("people");

  formMessage.textContent =
    `Рақмет, ${name}! ${city} қаласына ${date} күні, ${people} адамға арналған өтініміңіз қабылданды (демо).`;
  bookingForm.reset();
  dateInput.min = localToday;
  document.getElementById("people").value = 1;
});
