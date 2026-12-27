---
database_doi: "10.5281/zenodo.10185216"
keywords: []
title: "Generalized Anxiety Disorder: Psychotherapy vs. Control"
weight: 1
url: databases/gad-psyctr/
hidden: false
affiliations: "Harvard Medical School, University of Verona"
tool_url: "https://www.metapsy.org/database/gad"
---
## General Description

The `gad-psyctr` dataset is a [meta-analytic research domain](/general/#mard) (MARD) on psychotherapy for generalized anxiety disorder (GAD) within the [Metapsy project](https://www.metapsy.org/). It contains study information and effect size data from trials on the effect of psychotherapy on GAD symptoms. The results of a network meta-analysis using this database are available in a [published article](https://jamanetwork.com/journals/jamapsychiatry/fullarticle/2810866).

The dataset covers:

* **Population**: Adults with GAD.
* **Interventions**: Cognitive behavioral therapy, cognitive restructuring, behavior therapy, third-wave therapies, applied relaxation, psychodynamic therapy, and other psychotherapies.
* **Comparators**: Care as usual, waitlist, placebo, and other control conditions.
* **Outcomes**: GAD symptoms, general anxiety, worry, and clinician-rated global severity, as coded in `outcome_domain`.
* **Time points**: Post-test.
* **Risk of bias**: Overall rating per study using RoB 2.

The dataset follows the [Metapsy data standard](/data-preparation/format/). Two researchers independently extracted all information. Risk of bias was rated with version 2 of the Cochrane risk of bias tool (RoB 2).

## Metadata

{{< database-metadata >}}
{{< zenodo-search-string text="View search string" >}}
{{< /database-metadata >}}

## Variable Description

{{< zenodo-variable-description >}}

## Study References

{{< zenodo-references >}}

## Database Flowchart

{{< zenodo-flowchart note="Studies in the `gad-psyctr` dataset were extracted from the larger “psychological interventions for GAD” database. The study flow of this database is shown below." >}}

## Further Information

* [Published network meta-analysis using the database](https://jamanetwork.com/journals/jamapsychiatry/fullarticle/2810866)

## Citation

<div class="citation" id="citation-gad-psyctr">
<button type="button" class="citation-copy-btn" onclick="copyCitation('citation-gad-psyctr', this)" title="Copy citation to clipboard" aria-label="Copy citation to clipboard"><i class="bi bi-clipboard" aria-hidden="true"></i></button>
<div class="citation-scroll">
<ul class="citation-list">
<li>
{{< database-field "authors" >}}
{{< database-field "year" >}}.
<i>Database of GAD trials comparing psychological interventions with control conditions. Part of the Metapsy project </i>
(Version {{< database-field "version" >}}).
URL docs.metapsy.org/databases/gad-psyctr.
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
