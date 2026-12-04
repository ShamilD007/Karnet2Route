// Karnet2Route - Main JS

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.classList.toggle('active');
    });
  }

  // Dropdown handling (especially for mobile)
  document.querySelectorAll('.nav-item').forEach(item => {
    const trigger = item.querySelector(':scope > a');
    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        item.classList.toggle('open');
        // Close other open dropdowns
        document.querySelectorAll('.nav-item').forEach(other => {
          if (other !== item) other.classList.remove('open');
        });
      }
    });
  });

  // Close mobile menu when clicking a real destination link
  document.querySelectorAll('.dropdown-places a, .nav > a:not(.nav-item > a)').forEach(link => {
    link.addEventListener('click', () => {
      if (nav) {
        nav.classList.remove('open');
        if (toggle) toggle.classList.remove('active');
      }
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
