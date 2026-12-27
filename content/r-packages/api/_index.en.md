+++
keywords = ["api", "json", "rest"]
title = "Metapsy API"
weight = 2

+++
***

Databases that have been [released on GitHub/Zenodo](/release/) can be retrieved as [JSON](https://www.json.org/json-en.html) using the Metapsy REST Application Programming Interface (API). The API is useful if you want to access the data from a programming language other than R, or integrate them into your own application. In R, we recommend the [`metapsyData`](/r-packages/r-packages/#metapsydata) package instead.

No authentication is required.

<br>

#### Requests

***

The API is available at `http://api.metapsy.org/v1/`. Two [GET requests](https://restfulapi.net/http-methods/#get) are defined:

| Request | Parameters | Returns |
| --- | --- | --- |
| `list_data` | None | The shorthand and documentation URL of all available databases |
| `get_data` | `shorthand`, `version` | The data and metadata of one database |

The `get_data` request uses the following parameters:

* `shorthand`: The [shorthand](/databases/#shorthand) of the database (e.g. `ocd-psyctr`).
* `version`: The [version](/release/#versioning) of the database (e.g. `24.0.1`). Use `latest` to retrieve the most recent version.

{{< notice warning >}}
Please restrict your requests to one per minute, if possible. If you need a database repeatedly, save the response locally instead of requesting it again.
{{</notice>}}

<br>

#### Example

***

The following request retrieves version 24.0.1 of the [obsessive-compulsive disorder](/databases/ocd-psyctr/) database:

```text
http://api.metapsy.org/v1/get_data?shorthand=ocd-psyctr&version=24.0.1
```

The response consists of two parts. `data` contains one object for each row of the dataset, and `metadata` describes the database (abbreviated):

```json
{
  "data": [
    {
      "study": "Alcolado,2016",
      "condition_arm1": "ct",
      "condition_arm2": "wl"
    }
  ],
  "metadata": {
    "version": ["24.0.1"],
    "last.search": ["2023-01-01"],
    "database.doi": ["10.5281/zenodo.10471942"],
    "version.doi": ["10.5281/zenodo.10472011"]
  }
}
```

In Python, for example, the data can be loaded like this:

```python
import requests
import pandas as pd

response = requests.get(
    "http://api.metapsy.org/v1/get_data",
    params={"shorthand": "ocd-psyctr", "version": "24.0.1"},
    timeout=60,
)
response.raise_for_status()

data = pd.DataFrame(response.json()["data"])
```

<br>

#### Further Information

***

* 📄 [Overview and request builder](https://metapsy.org/api.html#api-docs)
* 📄 [API documentation](http://api.metapsy.org/v1/__docs__/) ([OpenAPI](https://swagger.io/specification/) format)

<br></br>
