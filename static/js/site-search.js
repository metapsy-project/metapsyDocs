// Site search popup (layouts/partials/navigation.html)
// Opens from the navbar search button or "/". Uses jQuery UI autocomplete
// against #metapsy-search-index. Also wires #search on the homepage hero
// when present, so both fields share one index.
(function () {
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  ready(function () {
    var $ = window.jQuery;
    if (!$ || !$.fn.autocomplete) return;

    var projects = Array.isArray(window.METAPSY_SEARCH)
      ? window.METAPSY_SEARCH
      : [];
    // Legacy: JSON script tag (if present and global was a double-encoded string)
    var indexEl = document.getElementById("metapsy-search-index");
    if ((!projects || !projects.length) && indexEl) {
      try {
        var parsed = JSON.parse(indexEl.textContent);
        if (typeof parsed === "string") parsed = JSON.parse(parsed);
        if (Array.isArray(parsed)) projects = parsed;
      } catch (e) {
        return;
      }
    }
    window.METAPSY_SEARCH = projects;

    function scoreItem(item, term) {
      if (!item.value) return 0;
      var v = item.value.toLowerCase();
      var l = (item.label || "").toLowerCase();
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

    function bindAutocomplete($input) {
      if (!$input.length || $input.data("ui-autocomplete")) return;
      $input.autocomplete({
        appendTo: $input.closest(".dnav-search-pop__panel").length
          ? $input.closest(".dnav-search-pop__panel")
          : "body",
        source: function (request, response) {
          var term = (request.term || "").toLowerCase().trim();
          if (term.length < 2) {
            response([]);
            return;
          }
          var filtered = [];
          $.each(projects, function (_, item) {
            if (item.noResult) return;
            var s = scoreItem(item, term);
            if (s > 0) filtered.push({ item: item, score: s });
          });
          filtered.sort(function (a, b) {
            return b.score - a.score;
          });
          var results = filtered.slice(0, 18).map(function (x) {
            return x.item;
          });
          if (results.length === 0) {
            results = [
              { value: "No results found", label: "", url: "#", noResult: true },
            ];
          }
          response(results);
        },
        minLength: 2,
        delay: 150,
        open: function () {
          $input.autocomplete("widget").css("width", $input.outerWidth() + "px");
        },
        select: function (event, ui) {
          if (ui.item.noResult) return false;
          if (ui.item.url && ui.item.url !== "#") {
            window.location.href = ui.item.url;
          }
          return false;
        },
        focus: function (event, ui) {
          if (ui.item.noResult) return false;
          return false;
        },
      });
      var ac = $input.data("ui-autocomplete");
      if (ac) {
        ac._renderItem = function (ul, item) {
          var li = $("<li>").addClass(item.noResult ? "search-no-result" : "");
          var a = $("<a>")
            .attr("href", item.url || "#")
            .attr("tabindex", -1)
            .text(item.value);
          li.append(a).appendTo(ul);
          return li;
        };
      }
      $input.on("keydown", function (e) {
        if (e.key === "Enter") {
          var menu = $input.autocomplete("widget");
          if (menu.is(":visible")) {
            var first = menu.find("li:not(.search-no-result) a").first();
            if (first.length) {
              first[0].click();
              e.preventDefault();
            }
          }
        }
      });
    }

    bindAutocomplete($("#dnav-search-input"));
    // Hero field: no separate autocomplete — focus/click opens the popup instead.
    var hero = document.getElementById("search");

    var pop = document.getElementById("dnav-search");
    var openBtn = document.getElementById("dnav-search-open");
    var input = document.getElementById("dnav-search-input");
    var panel = pop && pop.querySelector(".dnav-search-pop__panel");
    if (!pop || !openBtn || !input || !panel) return;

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
        openBtn.setAttribute("aria-expanded", "true");
      }
      if (typeof opts.seed === "string" && opts.seed.length) {
        input.value = opts.seed;
      }
      if (opts.focus !== false) {
        setTimeout(function () {
          input.focus();
          if (opts.select) input.select();
          if (input.value.length >= 2 && $(input).data("ui-autocomplete")) {
            $(input).autocomplete("search", input.value);
          }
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
      openBtn.setAttribute("aria-expanded", "false");
      input.value = "";
      if (hero) hero.value = "";
      if (lastFocus && lastFocus.focus && lastFocus !== input && lastFocus !== hero) {
        lastFocus.focus();
      }
    }

    function closeSearch() {
      if (!isOpen() && !closing) return;
      var $input = $(input);
      if ($input.data("ui-autocomplete")) {
        $input.autocomplete("close");
      }
      closing = true;
      pop.classList.remove("is-open");
      openBtn.setAttribute("aria-expanded", "false");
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

    openBtn.addEventListener("click", function (e) {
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

    // Homepage hero search: open the same overlay and keep it while typing.
    if (hero) {
      function openFromHero(e) {
        if (e) e.preventDefault();
        openSearch({ seed: hero.value || "", select: !hero.value });
      }
      hero.addEventListener("focus", openFromHero);
      hero.addEventListener("click", openFromHero);
      hero.setAttribute("readonly", "readonly");
      hero.setAttribute("aria-haspopup", "dialog");
      hero.setAttribute("aria-controls", "dnav-search");
    }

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
      openSearch({ select: true });
    });

    window.metapsyOpenSearch = openSearch;
    window.metapsyCloseSearch = closeSearch;
  });
})();
