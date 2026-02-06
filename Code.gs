/**
 * Guarda un objeto en la hoja "Data".
 * @param {Object} item - Objeto con propiedades: name, quantity, price, category (opcionales).
 * @return {string} Mensaje de confirmación.
 */
function saveItem(item) {
  if (!item || typeof item !== 'object') {
    throw new Error('Debes enviar un objeto con los datos a guardar.');
  }

  var sheet = ensureSheet_('Data', [
    'Timestamp',
    'Name',
    'Quantity',
    'Price',
    'Category'
  ]);

  var row = [
    new Date(),
    String(item.name || ''),
    Number(item.quantity || 0),
    Number(item.price || 0),
    String(item.category || '')
  ];

  sheet.appendRow(row);
  return 'Objeto guardado correctamente.';
}

/**
 * Genera un reporte con totales y lo guarda en la hoja "Report".
 * @return {Object} Resumen del reporte.
 */
function generateReport() {
  var dataSheet = ensureSheet_('Data', [
    'Timestamp',
    'Name',
    'Quantity',
    'Price',
    'Category'
  ]);

  var values = dataSheet.getDataRange().getValues();
  if (values.length <= 1) {
    return {
      totalItems: 0,
      totalValue: 0,
      byCategory: {}
    };
  }

  var totals = {
    totalItems: 0,
    totalValue: 0,
    byCategory: {}
  };

  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var quantity = Number(row[2] || 0);
    var price = Number(row[3] || 0);
    var category = String(row[4] || 'Sin categoría');

    totals.totalItems += quantity;
    totals.totalValue += quantity * price;

    if (!totals.byCategory[category]) {
      totals.byCategory[category] = {
        items: 0,
        value: 0
      };
    }

    totals.byCategory[category].items += quantity;
    totals.byCategory[category].value += quantity * price;
  }

  writeReport_(totals);
  return totals;
}

/**
 * Crea datos de ejemplo para probar el flujo completo.
 */
function addSampleData() {
  saveItem({ name: 'Teclado', quantity: 2, price: 25.5, category: 'Accesorios' });
  saveItem({ name: 'Monitor', quantity: 1, price: 180, category: 'Pantallas' });
  saveItem({ name: 'Mouse', quantity: 3, price: 15, category: 'Accesorios' });
}

function ensureSheet_(name, headers) {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    spreadsheet = SpreadsheetApp.create('Reporte de Objetos');
  }

  var sheet = spreadsheet.getSheetByName(name);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }

  if (sheet.getLastRow() === 0 && headers && headers.length) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function writeReport_(totals) {
  var reportSheet = ensureSheet_('Report', [
    'Categoria',
    'Total Items',
    'Valor Total'
  ]);

  reportSheet.clearContents();
  reportSheet.appendRow(['Categoria', 'Total Items', 'Valor Total']);

  Object.keys(totals.byCategory).forEach(function(category) {
    var data = totals.byCategory[category];
    reportSheet.appendRow([category, data.items, data.value]);
  });

  reportSheet.appendRow(['TOTAL', totals.totalItems, totals.totalValue]);
}
