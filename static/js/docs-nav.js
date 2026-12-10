// Docs navbar (layouts/partials/navigation.html, styles in css/docs-modern.css)
// - burger opens / closes the mobile panel, with the topics already expanded
// - "Topics" opens on hover (desktop) and on click / keyboard (everywhere);
//   it stays open while the pointer moves from "Topics" towards the panel
// - Escape or a click elsewhere closes what is open
// - mobile: the floating island hides while scrolling down, returns on scroll up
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

  toggler.addEventListener("click", function () {
    setMenu(!nav.classList.contains("is-menu-open"));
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
      // with hover, the panel is already open under the pointer: keep it so
      var open = hoverable.matches ? true : !dd.classList.contains("is-open");
      closeDropdowns(dd);
      setOpen(dd, btn, open);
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
    if (!nav.contains(e.target)) {
      closeDropdowns();
      if (nav.classList.contains("is-menu-open")) setMenu(false);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var openDd = dropdowns.filter(function (dd) { return dd.classList.contains("is-open"); })[0];
    if (openDd) {
      closeDropdowns();
      openDd.querySelector(".dnav-drop-toggle").focus();
    } else if (nav.classList.contains("is-menu-open")) {
      setMenu(false);
      toggler.focus();
    }
  });

  mobile.addEventListener && mobile.addEventListener("change", function () {
    setMenu(false);
    header.classList.remove("is-hidden");
  });

  // Mobile island: hide on scroll down, show on scroll up.
  var lastY = window.pageYOffset;
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.pageYOffset;
    if (!mobile.matches || nav.classList.contains("is-menu-open")) {
      header.classList.remove("is-hidden");
    } else if (Math.abs(y - lastY) > 6) {
      header.classList.toggle("is-hidden", y > lastY && y > 80);
    }
    header.classList.toggle("is-scrolled", y > 4);
    lastY = y;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();
})();

// Breadcrumb sibling switcher (layouts/partials/breadcrumb.html): the button
// next to the current page opens a list of the pages on the same level.
// Escape or a click elsewhere closes it.
(function () {
  var wrap = document.querySelector(".crumb-switch");
  if (!wrap) return;
  var btn = wrap.querySelector(".crumb-switch__btn");
  var menu = wrap.querySelector(".crumb-switch__menu");

  function setOpen(open) {
    menu.hidden = !open;
    wrap.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      var cur = menu.querySelector(".is-current");
      if (cur) cur.scrollIntoView({ block: "nearest" });
    }
  }

  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    setOpen(menu.hidden);
  });
  document.addEventListener("click", function (e) {
    if (!wrap.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) {
      setOpen(false);
      btn.focus();
    }
  });
})();

// Top strip (layouts/partials/navigation.html, 768px+): the announcement on
// the left shows the newest evidence summary on metapsy.org. The page ships
// the one named in config.toml ([params.news]); here it is swapped for the
// newest item of metapsy.org's feed, read through the same-origin proxy in
// netlify.toml (/metapsy-feed.xml) and kept for the visit in sessionStorage.
// The close button hides it until a newer summary appears.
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

  function sync() {
    var id = news.getAttribute("data-news-id");
    strip.classList.toggle("is-news-off", !!id && store("localStorage", KEY) === id);
  }

  function show(item) {
    if (!item || !item.title || !/^https:\/\/(www\.)?metapsy\.org\//.test(item.url)) return;
    title.textContent = item.title;
    link.href = item.url;
    news.setAttribute("data-news-id", item.url);
    sync();
  }

  sync();
  news.querySelector(".dnav-news-close").addEventListener("click", function () {
    store("localStorage", KEY, news.getAttribute("data-news-id") || "");
    sync();
  });

  // phones never show the strip
  if (window.matchMedia("(max-width: 767.98px)").matches || !window.fetch || !window.DOMParser) return;
  var cached = store("sessionStorage", CACHE);
  if (cached) {
    try { show(JSON.parse(cached)); return; } catch (e) { /* refetch */ }
  }
  fetch("/metapsy-feed.xml", { credentials: "omit" })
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
      show(item);
    })
    .catch(function () { /* keep the config.toml fallback */ });
})();
