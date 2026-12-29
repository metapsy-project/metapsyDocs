---
title: Databases
date: 2018-12-29T11:02:05.000+06:00
icon: ti-harddrives
description: Find studies, datasets and references
type: docs
weight: "2"
---
<img src="/uploads/library.jpg" width="100%" alt="">

This section documents all publicly released Metapsy databases. Each entry describes the scope of the database, its variables, the included studies, and how to cite and download it.

{{< database-overview >}}

{{< database-release-notice >}}

## Naming Conventions

- - -

By default, entries are ordered alphabetically by indication. Where applicable, the comparison or population is listed next to the indication (e.g. "Psychotherapy vs. Control").

<br>

## Repository

- - -

Each released database has its own [GitHub repository](https://github.com/metapsy-project), which stores the latest and all previous versions. The repository also contains a `metadata` folder with [additional information](/data-preparation/metadata/) on each release.

<br>

## Digital Object Identifier

- - -

Each released database is automatically indexed in [Zenodo](https://www.zenodo.org) and receives a [Digital Object Identifier](https://en.wikipedia.org/wiki/Digital_object_identifier) (DOI). The "Database DOI" in each entry always resolves to the latest version.

Previous versions are available in the "Download" section of each entry. Every version also has its own DOI. If you analyze a database, we recommend that you report the exact version you used, so that others can reproduce your results. The [Data Release](/release/#zenodo) page explains both types of DOI.

<br>

## Version of Record {#version-of-record}

- - -

For all Metapsy databases, the information, metadata, and license shown on [docs.metapsy.org](https://docs.metapsy.org) always constitute the version of record. Please consult the database entries on this website instead of the information on other platforms, such as [Zenodo](https://zenodo.org). The records there may differ, for example in the license or the description of a database.

<br>

## Shorthand

- - -

Each database has a unique shorthand, which is listed in the "Metadata" section of its entry. The shorthand usually combines the indication and the comparison: `depression-psyctr`, for example, contains depression trials comparing psychotherapy (`psy`) with control conditions (`ctr`).

You need the shorthand to retrieve a database with [`metapsyData`](/r-packages/r-packages/#metapsydata) or the [Metapsy API](/r-packages/api/).


<br></br>