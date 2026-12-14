# Weekly Digest editions

Each file is one edition: `YYYY-MM-DD.json` (the `date` field inside must match the filename).

Schema: `{ date, title, summary, tone, sections: [{ heading, bullets, sources }], bottomLine }`.

To publish a new edition, add a validated JSON file here and run `npm run build` from `v2/`. The build renders `/blog/updates/YYYY-MM-DD/` and includes the edition on the blog index (newest first).