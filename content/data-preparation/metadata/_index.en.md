+++
keywords = ["metadata"]
title = "Metadata"
weight = 2

+++
***

In addition to the data file, each Metapsy database repository contains a `metadata` folder. The files in this folder describe the database, and are used to generate its [documentation entry](/databases/). The items may vary between repositories, but a core selection of files is always included. This page focuses on these core items.

{{< notice tip >}} An example of a metadata repository folder can be found [here](https://github.com/metapsy-project/data-template/tree/master/metadata). {{</notice>}}

<br>

#### Metadata Items

***

The following standard metadata items are always included in the `metadata` repository folder:

* 📄 [**`authors.json`**](https://github.com/metapsy-project/data-template/blob/master/metadata/authors.json): A [`.json`](https://www.json.org/json-en.html) file containing the authors or owners of the database, as well as their [ORCID](https://orcid.org/) research ID. The order of the authors is also used in the preferred citation.
* 📄 [**`last_search.txt`**](https://github.com/metapsy-project/data-template/blob/master/metadata/last_search.txt): A `.txt` file containing the date of the last search update, in the `YYYY-MM-DD` format.
* 📄 [**`number_studies.txt`**](https://github.com/metapsy-project/data-template/blob/master/metadata/number_studies.txt): A `.txt` file containing the number of studies included in the current version of the database.
* 📄 [**`search_flow.json`**](https://github.com/metapsy-project/data-template/blob/master/metadata/search_flow.json): A [`.json`](https://www.json.org/json-en.html) file containing the numbers for the study flowchart. All keys must be specified with a number; if a key does not apply, set the value to `0`. Reasons for full-text exclusion are listed under `"full.text.excluded.reasons"`. They can be adapted freely for each database; the ones in the template are just examples.
* 📄 [**`search_string.txt`**](https://github.com/metapsy-project/data-template/blob/master/metadata/search_string.txt): A `.txt` file with the search string(s) that were used.
* 📄 [**`shorthand.txt`**](https://github.com/metapsy-project/data-template/blob/master/metadata/shorthand.txt): A `.txt` file with the `metapsyData` [shorthand](/databases/#shorthand) of the database.
* 📄 [**`variable_description.json`**](https://github.com/metapsy-project/data-template/blob/master/metadata/variable_description.json): A [`.json`](https://www.json.org/json-en.html) file containing a description of each variable. The key is the variable name, and the value is its description (e.g. the meaning of factor levels).
* 📄 [**`inclusion_criteria.json`**](https://github.com/metapsy-project/data-template/blob/master/metadata/inclusion_criteria.json): A [`.json`](https://www.json.org/json-en.html) file that documents the database inclusion and exclusion criteria using the [PICO](https://archive.fo/Wom0X) schema. The file **must** include the following six domains under these **exact** names: `population`, `intervention`, `comparison`, `outcome`, `study_design`, and `other`. Each domain is an object with an `inclusion` and an `exclusion` array. Multiple criteria can be listed for each domain. If a domain has no inclusion or exclusion criterion, you can use an empty list `[]`.
* 📄 [**`references.json`**](https://github.com/metapsy-project/data-template/blob/master/metadata/references.json): A [`.json`](https://www.json.org/json-en.html) file containing the full references of all included studies. The key is the study name, spelled as in the `study` variable of the dataset, and the value is the reference.
* 📄 [**`registration.txt`**](https://github.com/metapsy-project/data-template/blob/master/metadata/registration.txt): A `.txt` file with the link to the preregistration of the database (e.g. on [OSF](https://osf.io/) or [PROSPERO](https://www.crd.york.ac.uk/prospero/)).

<br>

#### Examples

***

In `variable_description.json`, each variable is described by one key-value pair:

```json
{
  "condition_arm2": "Type of comparator (cau = care as usual, wl = waitlist)",
  "time": "The measurement point at which the outcome was obtained (e.g. post)"
}
```

In `inclusion_criteria.json`, each domain contains two lists:

```json
{
  "population": {
    "inclusion": ["Adults aged 18-65 with a diagnosis of major depression"],
    "exclusion": []
  },
  "intervention": {
    "inclusion": ["Psychotherapy"],
    "exclusion": []
  }
}
```

The second example is shortened: the complete file must include all six domains.

<br>

#### Files at the Base of the Repository

***

Two additional items are stored at the base of the repository:

* 📄 [**`license`**](https://github.com/metapsy-project/data-template/blob/master/license): A file that contains the license under which the data is shared. This is either the license text itself, or a persistent identifier to the license. By default, all datasets are released under the [Open Data Commons Attribution License (ODC-By) v1.0](https://opendatacommons.org/licenses/by/1-0/). It allows anyone to share and adapt the data, and to create works from them, provided that the original database is attributed.
* 📄 [**`readme.md`**](https://github.com/metapsy-project/data-template/blob/master/readme.md): A [markdown file](https://www.markdownguide.org/getting-started/) in which the topic and contents of the database are briefly summarized. This text is also displayed on [Zenodo](/release/#zenodo). The readme also contains a badge with the database DOI, which is filled in once the database has been [released](/release/).
   
<br></br>