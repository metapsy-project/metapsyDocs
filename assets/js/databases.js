// Database search on the overview page, and the lists on each database entry.
(function () {
  var finder = document.querySelector('.db-finder');
  var entry = document.querySelector('.database-entry');
  function normalize(value) {
    return value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  if (finder) {
    var input = finder.querySelector('input');
    var all = finder.querySelector('.db-all');
    var empty = finder.querySelector('.db-empty');
    var groups = Array.from(finder.querySelectorAll('.db-group')).map(function (group) {
      return {
        el: group,
        links: Array.from(group.querySelectorAll('a')).map(function (link) {
          return { el: link, text: normalize(link.dataset.key) };
        })
      };
    });
    var url = new URL(location.href);
    var searching = false;
    var openBefore = false;

    function filter() {
      var query = normalize(input.value);
      var terms = query.split(' ');
      var any = false;
      groups.forEach(function (group) {
        var shown = false;
        group.links.forEach(function (link) {
          link.el.hidden = !terms.every(function (term) { return link.text.includes(term); });
          shown = shown || !link.el.hidden;
        });
        group.el.hidden = !shown;
        any = any || shown;
      });
      empty.hidden = any;
      finder.classList.toggle('is-searching', !!query);
      // Results open while typing; clearing the field restores the earlier state.
      if (query && !searching) openBefore = all.open;
      if (query) all.open = true;
      else if (searching) all.open = openBefore;
      searching = !!query;
      // Keep the search when returning from an entry.
      url.hash = location.hash;
      if (input.value) url.searchParams.set('q', input.value);
      else url.searchParams.delete('q');
      if (url.href !== location.href) history.replaceState(history.state, '', url.href);
    }
    input.value = url.searchParams.get('q') || '';
    input.parentElement.hidden = false;
    input.addEventListener('input', filter);
    filter();
  }

  if (!entry) return;
  entry.querySelectorAll('.db-download, .db-get').forEach(function (button) {
    button.addEventListener('click', function () {
      window.showDownloadGuidelines(button.dataset.version);
    });
  });

  // Slide the exclusion reasons open and closed. <details> hides its content at
  // once on closing, so "open" is only removed when the animation has finished.
  var reasons = document.getElementById('flowchart-excluded-reasons-box');
  if (reasons && reasons.animate) {
    var panel = reasons.querySelector('.db-reasons');
    var reduced = matchMedia('(prefers-reduced-motion: reduce)');
    var running = null;
    reasons.querySelector('summary').addEventListener('click', function (event) {
      if (reduced.matches) return;
      event.preventDefault();
      var opening = !reasons.open || reasons.classList.contains('is-closing');
      // A click halfway through continues from the current height.
      var from = reasons.open ? panel.offsetHeight : 0;
      if (running) running.cancel();
      reasons.open = true;
      reasons.classList.toggle('is-closing', !opening);
      var full = panel.offsetHeight;
      var to = opening ? full : 0;
      panel.style.overflow = 'hidden';
      running = panel.animate(
        [{ height: from + 'px', opacity: full ? from / full : 0 }, { height: to + 'px', opacity: opening ? 1 : 0 }],
        { duration: 300, easing: 'ease', fill: 'forwards' }
      );
      running.onfinish = function () {
        reasons.open = opening;
        running.cancel();
        running = null;
        reasons.classList.remove('is-closing');
        panel.style.overflow = '';
      };
    });
  }

  // Lists are populated asynchronously from this record's Zenodo snapshot.
  function addFilter(panel, selector, label) {
    if (!panel) return;
    function setup() {
      var items = Array.from(panel.querySelectorAll(selector));
      if (!items.length) return;
      var texts = items.map(function (row) { return normalize(row.textContent); });
      var field = document.createElement('label');
      field.className = 'db-filter';
      field.innerHTML = '<i class="bi-search" aria-hidden="true"></i><input type="search" autocomplete="off"><span role="status"></span>';
      var search = field.querySelector('input');
      search.placeholder = label;
      search.setAttribute('aria-label', label);
      var status = field.querySelector('span');
      var scroll = panel.querySelector('.vd-scroll, .db-references');
      function update() {
        var query = normalize(search.value);
        var matches = 0;
        items.forEach(function (item, i) {
          item.hidden = !texts[i].includes(query);
          if (!item.hidden) matches++;
        });
        status.textContent = matches ? matches + ' / ' + items.length : 'No matches';
        scroll.scrollTop = 0;
      }
      field.addEventListener('input', update);
      panel.prepend(field);
      update();
      return true;
    }
    if (setup()) return;
    var observer = new MutationObserver(function () {
      if (setup() || panel.querySelector('em')) observer.disconnect();
    });
    observer.observe(panel, { childList: true, subtree: true });
  }
  addFilter(document.getElementById('collapseVariableDescription'), 'tbody tr', 'Filter variables');
  addFilter(document.getElementById('collapseReferences'), 'li', 'Filter references');

  // A direct link to a table should reveal its contents on arrival.
  function openSection() {
    var heading = document.getElementById(location.hash.slice(1));
    if (!heading || !heading.matches('.database-entry .content > h2')) return;
    var box = heading.nextElementSibling;
    var button = box && box.querySelector('.expand-btn[aria-expanded="false"]');
    if (button) button.click();
  }
  // The floating tiles rest while they are scrolled out of view
  var tiles = document.querySelector('.db-tiles');
  if (tiles && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      tiles.classList.toggle('is-paused', !entries[entries.length - 1].isIntersecting);
    }).observe(tiles);
  }
  window.addEventListener('hashchange', openSection);
  window.addEventListener('load', openSection);
  entry.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (link.hash === location.hash) openSection();
    });
  });
})();
