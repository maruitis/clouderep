// search.js — handles the search form on all pages
document.addEventListener('DOMContentLoaded', () => {
  const form  = document.getElementById('searchForm');
  const input = document.getElementById('searchInput');
  if (!form || !input) return;

  // Pre-fill if coming back to a search
  const last = loadState('lastSearch');
  if (last && input.placeholder.includes('Search another')) {
    input.value = last;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;

    const results = searchItems(q);
    if (results.length === 0) {
      input.style.borderColor = '#e05050';
      input.placeholder = 'No item found — try another name';
      input.value = '';
      setTimeout(() => { input.style.borderColor = ''; input.placeholder = input.dataset.orig || 'Search (e.g. plastic bottle, book etc.)'; }, 2000);
      return;
    }

    const item = results[0];
    saveState('currentItem', item);
    saveState('lastSearch', q);
    saveState('selectedDetails', {});
    saveState('selectedMaterial', null);

    // Page transition
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    setTimeout(() => { window.location.href = 'item.html'; }, 280);
  });

  if (input) input.dataset.orig = input.placeholder;
});
