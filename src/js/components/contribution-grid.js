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
