---
keywords:
  - format
  - formatting
  - data
  - harmonization
  - standard
  - data
title: Data Format
weight: 1
---
- - -

All released Metapsy databases follow a uniform data formatting standard. This standard applies to the datasets, their [metadata](/data-preparation/metadata/), and the [folder structure](/data-preparation/upload/) of the repositories.

All database objects (datasets, metadata) are provided in a **machine-readable format** (.csv, .json, .txt). This ensures that they work with other Metapsy components (e.g. the [database documentation](/databases/), [`metapsyData`](https://data.metapsy.org/), and the [Metapsy API](/r-packages/api/)), as well as with external software and programming languages.

Collectively, we refer to this set of data formatting and storage rules as the **Metapsy data standard**.

{{< notice tip >}}
An example repository following the Metapsy data standard can be found [here](https://github.com/metapsy-project/data-template).
{{</notice>}}

<br>

#### Overview

- - -

Before the release, larger databases are typically first partitioned into smaller **"scientific use files"** (SUFs) that concentrate on a particular research field (e.g. all depression trials that compared psychotherapy with control groups). These SUFs are always provided as "rectangular", **wide-format** datasets.

This means that each row contains the results of one trial arm comparison (e.g. cognitive-behavioral therapy versus waitlist) for one outcome in one study.

Metapsy databases only contain evidence from randomized controlled trials (RCTs). An RCT with two groups and one relevant outcome contributes one row to the dataset. There are two main reasons why a trial can contribute more than one row:

* **Multi-arm trials**. In a multi-arm trial with $a$ arms, there are $\frac{a!}{2!(a-2)!}$ unique trial arm comparisons. Typically, there is one row for each unique comparison included in the data.
* **Multiple outcomes**. If a trial reported several relevant outcomes, instruments, or measurement points, each of them is stored in a separate row.

Effect sizes from the same trial are not independent of each other. This needs to be considered when the data are pooled (e.g. by aggregating effect sizes within studies).

<br>

#### Example

- - -

The rows below show a fictional trial that compared face-to-face and Internet-based CBT with a waitlist. Because the trial has three arms, there are three unique comparisons, and therefore three rows:

```text
study         condition_arm1   condition_arm2   multi_arm1   multi_arm2
Smith, 2011   cbt              wlc              f2f          wl
Smith, 2011   cbt              wlc              Internet     wl
Smith, 2011   cbt              cbt              f2f          Internet
```

The first two rows have the same `condition_arm1` and `condition_arm2`. Only the `multi_arm1` variable makes it possible to tell them apart. In a dataset that is restricted to comparisons with control groups, the third row would not be included.

<br>

#### Standard Variables

- - -

Several variables are part of the Metapsy data standard. They are required to **uniquely identify** each comparison, and to run meta-analyses later on. For example, [`metapsyTools`](https://tools.metapsy.org) uses them to calculate variance-covariance matrices that approximate the dependence structure in the data.

We differentiate between (I) study design variables, (II) effect size data variables, and (III) `metapsyTools` variables. Databases also include (IV) additional, often database-specific variables.

By default, the [`checkDataFormat`](https://tools.metapsy.org/reference/checkdataformat) function in `metapsyTools` checks if the following columns are included:

| Group | Checked columns |
| --- | --- |
| Study design (text) | `study`, `condition_arm1`, `condition_arm2`, `multi_arm1`, `multi_arm2`, `outcome_type`, `instrument`, `time`, `rating` |
| Study design (numeric) | `time_weeks` |
| Continuous outcomes (numeric) | `mean_arm1`, `mean_arm2`, `sd_arm1`, `sd_arm2`, `n_arm1`, `n_arm2` |
| Dichotomous outcomes (numeric) | `event_arm1`, `event_arm2`, `totaln_arm1`, `totaln_arm2` |

These columns must exist in the dataset, but individual cells can be empty (`NA`) if a value is not available or does not apply.

<br>

**I. Study Design Variables** 📝

- - -

* **`study`**: The study name, formatted as "last name of the first author", "year" (e.g. `"Smith, 2011"`).
* **`condition_arm1`**: Condition in the first trial arm. The condition name is standardized to ensure comparability across trials (e.g. `cbt` for all trial arms that employed cognitive-behavioral psychotherapy).
* **`condition_arm2`**: Condition in the second trial arm. The condition name is standardized to ensure comparability across trials (e.g. `wlc` for all trial arms that employed a waitlist control group).
* **`multi_arm1`**: In multi-arm trials, this variable specifies the type of treatment used in the first arm. It is set to `NA` (missing) when the study was not a multi-arm trial. For example, if a multi-arm trial included two types of CBT, face-to-face and Internet-based, this variable would be set to `f2f` and `Internet`, respectively.
* **`multi_arm2`**: In multi-arm trials, this variable specifies the type of treatment used in the second arm. It is set to `NA` (missing) when the study was not a multi-arm trial. For example, if a multi-arm trial included two types of control groups, waitlist and placebo, this variable would be set to `wl` and `plac`, respectively. Multi-arm trials often compare two or more active treatments (e.g. CBT and problem-solving therapy) with the same control group (e.g. a waitlist). The value of `multi_arm2` is then the same in all rows (e.g. `wl`), but should still be specified.
* **`outcome_type`**: This variable encodes the type of outcome that forms the basis of the comparison, e.g. `response`, `remission` or `deterioration`. This variable is particularly relevant for dichotomous effect size data, because it indicates what the event counts refer to. The `msd` factor level is typically used for outcomes expressed in means and standard deviations.
* **`instrument`**: This variable describes the instrument through which the relevant outcome was measured.
* **`time`**: The measurement point at which the outcome was obtained (e.g. `post` or `follow-up`).
* **`time_weeks`**: The measurement point at which the outcome was obtained, in weeks after randomization (set to `NA` if this information was not available).
* **`rating`**: This variable encodes if the measured outcome was self-reported (`"self-report"`) or clinician-rated (`"clinician"`).
* **`full_ref`**: The full reference of the main or relevant publication.

<br>

**II. Effect Size Data Variables** 📐

- - -

Each Metapsy database also contains variables in which the (raw or pre-calculated) effect size data is stored. In each row, one of the variable groups (a) to (e) is filled in, depending on the type of outcome data reported in the paper. The other groups contain `NA` in that row.

<br>

**(a)** Continuous outcome data

* **`mean_arm1`**: Mean of the outcome in the first arm at the measured time point.
* **`mean_arm2`**: Mean of the outcome in the second arm at the measured time point.
* **`sd_arm1`**: Standard deviation of the outcome in the first arm at the measured time point.
* **`sd_arm2`**: Standard deviation of the outcome in the second arm at the measured time point.
* **`n_arm1`**: Sample size in the first trial arm.
* **`n_arm2`**: Sample size in the second trial arm.

<br>

**(b)** Within-group change data

* **`mean_change_arm1`**: Mean score change between baseline and the measured time point in the first arm.
* **`mean_change_arm2`**: Mean score change between baseline and the measured time point in the second arm.
* **`sd_change_arm1`**: Standard deviation of the mean change in the first arm.
* **`sd_change_arm2`**: Standard deviation of the mean change in the second arm.
* **`n_change_arm1`**: Sample size in the first trial arm.
* **`n_change_arm2`**: Sample size in the second trial arm.

<br>

**(c)** Dichotomous outcome data (response, remission, deterioration, ...)

* **`event_arm1`**: Number of events (responders, remission, deterioration cases) in the first trial arm.
* **`event_arm2`**: Number of events (responders, remission, deterioration cases) in the second trial arm.
* **`totaln_arm1`**: Sample size in the first trial arm.
* **`totaln_arm2`**: Sample size in the second trial arm.

<br>

**(d)** Pre-calculated Hedges' $g$

* **`precalc_g`**: The pre-calculated value of Hedges' $g$ (a standardized mean difference, corrected for small-sample bias; [Hedges, 1981](https://journals.sagepub.com/doi/10.3102/10769986006002107)).
* **`precalc_g_se`**: Standard error of $g$, viz. $\sqrt{V_g}$.

<br>

**(e)** Pre-calculated log-risk ratio

* **`precalc_log_rr`**: The pre-calculated value of the log-risk ratio $\log_{e}\text{RR}$, comparing events in the first arm to events in the second arm.
* **`precalc_log_rr_se`**: The standard error of the log-risk ratio $\log_{e}\text{RR}$, comparing events in the first arm to events in the second arm.

<br>

**III. `metapsyTools` Variables** 📦

- - -

The Metapsy database standard includes nine additional variables that all start with a dot (`.`). These are variables created by the [`calculateEffectSizes`](https://tools.metapsy.org/reference/calculateeffectsizes) function in `metapsyTools`, or the [data validator application](https://tools.metapsy.org/data-validator). They are included so that meta-analysis functions in `metapsyTools` can be applied "out of the box".

* **`.id`**: Unique identifier for a trial arm comparison/row.
* **`.g`**: Calculated effect size (Hedges' $g$).
* **`.g_se`**: Standard error of Hedges' $g$.
* **`.log_rr`**: Calculated effect size ($\log_{e}\text{RR}$).
* **`.log_rr_se`**: Standard error of $\log_{e}\text{RR}$.
* **`.event_arm1`**: Number of events (responders, remission, deterioration cases) in the first trial arm.
* **`.event_arm2`**: Number of events (responders, remission, deterioration cases) in the second trial arm.
* **`.totaln_arm1`**: Total sample size in the first trial arm.
* **`.totaln_arm2`**: Total sample size in the second trial arm.

<br>

**IV. Additional Variables** 🎒

- - -

Metapsy databases also contain additional variables. These store, for example, study characteristics (e.g. country, treatment format, or mean age), risk of bias ratings, and information that is only relevant for a specific indication. All additional variables should be explained in the [variable description](/data-preparation/metadata/). They follow the same formatting rules as all other variables:

* <strong style="color: green;">✓</strong> All variable names are in [`snake_case`](https://en.wikipedia.org/wiki/Snake_case?oldformat=true).
* <strong style="color: green;">✓</strong> Variable names start with a standard letter (`_` is not allowed, `.` is only allowed for `metapsyTools` variables).
* <strong style="color: green;">✓</strong> Variable names do not contain special characters (like ö, @, è, ğ).
* <strong style="color: green;">✓</strong> Semicolons (`;`) are not used; neither as variable names nor as cell content.
* <strong style="color: green;">✓</strong> Character values contain no leading/trailing whitespaces.
* <strong style="color: green;">✓</strong> Missing values are encoded using `NA`.

<br>

##### Data File Type

- - -

{{< notice tip >}}
If you are a contributor to the Metapsy initiative, it is usually sufficient to prepare the data in **MS Excel sheets** as a first step. Members of the maintenance team can help you convert them to .csv files, which is only needed once datasets are [publicly released](/release/). Excel sheets are also sufficient if you want to perform a meta-analysis using [`metapsyTools`](https://tools.metapsy.org/articles/web/get-started#the-analysis-module). An example of an Excel sheet following the Metapsy data format can be downloaded [here](/uploads/example-metapsy-formatted-dataset.xlsx).
{{</notice>}}

Finalized datasets are saved as **comma-separated values** (.csv) files. Importantly, in our case, .csv files *always* use a **semicolon** as a separator (to allow for commas in text fields). Decimals are separated using commas (e.g. `1,02` instead of `1.02`). This is how MS Excel typically exports .csv files with "continental European" regional settings.

Another way to create .csv files in the correct format is to export the dataset from R using the [`write.csv2`](https://stat.ethz.ch/R-manual/R-devel/library/utils/html/write.table.html) function:

```r
# Save a dataset in the Metapsy format
write.csv2(data, "data.csv", row.names = FALSE)

# Import it again
data <- read.csv2("data.csv")
```

The resulting file looks like this:

```text
"study";"condition_arm1";"condition_arm2";"time";"mean_arm1";"mean_arm2"
"Smith, 2011";"cbt";"wlc";"post";8,2;12,5
"Jones, 2015";"pst";"cau";"post";9,7;NA
```

<br>