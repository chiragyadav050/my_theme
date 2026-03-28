/**
 * WheelsTheme - Main Theme Orchestrator
 * Luxury automotive alloy wheel Shopify theme
 * Coordinates WheelViewer, WheelsAnimations, and all interactive features
 */
(function () {
  'use strict';

  /* -------------------------------------------------------
   * Vehicle Fitment Database
   * ------------------------------------------------------- */
  var VEHICLE_DATABASE = {
    BMW: {
      models: {
        'M3': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['18x8.5', '19x9.0', '19x9.5', '20x9.5']
        },
        'M4': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['18x8.5', '19x9.0', '19x9.5', '20x10.0']
        },
        'X5': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['19x9.0', '20x9.5', '20x10.5', '21x10.5']
        },
        '3 Series': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['17x7.5', '18x8.0', '18x8.5', '19x9.0']
        },
        '5 Series': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['18x8.0', '19x8.5', '19x9.0', '20x9.5']
        }
      }
    },
    Audi: {
      models: {
        'RS5': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['19x9.0', '19x9.5', '20x9.0', '20x9.5']
        },
        'RS6': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['20x9.0', '20x9.5', '21x9.5', '22x10.0']
        },
        'A4': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['17x7.5', '18x8.0', '18x8.5', '19x8.5']
        },
        'A6': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['18x8.0', '19x8.5', '19x9.0', '20x9.0']
        },
        'Q5': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['18x8.0', '19x8.5', '20x9.0', '20x9.5']
        }
      }
    },
    Mercedes: {
      models: {
        'C63 AMG': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['18x8.5', '19x8.5', '19x9.5', '20x9.0']
        },
        'E63 AMG': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['19x9.0', '19x9.5', '20x9.5', '20x10.0']
        },
        'GLE': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['19x8.5', '20x9.0', '20x9.5', '21x10.0']
        },
        'S-Class': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['19x8.5', '19x9.5', '20x9.0', '21x9.5']
        },
        'A-Class': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['17x7.0', '18x7.5', '18x8.0', '19x8.0']
        }
      }
    },
    Toyota: {
      models: {
        'Supra': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x112',
          sizes: ['18x8.5', '19x9.0', '19x9.5', '19x10.0']
        },
        'Camry': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x114.3',
          sizes: ['17x7.0', '18x7.5', '18x8.0', '19x8.0']
        },
        'GR86': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x100',
          sizes: ['17x7.0', '17x7.5', '18x7.5', '18x8.5']
        },
        'Corolla': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x114.3',
          sizes: ['16x6.5', '17x7.0', '18x7.5', '18x8.0']
        },
        'RAV4': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x114.3',
          sizes: ['17x7.0', '18x7.5', '19x7.5', '19x8.0']
        }
      }
    },
    Honda: {
      models: {
        'Civic Type R': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x120',
          sizes: ['18x8.5', '19x8.5', '19x9.5', '20x8.5']
        },
        'Accord': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x114.3',
          sizes: ['17x7.5', '18x8.0', '19x8.5', '19x9.0']
        },
        'CR-V': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x114.3',
          sizes: ['17x7.0', '18x7.5', '18x8.0', '19x7.5']
        },
        'Civic': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x114.3',
          sizes: ['16x6.5', '17x7.0', '18x7.5', '18x8.0']
        },
        'HR-V': {
          years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          boltPattern: '5x114.3',
          sizes: ['17x7.0', '18x7.0', '18x7.5']
        }
      }
    }
  };

  /* -------------------------------------------------------
   * Theme Controller
   * ------------------------------------------------------- */
  function WheelsThemeController() {
    this.initialized = false;
    this.heroViewer = null;
    this.productViewer = null;
    this.lazyObserver = null;
    this.boundHandlers = {};
    this.selectedSize = null;
    this.selectedFinish = null;
    this.activeTab = null;
  }

  WheelsThemeController.prototype.init = function () {
    if (this.initialized) return;
    this.initialized = true;

    this._initWheelViewers();
    this._initAnimations();
    this._initFitmentChecker();
    this._initFinishSelector();
    this._initSizeSelector();
    this._initSmoothScroll();
    this._initMobileMenu();
    this._initLazyLoading();
    this._initHeaderScroll();
    this._initProductTabs();
    this._initCartUpsell();
  };

  /* -------------------------------------------------------
   * 1. Initialize Wheel Viewers
   * ------------------------------------------------------- */
  WheelsThemeController.prototype._initWheelViewers = function () {
    if (!window.WheelViewer) return;

    // Hero section viewer
    var heroContainer = document.getElementById('hero-wheel-canvas');
    if (heroContainer) {
      this.heroViewer = window.WheelViewer.init('hero-wheel-canvas');
    }

    // Product page viewer
    var productContainer = document.getElementById('product-wheel-canvas');
    if (productContainer) {
      this.productViewer = window.WheelViewer.init('product-wheel-canvas');
    }
  };

  /* -------------------------------------------------------
   * 2. Initialize Animations
   * ------------------------------------------------------- */
  WheelsThemeController.prototype._initAnimations = function () {
    if (window.WheelsAnimations && typeof window.WheelsAnimations.init === 'function') {
      // WheelsAnimations auto-initializes, but we call init in case it hasn't yet
      window.WheelsAnimations.init();
    }
  };

  /* -------------------------------------------------------
   * 3. Fitment Checker
   * ------------------------------------------------------- */
  WheelsThemeController.prototype._initFitmentChecker = function () {
    var makeSelect = document.getElementById('fitment-make') || document.querySelector('[data-fitment-make]');
    var modelSelect = document.getElementById('fitment-model') || document.querySelector('[data-fitment-model]');
    var yearSelect = document.getElementById('fitment-year') || document.querySelector('[data-fitment-year]');
    var resultsContainer = document.getElementById('fitment-results') || document.querySelector('[data-fitment-results]');
    var submitBtn = document.getElementById('fitment-submit') || document.querySelector('[data-fitment-submit]');

    if (!makeSelect) return;

    var self = this;

    // Populate makes
    this._populateFitmentMakes(makeSelect);

    // Make change handler
    makeSelect.addEventListener('change', function () {
      self._onMakeChange(makeSelect, modelSelect, yearSelect, resultsContainer);
    });

    // Model change handler
    if (modelSelect) {
      modelSelect.addEventListener('change', function () {
        self._onModelChange(makeSelect, modelSelect, yearSelect, resultsContainer);
      });
    }

    // Year change handler
    if (yearSelect) {
      yearSelect.addEventListener('change', function () {
        self._onYearChange(makeSelect, modelSelect, yearSelect, resultsContainer);
      });
    }

    // Submit button handler (if exists)
    if (submitBtn) {
      submitBtn.addEventListener('click', function (e) {
        e.preventDefault();
        self._showFitmentResults(makeSelect, modelSelect, yearSelect, resultsContainer);
      });
    }
  };

  WheelsThemeController.prototype._populateFitmentMakes = function (makeSelect) {
    // Clear existing options except placeholder
    makeSelect.innerHTML = '<option value="">Select Make</option>';

    var makes = Object.keys(VEHICLE_DATABASE).sort();
    for (var i = 0; i < makes.length; i++) {
      var option = document.createElement('option');
      option.value = makes[i];
      option.textContent = makes[i];
      makeSelect.appendChild(option);
    }
  };

  WheelsThemeController.prototype._onMakeChange = function (makeSelect, modelSelect, yearSelect, resultsContainer) {
    var make = makeSelect.value;

    // Reset model and year
    if (modelSelect) {
      modelSelect.innerHTML = '<option value="">Select Model</option>';
      modelSelect.disabled = !make;
    }
    if (yearSelect) {
      yearSelect.innerHTML = '<option value="">Select Year</option>';
      yearSelect.disabled = true;
    }
    if (resultsContainer) {
      resultsContainer.innerHTML = '';
      resultsContainer.style.display = 'none';
    }

    if (!make || !VEHICLE_DATABASE[make]) return;

    // Populate models
    if (modelSelect) {
      var models = Object.keys(VEHICLE_DATABASE[make].models).sort();
      for (var i = 0; i < models.length; i++) {
        var option = document.createElement('option');
        option.value = models[i];
        option.textContent = models[i];
        modelSelect.appendChild(option);
      }
    }
  };

  WheelsThemeController.prototype._onModelChange = function (makeSelect, modelSelect, yearSelect, resultsContainer) {
    var make = makeSelect.value;
    var model = modelSelect.value;

    // Reset year
    if (yearSelect) {
      yearSelect.innerHTML = '<option value="">Select Year</option>';
      yearSelect.disabled = !model;
    }
    if (resultsContainer) {
      resultsContainer.innerHTML = '';
      resultsContainer.style.display = 'none';
    }

    if (!make || !model || !VEHICLE_DATABASE[make] || !VEHICLE_DATABASE[make].models[model]) return;

    // Populate years
    if (yearSelect) {
      var years = VEHICLE_DATABASE[make].models[model].years;
      for (var i = years.length - 1; i >= 0; i--) {
        var option = document.createElement('option');
        option.value = years[i];
        option.textContent = years[i];
        yearSelect.appendChild(option);
      }
    }
  };

  WheelsThemeController.prototype._onYearChange = function (makeSelect, modelSelect, yearSelect, resultsContainer) {
    this._showFitmentResults(makeSelect, modelSelect, yearSelect, resultsContainer);
  };

  WheelsThemeController.prototype._showFitmentResults = function (makeSelect, modelSelect, yearSelect, resultsContainer) {
    if (!resultsContainer) return;

    var make = makeSelect ? makeSelect.value : '';
    var model = modelSelect ? modelSelect.value : '';
    var year = yearSelect ? yearSelect.value : '';

    if (!make || !model || !year) {
      resultsContainer.innerHTML = '<p class="wheels-fitment-error">Please select make, model, and year.</p>';
      resultsContainer.style.display = 'block';
      return;
    }

    var vehicleData = VEHICLE_DATABASE[make] &&
      VEHICLE_DATABASE[make].models &&
      VEHICLE_DATABASE[make].models[model];

    if (!vehicleData) {
      resultsContainer.innerHTML = '<p class="wheels-fitment-error">No fitment data available for this vehicle.</p>';
      resultsContainer.style.display = 'block';
      return;
    }

    var sizes = vehicleData.sizes;
    var boltPattern = vehicleData.boltPattern;

    var html = '';
    html += '<div class="wheels-fitment-result">';
    html += '<div class="wheels-fitment-vehicle">';
    html += '<span class="wheels-fitment-check-icon">&#10003;</span> ';
    html += '<strong>' + year + ' ' + make + ' ' + model + '</strong>';
    html += '</div>';
    html += '<div class="wheels-fitment-details">';
    html += '<div class="wheels-fitment-bolt">';
    html += '<span class="wheels-fitment-label">Bolt Pattern:</span> ';
    html += '<span class="wheels-fitment-value">' + boltPattern + '</span>';
    html += '</div>';
    html += '<div class="wheels-fitment-sizes">';
    html += '<span class="wheels-fitment-label">Compatible Sizes:</span>';
    html += '<div class="wheels-fitment-size-list">';

    for (var i = 0; i < sizes.length; i++) {
      html += '<span class="wheels-fitment-size-pill">' + sizes[i] + '</span>';
    }

    html += '</div>';
    html += '</div>';
    html += '</div>';
    html += '</div>';

    resultsContainer.innerHTML = html;
    resultsContainer.style.display = 'block';

    // Animate the result in
    if (window.gsap) {
      window.gsap.from(resultsContainer.firstElementChild, {
        opacity: 0,
        y: 20,
        duration: 0.5,
        ease: 'power3.out'
      });
    }
  };

  /* -------------------------------------------------------
   * 4. Finish Selector
   * ------------------------------------------------------- */
  WheelsThemeController.prototype._initFinishSelector = function () {
    var self = this;
    var finishSwatches = document.querySelectorAll('.wheels-finish-swatch, [data-finish]');
    if (finishSwatches.length === 0) return;

    for (var i = 0; i < finishSwatches.length; i++) {
      finishSwatches[i].addEventListener('click', function (e) {
        e.preventDefault();
        var finishName = this.getAttribute('data-finish');
        if (!finishName) return;

        // Update WheelViewer
        if (window.WheelViewer) {
          window.WheelViewer.setFinish(finishName);
        }

        // Update visual selected state
        for (var j = 0; j < finishSwatches.length; j++) {
          finishSwatches[j].classList.remove('is-active', 'wheels-finish-swatch--active');
        }
        this.classList.add('is-active', 'wheels-finish-swatch--active');

        self.selectedFinish = finishName;

        // Update finish name display if it exists
        var finishLabel = document.querySelector('.wheels-finish-label, [data-finish-label]');
        if (finishLabel) {
          finishLabel.textContent = finishName.replace(/-/g, ' ').replace(/\b\w/g, function (c) {
            return c.toUpperCase();
          });
        }
      });
    }
  };

  /* -------------------------------------------------------
   * 5. Size Selector
   * ------------------------------------------------------- */
  WheelsThemeController.prototype._initSizeSelector = function () {
    var self = this;
    var sizePills = document.querySelectorAll('.wheels-size-pill, [data-size]');
    if (sizePills.length === 0) return;

    for (var i = 0; i < sizePills.length; i++) {
      sizePills[i].addEventListener('click', function (e) {
        e.preventDefault();
        var sizeValue = this.getAttribute('data-size');
        if (!sizeValue) return;

        // Update visual selected state
        for (var j = 0; j < sizePills.length; j++) {
          sizePills[j].classList.remove('is-active', 'wheels-size-pill--active');
        }
        this.classList.add('is-active', 'wheels-size-pill--active');

        self.selectedSize = sizeValue;

        // Update price display if data-price is present
        var price = this.getAttribute('data-price');
        if (price) {
          var priceDisplay = document.querySelector('.wheels-price-display, [data-price-display]');
          if (priceDisplay) {
            priceDisplay.textContent = price;

            // Animate price change
            if (window.gsap) {
              window.gsap.from(priceDisplay, {
                scale: 1.15,
                color: '#E10600',
                duration: 0.3,
                ease: 'power2.out'
              });
            }
          }
        }

        // Update variant ID if data-variant-id is present (for Shopify)
        var variantId = this.getAttribute('data-variant-id');
        if (variantId) {
          var variantInput = document.querySelector('input[name="id"], [data-variant-input]');
          if (variantInput) {
            variantInput.value = variantId;
          }
        }
      });
    }
  };

  /* -------------------------------------------------------
   * 6. Smooth Scroll for Anchor Links
   * ------------------------------------------------------- */
  WheelsThemeController.prototype._initSmoothScroll = function () {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;

      var targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      var targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      var headerHeight = 0;
      var header = document.querySelector('.wheels-header, .header, [data-header]');
      if (header) {
        headerHeight = header.offsetHeight;
      }

      var targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // Close mobile menu if open
      var mobileMenu = document.querySelector('.wheels-mobile-menu, .mobile-menu, [data-mobile-menu]');
      if (mobileMenu && mobileMenu.classList.contains('is-open')) {
        mobileMenu.classList.remove('is-open');
        document.body.classList.remove('mobile-menu-open');
      }
    });
  };

  /* -------------------------------------------------------
   * 7. Mobile Menu
   * ------------------------------------------------------- */
  WheelsThemeController.prototype._initMobileMenu = function () {
    var menuToggle = document.querySelector('.wheels-menu-toggle, .menu-toggle, [data-menu-toggle]');
    var mobileMenu = document.querySelector('.wheels-mobile-menu, .mobile-menu, [data-mobile-menu]');
    var menuClose = document.querySelector('.wheels-menu-close, .menu-close, [data-menu-close]');
    var overlay = document.querySelector('.wheels-menu-overlay, .menu-overlay, [data-menu-overlay]');

    if (!menuToggle || !mobileMenu) return;

    function openMenu() {
      mobileMenu.classList.add('is-open');
      document.body.classList.add('mobile-menu-open');
      menuToggle.setAttribute('aria-expanded', 'true');

      if (window.gsap) {
        window.gsap.from(mobileMenu, {
          x: '-100%',
          duration: 0.4,
          ease: 'power3.out'
        });

        var menuItems = mobileMenu.querySelectorAll('.wheels-mobile-menu-item, .mobile-menu__item, li');
        if (menuItems.length > 0) {
          window.gsap.from(menuItems, {
            opacity: 0,
            x: -20,
            duration: 0.3,
            stagger: 0.05,
            ease: 'power2.out',
            delay: 0.15
          });
        }
      }
    }

    function closeMenu() {
      mobileMenu.classList.remove('is-open');
      document.body.classList.remove('mobile-menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }

    menuToggle.addEventListener('click', function (e) {
      e.preventDefault();
      if (mobileMenu.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (menuClose) {
      menuClose.addEventListener('click', function (e) {
        e.preventDefault();
        closeMenu();
      });
    }

    if (overlay) {
      overlay.addEventListener('click', closeMenu);
    }

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        closeMenu();
      }
    });
  };

  /* -------------------------------------------------------
   * 8. Lazy Loading (IntersectionObserver)
   * ------------------------------------------------------- */
  WheelsThemeController.prototype._initLazyLoading = function () {
    var lazyImages = document.querySelectorAll('img[data-src], img[loading="lazy"][data-src]');
    if (lazyImages.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      // Fallback: load all images immediately
      for (var i = 0; i < lazyImages.length; i++) {
        this._loadImage(lazyImages[i]);
      }
      return;
    }

    var self = this;

    this.lazyObserver = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          self._loadImage(entries[i].target);
          self.lazyObserver.unobserve(entries[i].target);
        }
      }
    }, {
      rootMargin: '200px 0px',
      threshold: 0.01
    });

    for (var j = 0; j < lazyImages.length; j++) {
      this.lazyObserver.observe(lazyImages[j]);
    }
  };

  WheelsThemeController.prototype._loadImage = function (img) {
    var src = img.getAttribute('data-src');
    var srcset = img.getAttribute('data-srcset');

    if (src) {
      img.src = src;
      img.removeAttribute('data-src');
    }
    if (srcset) {
      img.srcset = srcset;
      img.removeAttribute('data-srcset');
    }

    img.addEventListener('load', function () {
      img.classList.add('is-loaded', 'wheels-img-loaded');
    });
  };

  /* -------------------------------------------------------
   * 9. Header Scroll Behavior
   * ------------------------------------------------------- */
  WheelsThemeController.prototype._initHeaderScroll = function () {
    var header = document.querySelector('.wheels-header, .header, [data-header]');
    if (!header) return;

    var scrollThreshold = 100;
    var lastScrollY = 0;
    var ticking = false;

    function onScroll() {
      lastScrollY = window.pageYOffset || document.documentElement.scrollTop;

      if (!ticking) {
        window.requestAnimationFrame(function () {
          if (lastScrollY > scrollThreshold) {
            header.classList.add('scrolled', 'wheels-header--scrolled');
          } else {
            header.classList.remove('scrolled', 'wheels-header--scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    this.boundHandlers.headerScroll = onScroll;

    // Check initial state
    onScroll();
  };

  /* -------------------------------------------------------
   * 10. Product Page Tabs
   * ------------------------------------------------------- */
  WheelsThemeController.prototype._initProductTabs = function () {
    var tabContainer = document.querySelector('.wheels-product-tabs, [data-product-tabs]');
    if (!tabContainer) return;

    var tabButtons = tabContainer.querySelectorAll('.wheels-tab-btn, [data-tab]');
    var tabPanels = tabContainer.querySelectorAll('.wheels-tab-panel, [data-tab-panel]');

    if (tabButtons.length === 0 || tabPanels.length === 0) return;

    var self = this;

    function switchTab(tabName) {
      // Deactivate all tabs and panels
      for (var i = 0; i < tabButtons.length; i++) {
        tabButtons[i].classList.remove('is-active', 'wheels-tab-btn--active');
        tabButtons[i].setAttribute('aria-selected', 'false');
      }
      for (var j = 0; j < tabPanels.length; j++) {
        tabPanels[j].classList.remove('is-active', 'wheels-tab-panel--active');
        tabPanels[j].style.display = 'none';
      }

      // Activate matching tab and panel
      var activeBtn = tabContainer.querySelector('[data-tab="' + tabName + '"]');
      var activePanel = tabContainer.querySelector('[data-tab-panel="' + tabName + '"]');

      if (activeBtn) {
        activeBtn.classList.add('is-active', 'wheels-tab-btn--active');
        activeBtn.setAttribute('aria-selected', 'true');
      }

      if (activePanel) {
        activePanel.classList.add('is-active', 'wheels-tab-panel--active');
        activePanel.style.display = 'block';

        // Animate content in
        if (window.gsap) {
          window.gsap.from(activePanel, {
            opacity: 0,
            y: 10,
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      }

      self.activeTab = tabName;
    }

    // Bind click events
    for (var i = 0; i < tabButtons.length; i++) {
      tabButtons[i].addEventListener('click', function (e) {
        e.preventDefault();
        var tabName = this.getAttribute('data-tab');
        if (tabName) {
          switchTab(tabName);
        }
      });
    }

    // Activate first tab by default
    var firstTabName = tabButtons[0].getAttribute('data-tab');
    if (firstTabName) {
      switchTab(firstTabName);
    }
  };

  /* -------------------------------------------------------
   * 11. Cart Upsell
   * ------------------------------------------------------- */
  WheelsThemeController.prototype._initCartUpsell = function () {
    document.addEventListener('click', function (e) {
      var addBtn = e.target.closest('.wheels-upsell-add, [data-upsell-add]');
      if (!addBtn) return;

      e.preventDefault();

      var variantId = addBtn.getAttribute('data-variant-id');
      var quantity = parseInt(addBtn.getAttribute('data-quantity'), 10) || 1;

      if (!variantId) {
        console.warn('WheelsTheme: Upsell button missing data-variant-id.');
        return;
      }

      // Set loading state
      var originalText = addBtn.textContent;
      addBtn.textContent = 'Adding...';
      addBtn.disabled = true;
      addBtn.classList.add('is-loading');

      // Shopify AJAX API - Add to cart
      fetch('/cart/add.js', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          items: [{
            id: parseInt(variantId, 10),
            quantity: quantity
          }]
        })
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('Failed to add to cart');
          }
          return response.json();
        })
        .then(function (data) {
          addBtn.textContent = 'Added!';
          addBtn.classList.remove('is-loading');
          addBtn.classList.add('is-added');

          // Update cart count in header
          _updateCartCount();

          // Dispatch custom event for other components
          document.dispatchEvent(new CustomEvent('wheels:cart:updated', {
            detail: { items: data.items || data }
          }));

          // Reset button after delay
          setTimeout(function () {
            addBtn.textContent = originalText;
            addBtn.disabled = false;
            addBtn.classList.remove('is-added');
          }, 2000);
        })
        .catch(function (error) {
          console.error('WheelsTheme: Cart add error:', error);
          addBtn.textContent = 'Error';
          addBtn.disabled = false;
          addBtn.classList.remove('is-loading');

          setTimeout(function () {
            addBtn.textContent = originalText;
          }, 2000);
        });
    });
  };

  function _updateCartCount() {
    fetch('/cart.js', {
      headers: { 'Accept': 'application/json' }
    })
      .then(function (response) { return response.json(); })
      .then(function (cart) {
        var countElements = document.querySelectorAll(
          '.wheels-cart-count, .cart-count, [data-cart-count]'
        );
        for (var i = 0; i < countElements.length; i++) {
          countElements[i].textContent = cart.item_count;
          if (cart.item_count > 0) {
            countElements[i].classList.add('has-items');
          } else {
            countElements[i].classList.remove('has-items');
          }
        }
      })
      .catch(function (err) {
        console.warn('WheelsTheme: Could not update cart count.', err);
      });
  }

  /* -------------------------------------------------------
   * Cleanup
   * ------------------------------------------------------- */
  WheelsThemeController.prototype.destroy = function () {
    if (window.WheelViewer) {
      window.WheelViewer.dispose();
    }

    if (window.WheelsAnimations && window.WheelsAnimations.destroy) {
      window.WheelsAnimations.destroy();
    }

    if (this.lazyObserver) {
      this.lazyObserver.disconnect();
      this.lazyObserver = null;
    }

    if (this.boundHandlers.headerScroll) {
      window.removeEventListener('scroll', this.boundHandlers.headerScroll);
    }

    this.initialized = false;
  };

  /* -------------------------------------------------------
   * Expose and Auto-initialize
   * ------------------------------------------------------- */
  var instance = new WheelsThemeController();

  window.WheelsTheme = {
    init: function () {
      instance.init();
    },
    destroy: function () {
      instance.destroy();
    },
    getVehicleDatabase: function () {
      return VEHICLE_DATABASE;
    }
  };

  // Auto-initialize on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      window.WheelsTheme.init();
    });
  } else {
    window.WheelsTheme.init();
  }
})();
