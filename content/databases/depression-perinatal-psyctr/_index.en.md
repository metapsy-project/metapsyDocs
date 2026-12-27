---
database_doi: "10.5281/zenodo.18378280"
keywords: []
title: "Depression (Perinatal): Psychological Intervention vs. Control"
weight: 1
url: databases/depression-perinatal-psyctr/
hidden: false
affiliations: "University of Seville"
tool_url: "https://www.metapsy.org/database/depression-perinatal"
---
## General Description

The `depression-perinatal-psyctr` dataset is part of the [meta-analytic research domain](/general/#mard) (MARD) on psychological interventions for perinatal depression within the [Metapsy project](https://www.metapsy.org/). It contains study information and effect size data from trials on psychological and other non-pharmacological interventions.

The dataset covers:

* **Population**: Pregnant and/or postpartum women.
* **Interventions**: Six intervention types, coded in the `comparison` column (see below).
* **Comparators**: Care as usual, enhanced care as usual, no intervention, waitlist, psychological attention control, nutritional placebo, and other inactive controls.
* **Outcomes**: Perinatal depression, reported as means and standard deviations or as dichotomous outcomes.
* **Time points**: Post-test and follow-up.
* **Risk of bias**: Overall rating per study (low risk, some concerns, or high risk).

The `comparison` column distinguishes the following intervention types:

| Code | Comparison |
| --- | --- |
| `psy vs control` | Psychotherapy vs. control |
| `psc vs control` | Psychosocial intervention vs. control |
| `pa vs control` | Physical activity vs. control |
| `ls vs control` | Lifestyle intervention vs. control |
| `nut vs control` | Nutrition vs. control |
| `msc vs control` | Music therapy vs. control |

The dataset follows the [Metapsy data standard](/data-preparation/format/).

## Metadata

{{< database-metadata >}}
{{< zenodo-search-string text="View search string" >}}
{{< /database-metadata >}}

## Variable Description

{{< zenodo-variable-description >}}

## Study References

{{< zenodo-references >}}

## Database Flowchart

{{< zenodo-flowchart note="Studies in the `depression-perinatal-psyctr` dataset were extracted from the larger “psychobehavioral treatments for perinatal depression” database. The study flow of this database is shown below." >}}

## Citation

<div class="citation" id="citation-depression-perinatal-psyctr">
<button type="button" class="citation-copy-btn" onclick="copyCitation('citation-depression-perinatal-psyctr', this)" title="Copy citation to clipboard" aria-label="Copy citation to clipboard"><i class="bi bi-clipboard" aria-hidden="true"></i></button>
<div class="citation-scroll">
<ul class="citation-list">
<li>
{{< database-field "authors" >}}
{{< database-field "year" >}}.
<i>Database of perinatal depression trials comparing psychological interventions with control conditions. Part of the Metapsy project </i>
(Version {{< database-field "version" >}}).
URL docs.metapsy.org/databases/depression-perinatal-psyctr.
DOI {{< database-field "doi" >}}.
</li>
<li class="citation-additional">
Harrer, M., Miguel, C., Van Ballegooijen, W., Ciharova, M., Plessen, C. Y., Kuper, P., ... & Cuijpers, P. (2025). Effectiveness of psychotherapy: Synthesis of a “meta-analytic research domain” across world regions and 12 mental health problems. <i>Psychological Bulletin</i>, 151(5), 600. DOI <a href="https://doi.org/10.1037/bul0000465" target="_blank" rel="noopener">https://doi.org/10.1037/bul0000465</a>.
</li>
</ul>
</div>
</div>

## Download

{{< zenodo-download >}}
