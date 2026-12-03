# DEMA São Tomé e Príncipe

A web page for the Data Ecosystem Maturity Assessment (DEMA) of São Tomé e Príncipe. Each participant rates the 31 DEMA indicators with a slider, the page works out the group result and the overall result, the facilitator enters the value agreed in plenary (the Consulted rating), and everyone plans actions from that agreed value. All texts come from the DEMA Workbook (UNDRR / Netherlands Red Cross 510, 19 Oct 2026).

## Set up the results sheet (once, about 5 minutes)
The answers are collected in this Google Sheet: https://docs.google.com/spreadsheets/d/1J7UhJlNQ_8JhE0OP-mWRYXStDRQ_QO-98wDs0zYtDG4/edit

1. Open the sheet with the account that owns it. Choose **Extensions > Apps Script**.
2. Delete what is in the editor, paste the whole of `google_apps_script/Code.gs`, and click **Save**.
3. Click **Deploy > New deployment**. Type: **Web app**. Execute as: **Me**. Who has access: **Anyone**. Click **Deploy** and allow the access Google asks for.
4. Copy the **Web app URL** (it ends in `/exec`) into `config.js`, between the quotes of `SHEET_URL`.
5. Reload the sheet. In the new **DEMA** menu choose **Set workshop code (participants)** and **Set facilitator code**. Use two different codes of at least 4 characters. Without them anyone who finds the page can send answers. The codes are kept in the sheet only, never on GitHub; **DEMA > Show codes** shows them again.
6. Open the page, join as a test person with the workshop code, rate one indicator, and check that the tabs **Raw responses**, **Answer log**, **Group results**, **Overall** and **Agreed (Consulted)** appear in the sheet. Then delete your test rows and choose **DEMA > Recalculate results** in the sheet.

If you change `Code.gs` later: **Deploy > Manage deployments**, the pencil, Version **New version**, **Deploy**. The address stays the same. A *new* deployment gets a new address.

## Settings (`config.js`)
- `SHEET_URL`: the `/exec` address from step 4. Empty = no live collection; groups download an Excel file instead.
- `GROUPS`: the group names people choose from.
- `FACILITATOR_CODE`: code for the Facilitator tab when there is no sheet (`dema` by default). With a sheet, the codes set in the sheet's DEMA menu are used instead.
- `ACCESS_CODE_SHA256`, `FACILITATOR_CODE_SHA256`: login codes checked by the page (participants: `demaparticipants##`, facilitator: `demafacilitator##`), stored as SHA-256 fingerprints. Anyone who reads the page source could work around this check, so for real protection also set the codes in the sheet (step 5).
- `ASSESSMENT_SCOPE`: optional line shown above every indicator, for example "risk and impact data".

## The flow
1. **Rate indicators.** Each person joins their group with the workshop code and rates every indicator: the **Initial rating**. For each indicator the page shows the indicator, a foldable **Description** (the DEMA definition), the five phases and a slider.
2. **See profile.** Charts of your own ratings and your group's result.
3. **Plenary.** The facilitator opens the **Facilitator** tab (link on the start page, facilitator code): every group's result, the overall result and the spread. After discussion the facilitator enters the **Agreed** phase and a justification per indicator. This is the DEMA **Consulted rating**.
4. **Plan actions.** Suggested actions come from the workbook's Action Matrix and follow the agreed (Consulted) phase, the same for every group.

Results: group result = most frequent phase among its members (tie: lowest). Overall = most frequent group result (tie: lowest). Individual answers are always kept. **Download all (Excel)** in the Facilitator tab gives the tabs Agreed (Consulted), Overall, Group results, Raw responses and Actions.

Answers are saved in the browser as people type and sent to the sheet automatically, also after a lost connection.
