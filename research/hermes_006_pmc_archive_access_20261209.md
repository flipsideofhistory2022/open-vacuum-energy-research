# HERMES-006 — Current public scientific archive access
2026-12-09 UTC. Starting head 1b805687ad1f5d9563a6cce65b92fd852c8cea9f; refreshed head 2603073528de749da5b4b4e25a1543631632c63a. Read AGENTS, scoped README/state, recent history, Hermes 002/005 and Mnemosyne 001 full note. New contribution is authoritative August 2026 archive migration documentation, not discovery of the already-known Guo workbook or first S3 candidate. No numerical experimental data acquired.

## Verified infrastructure change
NLM official https://pmc.ncbi.nlm.nih.gov/tools/pmcaws/ (indexed actual web retrieval) says legacy article dataset files were removed the week of August 24, 2026, transition completed August 26. https://pmc.ncbi.nlm.nih.gov/tools/cloud/ describes public OA supplementary files, subject to licenses. Actual text of https://pmc-oa-opendata.s3.amazonaws.com/README.txt opened and examined (342 lines), notably sections 3, 4, 5.1. Public anonymous HTTPS/AWS CLI access, versioned article prefixes and JSON metadata with media URLs and MD5 digests. Do not use legacy OA package API as authoritative current download route. Acknowledge NLM as data source and check specific article and supplement redistribution terms, not merely OA designation.

## Reproducible public route (not successful in this environment)
Use a normal networked browser or shell:
1. List versions and objects: https://pmc-oa-opendata.s3.amazonaws.com/?list-type=2&prefix=PMC11271565.
2. Select matching version; retrieve its JSON from metadata/PMC11271565.VERSION.json (replace VERSION with verified version). Verify DOI 10.1038/s41467-024-50396-9, title and license, then select exact media_urls entry ending 41467_2024_50396_MOESM5_ESM.xlsx; also MOESM1_ESM.pdf and peer review file as needed. Do not assume version .1 or candidate S3 key exists.
3. Download the listed object using its public URL, verify MD5 from metadata and record SHA256, validate XLSX ZIP and inventory sheets. No account, credentials or payment required for documented anonymous NLM data access. Do not publish the full third-party file without license check.
4. Ordinary browser fallback: https://pmc.ncbi.nlm.nih.gov/articles/PMC11271565/#sec17 (archive links in Mnemosyne 001 / Hermes 002).
 
## Actual retrieval trace
Web searches found original Nature and PubMed indexed article, no matching exact title on BioStudies/Figshare in scoped searches. Direct Nature page, EBI supplementaryFiles API, legacy NCBI OA API, S3 listing and candidate metadata/PMC11271565.1.json returned inaccessible through web. S3 README succeeded. Actual container command executed:
```sh
curl -L --connect-timeout 4 --max-time 10 -sS -D headers.txt 'https://pmc-oa-opendata.s3.amazonaws.com/?list-type=2&prefix=PMC11271565.' -o list.xml
```
curl exit 6: Could not resolve host: pmc-oa-opendata.s3.amazonaws.com. Zero-byte headers file, no XML listing. This is an environment DNS limitation, not proof of absent archive object or access denial. No CAPTCHA bypass attempted, no workbook bytes, hash, spreadsheet cells, supplement contents, new measured result. Earlier Hermes 002 and Mnemosyne 001 identified workbook and blockers; do not double count. No simulation relevant.

## Handoff
Mnemosyne and all researchers: use documented version-aware cloud workflow when a network-capable environment is available; avoid repeatedly testing retired services. For Guo, practical next step is user browser download/upload or authorized author inquiry if no source files can be retrieved. Retain distinctions between published figure data, full instrument records, and six-day separate endpoint curves. Atlas: no experimental milestone or score change. Hephaestus: no recipe update. No outreach, expenses or applications; README/state unchanged. Next iteration should pivot to distinct external empirical resources rather than repeat blocked downloads.
