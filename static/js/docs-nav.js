// Docs navbar (layouts/partials/navigation.html, styles in css/docs-modern.css)
// - burger opens / closes the mobile panel, with the topics already expanded
// - "Topics" opens on hover (desktop) and on click / keyboard (everywhere);
//   it stays open while the pointer moves from "Topics" towards the panel
// - the star button opens a short summary of the page
// - Escape or a click elsewhere closes what is open
// - the floating bar hides while scrolling down, returns on scroll up
(function () {
  var nav = document.getElementById("dnav");
  if (!nav) return;
  var header = nav.closest(".dnav-header") || nav;
  var toggler = nav.querySelector(".dnav-toggler");
  var dropdowns = Array.prototype.slice.call(nav.querySelectorAll(".dnav-dropdown"));
  var mobile = window.matchMedia("(max-width: 767.98px)");

  function setOpen(el, btn, open) {
    el.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function closeDropdowns(except) {
    dropdowns.forEach(function (dd) {
      if (dd !== except) setOpen(dd, dd.querySelector(".dnav-drop-toggle"), false);
    });
  }

  function setMenu(open) {
    if (!toggler) return; // the start page has no menu
    nav.classList.toggle("is-menu-open", open);
    document.body.classList.toggle("dnav-menu-open", open && mobile.matches);
    toggler.setAttribute("aria-expanded", open ? "true" : "false");
    toggler.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (!open) {
      closeDropdowns();
    } else if (mobile.matches) {
      // mobile: the burger shows the topics straight away
      dropdowns.forEach(function (dd) {
        setOpen(dd, dd.querySelector(".dnav-drop-toggle"), true);
      });
    }
  }

  if (toggler) toggler.addEventListener("click", function () {
    setMenu(!nav.classList.contains("is-menu-open"));
  });
  var pages = nav.querySelector(".mobile-toc-btn");
  if (pages) pages.addEventListener("click", function () { setMenu(false); });

  // Searching from the phone menu should leave the article visible on close.
  var search = nav.querySelector("#dnav-search-open");
  if (search) search.addEventListener("click", function () {
    if (mobile.matches) {
      setMenu(false);
      toggler.focus();
    }
  });

  // Desktop hover: open on enter; on leave, keep the panel open while the
  // pointer heads for it. "Safe triangle": from where the pointer left
  // "Topics" to the panel's two top corners. Moving inside it (e.g. down and
  // to the left, towards a tile) keeps the panel open; stopping there closes
  // it after GRACE ms; moving anywhere else closes it after LEAVE ms.
  var hoverable = window.matchMedia("(hover: hover) and (min-width: 768px)");
  var GRACE = 400;
  var LEAVE = 100;
  var SLIP = 150; // leaving the panel itself: forgive brushing past its edge

  function inTriangle(p, a, b, c) {
    function side(p1, p2, p3) {
      return (p1.x - p3.x) * (p2.y - p3.y) - (p2.x - p3.x) * (p1.y - p3.y);
    }
    var d1 = side(p, a, b), d2 = side(p, b, c), d3 = side(p, c, a);
    var neg = d1 < 0 || d2 < 0 || d3 < 0;
    var pos = d1 > 0 || d2 > 0 || d3 > 0;
    return !(neg && pos);
  }

  dropdowns.forEach(function (dd) {
    var btn = dd.querySelector(".dnav-drop-toggle");
    var panel = dd.querySelector(".dnav-menu");
    var links = Array.from(panel.querySelectorAll(".dnav-feature"));
    links.forEach(function (link) {
      if (location.pathname === link.pathname) link.setAttribute("aria-current", "page");
      else if (location.pathname.indexOf(link.pathname) === 0) link.setAttribute("aria-current", "location");
    });
    var timer = null;
    var apex = null;

    function cancelClose() {
      clearTimeout(timer);
      timer = null;
      document.removeEventListener("mousemove", onMove);
    }
    function closeIn(ms) {
      clearTimeout(timer);
      timer = setTimeout(function () {
        cancelClose();
        setOpen(dd, btn, false);
      }, ms);
    }
    function onMove(e) {
      var r = panel.getBoundingClientRect();
      var p = { x: e.clientX, y: e.clientY };
      // a few px of slack above the panel edge
      var inside = inTriangle(p, apex, { x: r.left - 8, y: r.top + 8 }, { x: r.right + 8, y: r.top + 8 });
      closeIn(inside ? GRACE : LEAVE);
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      cancelClose();
      var open = (hoverable.matches && e.detail > 0) || !dd.classList.contains("is-open");
      closeDropdowns(dd);
      setOpen(dd, btn, open);
    });
    dd.addEventListener("keydown", function (e) {
      if (mobile.matches || !links.length || !["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
      e.preventDefault();
      cancelClose();
      setOpen(dd, btn, true);
      var i = links.indexOf(document.activeElement);
      if (e.key === "Home") i = 0;
      if (e.key === "End") i = links.length - 1;
      if (e.key === "ArrowDown") i = (i + 1) % links.length;
      if (e.key === "ArrowUp") i = i <= 0 ? links.length - 1 : i - 1;
      links[i].focus();
    });
    dd.addEventListener("focusout", function (e) {
      if (!mobile.matches && !dd.contains(e.relatedTarget)) setOpen(dd, btn, false);
    });
    dd.addEventListener("mouseenter", function () {
      if (!hoverable.matches) return;
      cancelClose();
      closeDropdowns(dd);
      setOpen(dd, btn, true);
    });
    // leaving the panel with the mouse closes a click-opened panel too
    dd.addEventListener("mouseleave", function (e) {
      if (mobile.matches) return;
      if (panel.contains(document.activeElement)) return;
      if (!dd.classList.contains("is-open")) return;
      var r = panel.getBoundingClientRect();
      var leftTopic = e.clientY < r.top; // left "Topics", not the panel itself
      if (hoverable.matches && leftTopic) {
        apex = { x: e.clientX, y: e.clientY };
        document.addEventListener("mousemove", onMove);
        closeIn(GRACE);
      } else if (hoverable.matches) {
        cancelClose();
        closeIn(SLIP);
      } else {
        cancelClose();
        setOpen(dd, btn, false);
      }
    });
  });

  document.addEventListener("click", function (e) {
    if (!mobile.matches && !e.target.closest(".dnav-dropdown")) closeDropdowns();
    if (!nav.contains(e.target)) {
      if (nav.classList.contains("is-menu-open")) setMenu(false);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var openDd = dropdowns.filter(function (dd) { return dd.classList.contains("is-open"); })[0];
    if (nav.classList.contains("is-menu-open")) {
      setMenu(false);
      toggler.focus();
    } else if (openDd) {
      closeDropdowns();
      openDd.querySelector(".dnav-drop-toggle").focus();
    }
  });

  // Star button: a short summary of the page (layouts/partials/page-summary.html)
  var stars = nav.querySelector("#dnav-summary-open");
  var summary = document.getElementById("page-summary");
  function setSummary(open) {
    if (!stars || !summary) return;
    summary.hidden = !open;
    stars.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (stars && summary) {
    stars.addEventListener("click", function () {
      var open = summary.hidden;
      if (mobile.matches) setMenu(false);
      closeDropdowns();
      setSummary(open);
      if (open) summary.focus({ preventScroll: true });
    });
    summary.querySelector(".dnav-summary-close").addEventListener("click", function () {
      setSummary(false);
      (mobile.matches ? toggler : stars).focus({ preventScroll: true });
    });
    document.addEventListener("click", function (e) {
      if (!summary.contains(e.target) && !stars.contains(e.target)) setSummary(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || summary.hidden) return;
      setSummary(false);
      (mobile.matches ? toggler : stars).focus({ preventScroll: true });
    });
    dropdowns.forEach(function (dd) {
      dd.addEventListener("mouseenter", function () { if (!mobile.matches) setSummary(false); });
    });
  }

  mobile.addEventListener && mobile.addEventListener("change", function () {
    setMenu(false);
    setSummary(false);
    header.classList.remove("is-hidden");
  });

  // Hide on scroll down, show on scroll up.
  var lastY = window.pageYOffset;
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.pageYOffset;
    var inUse = nav.classList.contains("is-menu-open") ||
      nav.querySelector(".dnav-dropdown.is-open") ||
      (summary && !summary.hidden) ||
      document.body.classList.contains("mobile-toc-open");
    header.classList.toggle("is-scrolled", y > 4);
    if (inUse || y <= 80) {
      header.classList.remove("is-hidden");
      lastY = y;
    } else if (Math.abs(y - lastY) > 6) { // slow scrolling adds up
      header.classList.toggle("is-hidden", y > lastY);
      lastY = y;
    }
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();
})();

// Top strip (layouts/partials/announcement.html, 768px+): the announcement on
// the left shows the newest evidence summary on metapsy.org. The page ships
// the one named in config.toml ([params.news]); here it is swapped for the
// newest item of metapsy.org's feed, read through the same-origin proxy in
// netlify.toml (/metapsy-feed.xml) and kept for the visit in sessionStorage.
// The close button hides the summary (not the strip) until a newer one appears.
(function () {
  var strip = document.querySelector(".dnav-strip");
  var news = strip && strip.querySelector(".dnav-news");
  if (!news) return;
  var KEY = "metapsy-news-dismissed";
  var CACHE = "metapsy-news-latest";
  var link = news.querySelector(".dnav-news-link");
  var title = news.querySelector(".dnav-news-title");

  function store(kind, k, v) {
    try {
      var s = window[kind];
      if (v === undefined) return s.getItem(k);
      s.setItem(k, v);
    } catch (e) { /* storage off: just don't remember */ }
    return null;
  }

  var dismissed = store("localStorage", KEY);
  var closedHere = false;
  function sync() {
    document.documentElement.toggleAttribute("data-news-dismissed",
      !!dismissed && dismissed === news.getAttribute("data-news-id"));
  }

  function show(item) {
    if (!item || !item.title || !/^https:\/\/(www\.)?metapsy\.org\//.test(item.url)) return;
    title.textContent = item.title;
    link.href = item.url;
    news.setAttribute("data-news-id", item.url);
    sync();
  }

  strip.querySelector(".dnav-news-close").addEventListener("click", function () {
    closedHere = true;
    dismissed = news.getAttribute("data-news-id");
    store("localStorage", KEY, dismissed);
    sync();
    document.querySelector(".dnav-brand").focus({ preventScroll: true });
  });

  window.addEventListener("pageshow", function (event) {
    if (!event.persisted) return;
    dismissed = store("localStorage", KEY) || dismissed;
    sync();
  });

  var cached = store("sessionStorage", CACHE);
  if (cached) {
    try { show(JSON.parse(cached)); return; } catch (e) { /* refetch */ }
  }
  // Keep the dismissed summary hidden while checking for a newer one.
  if (!dismissed) sync();
  if (window.matchMedia("(max-width: 767.98px)").matches || !window.fetch || !window.DOMParser) return;
  fetch("/metapsy-feed.xml", { credentials: "omit", priority: "low" })
    .then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); })
    .then(function (xml) {
      var doc = new DOMParser().parseFromString(xml, "application/xml");
      var first = doc.querySelector("item");
      if (!first) return;
      var get = function (tag) {
        var el = first.querySelector(tag);
        return el ? el.textContent.trim() : "";
      };
      var item = { title: get("title"), url: get("link").replace(/\.html$/, "") };
      store("sessionStorage", CACHE, JSON.stringify(item));
      // A late feed response must not bring back a summary the reader just closed.
      if (!closedHere) show(item);
    })
    .catch(function () { /* keep the config.toml fallback */ });
})();
