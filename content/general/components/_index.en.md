+++
keywords = ["about", "overview", "components"]
title = "Components"
weight = 2

+++
***

Metapsy consists of several databases, software tools, and websites. Together, they form an integrated workflow that runs from data extraction to the finished meta-analysis.

<img class="docs-diagram" src="/uploads/metapsy-flow.webp" width="2000" height="1125" alt="Metapsy databases are standardized, published through GitHub and Zenodo, documented online, and available for analysis in R or on the web.">

The data flow involves the following steps and components:

* **Databases.** Meta-analytic databases are maintained and regularly updated by specialized university-based research teams.
* **Data format.** New or updated databases are converted into the consistent [Metapsy data format](/data-preparation/format/).
* **GitHub repositories.** Each database is stored in its own GitHub repository, hosted by the [metapsy-project](https://github.com/metapsy-project "metapsy-project") account.
* **Release.** Databases are officially [released](/release/) via GitHub and [Zenodo](https://zenodo.org/). Each release receives a unique version number and digital object identifier (DOI).
* **Documentation.** Each database has a [documentation entry](/databases/) on this website, which is refreshed from Zenodo after new releases. The entry contains metadata and additional information for each database.
* **Data access.** The [`metapsyData` R package](https://data.metapsy.org) loads all released Metapsy databases directly into R. JSON exports are available through the [Metapsy API](/r-packages/api/).
* **Analysis in R.** The [`metapsyTools` R package](https://tools.metapsy.org) provides functions to run state-of-the-art meta-analyses with Metapsy data, or with data prepared in the same format.
* **Analysis online.** Released databases can also be analyzed in the browser with the [online meta-analysis tool](/meta-analysis-tool/), which requires no programming skills.

* **Risk of bias.** The [Metapsy risk of bias tools](/rob/) support standardized risk of bias ratings in psychological intervention trials.

<br></br>
