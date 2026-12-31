+++
keywords = ["api", "json", "rest"]
title = "Metapsy API"
weight = 2

+++
***

Databases that have been [released on GitHub/Zenodo](/release/) can be retrieved as [JSON](https://www.json.org/json-en.html) or CSV using the Metapsy REST Application Programming Interface (API). The API is useful if you want to access the data from a programming language other than R, or integrate them into your own application. In R, we recommend the [`metapsyData`](/r-packages/r-packages/#metapsydata) package instead.

No authentication is required.

<br>

#### Requests

***

The API is available at `https://api.metapsy.dev/v2/`. Two [GET requests](https://restfulapi.net/http-methods/#get) are defined:

| Request | Returns |
| --- | --- |
| `list_data` | All available databases, with the metadata of their latest version and a list of all versions |
| `get_data` | The data and metadata of one database |

The `get_data` request uses the following parameters. Only `shorthand` is required:

* `shorthand`: The [shorthand](/databases/#shorthand) of the database (e.g. `ocd-psyctr`).
* `version`: The [version](/release/#versioning) of the database (e.g. `24.0.1`). If it is left out, the latest version is returned.
* `columns`: The names of the columns to return, separated by commas. If it is left out, all columns are returned.
* `format`: `json` (default) or `csv`.

All columns of the database can also be used as parameters, to return only rows with a certain value (e.g. `condition_arm1=cbt`). To allow several values, repeat the parameter.

{{< notice warning >}}
For reproducible analyses, always specify the `version`. If you need a database repeatedly, save the response locally instead of requesting it again.
{{</notice>}}

<br>

#### Example

***

The following request retrieves all comparisons of cognitive behavioral therapy in version 24.0.1 of the [obsessive-compulsive disorder](/databases/ocd-psyctr/) database, limited to four columns:

```text
https://api.metapsy.dev/v2/get_data?shorthand=ocd-psyctr&version=24.0.1&condition_arm1=cbt&columns=study,condition_arm2,.g,.g_se
```

The response consists of two parts. `metadata` describes the database, and `data` contains one object for each row of the dataset (abbreviated):

```json
{
  "metadata": {
    "shorthand": "ocd-psyctr",
    "version": "24.0.1",
    "last_search": "2023-01-01",
    "studies": 47,
    "database_doi": "10.5281/zenodo.10471942",
    "version_doi": "10.5281/zenodo.10472011",
    "license": "ODC-By-1.0",
    "rows": 46,
    "rows_total": 90
  },
  "data": [
    {
      "study": "Anderson,2007",
      "condition_arm2": "wl",
      ".g": 0.73225918698949,
      ".g_se": 0.360138975632893
    }
  ]
}
```

Each row is an effect size, so one study can appear in several rows. Missing values are `null`. Columns that contain only numbers are returned as numbers, all others as text.

In Python, for example, the data can be loaded like this:

```python
import pandas as pd
import requests

response = requests.get(
    "https://api.metapsy.dev/v2/get_data",
    params={"shorthand": "ocd-psyctr", "version": "24.0.1"},
    timeout=60,
)
response.raise_for_status()

data = pd.DataFrame(response.json()["data"])
```

If a request cannot be answered, the response contains an `error` that explains why and, where possible, the `available` values.

<br>

#### Version 1 {#v1}

***

The first version of the API is available at `https://api.metapsy.dev/v1/`. Its previous address, `http://api.metapsy.org/v1/`, no longer returns data. In existing scripts, replace it with the new address. Version 1 has the same two requests, but only the parameters `shorthand` and `version`. Numbers with a decimal comma are returned as text (e.g. `"0,53"`), and missing values are left out. We recommend version 2 for new projects.

<br>

#### Further Information

***

* 📄 [Request builder](https://www.metapsy.org/api)
* 📄 [API description](https://api.metapsy.dev/openapi.json) ([OpenAPI](https://swagger.io/specification/) format)

<br></br>
