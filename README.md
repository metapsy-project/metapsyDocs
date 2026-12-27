# Repository of the Metapsy documentation website

This is the code repository of the [docs.metapsy.org](https://luxury-syrniki-6a53eb.netlify.app/) documentation website. 📄

To check if new releases have been built correctly by [Netlify](https://www.netlify.com/), click on the badge below:

[![Netlify Status](https://api.netlify.com/api/v1/badges/9f38bde6-99f8-4fe5-8dac-af7b89e4372e/deploy-status)](https://app.netlify.com/projects/metapsydocs/deploys)

## 🔄 Updating the Documentation Database

The Metapsy Documentation webpage uses a **static snapshot of all the Metapsy metadata released to Zenodo**, which is saved to a JSON library (`/data/zenodo.json`).
This snapshot does not update automatically. Instead, we can refresh it manually whenever there are new releases.

### How it works

1. The GitHub Action **“Refresh Documentation Database”** downloads the latest version of the documentation database.
2. It saves this into `static/data/zenodo.json`.
3. If the file has changed, the Action **creates a commit on `master`** with the updated data.
4. That commit triggers a new **Netlify build**, so the website updates automatically.
5. If there are **no changes** in the database, nothing happens (no commit, no build).

### How to trigger a refresh

1. Go to the **Actions** tab in GitHub.
2. Select **“Refresh Documentation Database”**.
3. Click **“Run workflow”** (make sure the branch is `master`).
4. Wait \~1 minute for the workflow to finish.

   * ✅ If the database changed → a commit appears in `master` called
     `chore: refresh documentation database snapshot`.
   * ℹ️ If nothing changed → no commit is made.

## 🖌️ Using the Netlify CMS

The Metapsy documentation site is built using [Hugo](https://gohugo.io/). We have created a **Content Management System (CMS)** for the website, which is provided on [docs.metapsy.org/admin](https://docs.metapsy.org/admin). If you want to have access to the backend, please approach [@cyplessen](www.github.com/cyplessen), [@clara-miguel](www.github.com/clara-miguel), or [@MathiasHarrer](www.github.com/MathiasHarrer).


The forestry CMS provides you with a **code-free, visual text editor**. Using the CMS, you can change existing content, add new pages and entries, and upload media files.  After clicking on **save**, set the status to **ready**, and then click on **publish now**. Your changes are then **automatically deployed to this [Github repository](www.github.com/metapsy-project/metapsyDocs)**, and then released to the website shortly after.

### Database entries

Each database lives in `content/databases/<slug>/_index.en.md`. Set `database_doi` in the front matter to the Zenodo concept DOI shared by all versions. Make sure the snapshot contains that DOI before publishing. The summary, metadata, citation fields, and downloads all use it. `affiliations` is shown in the Metadata section, and `tool_url` adds the "Analyze online" button.

Use the [ADHD entry](content/databases/adhd-psyctr/_index.en.md) as a template. Update the title, URL, prose, references, and citation for the new database. Keep the standard section headings so links to variables, studies, metadata, citations, and downloads continue to work. Include optional sections such as inclusion criteria and the flowchart only when the corresponding data is available.

### Pre-Defined Elements

Besides the visual editing functionality, there are also several **elements** that you can add to the documentation page via **shortcodes**. Here is an overview of the most important ones:


#### Zenodo DOI Badge 🛡️

Simply provide the "overall" (not version-specific) DOI created for the dataset or package. The badge will also automatically contain a link to the Zenodo repository.

```
{{< zenodo-badge doi="<INSERT DOI>" >}}
```

#### Zenodo GitHub Release Link 😺

Simply provide the "overall" (not version-specific) DOI created for the dataset or package.
The link text to be displayed can be specified in `text`.

```
{{< zenodo-github-release doi="<INSERT DOI>" text="link" >}}
```

#### Zenodo Last Update Date 📅

Simply provide the "overall" (not version-specific) DOI created for the dataset or package.

```
{{< zenodo-last-updated doi="<INSERT DOI>" >}}
```

#### Zenodo Last Search Date 🔍

Simply provide the "overall" (not version-specific) DOI created for the dataset or package.

```
{{< zenodo-last-search doi="<INSERT DOI>" >}}
```

#### Zenodo Latest Version 🔢

Simply provide the "overall" (not version-specific) DOI created for the dataset or package.

```
{{< zenodo-version doi="<INSERT DOI>" >}}
```

#### Zenodo "Browse All Versions" Block 🔢

Simply provide the "overall" (not version-specific) DOI created for the dataset or package.

```
{{< zenodo-all-versions doi="<INSERT DOI>" >}}
```

#### Zenodo Database Authors ✍🏽

Simply provide the "overall" (not version-specific) DOI created for the dataset or package.

```
{{< zenodo-authors doi="<INSERT DOI>" >}}
```

#### Zenodo Variable Description 📓 

Simply provide the "overall" (not version-specific) DOI created for the dataset or package.

```
{{< zenodo-variable-description doi="<INSERT DOI>" >}}
```


#### Note Box 🗒️

```
{{< notice note >}}
This is a simple note.
{{< /notice >}}
```

#### Tip Box 💡

```
{{< notice tip >}}
This is a simple tip.
{{< /notice >}}
```

#### Info Box ℹ️

```
{{< notice info >}}
This is a simple info.
{{< /notice >}}
```

#### Warning Box ⚠️

```
{{< notice warning >}}
This is a simple warning.
{{< /notice >}}
```

#### Tabs 📂

```
{{< tabs >}}

{{< tab "first" >}}
This is first tab
{{< /tab >}}

{{< tab "second" >}}
this is second tab
{{< /tab >}}

{{< tab "third" >}}
this is third tab
{{< /tab >}}

{{</ tabs >}}

```

#### R Code Chunk

To create an R code chunk, start with three [backticks](https://www.wikiwand.com/en/Backtick) and `r`, and end your code example with three backticks.

#### Tables 📈

Colons can be used to align columns.

```
| Tables        |      Are      |  Cool |
| ------------- | :-----------: | ----: |
| col 3 is      | right-aligned | $1600 |
| col 2 is      |   centered    |   $12 |
| zebra stripes |   are neat    |    $1 |
```

There must be at least 3 dashes separating each header cell.
The outer pipes (`|`) are optional, and you don't need to make the
raw Markdown line up prettily. You can also use inline Markdown.

```
| Markdown | Less      | Pretty     |
| -------- | --------- | ---------- |
| _Still_  | `renders` | **nicely** |
| 1        | 2         | 3          |
```

#### YouTube Videos ▶️

Shows a thumbnail, and only loads the YouTube player once it is clicked.

```
{{< youtube-lite id="<VIDEO ID>" title="<VIDEO TITLE>" >}}
```

#### Icons

To keep pages small, the site only includes the [Themify icons](https://themify.me/themify-icons) (`ti-...`) that are actually used. After adding a new one, run `python3 scripts/subset-icons.py` and commit the changed files.

### Page Summaries

The star button in the navigation bar opens a short summary of the current page. The texts are stored in `data/summaries.yaml`, with the path of the page as the key (e.g. `/databases/ocd-psyctr/`). They were written by Claude (AI). Update a summary when the content of its page changes, and add one for each new page. Pages without an entry do not show the button.

### Media Upload

Using the `Media` menu in the CMS, you can upload images, PDFs, files etc. After the upload, files are saved in the `images/uploads` folder. So, if you want to use e.g. `sample.pdf` in a documentation entry, you have to use `images/uploads/sample.pdf` as the URL. 

Large images slow down the website. Please resize images to a width of 2000 pixels or less, and use the WebP format if possible. Browsers may keep an old version for a day if you replace a file under the same name; use a new file name to show changes immediately.

**Please note that all uploads go directly into the Github repo of this website!** So please only upload files that are actually used in the documentation, and make sure that the size is below 50MB.

### Attribution

The website uses the [dot-hugo](https://github.com/themefisher/dot-hugo) theme as basis. 






