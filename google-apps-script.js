/**
 * Midnight Surprise — Google Apps Script Order Logger & Email Notifier
 *
 * Deploy as Web App:
 *   Execute as: Me
 *   Who has access: Anyone
 *
 * Logs every checkout submission to the active Google Sheet ("Orders" tab),
 * saves uploaded payment screenshots to Google Drive ("Midnight Surprise Payment Screenshots"),
 * and sends an instant email alert with the attached proof to salmansaad802@gmail.com.
 */

const NOTIFICATION_EMAIL = 'salmansaad802@gmail.com';
const SHEET_NAME = 'Orders';
const SCREENSHOT_FOLDER_NAME = 'Midnight Surprise Payment Screenshots';

function getOrCreateFolder_(folderName) {
  const folders = DriveApp.getFoldersByName(folderName);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(folderName);
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    const headers = [
      'Timestamp (BDT)',
      'Order ID',
      'Customer Name',
      'Phone',
      'Dhaka Area',
      'Full Address',
      'Delivery Date',
      'Delivery Slot',
      'Payment Method',
      'Cake / Card Message',
      'Items',
      'Subtotal (BDT)',
      'Has Custom-Priced Items',
      'TrxID / Sender',
      'Payment Screenshot Link',
    ];

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    } else if (sheet.getLastColumn() < headers.length) {
      sheet.getRange(1, 14, 1, 2)
        .setValues([['TrxID / Sender', 'Payment Screenshot Link']])
        .setFontWeight('bold');
    }

    const orderId = data.orderId || 'MS-' + Date.now();
    const timestamp = Utilities.formatDate(new Date(), 'Asia/Dhaka', 'yyyy-MM-dd HH:mm:ss');

    const itemsSummary = Array.isArray(data.items)
      ? data.items
          .map(function (item) {
            const priceLabel = item.price ? 'BDT ' + item.price : 'Contact for price';
            return item.name + ' x' + item.qty + ' (' + priceLabel + ')';
          })
          .join(' | ')
      : '';

    let screenshotUrl = '';
    const attachments = [];
    if (data.screenshotBase64) {
      const mimeType = data.screenshotMimeType || 'image/jpeg';
      const fileName = orderId + '_' + (data.screenshotName || 'payment-proof.jpg');
      const bytes = Utilities.base64Decode(data.screenshotBase64);
      const blob = Utilities.newBlob(bytes, mimeType, fileName);
      const folder = getOrCreateFolder_(SCREENSHOT_FOLDER_NAME);
      const file = folder.createFile(blob);
      screenshotUrl = file.getUrl();
      attachments.push(blob);
    }

    sheet.appendRow([
      timestamp,
      orderId,
      data.name || '',
      data.phone || '',
      data.area || '',
      data.address || '',
      data.deliveryDate || '',
      data.deliverySlot || '',
      data.paymentMethod || '',
      data.message || '',
      itemsSummary,
      data.subtotal || 0,
      data.hasCustomPriceItems ? 'Yes' : 'No',
      data.trxId || '',
      screenshotUrl,
    ]);

    const subject = '[Midnight Surprise] New Order ' + orderId + ' — ' + (data.name || 'Customer');
    const body = [
      'New Midnight Surprise order received!',
      '',
      'Order ID: ' + orderId,
      'Timestamp (BDT): ' + timestamp,
      'Customer Name: ' + (data.name || ''),
      'Phone: ' + (data.phone || ''),
      'Dhaka Area: ' + (data.area || ''),
      'Full Address: ' + (data.address || ''),
      'Delivery Date: ' + (data.deliveryDate || ''),
      'Delivery Slot: ' + (data.deliverySlot || ''),
      'Payment Method: ' + (data.paymentMethod || ''),
      'TrxID / Sender: ' + (data.trxId || '(Not provided)'),
      'Payment Screenshot Link: ' + (screenshotUrl || '(None uploaded)'),
      'Cake / Card Message: ' + (data.message || '(None)'),
      '',
      'Items:',
      itemsSummary,
      '',
      'Subtotal (BDT): ' + (data.subtotal || 0) + (data.hasCustomPriceItems ? ' (+ custom-priced items)' : ''),
    ].join('\n');

    const mailOptions = attachments.length > 0 ? { attachments: attachments } : {};
    MailApp.sendEmail(NOTIFICATION_EMAIL, subject, body, mailOptions);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, orderId: orderId, screenshotUrl: screenshotUrl })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: 'Midnight Surprise Order API active' })
  ).setMimeType(ContentService.MimeType.JSON);
}
