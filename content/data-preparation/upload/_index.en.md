+++
keywords = ["pull", "github", "upload"]
title = "Upload"
weight = 3

+++
***

Once the data and metadata have been prepared according to the Metapsy data standard, all files are collected in a GitHub repository. The easiest way to start is to copy the [template repository](https://github.com/metapsy-project/data-template) and replace its files.

<br>

#### Folder Structure

***

Each repository has the following structure:

<br>

* 💾 **`data.csv`**
* 📄 **`license`**
* 📄 **`readme.md`**
* 📁 **`metadata`**
  * 📄 **`authors.json`**
  * 📄 **`inclusion_criteria.json`**
  * 📄 **`last_search.txt`**
  * 📄 **`number_studies.txt`**
  * 📄 **`references.json`**
  * 📄 **`registration.txt`**
  * 📄 **`search_flow.json`**
  * 📄 **`search_string.txt`**
  * 📄 **`shorthand.txt`**
  * 📄 **`variable_description.json`**

<br>

The files are described in the sections on the [data format](/data-preparation/format/) and [metadata](/data-preparation/metadata/).

<br>

#### Repository

***

All database repositories are hosted by the [`metapsy-project`](https://github.com/metapsy-project) organization account. The repository name consists of `data-`, followed by the [shorthand](/databases/#shorthand) of the database (e.g. `data-depression-psyctr`).

The "About" section of the repository page contains a brief description of the database and a link to its [documentation entry](/databases/).

<br>

<img src="/uploads/gh-info.png" alt="About section of a Metapsy database repository on GitHub." width="300px" style="border-radius:5px">

<br>

#### Checklist

***

Please check the following points before the database is released:

* The dataset is saved as `data.csv`, with semicolons as separators and commas as decimal marks.
* The dataset passes the checks of the [data validator](/r-packages/r-packages/#data-validator), and effect sizes have been calculated.
* `variable_description.json` describes all variables in the dataset. The names are spelled exactly as in `data.csv`.
* `number_studies.txt` and `last_search.txt` match the current version of the data.
* `shorthand.txt` matches the name of the repository (without `data-`).
* `readme.md` describes the current version of the database.

Once the repository is complete, the database can be officially [released](/release/).

<br></br>