/* === 1. Переключатель темы с сохранением === */
(function initTheme() {
  const saved = localStorage.getItem("technomir-theme");
  if (saved === "dark") document.body.classList.add("dark-theme");

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector(".theme-toggle");
    if (!btn) return;

    const updateIcon = () => {
      btn.textContent = document.body.classList.contains("dark-theme")
        ? "☀"
        : "🌙";
    };
    updateIcon();

    btn.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      const isDark = document.body.classList.contains("dark-theme");
      localStorage.setItem("technomir-theme", isDark ? "dark" : "light");
      updateIcon();
    });
  });
})();

/* === 2. Модальное окно покупки === */
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("buyModal");
  if (!modal) return;

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const name = btn.dataset.name || "Товар";
      const price = btn.dataset.price || "0";
      modal.querySelector(".modal__name").textContent = name;
      modal.querySelector(".modal__price").textContent = price + " ₽";
      modal.classList.add("open");
    });
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.classList.contains("modal__close")) {
      modal.classList.remove("open");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal.classList.remove("open");
  });
});

/* === 3. Валидация формы === */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const showError = (input, msg) => {
    input.classList.add("invalid");
    const err = input.parentElement.querySelector(".error-msg");
    if (err) {
      err.textContent = msg;
      err.classList.add("show");
    }
  };

  const clearError = (input) => {
    input.classList.remove("invalid");
    const err = input.parentElement.querySelector(".error-msg");
    if (err) err.classList.remove("show");
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = form.querySelector("#name");
    if (name.value.trim().length < 2) {
      showError(name, "Имя минимум 2 символа");
      valid = false;
    } else clearError(name);

    const email = form.querySelector("#email");
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email.value)) {
      showError(email, "Некорректный email");
      valid = false;
    } else clearError(email);

    const tel = form.querySelector("#tel");
    const telRe = /^\+?[0-9\s\-()]{10,15}$/;
    if (!telRe.test(tel.value)) {
      showError(tel, "Некорректный телефон");
      valid = false;
    } else clearError(tel);

    const msg = form.querySelector("#message");
    if (msg.value.trim().length < 10) {
      showError(msg, "Сообщение минимум 10 символов");
      valid = false;
    } else clearError(msg);

    const agree = form.querySelector("#agree");
    if (!agree.checked) {
      alert("Необходимо согласие на обработку данных");
      valid = false;
    }

    if (valid) {
      alert("✅ Заявка отправлена! Мы свяжемся с вами в течение 24 часов.");
      form.reset();
    }
  });

  form.querySelectorAll("input, textarea").forEach((inp) => {
    inp.addEventListener("input", () => clearError(inp));
  });
});

/* === 4. Слайдер === */
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".slider");
  if (!slider) return;

  const track = slider.querySelector(".slider__track");
  const slides = slider.querySelectorAll(".slider__slide");
  const dotsWrap = slider.querySelector(".slider__dots");
  const prev = slider.querySelector(".slider__btn--prev");
  const next = slider.querySelector(".slider__btn--next");
  let index = 0;

  slides.forEach((_, i) => {
    const d = document.createElement("button");
    d.className = "slider__dot" + (i === 0 ? " active" : "");
    d.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(d);
  });

  const dots = dotsWrap.querySelectorAll(".slider__dot");

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, j) => d.classList.toggle("active", j === index));
  }

  prev.addEventListener("click", () => goTo(index - 1));
  next.addEventListener("click", () => goTo(index + 1));

  setInterval(() => goTo(index + 1), 6000);
});

/* === 5. Фильтрация каталога === */
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("product-search");
  if (!input) return;
  const cards = document.querySelectorAll(".product-card");

  input.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    cards.forEach((card) => {
      const text = card.dataset.name.toLowerCase();
      card.classList.toggle("hidden", !text.includes(q));
    });
  });
});

/* === 6. Калькулятор сборки ПК === */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("calcForm");
  if (!form) return;

  const result = document.getElementById("calcResult");
  const cpu = document.getElementById("cpu");
  const gpu = document.getElementById("gpu");
  const ram = document.getElementById("ram");
  const storage = document.getElementById("storage");

  const update = () => {
    const total = +cpu.value + +gpu.value + +ram.value + +storage.value;
    result.textContent = total.toLocaleString("ru-RU") + " ₽";
  };

  [cpu, gpu, ram, storage].forEach((el) =>
    el.addEventListener("change", update),
  );
  update();
});
