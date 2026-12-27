/**
 * Vehicle Registration Dashboard
 * Source tab: Form responses 1
 * Reads the Google Form response columns without changing the source data.
 */
const CONFIG = {
  spreadsheetId: '1b9c8SBlc3VEZOuCtIpp94Wsl8rwF1SreX_jX-dAav0s',
  responseSheetName: 'Form responses 1',
  // Zero-based column positions from the supplied workbook:
  // B=Full Name, C=Room, D=Contact, E=Alternate Contact
  // F/G/H = Vehicle 1, J/K/L = Vehicle 2, N/O/P = Vehicle 3
  ownerCol: 1,
  roomCol: 2,
  contactCol: 3,
  alternateCol: 4,
  vehicleSlots: [
    { type: 5, model: 6, registration: 7 },
    { type: 9, model: 10, registration: 11 },
    { type: 13, model: 14, registration: 15 }
  ]
};

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Vehicle Registration Dashboard')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getDashboardData() {
  const ss = CONFIG.spreadsheetId
    ? SpreadsheetApp.openById(CONFIG.spreadsheetId)
    : SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error('Could not open the spreadsheet. Check CONFIG.spreadsheetId.');
  }
  const sheet = ss.getSheetByName(CONFIG.responseSheetName);
  if (!sheet) {
    throw new Error('Could not find the tab "' + CONFIG.responseSheetName + '". Check the tab name in CONFIG.');
  }

  const values = sheet.getDataRange().getDisplayValues();
  if (values.length < 2) {
    return { records: [], totals: { all: 0, bike: 0, scooter: 0, car: 0 }, updatedAt: new Date().toISOString() };
  }

  const records = [];
  for (let r = 1; r < values.length; r++) {
    const row = values[r];
    const owner = clean_(row[CONFIG.ownerCol]);
    const room = clean_(row[CONFIG.roomCol]);
    const contact = clean_(row[CONFIG.contactCol]);
    const alternate = clean_(row[CONFIG.alternateCol]);

    CONFIG.vehicleSlots.forEach((slot, slotIndex) => {
      const type = clean_(row[slot.type]);
      const model = clean_(row[slot.model]);
      const registration = clean_(row[slot.registration]).toUpperCase();
      if (!registration) return;

      records.push({
        type: normalizeType_(type),
        owner: owner,
        room: room,
        model: model,
        registration: registration,
        contact: contact,
        alternate: alternate,
        slot: slotIndex + 1
      });
    });
  }

  const totals = { all: records.length, bike: 0, scooter: 0, car: 0 };
  records.forEach(record => {
    const key = record.type.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(totals, key)) totals[key]++;
  });

  return { records: records, totals: totals, updatedAt: new Date().toISOString() };
}

function clean_(value) {
  return String(value == null ? '' : value).trim();
}

function normalizeType_(value) {
  const v = clean_(value).toLowerCase();
  if (v.indexOf('bike') !== -1 || v.indexOf('motorcycle') !== -1) return 'Bike';
  if (v.indexOf('scooter') !== -1) return 'Scooter';
  if (v.indexOf('car') !== -1) return 'Car';
  return clean_(value) || 'Other';
}
