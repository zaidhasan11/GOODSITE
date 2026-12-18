/**
 * GoodSites.in — Google Sheets Lead Capture Webhook (14-Column CRM Schema)
 * Connected Spreadsheet: "GoodSites.in - Website Leads"
 *
 * Columns:
 * 1. Submission date | 2. Lead ID | 3. Name | 4. Phone | 5. Email |
 * 6. Business | 7. Service | 8. Budget | 9. Lead Source | 10. Campaign |
 * 11. Lead Status | 12. Follow-up Date | 13. Appointment | 14. Final Outcome
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.submissionDate || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      data.leadId || "",
      data.name || "",
      data.phone || "",
      data.email || "",
      data.business || "",
      data.service || "",
      data.budget || "",
      data.leadSource || "Website Form",
      data.campaign || "Direct / Organic",
      data.leadStatus || "New",
      data.followUpDate || "",
      data.appointment || "",
      data.finalOutcome || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", leadId: data.leadId || "" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
