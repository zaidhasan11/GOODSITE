/**
 * GoodSites.in — Google Sheets Lead Capture Webhook
 * Connected Spreadsheet: "GoodSites.in - Website Leads"
 *
 * Setup:
 * 1. Open https://docs.google.com/spreadsheets/d/1Jy1SU7QTuFVrmh6FX7YkCdo6XiQ01NEamiB3ue82iW0/edit
 * 2. Click Extensions -> Apps Script
 * 3. Paste this entire code and click Save
 * 4. Click Deploy -> New deployment -> Select type: Web app
 * 5. Set "Execute as": Me, "Who has access": Anyone
 * 6. Click Deploy, authorize permissions, and copy the Web App URL
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      data.source || "Website Form",
      data.name || "",
      data.phone || "",
      data.email || "",
      data.service || "",
      data.notes || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
