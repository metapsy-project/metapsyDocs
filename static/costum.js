// Theme is applied before first paint in head.html.
function toggleTheme() {
    var dark = !document.documentElement.classList.contains('theme-dark');
    document.documentElement.className = dark ? 'theme-dark' : 'theme-light';
    try { localStorage.setItem('theme', document.documentElement.className); } catch (_) {}
    updateThemeIcon();
}
function updateThemeIcon() {
    var icon = document.getElementById('theme-icon');
    if (icon) icon.className = document.documentElement.classList.contains('theme-dark') ? 'bi-moon' : 'bi-brightness-high';
}
updateThemeIcon();

// Scroll only the sidebar, and account for any part below the viewport.
function revealCurrentDocPage() {
    var tree = document.getElementById('docs-tree');
    var current = tree && tree.querySelector('[aria-current="page"]');
    if (!current) return;
    var sidebar = tree.parentElement;
    if (!sidebar.clientHeight) return;

    var bounds = sidebar.getBoundingClientRect();
    var row = current.parentElement.getBoundingClientRect();
    if (!row.height) return;

    // The mobile popover can be scaled while it opens.
    var scale = bounds.height / sidebar.offsetHeight;
    var innerTop = bounds.top + sidebar.clientTop * scale;
    var topic = current.closest('.docs-tree > li').firstElementChild;
    var top = Math.max(innerTop, 0);
    if (!topic.contains(current)) top += topic.offsetHeight * scale;
    var bottom = Math.min(innerTop + sidebar.clientHeight * scale, window.innerHeight);
    if (bottom > top && (row.top < top || row.bottom > bottom)) {
        sidebar.scrollTop += ((row.top + row.bottom) - (top + bottom)) / (2 * scale);
    }
}

// Opens or closes part of the sidebar. A click halfway through continues from there.
function slideSidebarPart(part, open) {
    var from = part.offsetHeight;
    if (part.slide) part.slide.cancel();
    part.hidden = false;
    var full = part.offsetHeight;
    // Stop at the lower edge of the sidebar: a long list would otherwise rush by.
    var sidebar = document.getElementById('docs-tree').parentElement;
    var end = Math.min(full, Math.ceil(sidebar.getBoundingClientRect().bottom - part.getBoundingClientRect().top));
    if (end <= 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        part.hidden = !open;
        return;
    }
    from = Math.min(from, end);
    var space = getComputedStyle(part);
    var state = function(height) {
        var shut = height === 0;
        return {
            height: height + 'px',
            opacity: height / end,
            paddingTop: shut ? '0px' : space.paddingTop,
            paddingBottom: shut ? '0px' : space.paddingBottom
        };
    };
    var frames = [state(from), state(open ? end : 0)];
    part.style.overflow = 'hidden';
    part.slide = part.animate(frames, { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
    part.slide.onfinish = function() {
        part.hidden = !open;
        part.style.overflow = '';
        part.slide.cancel();
        part.slide = null;
    };
}

// Documentation sidebar: only the current branch starts open.
(function() {
    var tree = document.getElementById('docs-tree');
    if (!tree) return;

    tree.querySelectorAll('.docs-tree__fold').forEach(function(toggle) {
        var branch = document.getElementById(toggle.getAttribute('aria-controls'));
        var startOpen = toggle.dataset.startOpen === 'true';
        branch.hidden = !startOpen;
        toggle.setAttribute('aria-expanded', String(startOpen));
        toggle.hidden = false;
        toggle.addEventListener('click', function() {
            var open = toggle.getAttribute('aria-expanded') === 'false';
            slideSidebarPart(branch, open);
            toggle.setAttribute('aria-expanded', String(open));
        });
    });

    // Databases: the search icon opens a field that narrows the list while typing.
    var search = tree.querySelector('.docs-tree__search');
    if (search) {
        var filter = document.getElementById('docs-tree-filter');
        var input = filter.querySelector('input');
        var status = filter.querySelector('p');
        var branch = filter.parentElement;
        var fold = search.parentElement.querySelector('.docs-tree__fold');
        var normalize = function(text) { return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(); };
        var items = Array.from(branch.children).filter(function(item) { return item !== filter; }).map(function(item) {
            var link = item.querySelector('a');
            return { el: item, link: link, text: normalize([link.textContent, link.title, link.dataset.key].join(' ')) };
        });
        var update = function() {
            var terms = normalize(input.value).split(' ');
            var any = false;
            items.forEach(function(item) {
                item.el.hidden = !terms.every(function(term) { return item.text.includes(term); });
                any = any || !item.el.hidden;
            });
            status.textContent = any ? '' : 'No matches';
        };
        var isOpen = false;
        var setSearch = function(open) {
            isOpen = open;
            search.setAttribute('aria-expanded', String(open));
            input.value = '';
            update();
            slideSidebarPart(filter, open);
        };
        search.hidden = false;
        search.addEventListener('click', function() {
            var folded = fold.getAttribute('aria-expanded') === 'false';
            var open = !isOpen || folded;
            setSearch(open);
            if (folded) fold.click(); // after the field is there, so that both slide open as one
            if (!open) { revealCurrentDocPage(); return; }
            // The list may be scrolled down to the current page.
            var sidebar = tree.parentElement;
            sidebar.scrollTop += search.closest('li').getBoundingClientRect().top - sidebar.getBoundingClientRect().top;
            input.focus({ preventScroll: true });
        });
        input.addEventListener('input', update);
        input.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation(); // keep the mobile page list open
                setSearch(false);
                search.focus({ preventScroll: true });
            } else if (event.key === 'Enter' && input.value.trim()) {
                var first = items.find(function(item) { return !item.el.hidden; });
                if (first) first.link.click();
            }
        });
    }
    requestAnimationFrame(revealCurrentDocPage);

    // Recheck after layout and browser scroll restoration, including Back/Forward.
    window.addEventListener('pageshow', function() {
        requestAnimationFrame(revealCurrentDocPage);
    });
})();

// Scroll the outline itself without moving the article or the popover.
function revealCurrentHeading() {
    var list = document.querySelector('.on-this-page-toc');
    var item = list && list.querySelector('[aria-current="location"]');
    if (!item || !list.clientHeight) return;
    var bounds = list.getBoundingClientRect();
    var row = item.getBoundingClientRect();
    if (row.top < bounds.top) list.scrollTop += row.top - bounds.top;
    else if (row.bottom > bounds.bottom) list.scrollTop += row.bottom - bounds.bottom;
}

function initOnThisPage() {
    // On this page: scroll-spy — set .active on the link for the section in view
    var column = document.getElementById('on-this-page-column');
    if (!column) return;
    var tocLinks = column.querySelectorAll('.on-this-page-toc a[href^="#"]');
    if (!tocLinks.length) return;
    var linksByTargetId = [];
    tocLinks.forEach(function (a) {
        var href = a.getAttribute('href') || '';
        var hashIndex = href.indexOf('#');
        var id = hashIndex >= 0 ? href.slice(hashIndex + 1) : '';
        if (!id) return;
        try { id = decodeURIComponent(id); } catch (e) {}
        var el = document.getElementById(id);
        if (el) linksByTargetId.push({ id: id, link: a, heading: el });
    });
    if (!linksByTargetId.length) return;
    var active;
    function setActive() {
        var current = linksByTargetId[0];
        for (var i = 0; i < linksByTargetId.length; i++) {
            if (linksByTargetId[i].heading.getBoundingClientRect().top > 120) break;
            current = linksByTargetId[i];
        }
        // The last few sections may be too short to reach the sticky header.
        if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
            var target = linksByTargetId.find(function (item) {
                return item.link.hash === location.hash && item.heading.getBoundingClientRect().top >= 0;
            });
            current = target || linksByTargetId[linksByTargetId.length - 1];
        }
        if (active === current) return;
        if (active) {
            active.link.classList.remove('active');
            active.link.removeAttribute('aria-current');
        }
        active = current;
        active.link.classList.add('active');
        active.link.setAttribute('aria-current', 'location');
        revealCurrentHeading();
    }
    setActive();
    window.addEventListener('scroll', setActive, { passive: true });
    window.addEventListener('hashchange', setActive);
    window.addEventListener('resize', setActive);
    if ('ResizeObserver' in window) {
        new ResizeObserver(setActive).observe(document.getElementById('content'));
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOnThisPage);
} else {
    initOnThisPage();
}

// Immersive reader: remember the sidebar preference across docs pages
function initImmersiveReader() {
    var btn = document.getElementById('immersive-reader-btn');
    if (!btn) return;
    var icon = btn.querySelector('i');
    var storageKey = 'metapsy-immersive-reader';
    var active = document.body.classList.contains('immersive-reader-active');
    function apply() {
        var wasActive = document.body.classList.contains('immersive-reader-active');
        document.body.classList.toggle('immersive-reader-active', active);
        btn.setAttribute('aria-pressed', String(active));
        if (icon) icon.className = active ? 'bi-eye-slash' : 'bi-eye';
        if (wasActive && !active) {
            revealCurrentDocPage();
            revealCurrentHeading();
        }
    }
    function restore() {
        try {
            active = window.localStorage.getItem(storageKey) === 'true';
        } catch (_) {
            // Keep the current layout if browser storage is unavailable.
        }
        apply();
    }

    restore();
    btn.addEventListener('click', function() {
        active = !active;
        try {
            window.localStorage.setItem(storageKey, String(active));
        } catch (_) {
            // The toggle still works for the current page.
        }

        if (typeof document.startViewTransition === 'function' &&
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.startViewTransition(apply);
        } else {
            apply();
        }
    });
    window.addEventListener('pageshow', function(event) {
        if (event.persisted) restore();
    });
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initImmersiveReader);
} else {
    initImmersiveReader();
}

// Mobile page list and article outline share one header control.
function initMobileToc() {
    var btn = document.getElementById('mobile-toc-btn');
    var overlay = document.getElementById('mobile-toc-overlay');
    var panel = document.getElementById('docs-navigation');
    if (!btn || !overlay || !panel) return;
    var icon = btn.querySelector('i');
    var views = panel.querySelectorAll('.docs-view-switch button');
    function revealSelection() {
        if (panel.classList.contains('show-outline')) revealCurrentHeading();
        else revealCurrentDocPage();
    }
    views.forEach(function (view) {
        view.addEventListener('click', function () {
            views.forEach(function (button) {
                button.setAttribute('aria-pressed', String(button === view));
            });
            panel.classList.toggle('show-outline', view.getAttribute('aria-controls') === 'on-this-page-column');
            revealSelection();
        });
    });
    panel.addEventListener('click', function (event) {
        if (document.body.classList.contains('mobile-toc-open') && event.target.closest('#TableOfContents a')) {
            closeToc();
        }
    });
    function closeToc() {
        document.body.classList.remove('mobile-toc-open');
        overlay.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
        if (icon) icon.className = 'bi bi-card-list';
        btn.setAttribute('aria-label', 'Open documentation navigation');
        btn.setAttribute('aria-expanded', 'false');
    }
    function openToc(fromKeyboard) {
        document.body.classList.add('mobile-toc-open');
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        if (icon) icon.className = 'bi bi-x';
        btn.setAttribute('aria-label', 'Close documentation navigation');
        btn.setAttribute('aria-expanded', 'true');
        revealSelection();
        if (fromKeyboard) {
            requestAnimationFrame(function () {
                var first = panel.querySelector('[aria-pressed="true"], .docs-tree__link');
                if (first) first.focus({preventScroll: true});
            });
        }
    }
    btn.addEventListener('click', function(event) {
        if (document.body.classList.contains('mobile-toc-open')) {
            closeToc();
        } else {
            openToc(event.detail === 0);
        }
    });
    document.addEventListener('click', function(event) {
        if (document.body.classList.contains('mobile-toc-open') &&
            !panel.contains(event.target) && !btn.contains(event.target)) closeToc();
    }, true);
    document.addEventListener('keydown', function(event) {
        if (!document.body.classList.contains('mobile-toc-open')) return;
        if (event.key === 'Escape') {
            closeToc();
            btn.focus();
        } else if (event.key === 'Tab') {
            var focusable = Array.from(panel.querySelectorAll('a, button, input')).filter(function (el) {
                return el.getClientRects().length;
            });
            focusable.push(btn);
            var index = focusable.indexOf(document.activeElement);
            var next = (index + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length;
            event.preventDefault();
            focusable[next].focus();
        }
    });
    var desktop = window.matchMedia('(min-width: 992px)');
    desktop.addEventListener && desktop.addEventListener('change', function () {
        if (!desktop.matches) return;
        closeToc();
        revealCurrentDocPage();
        revealCurrentHeading();
    });
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileToc);
} else {
    initMobileToc();
}

// Links to a section of the same page glide there. The browser's own smooth
// scrolling is over so quickly that long distances look like a jump.
(function () {
    var root = document.documentElement;
    var reduced = matchMedia('(prefers-reduced-motion: reduce)');
    var frame = null;

    function stop() {
        cancelAnimationFrame(frame);
        frame = null;
    }
    // The reader always wins: any scroll input ends the glide.
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (type) {
        window.addEventListener(type, stop, { passive: true });
    });

    function destination(target) {
        if (!target) return 0;
        var offset = (parseFloat(getComputedStyle(target).scrollMarginTop) || 0) +
            (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0);
        var top = target.getBoundingClientRect().top + window.scrollY - offset;
        return Math.max(0, Math.min(top, root.scrollHeight - window.innerHeight));
    }

    document.addEventListener('click', function (event) {
        var link = event.target.closest('a[href^="#"]');
        if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
            event.shiftKey || event.altKey || link.dataset.toggle || reduced.matches) return;
        var hash = link.hash;
        var target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (!target && hash !== '#top') return;
        event.preventDefault();
        stop();

        var from = window.scrollY;
        var duration = Math.min(1200, 400 + 12 * Math.sqrt(Math.abs(destination(target) - from)));
        var start = null;
        function step(now) {
            if (start === null) start = now;
            var t = Math.min(1, (now - start) / duration);
            var eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2;
            // Measured every frame, as content may still load above the target.
            window.scrollTo({ top: from + (destination(target) - from) * eased, behavior: 'instant' });
            if (t < 1) {
                frame = requestAnimationFrame(step);
            } else {
                frame = null;
                // Sets the address, keyboard position and history entry as a normal link does.
                location.hash = hash;
            }
        }
        frame = requestAnimationFrame(step);
    });
})();
