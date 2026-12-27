---
database_doi: "10.5281/zenodo.7687898"
keywords: []
title: Peer Support Interventions
weight: 1
url: databases/peer-support
affiliations: "Radboud University Medical Center, Vrije Universiteit Amsterdam"
tool_url: "https://www.metapsy.org/database/peer-support"
---
## General Description

The `peer-support` dataset is a [meta-analytic research domain](/general/#mard) (MARD) within the [Metapsy project](https://www.metapsy.org/). It contains study information and effect size data from randomized trials on peer support interventions for people with mental illness. Further details are provided in the published [meta-analysis](https://pubmed.ncbi.nlm.nih.gov/36066104/).

The dataset covers:

* **Population**: People with mental illness.
* **Interventions**: Peer support interventions in group or individual format.
* **Comparators**: Care as usual, waitlist, pharmacological treatment, and other inactive controls.
* **Outcomes**: Clinical recovery, personal recovery, and functional recovery, as coded in `outcome_category`.
* **Time points**: Post-test.
* **Risk of bias**: Rated by domain.

Each study contributes one type of effect size data. Means and standard deviations at post-test take priority, followed by change scores, binary outcomes, and other statistics.

The dataset follows the [Metapsy data standard](/data-preparation/format/). Two researchers independently extracted all information.

## Metadata

{{< database-metadata >}}
{{< zenodo-search-string text="View search string" >}}
{{< /database-metadata >}}

## Variable Description

{{< zenodo-variable-description >}}

## Study References

{{< zenodo-references >}}

## Database Flowchart

{{< zenodo-flowchart note="The study flow of this database is shown below." >}}

## Further Information

* [The main paper reporting the results of a meta-analysis using the peer support database](https://www.cambridge.org/core/journals/psychological-medicine/article/effectiveness-of-peer-support-for-individuals-with-mental-illness-systematic-review-and-metaanalysis/92E0C2FA17EC13A33193B05CFB8D4179)
* [Protocol of the Metapsy depression database](/uploads/protocol.pdf)
* [A paper summarizing the main results of the Metapsy depression domain](/uploads/summary_metapsy.pdf)
* [Published meta-analyses based on the depression database (as of July 2019)](/uploads/published_meta_analyses.pdf)
* [Published individual participant data meta-analyses based on the depression database (as of July 2019)](/uploads/ipd_ma.pdf)

## Citation

<div class="citation" id="citation-peer-support">
<button type="button" class="citation-copy-btn" onclick="copyCitation('citation-peer-support', this)" title="Copy citation to clipboard" aria-label="Copy citation to clipboard"><i class="bi bi-clipboard" aria-hidden="true"></i></button>
<div class="citation-scroll">
<ul class="citation-list">
<li>
{{< database-field "authors" >}}
{{< database-field "year" >}}.
<i>Database of peer support for individuals with mental illness. Part of the Metapsy project </i>
(Version {{< database-field "version" >}}).
URL docs.metapsy.org/databases/peer-support.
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
