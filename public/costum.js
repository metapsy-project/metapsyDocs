// remove 'updated on'
var dateSection = document.getElementsByClassName('post-meta');
if (dateSection.length > 0) {
    dateSection[0].innerText = "";
}

// Light mode switch
function setTheme(themeName) {
    var y = window.scrollY;
    localStorage.setItem('theme', themeName);
    document.documentElement.className = themeName;
}
function toggleTheme() {
   var themeIcon = document.getElementById('theme-icon');
   if (localStorage.getItem('theme') === 'theme-dark'){
       setTheme('theme-light');
       themeIcon.className = 'bi-brightness-high';
   } else {
       setTheme('theme-dark');
       themeIcon.className = 'bi-moon';
       //var shine = body.getElementsByClassName('ti-shine');
       //shine[0].style.color = "var(--text-color-dark)";
   }
}
(function () {
   var themeIcon = document.getElementById('theme-icon');
   if (localStorage.getItem('theme') === 'theme-dark') {
       setTheme('theme-dark');
       if (themeIcon) themeIcon.className = 'bi-moon';
   } else {
       setTheme('theme-light');
       if (themeIcon) themeIcon.className = 'bi-brightness-high';
   }
})();

// Reveal 3-column layout only when DOM is ready (main + "On this page" show together)
(function() {
   function reveal() { document.body.classList.remove('layout-loading'); }
   if (document.readyState === 'loading') {
       document.addEventListener('DOMContentLoaded', reveal);
   } else {
       reveal();
   }
})();

var block = document.getElementsByClassName('list-inline');

// Collapsible ToC (laptop and up)
(function() {
    var section = document.getElementById('single-section');
    var toggleBtn = document.getElementById('toc-toggle');
    var tocStorageKey = 'metapsy-toc-collapsed';
    if (!section || !toggleBtn) return;
    var iconEl = document.getElementById('toc-toggle-icon');
    function applyStored() {
        if (window.innerWidth >= 992 && localStorage.getItem(tocStorageKey) === 'true') {
            section.classList.add('toc-collapsed');
            toggleBtn.setAttribute('title', 'Show table of contents');
            toggleBtn.setAttribute('aria-label', 'Show table of contents');
            if (iconEl) iconEl.textContent = '\u2261';
        } else {
            section.classList.remove('toc-collapsed');
            toggleBtn.setAttribute('title', 'Hide table of contents');
            toggleBtn.setAttribute('aria-label', 'Hide table of contents');
            if (iconEl) iconEl.textContent = '\u2039';
        }
    }
    toggleBtn.addEventListener('click', function() {
        if (window.innerWidth < 992) return;
        section.classList.toggle('toc-collapsed');
        localStorage.setItem(tocStorageKey, section.classList.contains('toc-collapsed'));
        applyStored();
    });
    window.addEventListener('resize', applyStored);
    applyStored();
})();

// Left ToC sidebar: when header scrolled past, stick at top:0 so no gap (body.toc-header-past)
(function() {
    var header = document.querySelector('header.dnav-header');
    var tocCol = document.getElementById('toc-column');
    if (!tocCol) return;
    var headerHeight = header ? header.offsetHeight : 80;
    function update() {
        var y = window.scrollY || window.pageYOffset;
        document.body.classList.toggle('toc-header-past', y > headerHeight);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
})();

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
    var top = Math.max(innerTop, 0);
    var bottom = Math.min(innerTop + sidebar.clientHeight * scale, window.innerHeight);
    if (bottom > top && (row.top < top || row.bottom > bottom)) {
        sidebar.scrollTop += ((row.top + row.bottom) - (top + bottom)) / (2 * scale);
    }
}

// Documentation sidebar: expand the current branch and filter the full tree.
(function() {
    var tree = document.getElementById('docs-tree');
    var input = document.getElementById('docs-tree-filter');
    var empty = document.getElementById('docs-tree-empty');
    if (!tree || !input || !empty) return;

    function setExpanded(node, expanded) {
        if (node.branch.hidden === !expanded) return;
        node.branch.hidden = !expanded;
        node.toggle.setAttribute('aria-expanded', String(expanded));
    }

    function readBranch(list) {
        return Array.prototype.map.call(list.children, function(item) {
            var branch = item.querySelector(':scope > .docs-tree__children');
            var toggle = item.querySelector(':scope > .docs-tree__row > .docs-tree__toggle');
            var link = item.querySelector(':scope > .docs-tree__row > .docs-tree__link');
            var node = {
                item: item,
                title: link.textContent.trim().toLowerCase(),
                branch: branch,
                toggle: toggle,
                children: branch ? readBranch(branch) : [],
                expanded: toggle && toggle.dataset.startOpen === 'true'
            };
            if (toggle) {
                toggle.hidden = false;
                toggle.addEventListener('click', function() {
                    var expanded = node.branch.hidden;
                    if (!input.value.trim()) node.expanded = expanded;
                    setExpanded(node, expanded);
                });
            }
            return node;
        });
    }

    function render(nodes, query, parentMatches) {
        var any = false;
        nodes.forEach(function(node) {
            var matches = parentMatches || node.title.indexOf(query) !== -1;
            var childMatches = render(node.children, query, matches);
            var visible = matches || childMatches;
            if (node.item.hidden === visible) node.item.hidden = !visible;
            any = any || visible;
            if (node.toggle) setExpanded(node, query ? childMatches : node.expanded);
        });
        return any;
    }

    var nodes = readBranch(tree);
    var lastQuery;
    function filterTree() {
        var query = input.value.trim().toLowerCase();
        if (query === lastQuery) return;
        lastQuery = query;
        var any = render(nodes, query, false);
        if (empty.hidden !== any) empty.hidden = any;
    }
    input.addEventListener('input', filterTree);
    input.addEventListener('search', filterTree);
    input.parentElement.hidden = false;
    filterTree();

    requestAnimationFrame(revealCurrentDocPage);
    // Recheck after layout and browser scroll restoration, including Back/Forward.
    window.addEventListener('pageshow', function() {
        requestAnimationFrame(revealCurrentDocPage);
    });
})();

// Left ToC sidebar: show scrollbar only while scrolling (or on hover, via CSS)
(function() {
    var tocSidebar = document.querySelector('#toc-column .toc-sidebar, #toc-column .sidebar');
    if (!tocSidebar) return;
    var scrollTimeout;
    tocSidebar.addEventListener('scroll', function() {
        tocSidebar.classList.add('toc-sidebar-scrolling');
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(function() {
            tocSidebar.classList.remove('toc-sidebar-scrolling');
        }, 800);
    }, { passive: true });
})();

// On this page: remove redundant ul-li wrapper levels until only actual TOC links remain
function flattenOnThisPageToc() {
    var column = document.getElementById('on-this-page-column');
    if (!column) return;
    var tocDiv = column.querySelector('.on-this-page-toc');
    if (!tocDiv) return;
    var ul = tocDiv.querySelector('ul');
    if (!ul) return;
    // Unwrap while the top ul has a single li that only contains one ul (no direct links)
    function unwrapOne() {
        var listItems = ul.children;
        if (listItems.length !== 1 || listItems[0].tagName !== 'LI') return false;
        var li = listItems[0];
        var liChildren = li.children;
        if (liChildren.length !== 1 || liChildren[0].tagName !== 'UL') return false;
        var innerUl = liChildren[0];
        while (innerUl.firstChild) {
            ul.appendChild(innerUl.firstChild);
        }
        li.remove();
        return true;
    }
    while (unwrapOne()) {}
}
function initOnThisPage() {
    flattenOnThisPageToc();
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
    var activeOffset = 120;
    function setActive() {
        var current = null;
        for (var i = 0; i < linksByTargetId.length; i++) {
            var top = linksByTargetId[i].heading.getBoundingClientRect().top;
            if (top <= activeOffset) current = linksByTargetId[i];
        }
        if (!current) current = linksByTargetId[0];
        linksByTargetId.forEach(function (item) {
            item.link.classList.toggle('active', item === current);
        });
    }
    setActive();
    window.addEventListener('scroll', setActive, { passive: true });
    window.addEventListener('resize', setActive);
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
        if (wasActive && !active) revealCurrentDocPage();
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

// Mobile TOC: upward popover from the bottom-left FAB
function initMobileToc() {
    var btn = document.getElementById('mobile-toc-btn');
    var overlay = document.getElementById('mobile-toc-overlay');
    var panel = document.getElementById('toc-column');
    if (!btn || !overlay) return;
    var icon = btn.querySelector('i');
    btn.setAttribute('aria-expanded', 'false');
    if (panel) btn.setAttribute('aria-controls', 'toc-column');
    function closeToc() {
        document.body.classList.remove('mobile-toc-open');
        overlay.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
        if (icon) icon.className = 'bi bi-list';
        btn.setAttribute('aria-label', 'Open documentation navigation');
        btn.setAttribute('aria-expanded', 'false');
    }
    function openToc() {
        document.body.classList.add('mobile-toc-open');
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        if (icon) icon.className = 'bi bi-x';
        btn.setAttribute('aria-label', 'Close documentation navigation');
        btn.setAttribute('aria-expanded', 'true');
        requestAnimationFrame(revealCurrentDocPage);
    }
    btn.addEventListener('click', function() {
        if (document.body.classList.contains('mobile-toc-open')) {
            closeToc();
        } else {
            openToc();
        }
    });
    overlay.addEventListener('click', closeToc);
    window.addEventListener('resize', function() {
        if (window.innerWidth > 991 && document.body.classList.contains('mobile-toc-open')) {
            closeToc();
        }
    });
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileToc);
} else {
    initMobileToc();
}

