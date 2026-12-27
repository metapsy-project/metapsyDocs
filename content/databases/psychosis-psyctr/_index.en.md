---
database_doi: "10.5281/zenodo.7782324"
title: "Psychosis: Psychotherapy vs. Control"
url: databases/psychosis-psyctr
affiliations: "Technical University of Munich, Vrije Universiteit Amsterdam"
tool_url: "https://www.metapsy.org/database/psychosis"
weight: 1
---
## General Description

The `psychosis-psyctr` dataset is a [meta-analytic research domain](/general/#mard) (MARD) within the [Metapsy project](https://www.metapsy.org/). It contains study information and effect size data from randomized trials on psychological interventions for schizophrenia and psychosis. A larger version of this dataset is described in the published [network meta-analysis](https://www.sciencedirect.com/science/article/pii/S0920996421000219).

The dataset covers:

* **Population**: Adults aged 18 to 65 with schizophrenia or a related psychotic disorder.
* **Interventions**: Cognitive behavioral therapy, cognitive remediation, family therapy, metacognitive therapy, psychoeducation, social skills training, and other psychological interventions.
* **Comparators**: Control conditions, including several levels of treatment as usual (`TAU0` to `TAU3`).
* **Outcomes**: Total symptoms, positive symptoms, and negative symptoms.
* **Time points**: Post-test.
* **Risk of bias**: Overall rating per study (low risk, some concerns, or high risk).

Each study contributes one type of effect size data. Change scores take priority, followed by means and standard deviations at post-test.

The dataset follows the [Metapsy data standard](/data-preparation/format/).

## Metadata

{{< database-metadata >}}
{{< zenodo-search-string text="View search string" >}}
{{< /database-metadata >}}

## Inclusion Criteria

{{< zenodo-inclusion-criteria >}}

## Variable Description

{{< zenodo-variable-description >}}

## Study References

{{< zenodo-references >}}

## Database Flowchart

{{< zenodo-flowchart note="Studies in the `psychosis-psyctr` dataset were extracted from the larger database on psychological interventions for psychosis. The current dataset includes the subset of psychological interventions compared to control conditions." >}}

## Further Information

* [A network meta-analysis using the psychosis database](https://www.sciencedirect.com/science/article/abs/pii/S0920996421000219)
* [Protocol of the Metapsy depression database](/uploads/protocol.pdf)
* [A paper summarizing the main results of the Metapsy depression domain](/uploads/summary_metapsy.pdf)
* [Published meta-analyses based on the depression database (as of July 2019)](/uploads/published_meta_analyses.pdf)
* [Published individual participant data meta-analyses based on the depression database (as of July 2019)](/uploads/ipd_ma.pdf)

## Citation

<div class="citation" id="citation-psychosis-psyctr">
<button type="button" class="citation-copy-btn" onclick="copyCitation('citation-psychosis-psyctr', this)" title="Copy citation to clipboard" aria-label="Copy citation to clipboard"><i class="bi bi-clipboard" aria-hidden="true"></i></button>
<div class="citation-scroll">
<ul class="citation-list">
<li>
{{< database-field "authors" >}}
{{< database-field "year" >}}.
<i>Database of randomized clinical trials comparing psychological interventions for schizophrenia and psychosis with control conditions. Part of the Metapsy project </i>
(Version {{< database-field "version" >}}).
URL docs.metapsy.org/databases/psychosis-psyctr.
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
