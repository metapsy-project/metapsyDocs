+++
keywords = []
title = "R Packages"
weight = 1

+++
***

The Metapsy infrastructure includes **two R packages**. The first package, `metapsyData`, provides direct access to all released Metapsy databases. The second package, `metapsyTools`, provides state-of-the-art meta-analysis functions that can be applied to these databases without any preprocessing. Together, the packages create an integrated workflow, in which:

* 📥 the latest update or older versions of a database can be **downloaded**;
* 👉 databases can be **filtered** to address specific research questions;
* 📊 data can be **synthesized** using a variety of meta-analytic models;
* 📈 meta-regression, small-study-effect and subgroup **analysis models** can be applied;
* 📋 **summary tables** of the results can be generated, which can easily be copied to e.g. MS Word.

<img class="docs-diagram" src="/uploads/flow-r-2000.webp" width="2000" height="1125" alt="The R workflow branches from the Metapsy repository: researchers access databases with metapsyData and analyze them with metapsyTools.">

<br>

#### `metapsyData`

***

The `metapsyData` package loads the Metapsy databases directly into R. You can install it from GitHub:

```r
if (!require("remotes"))
  install.packages("remotes")

remotes::install_github("metapsy-project/metapsyData")
```

Use `listData()` to see all available databases, and `getData()` to download one of them. Databases are identified by their [shorthand](/databases/#shorthand):

```r
library(metapsyData)

# List all available databases and their shorthands
listData()

# Download the latest version of a database
d <- getData("depression-inpatients")

# Download a specific version
d <- getData("depression-inpatients", version = "22.2.1")
```

For reproducible analyses, we recommend that you always specify the version.

{{< notice info >}} `getData()` may ask you for a Zenodo API access token. The token is optional and helps to avoid rate limits; you can answer `n` to continue without it. If you provide a token, it is saved in your `.Renviron` file. Tokens that cannot be validated (e.g. because they have expired) are removed from this file. {{</notice>}}

The function returns an R6 object of class `metapsyDatabase`. It contains the dataset, along with metadata and helper functions:

| Element | Content |
| --- | --- |
| `d$data` | The dataset, as a `data.frame` |
| `d$version`, `d$last.search` | Version and date of the last search |
| `d$database.doi`, `d$version.doi` | DOIs of the database and of the downloaded version |
| `d$variableDescription()` | Shows the description of all variables |
| `d$openDocumentation()` | Opens the documentation entry of the database |

Databases and shorthands are also listed on the [Metapsy website](https://www.metapsy.org/database).

{{< notice info >}} The `metapsyData` package has its own [documentation page](https://data.metapsy.org/). {{</notice>}}

<br>

#### `metapsyTools`

***

The `metapsyTools` package calculates effect sizes (i.e. Hedges’ _g_ or risk ratios) and runs meta-analyses. It works with Metapsy databases, and with any other dataset in the same format. To install the package, use the following code:

```r
if (!require("pak"))
  install.packages("pak")

pak::pkg_install("metapsy-project/metapsyTools")
```

The package consists of **two modules**, which are used in different contexts.

##### Analysis Module

Use this module to select comparisons, pool effects, and examine the results. Databases downloaded with `metapsyData` can be analyzed "out of the box", because their effect sizes have already been calculated.

The example below runs a meta-analysis of all trials that compared psychotherapy with a control condition in inpatients with depression:

```r
library(metapsyData)
library(metapsyTools)

d <- getData("depression-inpatients", version = "22.2.1")

# 1. Select the relevant comparisons
data <- filterPoolingData(
  d$data,
  comparison == "psy vs ctr",
  time == "post"
)

# 2. Run the meta-analysis
res <- runMetaAnalysis(data, which.run = c("overall", "combined"))
res

# 3. Create a forest plot
plot(res, "combined")

# 4. Run a subgroup analysis by type of control group
subgroupAnalysis(res, condition_arm2)
```

The second step returns the pooled effects (abbreviated):

| | _k_ | _g_ | 95% CI | _I_<sup>2</sup> | 95% prediction interval | NNT |
| --- | --- | --- | --- | --- | --- | --- |
| Overall | 78 | -0.59 | [-0.77; -0.4] | 72.2 | [-1.87; 0.69] | 5.02 |
| Combined | 35 | -0.56 | [-0.83; -0.3] | 76.5 | [-1.91; 0.78] | 5.25 |

Negative values indicate that symptoms were lower in the psychotherapy group. The "overall" model treats all effect sizes as independent, although some studies contribute several. The "combined" model first aggregates the effect sizes within studies, assuming a within-study correlation of _ρ_ = 0.6 by default. The [`runMetaAnalysis`](https://tools.metapsy.org/reference/runmetaanalysis) function also provides other models (e.g. three-level models).

Other useful functions include [`filterPriorityRule`](https://tools.metapsy.org/reference/filterpriorityrule), which selects outcomes based on a priority order, `metaRegression` for meta-regression, and `correctPublicationBias` to correct for potential publication bias.

##### Preparation Module

Use this module to turn an extraction sheet into a dataset that can be analyzed, for example each time a database is updated. It checks whether the data follow the [Metapsy data standard](/data-preparation/format/), and calculates the effect sizes of all comparisons:

```r
library(metapsyTools)

# Example dataset included in the package
data("depressionPsyCtr")

data <- depressionPsyCtr |>
  checkDataFormat() |>      # Are all required variables included?
  checkConflicts() |>       # Is each comparison uniquely identified?
  calculateEffectSizes()    # Add effect sizes (.g, .log_rr, ...)
```

The resulting dataset can be used directly in the analysis module.

{{< notice info >}} The `metapsyTools` package has its own [documentation page](https://tools.metapsy.org/), including a detailed ["Get Started"](https://tools.metapsy.org/articles/web/get-started) guide. {{</notice>}}

<br>

#### Data Validator

***

The preparation module is also available as a web application, the [Metapsy data validator](https://www.metapsy.dev/data-validator/). It requires no programming. You can upload an existing dataset to check whether it is compatible with the Metapsy data standard (see 1 in the figure below).

The application automatically tests for formatting issues (2), which you can resolve in the graphical user interface (3). It then calculates all effect sizes for the dataset and saves them in the correct format (4). 

Lastly, you can check if a meta-analysis can be run with `metapsyTools` using the formatted data (5), and download the final dataset (6).

![The six steps of the Metapsy data validator, from the upload of a dataset to the download of the final data.](/uploads/validator-2000.webp)
 

<br>