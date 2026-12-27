---
title: Data Preparation
date: 2018-12-29T11:02:05.000+06:00
icon: ti-layout-grid4
description: Format data and check metadata
type: docs
weight: "3"

---
***

<img src="/uploads/preparation.jpg" alt="" width="100%" style="border-radius: 5px;">

<br>

This section describes how Metapsy databases are prepared before their release. It is mainly intended for teams who develop or maintain a database. The process has three steps:

1. [Format the data](/data-preparation/format/) according to the Metapsy data standard.
2. [Add the metadata](/data-preparation/metadata/) that describe the database.
3. [Upload all files](/data-preparation/upload/) to a GitHub repository.

<br>

#### Overview

***

Before release, all data are converted into a [standardized format](/data-preparation/format/). This ensures that they are compatible with the other components of the Metapsy infrastructure.

Each released database has its own [GitHub](https://github.com/) repository, hosted by the [`metapsy-project`](https://github.com/metapsy-project) organization account. Repository names start with `data-`, followed by the [shorthand](/databases/#shorthand) of the database (e.g. `data-depression-psyctr`).

All repositories follow the same folder structure. They include a [metadata](/data-preparation/metadata/) folder with additional information on the dataset (e.g. the search date, the number of studies, or a description of the variables).

After a new database version has been uploaded to GitHub, data validators check whether it conforms to the standard required by other components of the Metapsy infrastructure (e.g. `metapsyData` and `metapsyTools`).

Finalized repositories are then officially [released](/release/) via the Zenodo integration in GitHub.

<br></br>