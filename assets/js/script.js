// Expandable sections (data-toggle="collapse"), without Bootstrap's JavaScript.
document.querySelectorAll('[data-toggle="collapse"]').forEach(function (button) {
  var panel = document.querySelector(button.dataset.target || button.getAttribute('href'));
  if (!panel || window.jQuery) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var timer;
  function finish(open) {
    panel.className = panel.className.replace(/\bcollapsing\b/, 'collapse');
    panel.classList.toggle('show', open);
    panel.style.height = '';
  }
  button.addEventListener('click', function (event) {
    event.preventDefault();
    var open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', open);
    button.classList.toggle('collapsed', !open);
    panel.parentElement.querySelectorAll('.ti-plus, .ti-minus').forEach(function (icon) {
      icon.classList.toggle('ti-minus', open);
      icon.classList.toggle('ti-plus', !open);
    });
    clearTimeout(timer);
    if (reduced.matches) return finish(open);
    // Animate from the current to the target height; Bootstrap's CSS has the transition.
    panel.style.height = panel.getBoundingClientRect().height + 'px';
    panel.className = panel.className.replace(/\bcollapse\b/, 'collapsing');
    panel.classList.remove('show');
    void panel.offsetHeight;
    panel.style.height = (open ? panel.scrollHeight : 0) + 'px';
    timer = setTimeout(finish, 360, open);
  });
});

document.querySelectorAll('.content img:not(.inline)').forEach(function (image) {
  if (!image.closest('a')) {
    var link = document.createElement('a');
    link.href = image.src;
    link.dataset.featherlight = 'image';
    image.before(link);
    link.appendChild(image);
  }
  var params = new URL(image.src, document.baseURI).searchParams;
  ['width', 'height'].forEach(function (key) {
    if (params.has(key)) image.style[key] = params.get(key);
  });
  if (params.has('classes')) {
    params.get('classes').split(',').filter(Boolean).forEach(function (name) {
      image.classList.add(name);
    });
  }
});

document.querySelectorAll('.code-tabs').forEach(function (tabs) {
  var list = tabs.querySelector('.nav-tabs');
  var panes = tabs.querySelectorAll('.tab-pane');
  function select(index) {
    panes.forEach(function (pane, i) {
      pane.classList.toggle('active', index === i);
      list.children[i].classList.toggle('active', index === i);
    });
  }
  panes.forEach(function (pane, i) {
    var item = document.createElement('li');
    var link = document.createElement('a');
    item.className = 'nav-item';
    link.className = 'nav-link';
    link.href = '#';
    link.textContent = pane.title;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      select(i);
    });
    item.appendChild(link);
    list.appendChild(item);
  });
  select(0);
});

var generatePDF = document.getElementById('generatePDF');
if (generatePDF) {
  generatePDF.addEventListener('click', function () {
    html2pdf().from(document.getElementById('content')).set({
      margin: 1,
      filename: document.getElementById('title').textContent,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    }).save();
  });
}

// Copy buttons for the code blocks
if (navigator.clipboard) document.querySelectorAll('.highlight').forEach(function (block) {
  var code = block.querySelector('pre code');
  if (!code) return;
  var button = document.createElement('button');
  var timer;
  function show(copied) {
    button.classList.toggle('copied', copied);
    button.title = copied ? 'Copied' : 'Copy code';
    button.setAttribute('aria-label', button.title);
    button.innerHTML = '<i class="bi ' + (copied ? 'bi-check' : 'bi-clipboard') + '" aria-hidden="true"></i>';
  }
  button.type = 'button';
  button.className = 'code-copy';
  button.setAttribute('aria-live', 'polite');
  button.dataset.html2canvasIgnore = ''; // not in the PDF export
  button.addEventListener('click', function () {
    navigator.clipboard.writeText(code.textContent.trimEnd()).then(function () {
      show(true);
      clearTimeout(timer);
      timer = setTimeout(show, 2000, false);
    }, function () {
      // Copying is blocked: select the code for Ctrl/Cmd + C instead.
      window.getSelection().selectAllChildren(code);
    });
  });
  show(false);
  block.appendChild(button);
});

// Citation copy function
function copyCitation(citationId, button) {
  var citationDiv = document.getElementById(citationId);
  if (!citationDiv) return;
  
  // Clone the div to avoid modifying the original
  var clone = citationDiv.cloneNode(true);
  
  // Remove all script and style tags first (these contain code that shouldn't be copied)
  var scripts = clone.getElementsByTagName('script');
  while (scripts.length > 0) {
    scripts[0].remove();
  }
  var styles = clone.getElementsByTagName('style');
  while (styles.length > 0) {
    styles[0].remove();
  }
  
  // Remove the copy button
  var buttonClone = clone.querySelector('.citation-copy-btn');
  if (buttonClone) {
    buttonClone.remove();
  }

  // Remove ORCID links/icons so they are not included in copied text
  var orcidLinks = clone.querySelectorAll('a[href*="orcid.org"]');
  for (var o = 0; o < orcidLinks.length; o++) {
    orcidLinks[o].remove();
  }
  
  // Remove loader spinners and empty placeholder spans
  var spinners = clone.querySelectorAll('.loader-spinner, [id^="spinner-"]');
  for (var i = 0; i < spinners.length; i++) {
    spinners[i].remove();
  }
  
  // Remove empty placeholder spans (they might not have content yet)
  var placeholders = clone.querySelectorAll('[id^="ph-"]');
  for (var j = 0; j < placeholders.length; j++) {
    var placeholder = placeholders[j];
    // Only remove if it's empty or only contains whitespace
    if (!placeholder.textContent || !placeholder.textContent.trim()) {
      placeholder.remove();
    }
  }
  
  // Prefer one clipboard line per citation list item
  var items = clone.querySelectorAll('.citation-list > li');
  var text = '';
  if (items.length > 0) {
    var lines = [];
    for (var k = 0; k < items.length; k++) {
      var line = (items[k].innerText || items[k].textContent || '');
      line = line.replace(/\s+/g, ' ').trim();
      line = line.replace(/\s+\)/g, ')');
      line = line.replace(/\s+,/g, ',');
      line = line.replace(/\s+\./g, '.');
      line = line.replace(/\s+/g, ' ').trim();
      if (line) lines.push(line);
    }
    text = lines.join('\n\n');
  } else {
    // Fallback for citations without a list
    text = clone.innerText || clone.textContent || '';
    text = text.replace(/\s+/g, ' ').trim();
    text = text.replace(/\s+\)/g, ')');
    text = text.replace(/\s+,/g, ',');
    text = text.replace(/\s+\./g, '.');
    text = text.replace(/\s+/g, ' ').trim();
  }
  
  // Copy to clipboard
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function() {
      // Update button state
      var icon = button.querySelector('i');
      if (icon) {
        icon.className = 'bi bi-check';
      }
      button.classList.add('copied');
      setTimeout(function() {
        if (icon) {
          icon.className = 'bi bi-clipboard';
        }
        button.classList.remove('copied');
      }, 2000);
    });
  } else {
    // Fallback for older browsers
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      var icon = button.querySelector('i');
      if (icon) {
        icon.className = 'bi bi-check';
      }
      button.classList.add('copied');
      setTimeout(function() {
        if (icon) {
          icon.className = 'bi bi-clipboard';
        }
        button.classList.remove('copied');
      }, 2000);
    } catch (err) {
      console.error('Failed to copy citation:', err);
    }
    document.body.removeChild(textarea);
  }
}
