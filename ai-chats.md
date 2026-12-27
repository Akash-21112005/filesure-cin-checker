# Project: FileSure – Indian CIN & LLPIN Checker

Act as a senior full-stack developer, UI/UX designer, and Indian corporate compliance data specialist.

I am building a take-home assignment for FileSure (filesure.in). I need a complete, professional, responsive web application that looks like a real SaaS product ready to be launched on FileSure.

Do not build a basic demo or generic student project. Build a polished, reliable, user-friendly application suitable for Chartered Accountants, lawyers, company secretaries, business owners, and corporate professionals.

## 1. Main Objective

Build a web application where users can paste multiple Indian CINs and LLPINs, one per line, and validate and decode each identifier.

For every input, display:

Valid or Invalid status.
Exact validation errors when invalid.
Entity type: Company or LLP.
Listed or Unlisted status (where applicable).
State of registration.
Year of incorporation.
Company classification (Public, Private, One Person Company, Government Company, etc.).
Parsed CIN/LLPIN components.

## 2. Research and Validation Logic

Before implementing the application, research the official Indian MCA CIN and LLPIN formats.

Use authoritative sources wherever possible, particularly Ministry of Corporate Affairs documentation.

### CIN format

A standard CIN contains 21 characters:

L/U + 5-digit industry code + 2-letter state code + 4-digit year + 3-letter ownership category + 6-digit registration number.

Example:\
L17110MH1973PLC019786

Decode the following:

First character:\
L = Listed\
U = Unlisted
Next 5 digits: Industry classification code.
Next 2 letters: State or Union Territory registration code.
Next 4 digits: Incorporation year.
Next 3 letters: Company category:\
PLC = Public Limited Company\
PTC = Private Limited Company\
OPC = One Person Company
Last 6 digits: ROC registration number.

Important:\
Do not assume that every three-letter company category is valid. Implement a maintainable validation system and distinguish recognized codes from unknown codes.

### State mapping

Implement a comprehensive mapping of valid Indian state and Union Territory codes used in CINs, including:

AN, AP, AR, AS, BR, CH, CG, DD, DL, GA, GJ, HR, HP, JK, JH, KA, KL, LD, MP, MH, MN, ML, MZ, NL, OD, PY, PB, RJ, SK, TN, TS, TR, UP, UK, WB.

Use a maintainable lookup object.

### LLPIN format

Validate the standard LLPIN structure, such as:

AAA-1234

Research the actual MCA LLPIN format and do not blindly assume that the illustrative example is the only possible format.

Clearly distinguish LLP validation from CIN validation.

Important validation requirements:

Trim leading and trailing spaces.
Handle lowercase input.
Reject incorrect lengths.
Detect invalid characters.
Detect invalid state codes.
Detect invalid incorporation years.
Detect invalid company category codes.
Detect empty lines.
Handle duplicate identifiers.
Handle mixed CIN and LLPIN inputs.
Do not mark an identifier as officially MCA-verified just because its structure is valid.
Clearly explain that this tool performs format validation and decoding, not live MCA database verification.

Do not invent unsupported facts.

## 3. User Interface and Design

Create a premium SaaS interface inspired by modern financial and corporate compliance platforms.

Brand:\
FileSure

Design direction:

Minimal, premium, clean corporate interface.
White/light background.
Dark navy typography.
Blue primary accent.
Subtle borders and shadows.
Excellent whitespace.
Professional typography.
Consistent spacing.
Smooth but subtle interactions.
Responsive mobile-first design.

Header:

FileSure logo/wordmark.
CIN Checker.
Small badge: Free Tool.
Professional navigation.
GitHub link if appropriate.

Hero section:

Heading:\
"Indian CIN & LLPIN Checker"

Subtitle:\
"Decode and validate Indian company and LLP identification numbers instantly."

Provide a clear explanation that users can paste multiple identifiers, one per line.

## 4. Input Section

Create a large, accessible textarea.

Placeholder:

Paste CINs or LLPINs here, one per line...

Provide:

Example input button.
Clear input button.
Character counter.
Identifier counter.
Validate button.
Helpful input instructions.

Example data:

L17110MH1973PLC019786\
U74999TN2020PTC135790\
AAA-1234\
INVALID123

The example data must not be presented as officially verified MCA records.

The interface must handle:

Empty input.
One identifier.
Multiple identifiers.
Very long input.
Duplicate identifiers.
Invalid data.

Disable validation when there is no meaningful input.

## 5. Results Section

After clicking Validate, show a professional results dashboard.

Summary cards:

Total Identifiers.
Valid.
Invalid.
Companies.
LLPs.

Display results in a responsive table on desktop and readable result cards on mobile.

Columns:

Identifier.
Status.
Entity Type.
Listing Status.
State.
Incorporation Year.
Company Type.
Validation Details.

For invalid entries:

Show exactly what is wrong.
Highlight the incorrect component.
Provide a clear explanation.
Never show misleading decoded information as confirmed.

For valid entries:

Show parsed information in a clean format.
Include a detailed breakdown of individual CIN components.
For LLPIN, show its validated structure and explain which information cannot be decoded from the identifier alone.

Add status badges:

Green: Valid.
Red: Invalid.
Grey: Unknown / Not applicable.

## 6. Additional Features

Implement the following:

Copy individual identifier.
Copy all results.
Export results as CSV.
Download results.
Filter: All, Valid, Invalid, Companies, LLPs.
Search results.
Sort results.
Expand a row to see detailed decoding.
Reset all results.
Duplicate detection.
Useful empty states.
Loading feedback.
Error handling.
Toast notifications.

All features must actually work. Do not create decorative buttons that do nothing.

## 7. Architecture

Use:

React.
TypeScript.
Vite.
Tailwind CSS.
Lucide React icons.

Keep the application modular.

Suggested structure:

src/\
components/\
Header.tsx\
Hero.tsx\
InputSection.tsx\
SummaryCards.tsx\
ResultsTable.tsx\
ResultCard.tsx\
ResultDetails.tsx\
Footer.tsx\
utils/\
cinValidator.ts\
llpinValidator.ts\
stateMapping.ts\
companyTypes.ts\
csvExport.ts\
types/\
index.ts\
App.tsx\
main.tsx\
index.css

Separate validation logic from UI components.

Use TypeScript interfaces for all input and output data.

Avoid unnecessary dependencies.

No backend or database is required for this assignment. Perform validation locally in the browser.

Do not expose user-entered identifiers to external services.

## 8. Quality and Testing

Test the application with:

Correctly structured CIN.
Incorrect CIN length.
Invalid first character.
Invalid state code.
Invalid year.
Invalid company category.
Alphabetic industry code.
Incorrect registration number.
Correctly structured LLPIN.
Invalid LLPIN.
Lowercase input.
Whitespace.
Duplicate identifiers.
Mixed CIN and LLPIN lists.
Empty input.
Large input containing hundreds of identifiers.

Important:\
Separate structural validity from official registration verification. A structurally valid CIN does not prove that the company exists or is active.

Review the Indian corporate identification rules before finalizing the implementation. If a rule cannot be verified, do not invent it. Document the limitation.

## 9. Deployment

Prepare the complete project for public deployment using Vercel or Netlify.

Requirements:

Application must work after deployment.
No localhost dependencies.
No authentication.
No API keys.
No paid services.
Correct build configuration.
Public GitHub repository.
Clear README.md.

Provide exact deployment instructions.

## 10. README Documentation

Include:

Project overview.
Features.
CIN format explanation.
LLPIN format explanation.
Validation methodology.
Technology stack.
Project structure.
Local setup instructions.
Testing instructions.
Deployment instructions.
Known limitations.
AI tools used.

## 11. Final Instructions

Work systematically.

Step 1: Research and confirm CIN and LLPIN rules.

Step 2: Design the application architecture.

Step 3: Implement validation logic.

Step 4: Build the complete responsive UI.

Step 5: Test edge cases.

Step 6: Fix bugs and improve design.

Step 7: Prepare the GitHub repository and deployment.

Do not stop after creating a basic UI.

Do not leave TODOs, dummy buttons, placeholder results, or incomplete features.

Do not claim MCA verification.

Before finishing, review the entire application as if you were a FileSure evaluator assessing functionality, architecture, presentation, and design.

I want the complete working source code and clear instructions for running and deploying it.

I’ll check the CIN and LLPIN rules first, then build and test the project.

The searches turned up no official MCA specification, only secondary sources, so the app and README will say that. Now writing the project.

I've built the FileSure CIN & LLPIN Checker in React, TypeScript, Vite and Tailwind. All 20 validation tests pass and the production build succeeds. I haven't clicked through the interface in a browser, so check it on desktop and mobile before submitting.

Run it (Node 20 or later): unzip filesure-cin-checker.zip, then run npm install and npm run dev.

Deploy it (I haven't created the GitHub repo or published the site):

Create an empty public repo on GitHub.
In the project folder, run git init && git add . && git commit -m "CIN & LLPIN checker".
Run git branch -M main && git remote add origin <repo-url> && git push -u origin main.
In Vercel or Netlify, import the repo. Use build command npm run build and output folder dist.
To show the GitHub link in the header, set VITE_REPO_URL to your repo address and redeploy.

Tell your evaluator about these

Sources: my search found no official MCA specification for these formats. The rules rest on public guides, other repositories and my own knowledge. If FileSure has an MCA reference, check the state and category codes against it.
Judgment calls: an unknown state or category code makes a CIN invalid. A listed private company or a pre-2013 OPC only gets a note. Sources disagree on what FLC means.
State codes: besides your list, I accept alternates such as CT, OR and TG, so older or variant CINs aren't rejected.
Structure: I grouped the header, hero and footer into one component file, and the summary cards, table, mobile cards and details into another. Split them if the reviewer expects your suggested layout exactly.
AI disclosure: the README says the project was built with Claude. Add any other tools you use, and read through the validators so you can explain them in an interview.
