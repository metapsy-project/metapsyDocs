+++
keywords = []
title = "R Functions"
weight = 3
+++
***

The [`metapsyTools`](/r-packages/r-packages/#metapsytools) package provides two functions that make it easier to use the Metapsy risk of bias tool in large meta-analytic databases. Both functions work with the [RoB extraction sheet template](https://www.metapsy.org/assets/files/rob-template.xlsx).

{{< notice warning >}}
Delete the top rows of the template before you import it into R, so that only the variable names (`study`, `d1_1`, `d1_2`, ...) remain as column names.
{{</notice>}}

<br>

#### `createRobRatings`

***

[`createRobRatings`](https://tools.metapsy.org/reference/createrobratings) generates the domain-specific and overall risk of bias ratings, based on the answers to the signaling questions in the [Metapsy risk of bias tool](/rob/). If you also provide a [Metapsy database](/data-preparation/format/), some signaling questions are [answered automatically](https://www.metapsy.org/rob/handbook/#createrobratings).

The example uses two files that are available for download: a [completed extraction sheet](https://www.metapsy.org/assets/files/rob_data.xlsx) and a [Metapsy database](https://www.metapsy.org/assets/files/data.xlsx).

```r
library(readxl)

rob_data <- read_excel("rob_data.xlsx")
data <- read_excel("data.xlsx")

ratings <- metapsyTools:::createRobRatings(
  rob.data = rob_data,
  database = data      # Optional
)

ratings$rob.data       # Extraction sheet with ratings
ratings$database       # Database with ratings
```

If you prefer not to use R, the [database application](/rob/db-application/) runs the same function in your browser.

<br>

#### `checkRobDiscrepancies`

***

[`checkRobDiscrepancies`](https://tools.metapsy.org/reference/checkrobdiscrepancies) compares the extraction sheets of two independent raters:

```r
rater_1 <- read_excel("rob_rater_1.xlsx")
rater_2 <- read_excel("rob_rater_2.xlsx")

metapsyTools:::checkRobDiscrepancies(rater_1, rater_2)
```

Depending on what is found, the function returns:

* `discrepancies`: the studies and items on which the raters disagree;
* `diff.studies`: studies that are only included in one of the two sheets;
* `kappa`: Cohen's _κ_ as a measure of agreement. It is calculated by comparing "Yes/PY" with all other answers.

Discrepancies can then be discussed and resolved before you generate the final ratings with `createRobRatings`.

<br></br>
