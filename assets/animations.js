/**
 * WheelsAnimations - GSAP Animation System
 * Luxury automotive theme animations
 * Requires gsap and ScrollTrigger loaded globally via CDN
 */
(function () {
  'use strict';

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;

  var ANIMATION_DEFAULTS = {
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.1
  };

  var HOVER_DURATION = 0.3;

  function WheelsAnimationsController() {
    this.initialized = false;
    this.scrollTriggers = [];
    this.hoverListeners = [];
    this.counterObserver = null;
  }

  WheelsAnimationsController.prototype.init = function () {
    if (this.initialized) return;

    if (!gsap) {
      console.warn('WheelsAnimations: GSAP not loaded. Skipping initialization.');
      return;
    }

    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    } else {
      console.warn('WheelsAnimations: ScrollTrigger not loaded. Scroll animations disabled.');
    }

    this.initialized = true;

    this._initScrollReveal();
    this._initHeroEntrance();
    this._initCategoryCards();
    this._initProductCards();
    this._initTestimonialCards();
    this._initHoverAnimations();
    this._initCounterAnimations();
    this._initParallax();
    this._initSectionTransitions();
  };

  /* -------------------------------------------------------
   * 1. Scroll Reveal System
   * ------------------------------------------------------- */
  WheelsAnimationsController.prototype._initScrollReveal = function () {
    if (!ScrollTrigger) return;

    var self = this;

    // Collect all elements that should be animated on scroll
    var revealElements = document.querySelectorAll('.wheels-reveal, [data-wheels-anim]');

    for (var i = 0; i < revealElements.length; i++) {
      var el = revealElements[i];
      var animType = el.getAttribute('data-wheels-anim') || 'fade-up';
      var delay = parseFloat(el.getAttribute('data-wheels-delay')) || 0;
      var dur = parseFloat(el.getAttribute('data-wheels-duration')) || ANIMATION_DEFAULTS.duration;

      this._createScrollRevealAnimation(el, animType, delay, dur);
    }

    // Handle stagger groups
    var staggerGroups = document.querySelectorAll('.wheels-stagger');
    for (var j = 0; j < staggerGroups.length; j++) {
      this._createStaggerAnimation(staggerGroups[j]);
    }
  };

  WheelsAnimationsController.prototype._createScrollRevealAnimation = function (el, type, delay, duration) {
    var fromVars = { opacity: 0 };
    var toVars = {
      opacity: 1,
      duration: duration,
      delay: delay,
      ease: ANIMATION_DEFAULTS.ease
    };

    switch (type) {
      case 'fade-up':
        fromVars.y = 40;
        toVars.y = 0;
        break;
      case 'fade-in':
        // Just opacity, already set above
        break;
      case 'slide-left':
        fromVars.x = -60;
        toVars.x = 0;
        break;
      case 'slide-right':
        fromVars.x = 60;
        toVars.x = 0;
        break;
      case 'scale-in':
        fromVars.scale = 0.8;
        toVars.scale = 1;
        break;
      default:
        fromVars.y = 40;
        toVars.y = 0;
    }

    gsap.set(el, fromVars);

    if (ScrollTrigger) {
      toVars.scrollTrigger = {
        trigger: el,
        start: 'top 85%',
        end: 'bottom 20%',
        toggleActions: 'play none none none',
        once: true
      };
    }

    var tween = gsap.to(el, toVars);
    this.scrollTriggers.push(tween);
  };

  WheelsAnimationsController.prototype._createStaggerAnimation = function (container) {
    var children = container.children;
    if (!children || children.length === 0) return;

    gsap.set(children, { opacity: 0, y: 30 });

    var tweenVars = {
      opacity: 1,
      y: 0,
      duration: ANIMATION_DEFAULTS.duration,
      stagger: ANIMATION_DEFAULTS.stagger,
      ease: ANIMATION_DEFAULTS.ease
    };

    if (ScrollTrigger) {
      tweenVars.scrollTrigger = {
        trigger: container,
        start: 'top 85%',
        toggleActions: 'play none none none',
        once: true
      };
    }

    var tween = gsap.to(children, tweenVars);
    this.scrollTriggers.push(tween);
  };

  /* -------------------------------------------------------
   * 2. Hero Entrance Animation
   * ------------------------------------------------------- */
  WheelsAnimationsController.prototype._initHeroEntrance = function () {
    var heroText = document.querySelector('.wheels-hero-title, .hero__heading, [data-hero-title]');
    var heroSubtext = document.querySelector('.wheels-hero-subtitle, .hero__subtitle, [data-hero-subtitle]');
    var heroButtons = document.querySelector('.wheels-hero-buttons, .hero__buttons, [data-hero-buttons]');
    var scrollIndicator = document.querySelector('.wheels-scroll-indicator, .scroll-indicator, [data-scroll-indicator]');

    // If no hero elements exist, skip
    if (!heroText && !heroSubtext && !heroButtons && !scrollIndicator) return;

    var tl = gsap.timeline({ delay: 0.3 });

    if (heroText) {
      gsap.set(heroText, { opacity: 0, y: 40 });
      tl.to(heroText, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out'
      });
    }

    if (heroSubtext) {
      gsap.set(heroSubtext, { opacity: 0, y: 30 });
      tl.to(heroSubtext, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out'
      }, '-=0.6');
    }

    if (heroButtons) {
      gsap.set(heroButtons, { opacity: 0, y: 20 });
      tl.to(heroButtons, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out'
      }, '-=0.4');
    }

    if (scrollIndicator) {
      gsap.set(scrollIndicator, { opacity: 0 });
      tl.to(scrollIndicator, {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out'
      }, '-=0.1');

      // Subtle bounce animation on the scroll indicator
      gsap.to(scrollIndicator, {
        y: 8,
        duration: 1.2,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true,
        delay: 1.5
      });
    }
  };

  /* -------------------------------------------------------
   * 3. Category Cards Staggered Entrance
   * ------------------------------------------------------- */
  WheelsAnimationsController.prototype._initCategoryCards = function () {
    if (!ScrollTrigger) return;

    var cards = document.querySelectorAll('.wheels-category-card');
    if (cards.length === 0) return;

    gsap.set(cards, { opacity: 0, y: 50, scale: 0.95 });

    var tween = gsap.to(cards, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: cards[0].parentElement || cards[0],
        start: 'top 80%',
        toggleActions: 'play none none none',
        once: true
      }
    });

    this.scrollTriggers.push(tween);
  };

  /* -------------------------------------------------------
   * 4. Product Cards Staggered Entrance
   * ------------------------------------------------------- */
  WheelsAnimationsController.prototype._initProductCards = function () {
    if (!ScrollTrigger) return;

    var cards = document.querySelectorAll('.wheels-product-card');
    if (cards.length === 0) return;

    gsap.set(cards, { opacity: 0, y: 40 });

    var tween = gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: cards[0].parentElement || cards[0],
        start: 'top 80%',
        toggleActions: 'play none none none',
        once: true
      }
    });

    this.scrollTriggers.push(tween);
  };

  /* -------------------------------------------------------
   * 5. Testimonial Cards Staggered Entrance
   * ------------------------------------------------------- */
  WheelsAnimationsController.prototype._initTestimonialCards = function () {
    if (!ScrollTrigger) return;

    var cards = document.querySelectorAll('.wheels-testimonial-card');
    if (cards.length === 0) return;

    gsap.set(cards, { opacity: 0, y: 30, scale: 0.97 });

    var tween = gsap.to(cards, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.7,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: cards[0].parentElement || cards[0],
        start: 'top 82%',
        toggleActions: 'play none none none',
        once: true
      }
    });

    this.scrollTriggers.push(tween);
  };

  /* -------------------------------------------------------
   * 6. Hover Animations (Event Delegation)
   * ------------------------------------------------------- */
  WheelsAnimationsController.prototype._initHoverAnimations = function () {
    var self = this;

    // Use event delegation on document for all hover animations
    function handleMouseEnter(e) {
      var target = e.target;

      // Category card hover
      var categoryCard = target.closest('.wheels-category-card');
      if (categoryCard) {
        gsap.to(categoryCard, {
          scale: 1.03,
          boxShadow: '0 0 30px rgba(225, 6, 0, 0.15)',
          borderColor: 'rgba(225, 6, 0, 0.3)',
          duration: HOVER_DURATION,
          ease: 'power2.out'
        });
        return;
      }

      // Product card hover
      var productCard = target.closest('.wheels-product-card');
      if (productCard) {
        gsap.to(productCard, {
          y: -8,
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
          duration: HOVER_DURATION,
          ease: 'power2.out'
        });
        return;
      }

      // Gallery item hover
      var galleryItem = target.closest('.wheels-gallery-item');
      if (galleryItem) {
        var img = galleryItem.querySelector('img');
        if (img) {
          gsap.to(img, {
            scale: 1.1,
            duration: 0.5,
            ease: 'power2.out'
          });
        }
        return;
      }

      // Primary button hover
      var btn = target.closest('.wheels-btn-primary');
      if (btn) {
        gsap.to(btn, {
          scale: 1.05,
          duration: 0.2,
          ease: 'power2.out'
        });
        return;
      }
    }

    function handleMouseLeave(e) {
      var target = e.target;

      var categoryCard = target.closest('.wheels-category-card');
      if (categoryCard) {
        gsap.to(categoryCard, {
          scale: 1,
          boxShadow: '0 0 0px rgba(225, 6, 0, 0)',
          borderColor: 'rgba(255, 255, 255, 0.08)',
          duration: HOVER_DURATION,
          ease: 'power2.out'
        });
        return;
      }

      var productCard = target.closest('.wheels-product-card');
      if (productCard) {
        gsap.to(productCard, {
          y: 0,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
          duration: HOVER_DURATION,
          ease: 'power2.out'
        });
        return;
      }

      var galleryItem = target.closest('.wheels-gallery-item');
      if (galleryItem) {
        var img = galleryItem.querySelector('img');
        if (img) {
          gsap.to(img, {
            scale: 1,
            duration: 0.5,
            ease: 'power2.out'
          });
        }
        return;
      }

      var btn = target.closest('.wheels-btn-primary');
      if (btn) {
        gsap.to(btn, {
          scale: 1,
          duration: 0.2,
          ease: 'power2.out'
        });
        return;
      }
    }

    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    this.hoverListeners.push(
      { type: 'mouseenter', fn: handleMouseEnter },
      { type: 'mouseleave', fn: handleMouseLeave }
    );
  };

  /* -------------------------------------------------------
   * 7. Counter Animations
   * ------------------------------------------------------- */
  WheelsAnimationsController.prototype._initCounterAnimations = function () {
    var counters = document.querySelectorAll('.wheels-counter');
    if (counters.length === 0) return;

    var self = this;

    if (window.IntersectionObserver) {
      this.counterObserver = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            self._animateCounter(entries[i].target);
            self.counterObserver.unobserve(entries[i].target);
          }
        }
      }, { threshold: 0.5 });

      for (var i = 0; i < counters.length; i++) {
        this.counterObserver.observe(counters[i]);
      }
    } else {
      // Fallback: animate all counters immediately
      for (var j = 0; j < counters.length; j++) {
        this._animateCounter(counters[j]);
      }
    }
  };

  WheelsAnimationsController.prototype._animateCounter = function (el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    if (isNaN(target)) return;

    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    var obj = { value: 0 };

    gsap.to(obj, {
      value: target,
      duration: 2,
      ease: 'power2.out',
      onUpdate: function () {
        el.textContent = prefix + Math.round(obj.value).toLocaleString() + suffix;
      }
    });
  };

  /* -------------------------------------------------------
   * 8. Parallax Effect
   * ------------------------------------------------------- */
  WheelsAnimationsController.prototype._initParallax = function () {
    if (!ScrollTrigger) return;

    var parallaxElements = document.querySelectorAll('.wheels-parallax, [data-wheels-parallax]');

    for (var i = 0; i < parallaxElements.length; i++) {
      var el = parallaxElements[i];
      var speed = parseFloat(el.getAttribute('data-wheels-parallax')) || 0.3;

      var tween = gsap.to(el, {
        y: function () {
          return -100 * speed;
        },
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });

      this.scrollTriggers.push(tween);
    }

    // Hero background parallax
    var heroBg = document.querySelector('.wheels-hero-bg, .hero__bg, [data-hero-bg]');
    if (heroBg) {
      var heroTween = gsap.to(heroBg, {
        y: 80,
        ease: 'none',
        scrollTrigger: {
          trigger: heroBg.parentElement || heroBg,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
      this.scrollTriggers.push(heroTween);
    }
  };

  /* -------------------------------------------------------
   * 9. Smooth Section Transitions
   * ------------------------------------------------------- */
  WheelsAnimationsController.prototype._initSectionTransitions = function () {
    if (!ScrollTrigger) return;

    var sections = document.querySelectorAll('.wheels-section, [data-wheels-section]');

    for (var i = 0; i < sections.length; i++) {
      var section = sections[i];

      gsap.set(section, { opacity: 0.6 });

      var tween = gsap.to(section, {
        opacity: 1,
        duration: 0.5,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 90%',
          end: 'top 40%',
          scrub: 0.5
        }
      });

      this.scrollTriggers.push(tween);
    }
  };

  /* -------------------------------------------------------
   * Cleanup
   * ------------------------------------------------------- */
  WheelsAnimationsController.prototype.destroy = function () {
    // Kill all ScrollTrigger instances
    for (var i = 0; i < this.scrollTriggers.length; i++) {
      if (this.scrollTriggers[i] && this.scrollTriggers[i].scrollTrigger) {
        this.scrollTriggers[i].scrollTrigger.kill();
      }
      if (this.scrollTriggers[i] && this.scrollTriggers[i].kill) {
        this.scrollTriggers[i].kill();
      }
    }
    this.scrollTriggers = [];

    // Remove hover listeners
    for (var j = 0; j < this.hoverListeners.length; j++) {
      document.removeEventListener(
        this.hoverListeners[j].type,
        this.hoverListeners[j].fn,
        true
      );
    }
    this.hoverListeners = [];

    // Disconnect counter observer
    if (this.counterObserver) {
      this.counterObserver.disconnect();
      this.counterObserver = null;
    }

    this.initialized = false;
  };

  /* -------------------------------------------------------
   * Refresh - useful after dynamic content changes
   * ------------------------------------------------------- */
  WheelsAnimationsController.prototype.refresh = function () {
    if (ScrollTrigger) {
      ScrollTrigger.refresh();
    }
  };

  // Expose and auto-initialize
  var instance = new WheelsAnimationsController();

  window.WheelsAnimations = {
    init: function () {
      instance.init();
    },
    destroy: function () {
      instance.destroy();
    },
    refresh: function () {
      instance.refresh();
    }
  };

  // Auto-initialize on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      window.WheelsAnimations.init();
    });
  } else {
    window.WheelsAnimations.init();
  }
})();
