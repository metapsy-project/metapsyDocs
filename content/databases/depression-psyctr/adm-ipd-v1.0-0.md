---
title: References of studies excluded based on full-text screening
description: Documentation of the database release & versioning workflow
type: docs
hidden: true
exclude_topic: true
---
***

<style>
body > section > div > div > div.col-lg-3 {
    display: none !important;
}
</style>

- 📄 **Manuscript/Project:** "Modifiers in Effects of Combined Pharmacotherapy and Psychotherapy versus Pharmacotherapy Alone for Adult Depression: An Individual Participant Data Meta-Analysis".
- ⏰ **Upload Date (Version)**: 2025-07-10, 1.0-0
- 🔍 **Search Range**: 2024-09-01

---

<br>

<span id="references-box">
  <button
    type="button"
    class="btn btn-default dropdown-toggle expand-btn"
    data-toggle="collapse"
    href="#collapseReferences"
    role="button"
    aria-expanded="false"
  >
    Exclusions at full-text screening from the Metapsy Depression database<span class="caret"></span>
  </button>
  <div class="collapse" id="collapseReferences">
    <div class="card card-body p-3" style="max-height: 350px; overflow: scroll;">
      <a href="/uploads/excluded-db.json"><i class="bi bi-file-earmark-arrow-down-fill"></i> Download (JSON)</a>
      <span id="ph-references"></span>
    </div>
  </div>
  <br />
</span>

<span id="references-box-2">
  <button
    type="button"
    class="btn btn-default dropdown-toggle expand-btn"
    data-toggle="collapse"
    href="#collapseReferences2"
    role="button"
    aria-expanded="false"
  >
    Exclusions at full-text screening for the meta-analysis<span class="caret"></span>
  </button>
  <div class="collapse" id="collapseReferences2">
    <div class="card card-body p-3" style="max-height: 350px; overflow: scroll;">
      <a href="/uploads/excluded-ma.json"><i class="bi bi-file-earmark-arrow-down-fill"></i> Download (JSON)</a>
      <span id="ph-references-2"></span>
    </div>
  </div>
  <br />
</span>

<br>

<script>
  // These lists contain thousands of entries. Build each on its first expansion.
  function loadExclusions(panelId, studyKey, reasonKey) {
    const panel = document.getElementById(panelId);
    const target = panel.querySelector('[id^="ph-references"]');
    const button = document.querySelector('button[href="#' + panelId + '"]');
    button.addEventListener('click', async () => {
      target.textContent = 'Loading…';
      try {
        const response = await fetch(panel.querySelector('a').href);
        if (!response.ok) throw new Error(response.statusText);
        const data = await response.json();
        const list = document.createElement('ol');
        list.style.fontSize = '0.875rem';
        data.forEach(entry => {
          const li = document.createElement('li');
          li.textContent = entry[studyKey].trim() + ' (' + entry[reasonKey].trim() + ')';
          list.appendChild(li);
        });
        target.replaceChildren(list);
      } catch (error) {
        target.textContent = 'Failed to load data.';
      }
    }, { once: true });
  }
  loadExclusions('collapseReferences', 'study', 'reason for exclusion');
  loadExclusions('collapseReferences2', 'Study', 'Reason for exclusion');
</script>
