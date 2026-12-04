(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav-links');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  var year = document.querySelector('[data-current-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  var topButton = document.querySelector('.to-top');
  function updateTopButton() {
    if (topButton) topButton.classList.toggle('show', window.scrollY > 420);
  }
  window.addEventListener('scroll', updateTopButton, { passive: true });
  updateTopButton();
  if (topButton) {
    topButton.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('visible'); });
  }

  var roles = document.querySelector('[data-roles]');
  var motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (roles && !motionPreference.matches) {
    var values = roles.getAttribute('data-roles').split('|');
    var index = 0;
    var char = 0;
    var deleting = false;
    var output = roles.querySelector('[data-role-text]');
    var type = function () {
      var value = values[index];
      char += deleting ? -1 : 1;
      output.textContent = value.slice(0, char);
      var delay = deleting ? 38 : 75;
      if (!deleting && char === value.length) {
        deleting = true;
        delay = 1350;
      } else if (deleting && char === 0) {
        deleting = false;
        index = (index + 1) % values.length;
        delay = 350;
      }
      window.setTimeout(type, delay);
    };
    type();
  }
})();
