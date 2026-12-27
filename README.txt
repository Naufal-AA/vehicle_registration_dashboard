VEHICLE REGISTRATION DASHBOARD — INSTALLATION

This dashboard reads your Google Form response tab and does not edit or delete any response data.

YOUR FILE'S COLUMN LAYOUT
- Source tab: Form responses 1
- Owner: column B
- Room: column C
- Contact: column D
- Alternate contact: column E
- Vehicle 1: type F, model G, registration H
- Vehicle 2: type J, model K, registration L
- Vehicle 3: type N, model O, registration P

INSTALL
1. Open the Google Sheet that receives your Google Form responses.
2. Choose Extensions > Apps Script.
3. In the Apps Script editor, open Code.gs and replace its contents with the contents of Code.gs from this package.
4. Click + next to Files, choose HTML, name it exactly Index, and paste the contents of Index.html.
5. Save the project.
6. Choose Deploy > New deployment.
7. Select type: Web app.
8. Execute as: Me.
9. Who has access: choose the narrowest access suitable for your staff. The dashboard displays residents' contact numbers, so do not make it public unless that is genuinely intended.
10. Click Deploy, authorize the script, and open the web app URL.

NOTES
- The source tab must be named exactly "Form responses 1". If it differs, update responseSheetName in Code.gs.
- The dashboard combines all three vehicle slots and skips empty registration slots.
- It searches registration number, room, contact, alternate contact, resident name, model and vehicle type.
- It refreshes every 60 seconds and also loads fresh data when the page opens.
- The supplied workbook contained 9 responses: 5 bikes, 4 scooters, 0 cars, and no second/third vehicle entries were populated in those 9 rows.
- The dashboard does not write back to the response sheet.
