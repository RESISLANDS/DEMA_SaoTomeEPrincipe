// Settings for DEMA São Tomé e Príncipe.
var COUNTRY = "São Tomé e Príncipe";
// Short code: keeps this country's answers apart from other countries' in the same browser. Do not change during an assessment.
var CC = "stp";
var STORE = "dema-" + CC;
// Paste the Google Apps Script web-app address (ending in /exec) between the quotes (see README.md).
// Leave it empty to run without live collection: groups then download their Excel file instead.
var SHEET_URL = "";
// Facilitator tab code, used only when SHEET_URL is empty. With a sheet, the workshop and facilitator codes are set in the
// sheet itself (menu DEMA > Set workshop code / Set facilitator code) and checked there.
var FACILITATOR_CODE = "dema";
// What is assessed (the DEMA README asks to decide this first): for example "risk data", "impact data" or "risk and impact data".
// Shown above every indicator. Leave empty to hide.
var ASSESSMENT_SCOPE = "";
// Group names offered in a list when people join. Leave the list empty ( [] ) to let people type a group name.
var GROUPS = ["Group 1", "Group 2", "Group 3", "Group 4", "Group 5", "Group 6", "Group 7", "Group 8", "Group 9", "Group 10"];
