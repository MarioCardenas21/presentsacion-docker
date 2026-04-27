const slides = Array.from(document.querySelectorAll(".slide"));
const currentSlide = document.querySelector("#currentSlide");
const totalSlides = document.querySelector("#totalSlides");
const progressBar = document.querySelector("#progressBar");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const quizButtons = document.querySelectorAll(".quiz-box button");
const quizResult = document.querySelector("#quizResult");

let index = 0;

function renderSlide() {
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === index);
  });

  currentSlide.textContent = String(index + 1);
  progressBar.style.width = `${((index + 1) / slides.length) * 100}%`;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === slides.length - 1;
  document.title = `${slides[index].dataset.title} | Docker explicado para jovenes`;
}

function goToSlide(nextIndex) {
  index = Math.max(0, Math.min(slides.length - 1, nextIndex));
  renderSlide();
}

prevBtn.addEventListener("click", () => goToSlide(index - 1));
nextBtn.addEventListener("click", () => goToSlide(index + 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === " ") {
    goToSlide(index + 1);
  }

  if (event.key === "ArrowLeft") {
    goToSlide(index - 1);
  }

  if (event.key === "Home") {
    goToSlide(0);
  }

  if (event.key === "End") {
    goToSlide(slides.length - 1);
  }
});

quizButtons.forEach((button) => {
  button.addEventListener("click", () => {
    quizButtons.forEach((item) => item.classList.remove("correct", "incorrect"));

    if (button.dataset.correct === "true") {
      button.classList.add("correct");
      quizResult.textContent = "Correcto: el contenedor es la imagen funcionando.";
    } else {
      button.classList.add("incorrect");
      quizResult.textContent = "Casi. Recuerda: la imagen es el molde, el contenedor es la ejecucion.";
    }
  });
});

totalSlides.textContent = String(slides.length);
renderSlide();
