/* ============================================
   ☕ Кофейня «Уголок» — Скрипты
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Тень шапки при скролле ---
  const header = document.querySelector('.header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 2. Бургер-меню ---
  const burger = document.querySelector('.burger');
  const mobileMenu = document.querySelector('.mobile-menu');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    // Блокируем скролл при открытом меню
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Закрытие меню при клике на ссылку
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // --- 3. Анимация появления блоков при скролле ---
  const revealElements = document.querySelectorAll('.reveal');

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;

    revealElements.forEach((el, index) => {
      const elementTop = el.getBoundingClientRect().top;
      // Элемент появляется, когда его верхняя часть на 120px ниже видимой области
      if (elementTop < windowHeight - 120) {
        // Небольшая задержка для каскадного эффекта
        setTimeout(() => {
          el.classList.add('visible');
        }, index * 80);
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  // Проверяем сразу при загрузке (элементы, уже видимые)
  revealOnScroll();

  // --- 4. Обработка формы заявки ---
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Скрываем форму, показываем сообщение
      contactForm.style.display = 'none';
      formSuccess.classList.add('show');

      // Через 5 секунд возвращаем форму (для демо)
      setTimeout(() => {
        contactForm.style.display = '';
        contactForm.reset();
        formSuccess.classList.remove('show');
      }, 5000);
    });
  }

  // --- 5. Плавная прокрутка для якорных ссылок ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

});
