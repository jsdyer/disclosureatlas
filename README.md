# Disclosure Atlas

Follow public disclosures through original documents, dated findings and official outcomes. The Atlas covers Canadian access requests, Toronto’s weather station review, the Arar inquiry, Canadian NATO oral histories, the Brown & Williamson tobacco documents, the Panama Papers, the Pentagon Papers and the Assange plea.

[Open Disclosure Atlas](https://coolcode.ca/disclosureatlas/) · [Browse the casefiles](https://coolcode.ca/disclosureatlas/records/) · [Browse the original sources](https://coolcode.ca/disclosureatlas/records/sources/)

<!-- coolcode:guide -->
Search by topic or filter by source type and region. Follow the Arar inquiry from the commission’s findings to Canada’s apology. Compare two drafts of the Toronto weather station response or see what four pages can tell you about keeping old ATIP releases. Each casefile links its conclusions to specific records.
<!-- /coolcode:guide -->

## Coverage and updates

The casefiles illustrate how official inquiries, archival releases, investigative reporting, industry records and court proceedings enter the public record. Each timeline distinguishes event dates from publication and editorial review dates. Individual sources identify their authors or custodians. The Atlas links to original sources or the official request form for a release. Those hosts set their own access and reuse terms.

Editors revise the collection when they verify a new source, correction or outcome. The review date in the footer and edition records that editorial work. A new deployment alone does not move that date. The app does not monitor proceedings or check for new outcomes automatically.

### Previously released records

[Compare the listing with the four-page release](https://coolcode.ca/disclosureatlas/records/atip-retention/#comparison) for [LAC A-2023-02381](https://search.open.canada.ca/ati/record/lac-bac,2023,8,A-2023-02381). LAC’s authorization covers its own records. A record’s retention schedule, the public summary and availability of a processed copy are separate questions. Never calculate a package expiry date from the listing. The published casefile uses the public copy form and page references. Keep private transfer links, scans and correspondence out of the repository.

### Toronto weather station review

[Read the April 2026 timeline](https://coolcode.ca/disclosureatlas/records/toronto-weather-stations/) or [request the 17-page ECCC release](https://open.canada.ca/en/search/ati/reference/eec8160aa14bd95b79d862bbbae62ae6). The [federal register](https://search.open.canada.ca/ati/record/ec,2026,8,A-2026-00028) supplies the completion month, page count and disposition for the same file. The Atlas publishes a summary only. Count pages in PDF order, as the email threads have their own numbering. Read page 14 alongside page 15 for the scope of the review and pages 7 and 13 for the proposed responses. The linked Weather Archive comparison uses daily highs at 6158355 and 6158731 for context. The disclosure contains no new temperature observations or corrections.

[Compare the Toronto drafts](https://coolcode.ca/disclosureatlas/records/toronto-weather-stations/#comparison) on PDF pages 4, 1 and 7. The wording changed. These edits alone cannot establish a change in station operations or adoption of the ideas on page 14.

## Using the Atlas

Choose a case on the home page or search the directory. Keywords match names, document titles, publishers, events and conclusions. The filters work together. Clear filters to restore the full list. A link copied after filtering restores the selection on another visit. Search terms stay in the browser's URL fragment. Following an external document opens its publisher's website.

Choose **Documents** under **Search within** to browse individual citations or **Events** to search the dated timeline entries. The region and source type still refer to the parent case. In these two views each result matches all the words within one source or one event. Leave the search box empty to browse every entry in the chosen view. Press Enter in the search box to move to the count, then follow a match to its location in the casefile. The URL keeps the selected view with the other filters.

Casefiles and the source index are static HTML and can be read without JavaScript. The selected casefile links to other cases with a related evidentiary question. The Panama Papers case leads to the Offshore Records Atlas. The NATO case links to the Canadian federal access-request explorer.

The homepage also links to CoolCode’s [NEXCOL breach field note](https://coolcode.ca/field-notes/canada-federal-cyberattack-nexcol/), where dated federal statements and user-notification guidance are maintained as the investigation develops.

## Expand or customize

Edit `data/edition.json` to add a case, update an outcome or fix a citation. Give the case a stable lowercase slug, a question, region, source type, covered period and summary. Assign each source a short unique ID, original HTTPS URL, publisher and document date or an explicit date-availability note. Reference these IDs from every timeline event, finding, outcome and limit. To cite specific PDF pages, set a positive integer `pageCount` on the source and add a `pages` array of one-based PDF page numbers on each applicable entry. The build checks the references against that source’s length. Add related case slugs. Optional related-tool entries need a title, URL and reason to follow the link. Choose the home page example with the `featured` case slug, summary and action text. Update `reviewed` only after reviewing the evidence. Preserve stable casefile paths when revising titles or descriptions.

An optional `comparison` has a `title` and two `sides`. Give each side a title, text, source ID and applicable PDF pages using the same keys as a timeline event. The comparison is searchable with the whole casefile and readable without JavaScript.

Build and test from the repository root using Python 3.12 and Node 24.

```sh
node --test tests/*.test.mjs
python -m unittest discover -s tests -v
python scripts/build.py
python -m pip install -r tests/browser-requirements.txt
python -m playwright install chromium
python tests/browser_smoke.py
python -m http.server 8010 --directory dist
```

An existing system Chromium can be supplied through `CHROMIUM_PATH`. The default build reads only the retained edition and emits the root, casefile directory, source index, individual canonical HTML pages, native sitemap and JSON download in `dist/`. No build dependencies are needed. The native GitHub workflow checks pull requests and pushes to main. A successful main build publishes the site to GitHub Pages at https://coolcode.ca/disclosureatlas/. The source is available at https://github.com/jsdyer/disclosureatlas.

[Download the curated edition](https://coolcode.ca/disclosureatlas/data/edition.json) · [Native sitemap](https://coolcode.ca/disclosureatlas/sitemap.xml)
