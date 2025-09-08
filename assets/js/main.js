
(function() {
  "use strict";

  document.addEventListener('DOMContentLoaded', function() {
  // Dark Mode Toggle
  const darkModeSwitch = document.getElementById('darkModeSwitch');
  
  // Check for saved dark mode preference
  if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    darkModeSwitch.checked = true;
  }
  
  // Dark mode switch event
  darkModeSwitch.addEventListener('change', function() {
    if (this.checked) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('darkMode', 'enabled');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('darkMode', 'disabled');
    }
  });
  
  // Language Translation
  const languageItems = document.querySelectorAll('.language-selector .dropdown-item');
  
  // Check for saved language preference
  const savedLang = localStorage.getItem('preferredLanguage') || 'id';
  updateLanguage(savedLang);
  
  // Language selection event
  languageItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const lang = this.getAttribute('data-lang');
      localStorage.setItem('preferredLanguage', lang);
      updateLanguage(lang);
    });
  });
  
  function updateLanguage(lang) {
    // Update the language indicator
    const langIndicator = document.querySelector('.language-selector .dropdown-toggle');
    
    if (lang === 'id') {
      langIndicator.innerHTML = '<i class="bi bi-translate"></i> ID';
      // Implement Indonesian translations here
      translateToIndonesian();
    } else {
      langIndicator.innerHTML = '<i class="bi bi-translate"></i> EN';
      // Implement English translations here
      translateToEnglish();
    }
  }
  
  function translateToEnglish() {
    // Example translations - you would expand this for all elements
    document.querySelectorAll('[data-translate="beranda"]').forEach(el => el.textContent = 'Home');
    document.querySelectorAll('[data-translate="tentang"]').forEach(el => el.textContent = 'About');
    document.querySelectorAll('[data-translate="pelayanan"]').forEach(el => el.textContent = 'Services');
    document.querySelectorAll('[data-translate="projek"]').forEach(el => el.textContent = 'Projects');
    document.querySelectorAll('[data-translate="karir"]').forEach(el => el.textContent = 'Career');
    document.querySelectorAll('[data-translate="kontak"]').forEach(el => el.textContent = 'Contact');
  }
  
  function translateToIndonesian() {
    // Example translations - you would expand this for all elements
    document.querySelectorAll('[data-translate="beranda"]').forEach(el => el.textContent = 'Beranda');
    document.querySelectorAll('[data-translate="tentang"]').forEach(el => el.textContent = 'Tentang Kami');
    document.querySelectorAll('[data-translate="pelayanan"]').forEach(el => el.textContent = 'Pelayanan');
    document.querySelectorAll('[data-translate="projek"]').forEach(el => el.textContent = 'Projek');
    document.querySelectorAll('[data-translate="karir"]').forEach(el => el.textContent = 'Karir');
    document.querySelectorAll('[data-translate="kontak"]').forEach(el => el.textContent = 'Kontak');
  }
});

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

})();