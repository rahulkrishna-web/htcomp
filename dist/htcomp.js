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

/* chart.js */
/**
 * HTComp Chart Component
 * D3.js based lightweight chart wrappers.
 */

const HTCChart = {
  /**
   * Internal Tooltip Helper
   */
  _tooltip: null,
  getTooltip() {
    if (!this._tooltip) {
      this._tooltip = d3.select("body").append("div")
        .attr("class", "htc-chart-tooltip")
        .style("opacity", 0)
        .style("position", "absolute")
        .style("pointer-events", "none");
    }
    return this._tooltip;
  },

  /**
   * Render a Bar Chart
   * @param {string} selector - CSS selector
   * @param {Array<Object>} data - Array of {label, value}
   * @param {Object} options - Custom options (width, height, color)
   */
  bar(selector, data, options = {}) {
    const margin = { top: 20, right: 20, bottom: 30, left: 40 };
    const width = (options.width || 400) - margin.left - margin.right;
    const height = (options.height || 300) - margin.top - margin.bottom;
    const color = options.color || "var(--color-primary-500)";

    d3.select(selector).selectAll("*").remove();

    const svg = d3.select(selector)
      .append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scaleBand()
      .range([0, width])
      .padding(0.1)
      .domain(data.map(d => d.label));

    const y = d3.scaleLinear()
      .range([height, 0])
      .domain([0, d3.max(data, d => d.value) * 1.1]);

    svg.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).tickSize(0).tickPadding(10))
      .call(g => g.select(".domain").remove())
      .selectAll("text")
      .attr("fill", "var(--text-muted)");

    svg.append("g")
      .call(d3.axisLeft(y).ticks(5).tickSize(-width).tickPadding(10))
      .call(g => g.select(".domain").remove())
      .call(g => g.selectAll(".tick line").attr("stroke", "var(--border-base)").attr("stroke-dasharray", "2,2"))
      .selectAll("text")
      .attr("fill", "var(--text-muted)");

    svg.selectAll(".bar")
      .data(data)
      .enter().append("rect")
      .attr("class", "htc-chart-bar-d3")
      .attr("x", d => x(d.label))
      .attr("width", x.bandwidth())
      .attr("y", d => y(d.value))
      .attr("height", d => height - y(d.value))
      .attr("fill", color)
      .attr("rx", 4)
      .on("mouseover", (e, d) => {
        const tip = this.getTooltip();
        tip.transition().duration(200).style("opacity", .9);
        tip.html(`${d.label}: <strong>${d.value}</strong>`)
          .style("left", (e.pageX + 10) + "px")
          .style("top", (e.pageY - 28) + "px");
      })
      .on("mouseout", () => {
        this.getTooltip().transition().duration(500).style("opacity", 0);
      });
  },

  /**
   * Render a Line Chart
   */
  line(selector, data, options = {}) {
    const margin = { top: 20, right: 20, bottom: 30, left: 40 };
    const width = (options.width || 400) - margin.left - margin.right;
    const height = (options.height || 300) - margin.top - margin.bottom;
    const color = options.color || "var(--color-primary-500)";

    d3.select(selector).selectAll("*").remove();

    const svg = d3.select(selector)
      .append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scalePoint()
      .range([0, width])
      .domain(data.map(d => d.label));

    const y = d3.scaleLinear()
      .range([height, 0])
      .domain([0, d3.max(data, d => d.value) * 1.2]);

    svg.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).tickSize(0).tickPadding(10))
      .call(g => g.select(".domain").remove())
      .selectAll("text")
      .attr("fill", "var(--text-muted)");

    svg.append("g")
      .call(d3.axisLeft(y).ticks(5).tickSize(-width).tickPadding(10))
      .call(g => g.select(".domain").remove())
      .call(g => g.selectAll(".tick line").attr("stroke", "var(--border-base)").attr("stroke-dasharray", "2,2"))
      .selectAll("text")
      .attr("fill", "var(--text-muted)");

    const line = d3.line()
      .x(d => x(d.label))
      .y(d => y(d.value))
      .curve(d3.curveMonotoneX);

    svg.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", color)
      .attr("stroke-width", 3)
      .attr("d", line);

    // Area fill
    const area = d3.area()
      .x(d => x(d.label))
      .y0(height)
      .y1(d => y(d.value))
      .curve(d3.curveMonotoneX);

    svg.append("path")
      .datum(data)
      .attr("fill", color)
      .attr("fill-opacity", 0.1)
      .attr("d", area);

    // Dots
    svg.selectAll(".dot")
      .data(data)
      .enter().append("circle")
      .attr("cx", d => x(d.label))
      .attr("cy", d => y(d.value))
      .attr("r", 4)
      .attr("fill", "var(--bg-surface)")
      .attr("stroke", color)
      .attr("stroke-width", 2)
      .on("mouseover", (e, d) => {
        const tip = this.getTooltip();
        tip.transition().duration(200).style("opacity", .9);
        tip.html(`${d.label}: <strong>${d.value}</strong>`)
          .style("left", (e.pageX + 10) + "px")
          .style("top", (e.pageY - 28) + "px");
      })
      .on("mouseout", () => {
        this.getTooltip().transition().duration(500).style("opacity", 0);
      });
  },

  /**
   * Render a Pie/Donut Chart
   */
  _drawArc(selector, data, options, innerRadiusPercent = 0) {
    const width = options.width || 300;
    const height = options.height || 300;
    const radius = Math.min(width, height) / 2;
    const colors = options.colors || ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

    d3.select(selector).selectAll("*").remove();

    const svg = d3.select(selector)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);

    const pie = d3.pie().value(d => d.value);
    const arc = d3.arc()
      .innerRadius(radius * innerRadiusPercent)
      .outerRadius(radius * 0.8);

    const outerArc = d3.arc()
      .innerRadius(radius * 0.9)
      .outerRadius(radius * 0.9);

    const colorScale = d3.scaleOrdinal().range(colors);

    const arcs = svg.selectAll("arc")
      .data(pie(data))
      .enter()
      .append("g");

    arcs.append("path")
      .attr("d", arc)
      .attr("fill", (d, i) => colorScale(i))
      .attr("stroke", "var(--bg-surface)")
      .style("stroke-width", "2px")
      .on("mouseover", (e, d) => {
        const tip = this.getTooltip();
        tip.transition().duration(200).style("opacity", .9);
        tip.html(`${d.data.label}: <strong>${d.data.value}</strong>`)
          .style("left", (e.pageX + 10) + "px")
          .style("top", (e.pageY - 28) + "px");
      })
      .on("mouseout", () => {
        this.getTooltip().transition().duration(500).style("opacity", 0);
      });
  },

  pie(selector, data, options = {}) {
    this._drawArc(selector, data, options, 0);
  },

  donut(selector, data, options = {}) {
    this._drawArc(selector, data, options, 0.5);
  }
};

window.HTCChart = HTCChart;

/* contribution-grid.js */
/**
 * HTComp Contribution Grid Component
 * GitHub-style heat-map visualization.
 */

const HTCContributionGrid = {
  /**
   * Render a Contribution Grid
   * @param {string} selector - CSS selector
   * @param {Array<Object>} data - Array of {count, date}
   * @param {Object} options - Custom options
   */
  render(selector, data, options = {}) {
    const container = document.querySelector(selector);
    if (!container) return;

    container.classList.add('htc-contribution-grid');
    container.innerHTML = '';

    const cols = options.cols || 53; // One year of weeks
    const rows = 7; // Days of week

    // If data is empty, generate empty grid
    const fullData = data.length > 0 ? data : Array.from({ length: cols * rows }, (_, i) => ({ count: 0 }));

    for (let c = 0; c < cols; c++) {
      const col = document.createElement('div');
      col.className = 'htc-contribution-col';
      
      for (let r = 0; r < rows; r++) {
        const index = c * rows + r;
        if (index >= fullData.length) break;

        const item = fullData[index];
        const box = document.createElement('div');
        box.className = 'htc-contribution-box';
        
        // Intensity level based on count
        let level = 0;
        if (item.count > 0 && item.count <= 2) level = 1;
        else if (item.count > 2 && item.count <= 5) level = 2;
        else if (item.count > 5 && item.count <= 8) level = 3;
        else if (item.count > 8) level = 4;
        
        box.setAttribute('data-level', level);
        
        box.addEventListener('mouseover', (e) => {
          if (window.HTCChart) {
            const tip = HTCChart.getTooltip();
            tip.transition().duration(200).style("opacity", .9);
            tip.html(`${item.count > 0 ? item.count : 'No'} contributions on ${item.date || 'this day'}`)
              .style("left", (e.pageX + 10) + "px")
              .style("top", (e.pageY - 28) + "px");
          }
        });

        box.addEventListener('mouseout', () => {
          if (window.HTCChart) {
            HTCChart.getTooltip().transition().duration(500).style("opacity", 0);
          }
        });
        
        col.appendChild(box);
      }
      container.appendChild(col);
    }
  }
};

window.HTCContributionGrid = HTCContributionGrid;

/* data-table.js */
/**
 * HTComp Data Table Component
 * Provides sorting and filtering utilities for tables.
 */

class HTCDataTable {
  static init() {
    // Global delegation for sortable headers
    document.addEventListener('click', (e) => {
      const th = e.target.closest('th[data-htc-sort]');
      if (th) {
        this.sort(th);
      }
    });

    // Global listener for search inputs
    document.addEventListener('input', (e) => {
      const input = e.target.closest('[data-htc-search-target]');
      if (input) {
        this.filter(input);
      }
    });
  }

  /**
   * Sort a table based on a TH element
   * @param {HTMLElement} th 
   */
  static sort(th) {
    const table = th.closest('table');
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    const index = Array.from(th.parentNode.children).indexOf(th);
    const type = th.getAttribute('data-htc-sort') || 'string';
    const currentDir = th.getAttribute('data-dir') || 'desc';
    const newDir = currentDir === 'asc' ? 'desc' : 'asc';

    // Update UI headers
    th.parentNode.querySelectorAll('th').forEach(h => h.removeAttribute('data-dir'));
    th.setAttribute('data-dir', newDir);

    const sortedRows = rows.sort((a, b) => {
      let valA = a.children[index].textContent.trim();
      let valB = b.children[index].textContent.trim();

      if (type === 'number') {
        valA = parseFloat(valA.replace(/[^\d.-]/g, '')) || 0;
        valB = parseFloat(valB.replace(/[^\d.-]/g, '')) || 0;
      }

      if (valA < valB) return newDir === 'asc' ? -1 : 1;
      if (valA > valB) return newDir === 'asc' ? 1 : -1;
      return 0;
    });

    tbody.innerHTML = '';
    sortedRows.forEach(row => tbody.appendChild(row));
  }

  /**
   * Filter a table based on an input
   * @param {HTMLInputElement} input 
   */
  static filter(input) {
    const targetId = input.getAttribute('data-htc-search-target');
    const table = document.getElementById(targetId);
    if (!table) return;

    const query = input.value.toLowerCase();
    const rows = table.querySelectorAll('tbody tr');

    rows.forEach(row => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(query) ? '' : 'none';
    });
  }
}

// Initialize on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => HTCDataTable.init());
} else {
  HTCDataTable.init();
}

window.HTCDataTable = HTCDataTable;

/* theme-switcher.js */
/**
 * HTCThemeSwitcher
 * A simple utility for toggling between Light, Dark, and System themes.
 */

class HTCThemeSwitcher {
  static init() {
    const savedTheme = localStorage.getItem('htc-theme') || 'system';
    this.applyTheme(savedTheme);

    // Initial sync of all toggle buttons in DOM
    document.addEventListener('DOMContentLoaded', () => {
      this.syncUI();
    });
    
    // Global delegation for theme toggles
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-htc-theme-set]');
      if (btn) {
        const theme = btn.getAttribute('data-htc-theme-set');
        this.setTheme(theme);
      }
    });

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (localStorage.getItem('htc-theme') === 'system') {
        this.applyTheme('system');
      }
    });
  }

  static setTheme(theme) {
    localStorage.setItem('htc-theme', theme);
    this.applyTheme(theme);
    this.syncUI();
  }

  static applyTheme(theme) {
    let actualTheme = theme;
    if (theme === 'system') {
      actualTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    if (actualTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  static syncUI() {
    const currentTheme = localStorage.getItem('htc-theme') || 'system';
    document.querySelectorAll('[data-htc-theme-set]').forEach(btn => {
      const theme = btn.getAttribute('data-htc-theme-set');
      btn.classList.toggle('is-active', theme === currentTheme);
    });
  }
}

// Immediate execution to prevent FOUC (Flash of Unstyled Content)
HTCThemeSwitcher.init();

window.HTCThemeSwitcher = HTCThemeSwitcher;

