// Settings for DEMA São Tomé e Príncipe.
var COUNTRY = "São Tomé e Príncipe";
// Short code: keeps this country's answers apart from other countries' in the same browser. Do not change during an assessment.
var CC = "stp";
var STORE = "dema-" + CC;
// Paste the Google Apps Script web-app address (ending in /exec) between the quotes (see README.md).
// Leave it empty to run without live collection: groups then download their Excel file instead.
var SHEET_URL = "https://script.google.com/macros/s/AKfycbyvAkgRptxEbmS0xnBrkAdjiCv817o0yiADo0NJ3BC6gQcbGwhhFmJNrTBhD9i8Jy8hDg/exec";
// Facilitator tab code, used only when SHEET_URL is empty. With a sheet, the workshop and facilitator codes are set in the
// sheet itself (menu DEMA > Set workshop code / Set facilitator code) and checked there.
var FACILITATOR_CODE = "dema";
// Login codes checked in the page itself, stored as SHA-256 fingerprints (not the codes in plain text).
// This keeps casual visitors out; for a check the page cannot skip, also set the codes in the sheet (README).
// To change a code: put its SHA-256 here, for example from  python -c "import hashlib;print(hashlib.sha256(b'NEWCODE').hexdigest())"
// Leave empty ("") to switch the page check off.
var ACCESS_CODE_SHA256 = "d17730d257d93ff6d55478aabaf9b6aa5fcfcd87ec21c7efe82c62083422e00a";       // participants
var FACILITATOR_CODE_SHA256 = "e22568f83b78fb603757e538b263c5cc9a859f95c43e8c75b22149f74ab74f0c";  // facilitator
// What is assessed (the DEMA README asks to decide this first): for example "risk data", "impact data" or "risk and impact data".
// Shown above every indicator. Leave empty to hide.
var ASSESSMENT_SCOPE = "";
// Group names offered in a list when people join. Leave the list empty ( [] ) to let people type a group name.
var GROUPS = ["Group 1", "Group 2", "Group 3", "Group 4", "Group 5", "Group 6", "Group 7", "Group 8", "Group 9", "Group 10"];
