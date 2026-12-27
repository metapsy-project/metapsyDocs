---
database_doi: "10.5281/zenodo.8115993"
keywords: []
title: "Gambling: Psychological Interventions vs. Control"
weight: 1
url: databases/gambling-psyctr
affiliations: "University of Memphis"
tool_url: "https://www.metapsy.org/database/gambling"
---
## General Description

The `gambling-psyctr` dataset is a [meta-analytic research domain](/general/#mard) (MARD) within the [Metapsy project](https://www.metapsy.org/). It contains study information and effect size data from randomized trials on psychological interventions for problem gambling and gambling disorder. A [published meta-analysis](https://onlinelibrary.wiley.com/doi/10.1111/add.16221) uses part of the data from this database.

The dataset covers:

* **Population**: People with gambling disorder, problem gambling, or a perceived gambling problem.
* **Interventions**: Cognitive behavioral therapy, motivational interventions, personalized feedback, and other psychological treatments.
* **Comparators**: Assessment only, care as usual, and waitlist.
* **Outcomes**: Four types of gambling outcomes (see below), as well as [other outcomes](https://psycnet.apa.org/record/2023-48432-001) such as anxiety, depression, quality of life, and substance use (`outcome_domain`).
* **Time points**: Post-test and follow-up.
* **Risk of bias**: Rated by domain and overall (low risk, some concerns, or high risk).

The `gambling_outcome` variable distinguishes four types of gambling outcomes:

1. **Gambling disorder severity**, assessed with measures that have some reliability and validity support (e.g. the gambling subscale of the Addiction Severity Index, the Gambling Symptom Assessment Scale, or the Problem Gambling Severity Index)
2. **Gambling frequency** (e.g. number of times gambled)
3. **Gambling intensity** (e.g. money spent on gambling)
4. **Gambling duration** (e.g. number of hours gambled)

The dataset follows the [Metapsy data standard](/data-preparation/format/).

{{< notice info >}}
The `gambling-psyctr` database is a continuation of the earlier `gambling-cbt` database included in Metapsy. To retrieve versions of the `gambling-cbt` dataset using `metapsyData`, please use the new shorthand provided below, and specify the exact version to be downloaded (up to 23.0.5).
{{</notice>}}

## Metadata

{{< database-metadata >}}
{{< zenodo-search-string text="View search string" >}}
{{< /database-metadata >}}

## Variable Description

{{< zenodo-variable-description >}}

## Study References

{{< zenodo-references >}}

## Database Flowchart

{{< zenodo-flowchart note="Studies in the `gambling-psyctr` dataset were extracted from the larger “problem gambling” database. The study flow of the database is shown below." >}}

## Further Information

* [A meta-analysis based on the problem gambling database](https://onlinelibrary.wiley.com/doi/10.1111/add.16221)

## Citation

<div class="citation" id="citation-gambling-psyctr">
<button type="button" class="citation-copy-btn" onclick="copyCitation('citation-gambling-psyctr', this)" title="Copy citation to clipboard" aria-label="Copy citation to clipboard"><i class="bi bi-clipboard" aria-hidden="true"></i></button>
<div class="citation-scroll">
<ul class="citation-list">
<li>
{{< database-field "authors" >}}
{{< database-field "year" >}}.
<i>Database of psychological interventions for problem gambling and gambling disorder trials with control conditions. Part of the Metapsy project </i>
(Version {{< database-field "version" >}}).
URL docs.metapsy.org/databases/gambling-psyctr.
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
