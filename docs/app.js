// AqarDex widget gallery & static HTML table builder: builds embed snippets, previews and semantic tables from fixed lists only.
(function () {
  'use strict';

  var LANGS = [
    ['en', 'English'],
    ['ar', 'Arabic'],
    ['ru', 'Russian'],
    ['zh', 'Chinese'],
    ['hi', 'Hindi'],
    ['tr', 'Turkish'],
  ];

  var PRODUCTS = {
    atlas: {
      name: 'Skyline Index',
      origin: 'https://skylineindex.com',
      hub: '/pulse',
      embed: '/pulse/embed',
      hubName: 'Dubai Market Pulse',
      wrapClass: 'skyline-index-embed',
      height: 560,
      frameStyle: 'border:1px solid #dbe2ef;border-radius:12px;display:block;max-width:100%;background:#ffffff;',
      creditColor: '#526077',
      datasets: [
        ['asks', 'Portal asking vs DLD gap'],
        ['yields', 'Net rental yield league'],
        ['momentum', '1Y price momentum leaders'],
      ],
    },
    offplan: {
      name: 'CraneScore',
      origin: 'https://cranescore.com',
      hub: '/progress',
      embed: '/progress/embed',
      hubName: 'Progress',
      wrapClass: 'cranescore-embed',
      height: 560,
      frameStyle: 'border:1px solid rgba(128,128,128,0.28);border-radius:10px;display:block;max-width:100%;background:transparent;',
      creditColor: '#64748b',
      datasets: [
        ['stages', 'Completion stages'],
        ['corridors', 'Top off-plan corridors'],
        ['schedule', 'DLD end-year pipeline'],
        ['plans', 'Payment-plan splits'],
      ],
    },
    value: {
      name: 'My Unit Worth',
      origin: 'https://myunitworth.com',
      hub: '/benchmarks',
      embed: '/benchmarks/embed',
      hubName: 'Dubai Home Value & Seller Benchmarks',
      wrapClass: 'myunitworth-embed',
      height: 460,
      frameStyle: 'border:0;border-radius:8px;display:block;max-width:100%;overflow:hidden;',
      creditColor: '#596573',
      datasets: [
        ['supply', 'Seller months of supply'],
        ['bands', 'Bedroom value bands'],
        ['handovers', 'Recent handover resales'],
      ],
    },
  };

  // Verified December 2026 derived open-data snapshots (18 Dec 2025 - 17 Dec 2026, Dubai Open Data Licence).
  var STATIC_TABLES = {
    golden_visa: {
      label: 'Dubai AED 2M Golden Visa Threshold: Top Communities (Dec 2026)',
      caption: 'Dubai AED 2M Golden Visa Threshold: Top Communities by Sales Jump (18 Dec 2025 – 17 Dec 2026)',
      sourceUrl: 'https://skylineindex.com/en/pulse',
      sourceText: 'analysis of Dubai Land Department Open Data',
      headers: ['Community', 'Sales AED 1.95M–1.999M', 'Sales AED 2.00M–2.049M', 'Threshold Jump'],
      rows: [
        [{ text: 'Business Bay', url: 'https://skylineindex.com/en/area/business-bay' }, '61', '212', '+247.5%'],
        [{ text: 'Dubai Maritime City', url: 'https://skylineindex.com/en/area/dubai-maritime-city' }, '23', '65', '+182.6%'],
        [{ text: 'Dubai Marina', url: 'https://skylineindex.com/en/area/dubai-marina' }, '22', '60', '+172.7%'],
        [{ text: 'Al Furjan', url: 'https://skylineindex.com/en/area/al-furjan' }, '17', '43', '+152.9%'],
        [{ text: 'Jumeirah Village Circle', url: 'https://skylineindex.com/en/area/jumeirah-village-circle' }, '48', '109', '+127.1%'],
        [{ text: 'DAMAC Hills 2', url: 'https://skylineindex.com/en/area/damac-hills-2' }, '31', '69', '+122.6%'],
      ],
    },
    rent_gap: {
      label: 'Dubai 1BR Apartment Rents: New Ejari Leases vs. Renewals (Dec 2026)',
      caption: 'Dubai 1BR Apartment Rents: New Ejari Leases vs. Renewals (18 Dec 2025 – 17 Dec 2026)',
      sourceUrl: 'https://skylineindex.com/en/areas',
      sourceText: 'analysis of Dubai Land Department Ejari Open Data',
      headers: ['Community', 'New Median (AED/yr)', 'Renewal Median (AED/yr)', 'Size-Adjusted Gap (AED/sq ft)', 'Contracts (New / Renew)'],
      rows: [
        [{ text: 'Dubai Investment Park', url: 'https://skylineindex.com/en/area/dubai-investment-park' }, '63,000', '51,000', '+27.6%', '730 / 1,642'],
        [{ text: 'Arjan', url: 'https://skylineindex.com/en/area/arjan' }, '70,000', '62,000', '+25.0%', '2,963 / 3,098'],
        [{ text: 'Business Bay', url: 'https://skylineindex.com/en/area/business-bay' }, '86,004', '83,000', '+18.8%', '5,225 / 2,755'],
        [{ text: 'Dubai Silicon Oasis', url: 'https://skylineindex.com/en/area/dubai-silicon-oasis' }, '60,000', '52,000', '+15.9%', '2,937 / 5,349'],
        [{ text: 'Jumeirah Village Circle', url: 'https://skylineindex.com/en/area/jumeirah-village-circle' }, '70,000', '64,647', '+11.3%', '9,948 / 5,938'],
        [{ text: 'Downtown Dubai', url: 'https://skylineindex.com/en/area/downtown-dubai' }, '110,000', '112,786', '+0.8%', '2,587 / 1,638'],
        [{ text: 'Dubai Marina', url: 'https://skylineindex.com/en/area/dubai-marina' }, '85,000', '89,250', '0.0%', '3,872 / 2,756'],
      ],
    },
    commercial_offices: {
      label: 'Dubai Physical Office Rents & Yields (≥400 sq ft, Dec 2026)',
      caption: 'Dubai Physical Office Rents & Yields (≥400 sq ft, New Ejari Leases, 18 Dec 2025 – 17 Dec 2026)',
      sourceUrl: 'https://skylineindex.com/en/pulse',
      sourceText: 'analysis of DLD Commercial Ejari & Sales Open Data (flexi-desks excluded)',
      headers: ['Business District', 'New Rent (AED/sq ft)', 'Median Annual Rent', 'Median Size (sq ft)', 'New Leases', 'Implied Gross Yield'],
      rows: [
        [{ text: 'Sheikh Zayed Road', url: 'https://skylineindex.com/en/area/sheikh-zayed-road' }, 'AED 152', 'AED 199,900', '1,502', '480', '—'],
        [{ text: 'Business Bay', url: 'https://skylineindex.com/en/area/business-bay' }, 'AED 151', 'AED 140,000', '1,018', '3,367', '7.5%'],
        [{ text: 'Barsha Heights', url: 'https://skylineindex.com/en/area/barsha-heights' }, 'AED 139', 'AED 180,000', '1,223', '547', '7.0%'],
        [{ text: 'Jumeirah Lake Towers', url: 'https://skylineindex.com/en/area/jumeirah-lake-towers' }, 'AED 127', 'AED 140,000', '1,119', '1,969', '7.3%'],
        [{ text: 'Al Barsha', url: 'https://skylineindex.com/en/area/al-barsha' }, 'AED 124', 'AED 115,000', '1,019', '405', '—'],
        [{ text: 'Dubai Silicon Oasis', url: 'https://skylineindex.com/en/area/dubai-silicon-oasis' }, 'AED 94', 'AED 96,500', '1,053', '432', '8.9%'],
      ],
    },
  };

  var productSel = document.getElementById('product');
  var datasetSel = document.getElementById('dataset');
  var langSel = document.getElementById('lang');
  var snippetBox = document.getElementById('snippet');
  var preview = document.getElementById('preview');
  var copyBtn = document.getElementById('copy');
  var copyStatus = document.getElementById('copy-status');

  var htmlSel = document.getElementById('html-table-select');
  var htmlPreview = document.getElementById('html-table-preview');
  var htmlSnippetBox = document.getElementById('html-snippet');
  var copyHtmlBtn = document.getElementById('copy-html');
  var copyHtmlStatus = document.getElementById('copy-html-status');

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fill(select, entries) {
    select.textContent = '';
    entries.forEach(function (entry) {
      var option = document.createElement('option');
      option.value = entry[0];
      option.textContent = entry[1];
      select.appendChild(option);
    });
  }

  function pick(entries, value) {
    for (var i = 0; i < entries.length; i++) if (entries[i][0] === value) return entries[i];
    return entries[0];
  }

  function copyFromTextarea(box, statusEl, msg) {
    var text = box.value;
    var done = function () {
      statusEl.textContent = msg;
    };
    var fallback = function () {
      box.focus();
      box.select();
      statusEl.textContent = 'Press Ctrl+C (Cmd+C on Mac) to copy.';
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  function current() {
    var product = PRODUCTS[productSel.value] || PRODUCTS.atlas;
    var dataset = pick(product.datasets, datasetSel.value);
    var lang = pick(LANGS, langSel.value);
    return {
      product: product,
      dataset: dataset,
      lang: lang[0],
      embedUrl: product.origin + '/' + lang[0] + product.embed + '?dataset=' + dataset[0],
      hubUrl: product.origin + '/' + lang[0] + product.hub,
      title: product.name + ' — ' + product.hubName + ': ' + dataset[1],
      creditText: product.name + ' — ' + product.hubName,
    };
  }

  function snippet(w) {
    var p = w.product;
    return [
      '<div class="' + p.wrapClass + '" style="max-width:100%;margin:1rem 0;">',
      '  <iframe src="' + escapeHtml(w.embedUrl) + '" title="' + escapeHtml(w.title) + '" width="100%" height="' + p.height +
        '" style="' + p.frameStyle + '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
      '  <p style="margin:0.5rem 0 0;font:12px/1.5 system-ui,-apple-system,sans-serif;color:' + p.creditColor + ';">Source: <a href="' +
        escapeHtml(w.hubUrl) + '" target="_blank" rel="noopener">' + escapeHtml(w.creditText) +
        '</a> (Dubai Land Department open data)</p>',
      '</div>',
    ].join('\n');
  }

  // The preview is built with DOM calls, not innerHTML, so the page's CSP can forbid inline styles and scripts.
  function renderPreview(w) {
    preview.textContent = '';
    var frame = document.createElement('iframe');
    frame.src = w.embedUrl;
    frame.title = w.title;
    frame.width = '100%';
    frame.height = String(w.product.height);
    frame.loading = 'lazy';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.className = 'preview-frame';

    var credit = document.createElement('p');
    credit.className = 'preview-credit';
    credit.appendChild(document.createTextNode('Source: '));
    var link = document.createElement('a');
    link.href = w.hubUrl;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = w.creditText;
    credit.appendChild(link);
    credit.appendChild(document.createTextNode(' (Dubai Land Department open data)'));

    preview.appendChild(frame);
    preview.appendChild(credit);
  }

  function update() {
    var w = current();
    snippetBox.value = snippet(w);
    copyStatus.textContent = '';
    renderPreview(w);
    try {
      history.replaceState(null, '', '#' + productSel.value + '/' + w.dataset[0] + '/' + w.lang);
    } catch (e) {
      /* history can be unavailable in some embedded previews */
    }
  }

  function onProductChange() {
    fill(datasetSel, (PRODUCTS[productSel.value] || PRODUCTS.atlas).datasets);
    update();
  }

  function buildStaticHtmlMarkup(t) {
    var ths = t.headers.map(function (h) { return '<th scope="col">' + escapeHtml(h) + '</th>'; }).join('');
    var trs = t.rows.map(function (row) {
      var tds = row.map(function (cell) {
        if (typeof cell === 'object' && cell !== null) {
          return '<td><a href="' + escapeHtml(cell.url) + '">' + escapeHtml(cell.text) + '</a></td>';
        }
        return '<td>' + escapeHtml(cell) + '</td>';
      }).join('');
      return '    <tr>' + tds + '</tr>';
    });
    return [
      '<table>',
      '  <caption>' + escapeHtml(t.caption) + '</caption>',
      '  <thead>',
      '    <tr>' + ths + '</tr>',
      '  </thead>',
      '  <tbody>',
      trs.join('\n'),
      '  </tbody>',
      '  <tfoot>',
      '    <tr><td colspan="' + t.headers.length + '">Source: <a href="' + escapeHtml(t.sourceUrl) + '">Skyline Index</a> ' +
        escapeHtml(t.sourceText) + ' (<a href="https://skylineindex.com/en/methodology">methodology</a>).</td></tr>',
      '  </tfoot>',
      '</table>',
    ].join('\n');
  }

  function renderStaticTable(key) {
    var t = STATIC_TABLES[key] || STATIC_TABLES.golden_visa;
    htmlSnippetBox.value = buildStaticHtmlMarkup(t);
    copyHtmlStatus.textContent = '';
    htmlPreview.textContent = '';

    var table = document.createElement('table');
    table.className = 'static-table';

    var caption = document.createElement('caption');
    caption.textContent = t.caption;
    table.appendChild(caption);

    var thead = document.createElement('thead');
    var htr = document.createElement('tr');
    t.headers.forEach(function (h, idx) {
      var th = document.createElement('th');
      th.scope = 'col';
      if (idx > 0) th.className = 'num';
      th.textContent = h;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    table.appendChild(thead);

    var tbody = document.createElement('tbody');
    t.rows.forEach(function (row) {
      var tr = document.createElement('tr');
      row.forEach(function (cell, idx) {
        var td = document.createElement('td');
        if (idx > 0) td.className = 'num';
        if (typeof cell === 'object' && cell !== null) {
          var a = document.createElement('a');
          a.href = cell.url;
          a.target = '_blank';
          a.rel = 'noopener';
          a.textContent = cell.text;
          td.appendChild(a);
        } else {
          td.textContent = cell;
        }
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    var tfoot = document.createElement('tfoot');
    var ftr = document.createElement('tr');
    var ftd = document.createElement('td');
    ftd.colSpan = t.headers.length;
    ftd.appendChild(document.createTextNode('Source: '));
    var sLink = document.createElement('a');
    sLink.href = t.sourceUrl;
    sLink.target = '_blank';
    sLink.rel = 'noopener';
    sLink.textContent = 'Skyline Index';
    ftd.appendChild(sLink);
    ftd.appendChild(document.createTextNode(' ' + t.sourceText + ' ('));
    var mLink = document.createElement('a');
    mLink.href = 'https://skylineindex.com/en/methodology';
    mLink.target = '_blank';
    mLink.rel = 'noopener';
    mLink.textContent = 'methodology';
    ftd.appendChild(mLink);
    ftd.appendChild(document.createTextNode(').'));
    ftr.appendChild(ftd);
    tfoot.appendChild(ftr);
    table.appendChild(tfoot);

    htmlPreview.appendChild(table);
  }

  fill(productSel, Object.keys(PRODUCTS).map(function (key) {
    return [key, PRODUCTS[key].name];
  }));
  fill(langSel, LANGS);

  // A shared link keeps its choice: #atlas/yields/ar
  var parts = (location.hash || '').replace(/^#/, '').split('/');
  if (PRODUCTS[parts[0]]) productSel.value = parts[0];
  fill(datasetSel, PRODUCTS[productSel.value].datasets);
  if (parts[1]) datasetSel.value = pick(PRODUCTS[productSel.value].datasets, parts[1])[0];
  if (parts[2]) langSel.value = pick(LANGS, parts[2])[0];

  productSel.addEventListener('change', onProductChange);
  datasetSel.addEventListener('change', update);
  langSel.addEventListener('change', update);
  copyBtn.addEventListener('click', function () {
    copyFromTextarea(snippetBox, copyStatus, 'Copied. Paste it into your page’s HTML.');
  });
  update();

  if (htmlSel && htmlPreview && htmlSnippetBox && copyHtmlBtn) {
    fill(htmlSel, Object.keys(STATIC_TABLES).map(function (key) {
      return [key, STATIC_TABLES[key].label];
    }));
    htmlSel.addEventListener('change', function () {
      renderStaticTable(htmlSel.value);
    });
    copyHtmlBtn.addEventListener('click', function () {
      copyFromTextarea(htmlSnippetBox, copyHtmlStatus, 'Copied semantic HTML table with attribution.');
    });
    renderStaticTable(htmlSel.value);
  }
})();
