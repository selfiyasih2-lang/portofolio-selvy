// JavaScript untuk website Portofolio Selvy

document.addEventListener('DOMContentLoaded', function () {
  // Tahun otomatis pada footer
  const year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Buka dan tutup menu navigasi pada HP
  const menuButton = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-links');

  if (menuButton && navMenu) {
    menuButton.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('active');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('active');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Ganti tema terang dan gelap
  const themeButton = document.querySelector('.theme-toggle');
  if (themeButton) {
    themeButton.addEventListener('click', function () {
      const isDark = document.body.classList.toggle('dark-mode');
      themeButton.textContent = isDark ? '☀' : '☾';
      themeButton.setAttribute('aria-pressed', String(isDark));
    });
  }
});
