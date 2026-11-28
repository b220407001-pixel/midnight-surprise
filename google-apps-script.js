/**
 * Midnight Surprise — Google Apps Script Order Logger & Email Notifier
 *
 * Deploy as Web App:
 *   Execute as: Me
 *   Who has access: Anyone
 *
 * Logs every checkout submission to the active Google Sheet ("Orders" tab)
 * and sends an instant email alert to salmansaad802@gmail.com.
 */

const NOTIFICATION_EMAIL = 'salmansaad802@gmail.com';
const SHEET_NAME = 'Orders';

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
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
      ]);
      sheet.getRange(1, 1, 1, 13).setFontWeight('bold');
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
      'Cake / Card Message: ' + (data.message || '(None)'),
      '',
      'Items:',
      itemsSummary,
      '',
      'Subtotal (BDT): ' + (data.subtotal || 0) + (data.hasCustomPriceItems ? ' (+ custom-priced items)' : ''),
    ].join('\n');

    MailApp.sendEmail(NOTIFICATION_EMAIL, subject, body);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, orderId: orderId })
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
