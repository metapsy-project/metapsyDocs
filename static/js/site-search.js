// The hero and the search dialog share the build-time index.
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var projects = window.METAPSY_SEARCH || [];

    function scoreItem(item, term) {
      if (!item.value) return 0;
      var v = item.value.toLowerCase();
      var l = (item.label || "").toLowerCase();
      // Keywords hold other names for a page, such as "PTSD".
      var named = (item.keywords || []).some(function (word) {
        return word.toLowerCase().indexOf(term) === 0;
      });
      if (named) return 60;
      if (v.indexOf(term) < 0 && l.indexOf(term) < 0) return 0;
      if (v === term) return 100;
      var vStarts = v.indexOf(term) === 0;
      var vWord = new RegExp(
        "\\b" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b",
        "i"
      ).test(v);
      if (vStarts) return 50 + (item.isPage ? 10 : 0);
      if (vWord || v.indexOf(term) >= 0) return 30 + (item.isPage ? 5 : 0);
      if (l.indexOf(term) >= 0) return 10;
      return 5;
    }

    function bindAutocomplete(field) {
      var menu = document.createElement("ul");
      menu.className = "ui-menu ui-autocomplete";
      menu.id = field.id + "-results";
      menu.hidden = true;
      menu.setAttribute("role", "listbox");
      menu.setAttribute("aria-label", "Search results");
      field.closest(".dhero-search, .dnav-search-pop__panel").appendChild(menu);
      field.setAttribute("role", "combobox");
      field.setAttribute("aria-controls", menu.id);
      field.setAttribute("aria-expanded", "false");
      field.setAttribute("aria-autocomplete", "list");
      var active = -1;

      function close() {
        active = -1;
        menu.hidden = true;
        field.removeAttribute("aria-activedescendant");
        field.setAttribute("aria-expanded", "false");
      }

      function render() {
        close();
        var term = field.value.trim().toLowerCase();
        if (term.length < 2) return;
        var results = projects.map(function (item) {
          return { item: item, score: scoreItem(item, term) };
        }).filter(function (match) {
          return match.score > 0;
        }).sort(function (a, b) {
          return b.score - a.score;
        }).slice(0, 18);
        menu.textContent = "";
        if (!results.length) results.push({ item: { value: "No results found" } });
        results.forEach(function (match, i) {
          var row = document.createElement("li");
          var link = document.createElement("a");
          row.className = "ui-menu-item";
          row.id = menu.id + "-" + i;
          row.setAttribute("role", "option");
          link.tabIndex = -1;
          link.textContent = match.item.value;
          if (match.item.url) link.href = match.item.url;
          else {
            row.classList.add("search-no-result");
            row.setAttribute("aria-disabled", "true");
          }
          row.appendChild(link);
          menu.appendChild(row);
        });
        menu.hidden = false;
        menu.scrollTop = 0;
        field.setAttribute("aria-expanded", "true");
      }

      field.addEventListener("input", render);
      field.addEventListener("focus", render);
      field.addEventListener("blur", close);
      // Keep focus on the combobox while clicking an option.
      menu.addEventListener("mousedown", function (event) { event.preventDefault(); });
      field.addEventListener("keydown", function (event) {
        if (menu.hidden) return;
        if (event.key === "Escape") {
          close();
          return;
        }
        if (menu.firstChild.classList.contains("search-no-result")) return;
        if (event.key === "Enter") {
          event.preventDefault();
          menu.children[Math.max(0, active)].firstChild.click();
        }
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        if (active >= 0) {
          menu.children[active].firstChild.classList.remove("ui-state-focus");
          menu.children[active].setAttribute("aria-selected", "false");
        }
        var count = menu.children.length;
        active = event.key === "ArrowDown" ? (active + 1) % count : (active <= 0 ? count : active) - 1;
        var row = menu.children[active];
        row.firstChild.classList.add("ui-state-focus");
        row.setAttribute("aria-selected", "true");
        field.setAttribute("aria-activedescendant", row.id);
        row.scrollIntoView({ block: "nearest" });
      });
      return close;
    }

    var hero = document.getElementById("search");
    var pop = document.getElementById("dnav-search");
    var openBtn = document.getElementById("dnav-search-open");
    var input = document.getElementById("dnav-search-input");
    var panel = pop && pop.querySelector(".dnav-search-pop__panel");
    if (!pop || !input || !panel) return;

    if (hero) bindAutocomplete(hero);
    var closeResults = bindAutocomplete(input);
    var closeButton = panel.querySelector(".dnav-search-pop__close");
    panel.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      e.preventDefault();
      (document.activeElement === input ? closeButton : input).focus();
    });
    var lastFocus = null;
    var closing = false;
    var closeTimer = null;
    var FADE_MS = 240;

    function isOpen() {
      return pop.classList.contains("is-open") && !pop.hidden;
    }

    function openSearch(opts) {
      opts = opts || {};
      closing = false;
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      if (!isOpen()) {
        lastFocus = document.activeElement;
        pop.hidden = false;
        // reflow so the opacity transition runs from 0 → 1
        void pop.offsetWidth;
        pop.classList.add("is-open");
        document.body.classList.add("dnav-search-open");
        if (openBtn) openBtn.setAttribute("aria-expanded", "true");
      }
      if (typeof opts.seed === "string" && opts.seed.length) {
        input.value = opts.seed;
      }
      if (opts.focus !== false) {
        setTimeout(function () {
          input.focus();
          if (opts.select) input.select();
        }, 10);
      }
    }

    function finishClose() {
      if (!closing) return;
      closing = false;
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      pop.hidden = true;
      pop.classList.remove("is-open");
      document.body.classList.remove("dnav-search-open");
      if (openBtn) openBtn.setAttribute("aria-expanded", "false");
      input.value = "";
      if (lastFocus && lastFocus.focus && lastFocus !== input && lastFocus !== hero) {
        lastFocus.focus();
      }
    }

    function closeSearch() {
      if (!isOpen() && !closing) return;
      closeResults();
      closing = true;
      pop.classList.remove("is-open");
      if (openBtn) openBtn.setAttribute("aria-expanded", "false");
      // fallback when transitionend is skipped (reduced motion, etc.)
      closeTimer = setTimeout(finishClose, FADE_MS);
    }

    pop.addEventListener("transitionend", function (e) {
      if (e.target !== pop || e.propertyName !== "opacity") return;
      if (closing) finishClose();
    });

    // Clicks inside the panel must never hit the backdrop / close the overlay.
    panel.addEventListener("mousedown", function (e) {
      e.stopPropagation();
    });
    panel.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    // The start page has the large field instead of this button.
    if (openBtn) openBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (isOpen()) closeSearch();
      else openSearch({ select: true });
    });

    pop.querySelectorAll("[data-dnav-search-close]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        closeSearch();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) {
        e.preventDefault();
        closeSearch();
        return;
      }
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      var t = e.target;
      if (
        t &&
        (t.isContentEditable ||
          /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))
      ) {
        return;
      }
      e.preventDefault();
      // Homepage: "/" focuses the hero field; elsewhere open the popup.
      if (hero && document.body.classList.contains("page-home")) {
        hero.focus();
      } else {
        openSearch({ select: true });
      }
    });

    window.metapsyOpenSearch = openSearch;
    window.metapsyCloseSearch = closeSearch;
  });
})();
