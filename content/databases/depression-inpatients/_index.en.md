---
database_doi: "10.5281/zenodo.6881064"
keywords: []
title: "Depression: Inpatients"
weight: 1
url: databases/depression-inpatients
affiliations: "Vrije Universiteit Amsterdam, Technical University Munich"
tool_url: "https://www.metapsy.org/database/depression-inpatients"
---
## General Description

The `depression-inpatients` dataset is part of the [meta-analytic research domain](/general/#mard) (MARD) on psychotherapy for depression within the [Metapsy project](https://www.metapsy.org/). It contains study information and effect size data from trials on psychotherapy for depression in inpatients.

The dataset covers:

* **Population**: Inpatients with depression.
* **Interventions**: Cognitive behavioral therapy, behavioral activation, problem-solving therapy, interpersonal psychotherapy, psychodynamic therapy, life review therapy, and other psychotherapies.
* **Comparators**: Control conditions (`psy vs ctr`) and other psychotherapies (`psy vs psy`), as coded in the `comparison` column.
* **Outcomes**: Depression, including symptom severity, response, and remission.
* **Time points**: Post-test and follow-up.
* **Risk of bias**: Based on sequence generation, allocation concealment, blinding of assessors, and intention-to-treat analysis, summarized in an overall score.

This dataset can include several types of outcome data for the same study (e.g. means and standard deviations _and_ remission). Select the comparison, outcome type, and time point you need before pooling the data.

The dataset follows the [Metapsy data standard](/data-preparation/format/). Two researchers independently extracted all information. Risk of bias was rated with version 1 of the Cochrane risk of bias tool.

## Metadata

{{< database-metadata >}}
{{< zenodo-search-string text="View search string" >}}
{{< /database-metadata >}}

## Variable Description

{{< zenodo-variable-description >}}

## Study References

{{< zenodo-references >}}

## Database Flowchart

{{< zenodo-flowchart note="Studies in the `depression-inpatients` dataset were extracted from the larger “depression psychotherapy” database. The study flow of this database is shown below." >}}

## Further Information

* [Protocol of the Metapsy depression database](/uploads/protocol.pdf)
* [Definitions of the types of psychotherapy included in the Metapsy depression domain](/uploads/psychotherapies.pdf)
* [A meta-analysis based on the inpatients database](https://www.sciencedirect.com/science/article/pii/S0165032721002421)
* [A paper summarizing the main results of the Metapsy depression domain](/uploads/summary_metapsy.pdf)
* [Published meta-analyses based on the depression database (as of July 2019)](/uploads/published_meta_analyses.pdf)
* [Published individual participant data meta-analyses based on the depression database (as of July 2019)](/uploads/ipd_ma.pdf)

## Citation

<div class="citation" id="citation-depression-inpatients">
<button type="button" class="citation-copy-btn" onclick="copyCitation('citation-depression-inpatients', this)" title="Copy citation to clipboard" aria-label="Copy citation to clipboard"><i class="bi bi-clipboard" aria-hidden="true"></i></button>
<div class="citation-scroll">
<ul class="citation-list">
<li>
{{< database-field "authors" >}}
{{< database-field "year" >}}.
<i>Database of depression psychotherapy trials in inpatient settings. Part of the Metapsy project </i>
(Version {{< database-field "version" >}}).
URL docs.metapsy.org/databases/depression-inpatients.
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
