// SEO Opportunity Finder
// Import the Search Console Queries.csv into a tab named "Data", then run findOpportunities.
const MIN_IMPRESSIONS = 100; // "high impressions"
const LOW_CTR = 0.02;        // below 2%

function onOpen() {
  SpreadsheetApp.getUi().createMenu('SEO')
    .addItem('Find opportunities', 'findOpportunities').addToUi();
}

function findOpportunities() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const data = ss.getSheetByName('Data');
  if (!data) throw new Error('Create a tab named "Data" first.');

  const rows = data.getDataRange().getValues();
  const head = rows.shift().map(h => String(h).trim().toLowerCase());
  const col = name => {
    const i = head.findIndex(h => h.includes(name));
    if (i < 0) throw new Error('Missing column: ' + name);
    return i;
  };
  const q = col('quer'), c = col('clicks'), im = col('impressions'),
        ctr = col('ctr'), pos = col('position');

  const out = [];
  rows.forEach(r => {
    const impressions = Number(r[im]);
    const position = Number(r[pos]);
    const rate = toRate(r[ctr]);
    const striking = position >= 8 && position <= 20;
    const lowCtr = impressions >= MIN_IMPRESSIONS && rate < LOW_CTR;
    if (!striking && !lowCtr) return;

    const flags = [], actions = [];
    if (striking) {
      flags.push('Position 8-20');
      actions.push('Improve content and add internal links');
    }
    if (lowCtr) {
      flags.push('Low CTR');
      actions.push('Check search intent; rewrite title and meta description');
    }
    out.push([r[q], r[c], impressions, rate, position,
              flags.join(' + '), actions.join('; ')]);
  });

  out.sort((a, b) => b[2] - a[2]); // most impressions first

  const sheet = ss.getSheetByName('Opportunities') || ss.insertSheet('Opportunities');
  sheet.clear();
  const header = ['Query', 'Clicks', 'Impressions', 'CTR', 'Position', 'Flag', 'Suggested action'];
  sheet.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold');
  if (out.length) {
    sheet.getRange(2, 1, out.length, header.length).setValues(out);
    sheet.getRange(2, 4, out.length, 1).setNumberFormat('0.00%');
  }
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, header.length);
}

// Handles 0.015 (number) and "1.5%" (text)
function toRate(v) {
  if (typeof v === 'number') return v;
  return parseFloat(v) / 100;
}
