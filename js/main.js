(function () {
  'use strict';

  // Footer year
  var year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mobile navigation
  var body = document.body;
  var toggle = document.getElementById('navToggle');
  var main = document.getElementById('main');

  if (toggle) {
    toggle.addEventListener('click', function () {
      body.classList.toggle('menu-open');
    });
  }

  // Close mobile menu after clicking a link
  document.querySelectorAll('#menu a').forEach(function (link) {
    link.addEventListener('click', function () {
      body.classList.remove('menu-open');
    });
  });

  if (main) {
    main.addEventListener('click', function () {
      body.classList.remove('menu-open');
    });
  }

  // Highlight active navigation page
  var currentPage = window.location.pathname.split('/').pop();

  if (!currentPage) {
    currentPage = 'index.html';
  }

  document.querySelectorAll('#menu li').forEach(function (item) {
    var link = item.querySelector('a');

    if (link) {
      item.classList.toggle(
        'active',
        link.getAttribute('href') === currentPage
      );
    }
  });

  // Reveal animation
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(function (element) {
      observer.observe(element);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (element) {
      element.classList.add('in');
    });
  }

  // Home page slider
  var slides = document.querySelectorAll('.slide');
  var dots = document.querySelectorAll('#dots span');
  var current = 0;
  var timer;

  function showSlide(index) {
    if (!slides.length || dots.length !== slides.length) return;

    slides[current].classList.remove('active');
    dots[current].classList.remove('active');

    current = (index + slides.length) % slides.length;

    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startSlider() {
    if (slides.length > 1 && dots.length === slides.length) {
      timer = setInterval(function () {
        showSlide(current + 1);
      }, 5000);
    }
  }

  if (slides.length && dots.length === slides.length) {
    dots.forEach(function (dot, index) {
      dot.addEventListener('click', function () {
        clearInterval(timer);
        showSlide(index);
        startSlider();
      });
    });

    startSlider();
  }

  // Home page accordion
  var items = document.querySelectorAll('.acc-item');

  function setHeight(item) {
    var panel = item.querySelector('.acc-body');

    if (!panel) return;

    panel.style.maxHeight = item.classList.contains('open')
      ? panel.scrollHeight + 'px'
      : '0';
  }

  items.forEach(function (item) {
    setHeight(item);

    var head = item.querySelector('.acc-head');

    if (!head) return;

    head.addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');

      items.forEach(function (other) {
        other.classList.remove('open');
        setHeight(other);
      });

      if (!wasOpen) {
        item.classList.add('open');
        setHeight(item);
      }
    });
  });

  window.addEventListener('resize', function () {
    items.forEach(setHeight);
  });

  // Contact form: open visitor's email application
  var contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = document.getElementById('name').value.trim();
      var email = document.getElementById('email').value.trim();
      var subject = document.getElementById('subject').value.trim();
      var message = document.getElementById('message').value.trim();

      if (!name || !email || !subject || !message) return;

      var mailSubject = encodeURIComponent(subject);
      var mailBody = encodeURIComponent(
        'Name: ' + name +
        '\nEmail: ' + email +
        '\n\nMessage:\n' + message
      );

      var mailLink =
        'mailto:smithhamal7@icloud.com?subject=' +
        mailSubject + '&body=' + mailBody;

      window.location.href = mailLink;

      document.getElementById('formStatus').textContent =
        'Your email application should open with your message.';
    });
  }

})();