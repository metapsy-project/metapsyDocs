---
database_doi: "10.5281/zenodo.7243836"
keywords: []
title: "Depression & Anxiety: Transdiagnostic Psychotherapy"
weight: 1
url: databases/depression-anxiety-transdiagnostic
affiliations: "Vrije Universiteit Amsterdam, Technical University Munich"
tool_url: "https://www.metapsy.org/database/transdiagnostic-depression-anxiety"
---
## General Description

The `depression-anxiety-transdiagnostic` dataset is part of the [meta-analytic research domain](/general/#mard) (MARD) on psychotherapy for depression and anxiety within the [Metapsy project](https://www.metapsy.org/). It contains study information and effect size data from trials on transdiagnostic psychological interventions, which target depression and anxiety together.

The dataset covers:

* **Population**: People with depression and/or anxiety.
* **Interventions**: Cognitive behavioral therapy, behavioral activation, problem-solving therapy, interpersonal psychotherapy, psychodynamic therapy, life review therapy, and other psychotherapies.
* **Comparators**: Care as usual, waitlist, pharmacological treatment, supportive counseling, and other control conditions.
* **Outcomes**: Depression and anxiety.
* **Time points**: Post-test.
* **Risk of bias**: Four criteria (sequence generation, allocation concealment, blinding of assessors, and intention-to-treat analysis) and a sum score from 0 (high risk) to 4 (low risk).

Each study contributes one type of effect size data. Means and standard deviations at post-test take priority, followed by change scores, binary outcomes, and other statistics.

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

{{< zenodo-flowchart note="Studies in the `depression-anxiety-transdiagnostic` dataset were extracted from the larger “depression psychotherapy” database. The study flow of this database is shown below. Next to the searches in the bibliographic databases, we also checked the references of earlier meta-analyses on the topic to identify additional studies." >}}

## Further Information

* [Protocol of the Metapsy depression database](/uploads/protocol.pdf)
* [Definitions of the types of psychotherapy included in the Metapsy depression domain](/uploads/psychotherapies.pdf)
* [A paper summarizing the main results of the Metapsy depression domain](/uploads/summary_metapsy.pdf)
* [Published meta-analyses based on the depression database (as of July 2019)](/uploads/published_meta_analyses.pdf)
* [Published individual participant data meta-analyses based on the depression database (as of July 2019)](/uploads/ipd_ma.pdf)

## Citation

<div class="citation" id="citation-depression-anxiety-transdiagnostic">
<button type="button" class="citation-copy-btn" onclick="copyCitation('citation-depression-anxiety-transdiagnostic', this)" title="Copy citation to clipboard" aria-label="Copy citation to clipboard"><i class="bi bi-clipboard" aria-hidden="true"></i></button>
<div class="citation-scroll">
<ul class="citation-list">
<li>
{{< database-field "authors" >}} {{< database-field "year" >}}. <i>Database of transdiagnostic psychotherapy trials for depression and anxiety. Part of the Metapsy project </i> (Version {{< database-field "version" >}}). URL docs.metapsy.org/databases/depression-anxiety-transdiagnostic. DOI {{< database-field "doi" >}}.
</li>
<li class="citation-additional">
Harrer, M., Miguel, C., Van Ballegooijen, W., Ciharova, M., Plessen, C. Y., Kuper, P., ... & Cuijpers, P. (2025). Effectiveness of psychotherapy: Synthesis of a “meta-analytic research domain” across world regions and 12 mental health problems. <i>Psychological Bulletin</i>, 151(5), 600. DOI <a href="https://doi.org/10.1037/bul0000465" target="_blank" rel="noopener">https://doi.org/10.1037/bul0000465</a>.
</li>
</ul>
</div>
</div>

## Download

{{< zenodo-download >}}
