---
title: Meta-Analysis Tool
date: 2018-12-28T11:02:05.000+06:00
icon: ti-bar-chart-alt
description: Run a meta-analysis in your browser
type: docs
weight: "6"

---
***

<img src="/uploads/ma-tool.jpg" alt="" width="100%" style="border-radius: 5px;">

The Metapsy meta-analysis tool lets you analyze Metapsy databases in the browser, using state-of-the-art meta-analytic methods and without any programming. Each database has its own version of the tool. An overview is provided on the [Metapsy website](https://www.metapsy.org/database/), and most [database entries](/databases/) link to the tool with an "Analyze online" button.

A typical analysis has four steps:

1. Open the tool for your database and click **Start Analyzing**.
2. [Filter the studies](#data-selection) and click **Update Table**.
3. Click **Run Meta-Analysis** and inspect the [results](#meta-analysis-results).
4. Optionally, change the [settings](#analysis-settings) and [download a report](#report-generator).

<br>

#### Starting Page
***

The starting page displays basic information on the dataset. The number of studies and the [dataset version](/release/#versioning) are shown on the right.

<img loading="lazy" decoding="async" src="/uploads/app-1.webp" alt="Starting page of the PTSD meta-analysis tool, showing the number of studies, the dataset version, and the Start Analyzing button." width="500" height="283" style="pointer-events: none;">
<br>

The additional information section at the bottom contains further links and information on the dataset. It also links to the R script that was used to simplify the data for the tool. Most datasets are simplified slightly to make analyses within the app less complex. Because of this, results can differ from analyses of the full database. All simplification scripts aggregate the effect sizes within studies. This is done using the [`runMetaAnalysis`](https://tools.metapsy.org/reference/runmetaanalysis) function in `metapsyTools`, which by default assumes a constant sampling correlation of _ρ_ = 0.6 (i.e., it is assumed that multiple effect sizes collected in the same study are correlated by _r_ = 0.6). 

{{< notice info >}}
The aggregation is conducted on an arm level. This ensures that multiple treatment arms within the same trial are preserved in the provided data, and that differences can be analyzed in separate subgroup analyses. Please note that this approach may not fully remove effect size dependencies when there are multi-arm trials in the data (e.g., trials that compare two psychological treatments to the same control group). It may be advisable to conduct further sensitivity analyses (e.g. using [`metapsyTools`](/r-packages/r-packages/#metapsytools)) if a strict control for potential unit-of-analysis errors is desired. 
{{</notice>}}

The footer links to the [documentation entry](/databases) of the database and provides a contact address in case the application does not work as intended.

The green "circle arrow" button in the top-right reloads the application. Please note that this removes all previous results. The button is available on all pages of the application. 

<br>

#### Data Selection
***

The data selection pane opens when you click the **Start Analyzing** button. This page shows a table of the provided data, along with the calculated effect sizes (expressed as Hedges' _g_) and their estimated sampling variances.

The right sidebar provides a selection of buttons and sliders that can be used to filter the database as needed. To open a filter, click the "+" sign to the right of the variable. The blue box at the end of the sidebar can be used to exclude specific studies within the database. 

<img loading="lazy" decoding="async" src="/uploads/app-2.webp" alt="Data selection pane with a table of studies and a sidebar with filters." width="250" height="144">
<br>

Once the desired filters have been selected, the **<i class="bi bi-card-list"></i> Update Table** button must be clicked to apply them. The table then only contains the studies that meet the selected criteria. The line at the end of the table shows how many effect sizes can be pooled using the current filters.

{{< notice tip >}}
**Always** click "Update Table" before running the meta-analysis. Otherwise, your filters will not be applied.
{{</notice>}}

The "Download" button in the top-left corner of the table can be used to download the selected dataset as a .csv, Microsoft _Excel_ or PDF file. 

<br>
<img loading="lazy" decoding="async" src="/uploads/app-3.webp" alt="Download button above the data table." width="200" height="162">
<br>

Once all filters have been applied as desired, the <i class="bi-graph-up"></i> **Run Meta-Analysis** button can be clicked to perform a meta-analysis of the selected data. 

<br>

#### Meta-Analysis Results
***

This pane shows the results of the meta-analysis, organized into the following sections.

<br>

##### Main Results

This section displays the pooled treatment effect, its confidence interval and _P_ value. The pooled effect is also expressed as the number needed to treat (NNT) to achieve one additional positive outcome (if the effect is negative, the NNT equals the number needed to harm). The NNT is calculated using the method by Furukawa and Leucht ([2011](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0019070)). A control group event rate of CER=0.19 is assumed. This estimate is based on findings by Cuijpers et al. ([2014](https://doi.org/10.1016/j.jad.2014.02.026); 50% symptom reduction). 

<br>
<img loading="lazy" decoding="async" src="/uploads/app-4.webp" alt="Main results section with the pooled effect, prediction interval, and heterogeneity graph." width="400" height="131">
<br>

The section also provides summary information on the number of included studies/effect sizes, and their sample sizes. On the right side, a graph of the estimated between-study heterogeneity is displayed. Heterogeneity is quantified using the _I_<sup>2</sup> value. Please note that, while _I_<sup>2</sup> is commonly used in meta-analyses, it is not an absolute measure of heterogeneity (Borenstein et al., [2017](https://onlinelibrary.wiley.com/doi/full/10.1002/jrsm.1230)), and its value depends on the size of the included studies. 

It is therefore also important to inspect the 95% prediction interval, which is provided on the left side. It shows the range of effect sizes to be expected in future studies, given the current evidence. Prediction intervals directly reflect the between-study heterogeneity variance τ<sup>2</sup>, but are much easier to interpret than the latter (Inthout et al., [2016](https://bmjopen.bmj.com/content/6/7/e010247.abstract)). If the 95% prediction interval does not contain zero, the treatment effect is likely to be robust across the settings and contexts included in the meta-analysis.

<br>

##### Plots

By default, two plots are generated to provide a summary of the results: a forest plot, and a drapery plot. All forest plots are sorted by effect size, which can help spot specific studies with very extreme effects. The plot provides the effect size for each study, as well as the weight assigned to it. At the bottom, the summary effect size is displayed along with the prediction interval.

<br>
<img loading="lazy" decoding="async" src="/uploads/app-5.webp" alt="Forest plot and drapery plot." width="400" height="166">
<br>

Drapery plots (Rücker & Schwarzer, [2020](https://onlinelibrary.wiley.com/doi/full/10.1002/jrsm.1410)) are a less commonly used but highly helpful method to visualize a pooled effect. These plots show how the prediction and confidence intervals change for different significance thresholds. The shaded blue area in the plot displays the prediction region for a future study, while the solid blue line gives the _P_-value function of the pooled effect (see e.g. Amrhein & Greenland, [2022](https://journals.sagepub.com/doi/10.1177/02683962221105904)).

<br>

##### Outliers

The "outliers" section displays a recalculated pooled effect when potential outliers are removed. This can be seen as a sensitivity analysis when studies with very extreme effects are excluded. Typically, removing outliers will lead to a pooled effect estimate that is less heterogeneous. 

Outliers are identified as studies for which the 95% confidence interval lies outside the confidence interval of the pooled effect (Harrer et al., 2021, chap. [5.4.1](https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/heterogeneity.html#basic-outlier)). This “brute force” algorithm is easy to compute and therefore used within the application to enhance the speed. More sophisticated outlier and influence diagnostics are usually preferable, and can be conducted with the `metapsyTools` package (see [`influence`](https://tools.metapsy.org/reference/runmetaanalysis#:~:text=without%20influential%20cases) model). 

<br>
<img loading="lazy" decoding="async" src="/uploads/app-6.webp" alt="Outliers section with the recalculated effect and a Baujat plot." width="300" height="279">
<br>

The right side of the section displays a Baujat plot, which visualizes studies' overall heterogeneity contribution against their influence on the overall result. This plot is based on a full influence analysis based on the "leave-one-out method" (Viechtbauer & Cheung, [2010](https://onlinelibrary.wiley.com/doi/full/10.1002/jrsm.11)). Studies in the right and top-right corners may be potential outliers or influential cases. Using the ["exclude studies" filter](/meta-analysis-tool/#data-selection) in the study selection pane, it is possible to run a meta-analysis in which these studies are excluded specifically. 

<br>

##### Publication Bias

The publication bias section displays the results of two methods: Egger's ([1997](https://www.bmj.com/content/315/7109/629.full)) regression test and _P_-curve (Simonsohn, Nelson & Simmons, [2014](https://psycnet.apa.org/record/2013-25331-001)).

Egger's regression test is shown on the left side. This method tests for asymmetry of the funnel plot, which is displayed on top. The funnel plot has been contour-enhanced by providing shaded blue areas for different significance regions: if statistical significance (i.e., _P_ values below 0.05) serves as a selection mechanism concerning which studies are published, we would expect an excess of effects in the regions shaded in dark blue, but fewer studies in the white part of the plot, in which effects are not significant. Overall, a "lop-sided" (asymmetric) distribution of effects along the funnel indicates small-study effects (i.e., an excess of small studies with high effects) that _can_ be indicative of publication bias (but does not have to). 

<br>
<img loading="lazy" decoding="async" src="/uploads/app-7.webp" alt="Publication bias section with a funnel plot and a P-curve." width="350" height="258">
<br>

If Egger's test of the intercept is significant, the funnel plot displays substantial asymmetry, and effects might be exaggerated due to publication bias. It is important to note that the power of this test depends heavily on the number of included studies. When there are few studies (say, below 10), a non-significant result should be interpreted cautiously. Overall, a non-significant finding of Egger's test does not automatically indicate that no publication bias is present. 

The right side of the section shows a _P_-curve. If there is a true effect and no selective publication, we would expect this curve to be right-skewed, with many highly significant findings, and fewer _P_ values just below the significance threshold (between 0.03 and 0.05). The _P_-curve method employs tests of flatness and right-skewness, which can be used to gauge if evidential value is present or absent. Please note that these two indicators are independent: it is also possible for _P_-curve to indicate that evidential value is neither present nor absent (for example because the analysis does not have sufficient power). More guidance on this method is provided in Harrer et al., 2021, [chapter 9.2.2](https://bookdown.org/MathiasHarrer/Doing_Meta_Analysis_in_R/pub-bias.html#p-curve). 

<br>

##### Risk of Bias

This section displays a summary plot of the risk of bias judgments for all included studies. It also gives the number and percentage of studies with an overall low risk of bias, and high risk of bias. Please note that the type of risk of bias rating applied in each database varies, as does the version of the RoB tool (version 1 or 2). Further details are provided in the [documentation entry](/databases) of each database. 

<br>
<img loading="lazy" decoding="async" src="/uploads/app-8.webp" alt="Risk of bias summary plot." width="400" height="137">
<br>

<br>

##### Moderator Analysis

This section gives the results of moderator and subgroup analyses conducted as part of the meta-analysis. The "meta-regression" table displays the results of continuous moderators (e.g., publication year), while the "subgroup analysis" table is reserved for categorical moderators. In each table, _P_ values are given on the right for the overall test of moderation. For the subgroup analyses, an additional _P_ value is provided for the subgroup-specific effect estimate. Significant effects are shaded in light green. The "k" column shows the number of effect sizes in each subgroup, and teal-colored bars indicate the size of each subgroup. The "g" column shows the subgroup-conditional effect estimate, expressed as Hedges' _g_. Here, blue bars indicate the size of the pooled effect. The size of this bar is determined with reference to all estimates within the table. 

By default, meta-regressions and subgroup analyses are presented for all variables included in the "Analyzed Moderators" field on top of the pane. Additional variables can be added by adjusting the selector, and then clicking on <i class="bi-graph-up"></i> **Re-run Meta-Analysis**.

<br>

##### Analysis Settings

In this section on top of the results pane, it is possible to change the settings of the analysis. First, it is possible to change the estimator of the between-study heterogeneity variance τ<sup>2</sup>. Many different estimators are available, and which of them shows the best performance in specific settings is an ongoing research question (Langan et al., [2019](https://onlinelibrary.wiley.com/doi/full/10.1002/jrsm.1316)).

In most applications, the restricted maximum likelihood (REML) estimator is used by default. This is also the default estimator used in common meta-analysis packages, such as `metafor` or `meta`. For some applications, this default setting is changed to another estimator (e.g., the Paule-Mandel estimator) to reflect the specific type of data included in a database. It is also possible to run a common/fixed-effect model instead, in which τ<sup>2</sup> is fixed to zero.

By default, the Knapp-Hartung adjustment is applied for random-effects meta-analyses (see e.g. Hartung & Knapp, [2001](https://onlinelibrary.wiley.com/doi/abs/10.1002/sim.1009)). This correction does not apply to common/fixed-effect models. There can be rare cases when this correction leads to anticonservative results (Jackson et al., [2017](https://onlinelibrary.wiley.com/doi/full/10.1002/sim.7411)), so it can be helpful to re-run the model without the correction to check for this. To do this, uncheck the "Use Knapp-Hartung-Adjustments" checkbox, and then click <i class="bi-graph-up"></i> **Re-run Meta-Analysis**. You also need to click this button after selecting another τ<sup>2</sup> estimator.

<br>

##### Report Generator

Most applications provide a reproducible report generator. The generator can be started by clicking on the **<i class="bi-file-earmark-text"></i> Create Report** button. The current state of the application is then compiled as a LaTeX file, and a PDF is downloaded.

Each generated report is provided with a distinct tracking ID, and the data used for the analyses is attached to it. All filters are documented, enabling others to verify and reproduce the analyses. The appendix of the report shows the references from all the used studies, along with a detailed overview of the R and package versions employed for the meta-analysis.

<br>
<div class="container-fluid">
<div class="row">
    <div class="col-lg-4">
        <img loading="lazy" decoding="async" src="/uploads/rep-1.webp" alt="First example page of a generated report." width="200" height="258">
    </div>
    <div class="col-lg-4">
        <img loading="lazy" decoding="async" src="/uploads/rep-2.webp" alt="Second example page of a generated report." width="200" height="259">
    </div>
    <div class="col-lg-4">
        <img loading="lazy" decoding="async" src="/uploads/rep-3.webp" alt="Third example page of a generated report." width="200" height="258">
    </div>
</div>
</div>

<br>

#### Effect Explorer
***

A special meta-analysis application is the **[Metapsy effect explorer](https://www.metapsy.org/database/explore)**. This application has been developed for a broader audience and therefore provides fewer technical details than the "standard" online meta-analysis tools. The effect explorer shows the pooled response rates and relative "risk" of response of psychotherapies for eight mental disorders (Depression, Borderline Personality Disorder, Generalized Anxiety Disorder, Obsessive Compulsive Disorder, Panic Disorder, Post-Traumatic Stress Disorder, Social Anxiety Disorder, Specific Phobia).

Like the other meta-analysis tools, this application can generate a reproducible report of the results. The report also provides a more detailed technical description of the results and applied methodology. The underlying [meta-dataset](/databases/total-response/) has been versioned and released on [Zenodo](https://zenodo.org/records/8408318).



<br>

#### Technical Stack
***

The online meta-analysis tools are hosted on a Linux server maintained by the Metapsy project ([metapsy.dev](https://www.metapsy.dev)). This server runs on Ubuntu 22.04 x64. It uses an installation of R (version 4.2.2), Python (version 3.10.12), shiny-server (Posit, 2023) and [TeX Live](https://tug.org/texlive/). 

<br></br>