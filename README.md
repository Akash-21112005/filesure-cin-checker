# FileSure – Indian CIN & LLPIN Checker
Bulk format validation and decoding of CINs and LLPINs, entirely in the browser. **This is not MCA verification.**

## Features
Bulk paste (up to 5,000), per-segment errors, duplicate detection, summary filters, search, sort, expandable breakdown, copy, CSV and JSON download, mobile cards.

## CIN format (21 characters)
`L 17110 MH 1973 PLC 019786`: listing (L/U), 5-digit industry code, state (2), year (4), category (3), registration number (6).
Categories: PLC, PTC, OPC, GOI, SGC, NPL, FTC, FLC, GAP, GAT, ULL, ULT.

## LLPIN format
3 letters, hyphen, 4 digits (`AAA-1234`). A missing hyphen is added and noted. It encodes no state, year or listing status.

## Validation methodology
Trim and uppercase, detect the type by shape, check each segment. Unknown state or category codes make a CIN invalid. Year must be 1850 to the current year; registration number cannot be 000000. Listed private/OPC and pre-2013 OPC raise notes, not errors. The five-digit industry code is checked for digits only.

## Stack and structure
React, TypeScript, Vite, Tailwind CSS, Lucide.
- `src/utils`: validators, state and category maps, CSV export, tests
- `src/components`: Layout (header, hero, footer), InputSection, Results (summary, table, cards, details)
- `src/types`, `src/App.tsx`

## Run and test
Node 20+. `npm install`, `npm run dev`, `npm test`, `npm run build`.

## Deploy
1. Create an empty public GitHub repo, then in this folder: `git init && git add . && git commit -m "CIN & LLPIN checker" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
2. Vercel: Add New > Project > import the repo. Preset Vite, build `npm run build`, output `dist`.
   Netlify: Add new site > Import from Git, same build command, publish directory `dist`.
3. Optional: set `VITE_REPO_URL` to show the GitHub link, then redeploy.

## Known limitations
- Rules come from secondary sources (public guides and repositories); no official MCA specification was located. Confirm before production use.
- State list includes alternate codes (CT/CG, OR/OD, TG/TS, UK/UR/UT, LA/LH); not all are confirmed as issued by MCA.
- Sources differ on FLC. New or rare codes may be rejected.
- Foreign company (FCRN) and foreign LLP identifiers are not supported.
- No existence, status or name lookup. UI behaviour has no automated tests.

## AI tools used
Built with Claude (Anthropic). Review the code and add any other tools you used.
