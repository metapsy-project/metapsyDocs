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

  // Citation files, made from the references in the citation box.
  var citation = entry.querySelector('.citation');
  var citationData = document.getElementById('citation-data');
  if (citation && citationData) setupCitationFiles(citation, JSON.parse(citationData.textContent));

  function setupCitationFiles(box, data) {
    function clean(text) { return text.replace(/\s+/g, ' ').trim(); }

    // "Laura de la Coba-Cañizares" -> { family: "de la Coba-Cañizares", given: "Laura" }
    function splitName(name) {
      if (name.includes(',') || !name.includes(' ')) return { literal: name }; // an institution
      var family = data.familyNames.find(function (known) { return name.endsWith(' ' + known); });
      if (!family) {
        var words = name.split(' ');
        var start = words.findIndex(function (word, i) { return i && /^\p{Ll}/u.test(word); });
        family = words.slice(start > 0 ? start : -1).join(' ');
      }
      return { family: family, given: name.slice(0, -family.length).trim() };
    }

    function references() {
      return Array.from(box.querySelectorAll('.citation-list > li')).map(function (item) {
        var text = clean(item.textContent);
        var article = data.articles.find(function (a) { return text.includes(a.doi); });
        if (article) return Object.assign({}, article, {
          url: 'https://doi.org/' + article.doi,
          authors: article.authors.map(function (name) {
            var parts = name.split(', ');
            return { family: parts[0], given: parts[1] };
          })
        });
        if (!text.includes(data.doi)) return null;
        return {
          dataset: true,
          key: 'metapsy-' + data.slug,
          title: clean(item.querySelector('i').textContent),
          year: text.match(/\((\d{4})\)/)[1],
          version: data.version,
          doi: data.doi,
          url: 'https://' + text.match(/URL (\S+?)\.? DOI/)[1],
          authors: data.authors.map(splitName)
        };
      }).filter(Boolean);
    }

    function fullName(author) { return author.family + ', ' + author.given; }

    // RIS and EndNote split names at the first comma. An institution goes before it as a whole:
    // "National Center for PTSD (US Department of Veterans Affairs),"
    function taggedName(author) {
      return author.literal ? author.literal.replace(/, (.+)$/, ' ($1)') + ',' : fullName(author);
    }

    // One tag per line.
    function tagged(rows, separator) {
      return rows.filter(function (row) { return row[1]; })
        .map(function (row) { return row[0] + separator + row[1]; }).join('\r\n');
    }

    function toRis(ref) {
      var pages = (ref.pages || '').split('-');
      return tagged([['TY', ref.dataset ? 'DATA' : 'JOUR']].concat(
        ref.authors.map(function (author) { return ['AU', taggedName(author)]; }),
        [['PY', ref.year], ['TI', ref.title], ['T2', ref.journal], ['VL', ref.volume], ['IS', ref.issue],
          ['SP', pages[0]], ['EP', pages[1]], ['ET', ref.version && 'Version ' + ref.version],
          ['PB', ref.dataset && 'Zenodo'], ['DO', ref.doi], ['UR', ref.url]]
      ), '  - ') + '\r\nER  - \r\n';
    }

    function toEndNote(ref) {
      return tagged([['%0', ref.dataset ? 'Dataset' : 'Journal Article']].concat(
        ref.authors.map(function (author) { return ['%A', taggedName(author)]; }),
        [['%D', ref.year], ['%T', ref.title], ['%J', ref.journal], ['%V', ref.volume], ['%N', ref.issue],
          ['%P', ref.pages], ['%7', ref.version && 'Version ' + ref.version],
          ['%I', ref.dataset && 'Zenodo'], ['%R', ref.doi], ['%U', ref.url]]
      ), ' ') + '\r\n';
    }

    function toBibtex(ref) {
      function escape(text) { return text.replace(/[&%$#_]/g, '\\$&'); }
      var fields = [
        ['author', ref.authors.map(function (author) {
          return author.literal ? '{' + escape(author.literal) + '}' : escape(fullName(author));
        }).join(' and ')],
        // Braces keep names and abbreviations such as PTSD in capitals.
        ['title', escape(ref.title).replace(/(^)?([\p{L}\p{N}-]*\p{Lu}[\p{L}\p{N}-]*)/gu, function (match, first) {
          return first === undefined || /\p{Lu}.*\p{Lu}/u.test(match) ? '{' + match + '}' : match;
        }).replace(/“/g, '``').replace(/”/g, "''")],
        ['year', ref.year], ['journal', ref.journal], ['volume', ref.volume], ['number', ref.issue],
        ['pages', ref.pages && ref.pages.replace('-', '--')], ['version', ref.version],
        ['publisher', ref.dataset && 'Zenodo'], ['doi', ref.doi], ['url', ref.url]
      ].filter(function (field) { return field[1]; });
      return '@' + (ref.dataset ? 'dataset' : 'article') + '{' + ref.key + ',\n' +
        fields.map(function (field) { return '  ' + field[0] + ' = {' + field[1] + '}'; }).join(',\n') + '\n}\n';
    }

    function toCsl(ref) {
      return {
        id: ref.key, type: ref.dataset ? 'dataset' : 'article-journal', title: ref.title, author: ref.authors,
        issued: { 'date-parts': [[Number(ref.year)]] }, 'container-title': ref.journal, volume: ref.volume,
        issue: ref.issue, page: ref.pages, version: ref.version, publisher: ref.dataset && 'Zenodo',
        DOI: ref.doi, URL: ref.url
      };
    }

    var formats = [
      { name: 'RIS', ext: 'ris', hint: 'Zotero, Mendeley, Citavi', type: 'application/x-research-info-systems',
        write: function (refs) { return refs.map(toRis).join('\r\n'); } },
      { name: 'BibTeX', ext: 'bib', hint: 'LaTeX, JabRef', type: 'application/x-bibtex',
        write: function (refs) { return refs.map(toBibtex).join('\n'); } },
      { name: 'EndNote', ext: 'enw', hint: 'EndNote', type: 'application/x-endnote-refer',
        write: function (refs) { return refs.map(toEndNote).join('\r\n'); } },
      { name: 'CSL JSON', ext: 'json', hint: 'Quarto, Pandoc', type: 'application/json',
        write: function (refs) { return JSON.stringify(refs.map(toCsl), null, 2) + '\n'; } }
    ];

    var holder = document.createElement('div');
    holder.className = 'citation-files';
    holder.dataset.html2canvasIgnore = ''; // not in the PDF export
    holder.innerHTML = '<button type="button" class="citation-copy-btn" title="Download citation" aria-label="Download citation" aria-expanded="false" aria-controls="citation-formats"><i class="ti-download" aria-hidden="true"></i></button>' +
      '<div id="citation-formats" role="group" aria-label="Citation format" hidden></div>';
    var toggle = holder.firstChild;
    var list = holder.lastChild;
    function setOpen(open) {
      list.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    }
    formats.forEach(function (format) {
      var button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = '<span>' + format.name + ' <small>.' + format.ext + '</small></span><small>' + format.hint + '</small>';
      button.addEventListener('click', function () {
        var link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob([format.write(references())], { type: format.type + ';charset=utf-8' }));
        link.download = 'metapsy-' + data.slug + '.' + format.ext;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(URL.revokeObjectURL, 10000, link.href);
        setOpen(false);
        toggle.focus();
      });
      list.appendChild(button);
    });
    toggle.addEventListener('click', function () { setOpen(list.hidden); });
    document.addEventListener('click', function (event) { if (!holder.contains(event.target)) setOpen(false); });
    holder.addEventListener('focusout', function (event) {
      if (event.relatedTarget && !holder.contains(event.relatedTarget)) setOpen(false);
    });
    holder.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || list.hidden) return;
      setOpen(false);
      toggle.focus();
    });
    box.querySelector('.citation-copy-btn').after(holder);
  }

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
