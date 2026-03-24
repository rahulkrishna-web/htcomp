/* pubsub.js */
/* src/js/pubsub.js - Global Event Bus for HTComp */
window.htc = window.htc || {};

window.htc.bus = (function() {
    const events = {};

    return {
        /**
         * Subscribe to an event
         * @param {string} event - Event name
         * @param {function} callback - Function to execute
         * @returns {function} Unsubscribe function
         */
        subscribe: function(event, callback) {
            if (!events[event]) events[event] = [];
            events[event].push(callback);
            
            // Return unsubscribe function
            return () => {
                events[event] = events[event].filter(cb => cb !== callback);
            };
        },

        /**
         * Publish an event
         * @param {string} event - Event name
         * @param {any} data - Data to pass to subscribers
         */
        publish: function(event, data) {
            if (!events[event]) return;
            events[event].forEach(callback => {
                try {
                    callback(data);
                } catch (e) {
                    console.error(`Error in PubSub listener for ${event}:`, e);
                }
            });
        }
    };
})();

/* core.js */
/**
 * HTComp Core JS
 * Provides minimal utilities and event delegation for the components.
 */

class HTComp {
  constructor() {
    this.init();
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.bindEvents();
        this.initCarousels();
      });
    } else {
      this.bindEvents();
      this.initCarousels();
    }
  }

  bindEvents() {
    // Basic event delegation for all components
    document.addEventListener('click', (e) => {
      this.handleToggles(e);
      this.handleDismiss(e);
      this.handleAccordions(e);
      this.handleTabs(e);
      this.handleCarousels(e);
    });

    document.addEventListener('keydown', (e) => {
      if (e.target.closest('.htc-tabs-trigger')) {
        this.handleTabKeyboard(e);
      }
    });
  }

  handleToggles(e) {
    const trigger = e.target.closest('[data-htc-toggle]');
    if (!trigger) return;

    const targetId = trigger.getAttribute('data-htc-target');
    if (!targetId) return;

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.classList.toggle('is-active');
      
      // Update ARIA expanded if present
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      if (trigger.hasAttribute('aria-expanded')) {
        trigger.setAttribute('aria-expanded', !isExpanded);
      }
    }
  }

  handleDismiss(e) {
    const trigger = e.target.closest('[data-htc-dismiss]');
    if (!trigger) return;
    
    // Find closest parent with .is-active or specific target
    const parent = trigger.closest('.is-active');
    if (parent) {
      parent.classList.remove('is-active');
    }
  }

  handleAccordions(e) {
    const trigger = e.target.closest('.htc-accordion-trigger');
    if (!trigger) return;

    const item = trigger.closest('.htc-accordion-item');
    const accordion = trigger.closest('.htc-accordion');
    if (!item || !accordion) return;

    const isExpanded = item.classList.contains('is-active');
    const isSingle = accordion.getAttribute('data-single') === 'true';

    if (isSingle && !isExpanded) {
      accordion.querySelectorAll('.htc-accordion-item.is-active').forEach(i => {
        i.classList.remove('is-active');
        const t = i.querySelector('.htc-accordion-trigger');
        const c = i.querySelector('.htc-accordion-content');
        if (t) t.setAttribute('aria-expanded', 'false');
        if (c) c.setAttribute('aria-hidden', 'true');
      });
    }

    item.classList.toggle('is-active');
    const content = item.querySelector('.htc-accordion-content');
    trigger.setAttribute('aria-expanded', !isExpanded);
    if (content) content.setAttribute('aria-hidden', isExpanded);
  }

  handleTabs(e) {
    const trigger = e.target.closest('.htc-tabs-trigger');
    if (!trigger) return;

    const tabs = trigger.closest('.htc-tabs');
    if (!tabs) return;

    const targetId = trigger.getAttribute('data-target');
    if (!targetId) return;

    // Accessibility: Manage focus and ARIA
    tabs.querySelectorAll('.htc-tabs-trigger').forEach(t => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
      t.setAttribute('tabindex', '-1');
    });
    tabs.querySelectorAll('.htc-tabs-content').forEach(c => {
      c.classList.remove('is-active');
      c.setAttribute('hidden', '');
    });

    trigger.classList.add('is-active');
    trigger.setAttribute('aria-selected', 'true');
    trigger.setAttribute('tabindex', '0');
    
    const content = document.getElementById(targetId);
    if (content) {
      content.classList.add('is-active');
      content.removeAttribute('hidden');
    }
  }

  handleTabKeyboard(e) {
    const trigger = e.target.closest('.htc-tabs-trigger');
    if (!trigger) return;

    const tabs = trigger.closest('.htc-tabs');
    const triggers = Array.from(tabs.querySelectorAll('.htc-tabs-trigger'));
    const index = triggers.indexOf(trigger);

    let nextIndex;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % triggers.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + triggers.length) % triggers.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = triggers.length - 1;
    }

    if (nextIndex !== undefined) {
      e.preventDefault();
      triggers[nextIndex].focus();
      triggers[nextIndex].click();
    }
  }

  handleCarousels(e) {
    const trigger = e.target.closest('.htc-carousel-prev, .htc-carousel-next');
    if (!trigger) return;

    const carousel = trigger.closest('.htc-carousel');
    if (!carousel) return;

    this.moveCarousel(carousel, trigger.classList.contains('htc-carousel-next') ? 1 : -1);
  }

  handleCarouselDots(e) {
    const dot = e.target.closest('.htc-carousel-dot');
    if (!dot) return;

    const carousel = dot.closest('.htc-carousel');
    const index = parseInt(dot.getAttribute('data-index'));
    if (!carousel || isNaN(index)) return;

    this.goToCarouselSlide(carousel, index);
  }

  moveCarousel(carousel, direction) {
    const slides = carousel.querySelectorAll('.htc-carousel-item');
    if (slides.length === 0) return;

    const visibleItems = parseInt(carousel.getAttribute('data-items')) || 1;
    let activeIndex = Array.from(slides).findIndex(s => s.classList.contains('is-active'));
    if (activeIndex === -1) activeIndex = 0;

    const maxIndex = slides.length - (visibleItems - 1);

    if (direction === 1) {
      activeIndex = (activeIndex + 1) % maxIndex;
    } else {
      activeIndex = (activeIndex - 1 + maxIndex) % maxIndex;
    }

    this.goToCarouselSlide(carousel, activeIndex);
  }

  goToCarouselSlide(carousel, index) {
    const items = carousel.querySelector('.htc-carousel-inner');
    const slides = carousel.querySelectorAll('.htc-carousel-item');
    if (!items || slides.length === 0) return;

    const visibleItems = parseInt(carousel.getAttribute('data-items')) || 1;
    const maxIndex = slides.length - (visibleItems - 1);
    const activeIndex = Math.max(0, Math.min(index, maxIndex - 1));

    slides.forEach(s => s.classList.remove('is-active'));
    slides[activeIndex].classList.add('is-active');

    // Sync Dots
    const dots = carousel.querySelectorAll('.htc-carousel-dot');
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === activeIndex);
    });

    const slideWidth = slides[0].offsetWidth;
    items.scrollTo({
      left: slideWidth * activeIndex,
      behavior: 'smooth'
    });
  }

  initCarousels() {
    document.querySelectorAll('.htc-carousel').forEach(carousel => {
      const slides = carousel.querySelectorAll('.htc-carousel-item');
      const visibleItems = parseInt(carousel.getAttribute('data-items')) || 1;
      const dotCount = slides.length - (visibleItems - 1);

      // Handle Dots Generation
      if (carousel.getAttribute('data-dots') === 'true' && dotCount > 1) {
        let dotsContainer = carousel.querySelector('.htc-carousel-dots');
        if (!dotsContainer) {
          dotsContainer = document.createElement('div');
          dotsContainer.className = 'htc-carousel-dots';
          carousel.appendChild(dotsContainer);
        }
        
        dotsContainer.innerHTML = '';
        for (let i = 0; i < dotCount; i++) {
          const dot = document.createElement('button');
          dot.className = 'htc-carousel-dot';
          dot.setAttribute('data-index', i);
          dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
          if (i === 0) dot.classList.add('is-active');
          dot.addEventListener('click', (e) => this.handleCarouselDots(e));
          dotsContainer.appendChild(dot);
        }
      }

      // Accessibility
      carousel.setAttribute('role', 'region');
      carousel.setAttribute('aria-roledescription', 'carousel');
      const inner = carousel.querySelector('.htc-carousel-inner');
      if (inner) inner.setAttribute('aria-live', 'polite');

      // Handle Auto Play
      if (carousel.hasAttribute('data-auto-play')) {
        const interval = parseInt(carousel.getAttribute('data-interval')) || 5000;
        let timer = setInterval(() => this.moveCarousel(carousel, 1), interval);

        carousel.addEventListener('mouseenter', () => clearInterval(timer));
        carousel.addEventListener('mouseleave', () => {
          timer = setInterval(() => this.moveCarousel(carousel, 1), interval);
        });
      }
    });
  }
}

// Auto-initialize
window.htcomp = new HTComp();

