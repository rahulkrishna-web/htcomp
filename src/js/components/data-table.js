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
