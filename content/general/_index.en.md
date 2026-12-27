---
title: General Information
date: '2018-12-29T11:02:05.000+06:00'
icon: ti-info-alt
description: Project overview and contributors
type: docs
weight: 1
keywords:
- about
- information
- general

---
***

<img src="/uploads/magnify.jpg" alt="" width="100%" style="border-radius: 5px;">

<br>

#### About Metapsy

***

Metapsy is a research project led by Vrije Universiteit Amsterdam (Prof. [Pim Cuijpers](https://www.pimcuijpers.com/blog/)). The goal of Metapsy is to provide **access to meta-analytic databases of clinical trials** on the effects of psychological interventions (e.g. psychotherapy, preventive interventions, psychoeducation) on mental disorders and mental health problems.

New to Metapsy? The [Getting Started](/general/getting-started/) page helps you find the right tool for your purpose.

A comprehensive summary of the Metapsy infrastructure can be found in [Harrer et al. (2025)](https://research.vu.nl/en/publications/effectiveness-of-psychotherapy-synthesis-of-a-meta-analytic-resea).

<br>

#### A Unified Framework of Meta-Analytic Databases

***

Metapsy aims to provide a unified framework for meta-analytic data across different indications and settings. All Metapsy databases:

* are created by university-based research teams using state-of-the-art methodology;
* are updated regularly (the date of the last search is listed in the "Metadata" section of each [database entry](/databases/));
* are formatted using an [identical and transparent coding scheme](/data-preparation/format/);
* come with [documentation](/databases/) and [metadata](/data-preparation/metadata/), including [versioning](/release/#versioning) and persistent [identifiers](/databases/#digital-object-identifier) (DOIs), in line with the [FAIR principles](https://www.go-fair.org/fair-principles/);
* are made [publicly available](/release/) via GitHub and Zenodo, and can be loaded directly into R using the [`metapsyData`](https://data.metapsy.org) package;
* can be analyzed with state-of-the-art meta-analytic methods, using either the [`metapsyTools`](https://tools.metapsy.org) R package or the [online meta-analysis tool](/meta-analysis-tool/).

<br>

The project aims to make meta-analytic psychotherapy research more transparent, flexible, and accessible. We want to help the field move from single, isolated meta-analyses toward a collection of **meta-analytic research domains (MARDs)** that benefits both research and practice.

<br>

#### Introducing Meta-Analytic Research Domains {#mard}

***

<img loading="lazy" decoding="async" class="docs-diagram" src="/uploads/mard2.webp" width="2000" height="1029" alt="The MARD framework combines comprehensive, up-to-date evidence with transparent, reusable research methods.">

Metapsy aims to serve as a centralized hub for **meta-analytic research domains** (MARDs; <a href="https://docs.metapsy.org/uploads/ebmental-2022-300509.pdf" target="_blank">Cuijpers, Miguel, Papola, Harrer & Karyotaki, 2022</a>).

> MARDs are living systematic reviews of an entire research domain. In contrast to conventional systematic reviews and meta-analyses, MARDs do not focus on one specific population, intervention, comparison, or outcome (PICO), but on an entire research field that is too broad to be covered by one meta-analysis.

So many randomized controlled trials and meta-analyses are published each year that it is increasingly difficult to keep track of the evidence and draw actionable conclusions from it. MARDs aggregate at a higher level: they provide all relevant evidence in a research field in a consistent, transparent, and reusable way.

Like [living systematic reviews](https://www.jclinepi.com/article/S0895-4356(17)30636-4/fulltext), MARDs are updated regularly and therefore provide up-to-date evidence. However, their scope is much larger than what can be covered in one "living" meta-analysis or systematic review.

Like [umbrella reviews](https://ebmh.bmj.com/content/21/3/95), MARDs can cover a whole research field. Umbrella reviews, however, lag behind the primary evidence because they depend on published reviews. MARDs include the trials directly, extract them using transparent and consistent standards, and can be reused or repurposed by the entire research community. Other advantages of MARDs include:

* 🗑️ **Reduction of research waste**. In the biomedical field, a large amount of redundant, misleading, and biased research is produced ([MacLeod et al., 2014](https://www.thelancet.com/pdfs/journals/lancet/PIIS0140-6736(13)62329-6.pdf)). This is also the case in psychotherapy research ([Cristea & Naudet, 2019](https://www.sciencedirect.com/science/article/abs/pii/S0005796719301652)). By centralizing all available evidence, unnecessary work can be avoided. Transparent and consistent standards can lead to more trustworthy findings.
* 🗺️ **Evidence Mapping.** MARDs provide an overview of limitations and gaps in knowledge and make it possible to see emerging trends in the field.
* 🔎 **Meta-Research ("Research on Research")**. MARDs make it possible to examine the methods and research practices of an entire field, and how they have changed over time.
* 🤝 **Stakeholders outside the scientific community**. MARDs can enable just-in-time evidence generation for specific research questions. Treatment guideline developers or clinicians, for example, can use this to get an overview of the current evidence.
* 🔓 **Open Science**. MARDs provide data in a transparent, accessible, and interoperable way. This allows other researchers to reuse or repurpose the information.

<br>

<div style="display: flex; gap: 32px; flex-wrap: wrap; justify-content: center; align-items: flex-start; margin-bottom: 32px;">
  <div style="flex: 1 1 340px; min-width: 0; max-width: 560px;">
    {{< youtube-lite id="v0ENafczccM" title="The Metapsy infrastructure" >}}
    <div style="margin-top: 0.5em; font-style: italic; color: var(--text-color);">
      A video introducing the Metapsy infrastructure (2025).
    </div>
  </div>
  <div style="flex: 1 1 340px; min-width: 0; max-width: 560px;">
    {{< youtube-lite id="y3AosOKX-Q4" title="Meta-analytic research domains" >}}
    <div style="margin-top: 0.5em; font-style: italic; color: var(--text-color);">
      A presentation introducing the concept of meta-analytic research domains (2022).
    </div>
  </div>
</div>
