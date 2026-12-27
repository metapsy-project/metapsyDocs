+++
keywords = ["start", "introduction", "overview", "help"]
title = "Getting Started"
weight = 1

+++
***

This page helps you find the right part of Metapsy for your purpose.

| If you want to... | Go to | Programming required |
| --- | --- | --- |
| get a quick overview of how well psychotherapies work | [Effect explorer](/meta-analysis-tool/#effect-explorer) | No |
| run your own meta-analysis online | [Meta-analysis tool](/meta-analysis-tool/) | No |
| find or download a database | [Databases](/databases/) | No |
| analyze a database in R | [R packages](/r-packages/r-packages/) | Yes |
| access the data from another programming language | [Metapsy API](/r-packages/api/) | Yes |
| rate the risk of bias of a trial | [Risk of bias tools](/rob/) | No |
| prepare your own database | [Data preparation](/data-preparation/) | Helpful |
| join the project | [Contributing to Metapsy](/general/contribute/#contributing-to-metapsy) | No |

<br>

#### Before You Use a Database

***

We recommend the following steps before you analyze a Metapsy database:

1. **Check the scope.** Each [database entry](/databases/) describes the population, interventions, comparators, and outcomes that are covered.
2. **Check the last search date.** It is listed in the "Metadata" section of the entry, and tells you how current the evidence is.
3. **Read the variable description.** Codes such as `cau` or `other ctr` are explained there.
4. **Check how many rows each study contributes.** [Multi-arm trials and multiple outcomes](/data-preparation/format/#overview) lead to several rows per study. These effect sizes are not independent of each other.
5. **Contact us if you plan new research.** We can tell you if more recent data are available. You can reach us through the [Metapsy website](https://www.metapsy.org/contact).

<br>

#### Citing Metapsy

***

Each database entry contains a "Citation" section with the preferred citation, which you can copy to your clipboard. Please also report the [version](/release/#versioning) of the database, so that others can reproduce your results.

<br>

#### Key Terms

***

| Term | Meaning |
| --- | --- |
| **MARD** | [Meta-analytic research domain](/general/#mard): a living systematic review of an entire research field |
| **Shorthand** | The [unique short name](/databases/#shorthand) of a database, e.g. `depression-psyctr` |
| **Metapsy data standard** | The [common format](/data-preparation/format/) of all Metapsy databases |
| **Comparison** | Two trial arms that are compared with each other; each row of a database contains one comparison for one outcome |
| **Hedges' _g_** | A standardized mean difference, corrected for small-sample bias |
| **SUF** | Scientific use file: a dataset on a specific research question, extracted from a larger database |
| **RoB** | Risk of bias |

<br></br>
