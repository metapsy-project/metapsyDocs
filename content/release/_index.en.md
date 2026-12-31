---
title: Data Release
date: 2018-12-29T11:02:05.000+06:00
icon: ti-rocket
description: Publish and version a database
type: docs
weight: "4"

---
***

Once a database has been [uploaded to GitHub](/data-preparation/upload/), it can be officially released. A release creates a permanent, citable version of the database, which remains available even when the database is updated later.

The release process has four steps:

1. Choose the new version number, following the [versioning convention](#versioning).
2. Publish a release from the `master`/`main` branch of the GitHub repository, using the version number as the tag. Briefly describe what has changed in the release notes.
3. Zenodo [archives the release](#zenodo) and issues a DOI.
4. The documentation on this website is [refreshed](#propagation).

![Releases of a Metapsy database on GitHub.](/uploads/releases.webp)

<br>

#### Versioning Convention {#versioning}

***

Annotated releases are published directly on GitHub. Each release receives an ascending version number. The convention used in Metapsy is similar (but not identical) to the [Semantic Versioning 2.0.0](https://semver.org/) standard:

<center>

**`MAJOR.MINOR.PATCH`**

</center>

* The **`MAJOR`** number is used for actual updates of databases (i.e. new searches that lead to new studies being added to the database). It consists of the last two digits of the year in which the update is first released (e.g. `23` for an update released in 2023). If several updates are released in one year, the `MINOR` number is used to differentiate the versions. Later corrections keep the `MAJOR` number, even if they are released in a following year.
* The **`MINOR`** number is used for all changes that affect the data (or metadata) of a database; especially changes that were made while the last study search stayed the same. Examples are additions to the metadata, or changes and corrections in the extracted data. This number always starts with `0` and then goes up.
* The **`PATCH`** number is used for minor fixes, such as typo corrections in the release notes. These changes are "backward-compatible": analyses of the database will still produce identical results. This number also always starts with `0`.

For example, a database update that was first released in 2023 could go through the following versions:

| Version | Change |
| --- | --- |
| `23.0.0` | First release of the update |
| `23.1.0` | Extracted data were corrected, or metadata were added |
| `23.1.1` | Typos were fixed |

{{< notice info >}}
The version number does not show how current the evidence is, because the search may have been conducted before the year of the release. The date of the last search is listed in the "Metadata" section of each [database entry](/databases/).
{{</notice>}}

<br>

#### Zenodo Integration {#zenodo}

***

All GitHub releases are automatically indexed in [Zenodo](https://zenodo.org/), which issues a Digital Object Identifier (DOI) for each release. For each database, there are two types of DOIs:

* **Database DOI**. The Zenodo system refers to this as the "concept identifier". It is an overall DOI for all versions of the database, and always resolves to the latest version. Use it to refer to the database in general.
* **Version DOI**. This DOI refers to one specific version of the database. Use it to report which data you analyzed.

<img loading="lazy" decoding="async" src="/uploads/release-flow.webp" alt="A database is released on GitHub, indexed in Zenodo, and passed on to the other components of the Metapsy infrastructure." width="2000" height="1065" style="border-radius: 5px; border: 3px solid white; margin-top: 30px; margin-bottom: 30px;">

{{< notice info >}}
Zenodo archives the releases and issues the DOIs, but its records are not the version of record. The information, metadata, and license shown in the [database entries](/databases/) on this website always take precedence ([learn more](/databases/#version-of-record)).
{{</notice>}}

<br>

#### After the Release {#propagation}

***

Once a release has been indexed in Zenodo, it is available to the entire research community through [`metapsyData`](https://data.metapsy.org).

The [documentation entries](/databases/) on this website are based on a snapshot of the Zenodo metadata. The maintenance team refreshes this snapshot after new releases. The version, metadata, download links, and preferred citation of the database are then updated. The [Metapsy API](/r-packages/api/) reads the same snapshot every night, and provides new versions from the next day.

New databases also need their own documentation entry, which is created by the maintenance team. The process uses the [Zenodo REST API](https://developers.zenodo.org/).

<br></br>