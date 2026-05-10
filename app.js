const STORAGE_KEY = 'scorellama-demo-v1';

const targetScores = { SAT: 1550, LSAT: 174, MCAT: 520 };
const sectionMap = {
  SAT: ['Math', 'Reading/Writing'],
  LSAT: ['Logical Reasoning', 'Reading Comp', 'Logic Games'],
  MCAT: ['C/P', 'CARS', 'B/B', 'P/S']
};

const seedEntries = [
  { date: '2026-04-06', exam: 'SAT', category: 'Full Practice Test', total: 1380, sections: { Math: 710, 'Reading/Writing': 670 }, minutes: 120, confidence: 'Medium', notes: 'Baseline. Time pressure on reading.' },
  { date: '2026-04-14', exam: 'SAT', category: 'Timed Section', total: 1430, sections: { Math: 740, 'Reading/Writing': 690 }, minutes: 80, confidence: 'Medium', notes: 'Math cleanup helped. Need evidence questions.' },
  { date: '2026-04-21', exam: 'SAT', category: 'Full Practice Test', total: 1470, sections: { Math: 760, 'Reading/Writing': 710 }, minutes: 110, confidence: 'High', notes: 'Reading fatigue after question 34.' },
  { date: '2026-05-05', exam: 'SAT', category: 'Full Practice Test', total: 1510, sections: { Math: 780, 'Reading/Writing': 730 }, minutes: 95, confidence: 'High', notes: 'Big jump. Still missing command-of-evidence.' },
  { date: '2026-04-18', exam: 'LSAT', category: 'Blind Review', total: 164, sections: { 'Logical Reasoning': 21, 'Reading Comp': 23, 'Logic Games': 22 }, minutes: 70, confidence: 'Medium', notes: 'Flaw questions leaking points.' },
  { date: '2026-05-04', exam: 'LSAT', category: 'Timed Section', total: 169, sections: { 'Logical Reasoning': 22, 'Reading Comp': 25, 'Logic Games': 23 }, minutes: 75, confidence: 'High', notes: 'Pacing felt cleaner.' },
  { date: '2026-04-20', exam: 'MCAT', category: 'Flashcards', total: 508, sections: { 'C/P': 126, CARS: 126, 'B/B': 128, 'P/S': 128 }, minutes: 95, confidence: 'Low', notes: 'CARS timing is ugly.' },
  { date: '2026-05-02', exam: 'MCAT', category: 'Full Practice Test', total: 514, sections: { 'C/P': 128, CARS: 127, 'B/B': 130, 'P/S': 129 }, minutes: 150, confidence: 'Medium', notes: 'B/B strong. CARS still slow.' }
];

let entries = loadEntries();
let activeExam = 'All';
let modalFormat = 'CSV';
let exportHistory = [
  { date: 'May 10', format: 'CSV', destination: 'Google Sheets', detail: '8 records' },
  { date: 'May 8', format: 'PDF', destination: 'Email to coach', detail: '6 records' },
  { date: 'May 5', format: 'JSON', destination: 'Google Drive', detail: '5 records' }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function cloneSeeds() {
  return seedEntries.map(entry => ({ ...entry, sections: { ...entry.sections } }));
}

function normalizeEntry(entry, index) {
  if (!entry || typeof entry !== 'object') return null;
  const exam = sectionMap[entry.exam] ? entry.exam : 'SAT';
  const date = /^\d{4}-\d{2}-\d{2}$/.test(entry.date || '') ? entry.date : '2026-05-10';
  const category = String(entry.category || 'Full Practice Test');
  const total = Number.isFinite(Number(entry.total)) ? Number(entry.total) : 0;
  const sections = sectionMap[exam].reduce((acc, sectionName) => {
    acc[sectionName] = Number(entry.sections?.[sectionName] || 0);
    return acc;
  }, {});
  return {
    id: entry.id || `${date}-${exam}-${index}`,
    date,
    exam,
    category,
    total,
    sections,
    minutes: Math.max(0, Number(entry.minutes || 0)),
    confidence: String(entry.confidence || 'Medium'),
    notes: String(entry.notes || 'No notes')
  };
}

function loadEntries() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!Array.isArray(raw)) return cloneSeeds();
    const normalized = raw.map(normalizeEntry).filter(Boolean);
    return normalized.length ? normalized : cloneSeeds();
  } catch {
    return cloneSeeds();
  }
}

function saveEntries() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>'"]/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[char]));
}

function fmtDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function sectionString(entry) {
  return Object.entries(entry.sections || {}).map(([key, value]) => `${key}: ${value}`).join('; ');
}

function sortedEntries(list = entries, direction = 'asc') {
  const sorted = [...list].sort((a, b) => a.date.localeCompare(b.date));
  return direction === 'desc' ? sorted.reverse() : sorted;
}

function filteredByExam() {
  return activeExam === 'All' ? entries : entries.filter(entry => entry.exam === activeExam);
}

function latestFor(exam) {
  return sortedEntries(entries.filter(entry => entry.exam === exam)).at(-1) || null;
}

function improvement(exam) {
  const examEntries = sortedEntries(entries.filter(entry => entry.exam === exam));
  return examEntries.length > 1 ? examEntries.at(-1).total - examEntries[0].total : 0;
}

function average(list) {
  return Math.round(list.reduce((sum, entry) => sum + Number(entry.total || 0), 0) / (list.length || 1));
}

function toast(message, detail = '') {
  const zone = $('#toastZone');
  if (!zone) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.innerHTML = `${escapeHTML(message)}${detail ? `<br><span>${escapeHTML(detail)}</span>` : ''}`;
  zone.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

function renderStats() {
  const statGrid = $('#statGrid');
  if (!statGrid) return;
  const latestSAT = latestFor('SAT');
  const latestLSAT = latestFor('LSAT');
  const latestMCAT = latestFor('MCAT');
  const totalMinutes = entries.reduce((sum, entry) => sum + Number(entry.minutes || 0), 0);
  const stats = [
    ['Latest SAT', latestSAT?.total || '—', latestSAT ? `${Math.max(0, targetScores.SAT - latestSAT.total)} pts to 1550` : 'No SAT entries yet'],
    ['Latest LSAT', latestLSAT?.total || '—', latestLSAT ? `${Math.max(0, targetScores.LSAT - latestLSAT.total)} pts to 174` : 'No LSAT entries yet'],
    ['Latest MCAT', latestMCAT?.total || '—', latestMCAT ? `${Math.max(0, targetScores.MCAT - latestMCAT.total)} pts to 520` : 'No MCAT entries yet'],
    ['Study minutes', totalMinutes, `${entries.length} score entries`]
  ];
  statGrid.innerHTML = stats.map(([label, value, delta]) => `
    <article class="glass-card stat-card"><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong><em>${escapeHTML(delta)}</em></article>
  `).join('');

  // Use the most recently added entry for the hero, not just the highest/oldest exam bucket.
  // This makes the dashboard immediately reflect a score the student just submitted.
  const activeLatest = entries.at(-1) || latestSAT || sortedEntries(entries).at(-1);
  const activeTarget = activeLatest ? targetScores[activeLatest.exam] : targetScores.SAT;
  const pct = activeLatest ? Math.max(0, Math.min(100, Math.round((activeLatest.total / activeTarget) * 100))) : 0;
  $('#progressPercent').textContent = `${pct}%`;
  $('#targetScoreHero').textContent = `${activeTarget} ${activeLatest?.exam || 'SAT'}`;
  $('#activeGoalTitle').textContent = `${activeLatest?.exam || 'SAT'} ${activeTarget}`;
  $('#activeGoalSubcopy').textContent = activeLatest
    ? `Most recent entry: ${activeLatest.total} · ${Math.max(0, activeTarget - activeLatest.total)} points left`
    : 'Add a practice score to start tracking.';
  const ring = $('#ringFg');
  if (ring) ring.style.strokeDashoffset = String(414 - (414 * pct / 100));
}

function renderTable() {
  const tbody = $('#scoreTable');
  if (!tbody) return;
  tbody.innerHTML = sortedEntries(entries, 'desc').map(entry => `
    <tr>
      <td>${escapeHTML(fmtDate(entry.date))}</td>
      <td>${escapeHTML(entry.exam)}</td>
      <td>${escapeHTML(entry.category)}</td>
      <td><strong>${escapeHTML(entry.total)}</strong></td>
      <td>${escapeHTML(entry.minutes)} min</td>
      <td>${escapeHTML(entry.notes)}</td>
    </tr>
  `).join('') || '<tr><td colspan="6">No score entries yet.</td></tr>';
}

function renderInsights() {
  const insights = $('#insightsList');
  if (!insights) return;
  const sat = latestFor('SAT');
  const lsat = latestFor('LSAT');
  const mcat = latestFor('MCAT');
  const cards = [
    ['🦙', 'SAT bottle is almost full', sat ? `${sat.total}/${targetScores.SAT}. Reading/Writing is the remaining leak.` : 'Add SAT entries to unlock a focused recommendation.'],
    ['🔥', 'Momentum is real', `SAT improved ${improvement('SAT')} points across ${entries.filter(entry => entry.exam === 'SAT').length} entries.`],
    ['🧠', 'LSAT needs precision', lsat ? `Latest LSAT ${lsat.total}; flaw and assumption questions are the best next drill.` : 'Add LSAT entries to compare reasoning patterns.'],
    ['⏱️', 'MCAT CARS pacing', mcat ? `Latest MCAT ${mcat.total}; CARS is lowest relative section.` : 'Add MCAT entries to surface the lowest section.']
  ];
  insights.innerHTML = cards.map(([icon, title, body]) => `
    <div class="insight"><strong>${escapeHTML(icon)}</strong><div><b>${escapeHTML(title)}</b><span>${escapeHTML(body)}</span></div></div>
  `).join('');
}

function renderChart() {
  const svg = $('#trendChart');
  if (!svg) return;
  const chartEntries = sortedEntries(filteredByExam());
  const width = 720;
  const height = 260;
  const pad = 34;
  if (!chartEntries.length) {
    svg.innerHTML = `<text class="axis-label" x="${pad}" y="${height / 2}">No scores match this filter yet.</text>`;
    return;
  }
  const totals = chartEntries.map(entry => Number(entry.total || 0));
  const min = Math.min(...totals) - 20;
  const max = Math.max(...totals) + 20;
  const span = Math.max(1, max - min);
  const xFor = index => pad + (index * Math.max(1, (width - pad * 2) / Math.max(1, chartEntries.length - 1)));
  const yFor = value => height - pad - ((value - min) / span) * (height - pad * 2);
  const points = chartEntries.map((entry, index) => `${xFor(index)},${yFor(entry.total)}`).join(' ');
  svg.innerHTML = `
    <line class="axis" x1="${pad}" y1="${height - pad}" x2="${width - pad}" y2="${height - pad}"/>
    <line class="axis" x1="${pad}" y1="${pad}" x2="${pad}" y2="${height - pad}"/>
    <polyline class="trend-line" points="${points}"/>
    ${chartEntries.map((entry, index) => `
      <circle class="trend-dot" cx="${xFor(index)}" cy="${yFor(entry.total)}" r="8"><title>${escapeHTML(entry.exam)} ${escapeHTML(entry.total)}</title></circle>
      <text class="axis-label" x="${xFor(index) - 16}" y="${height - 9}">${escapeHTML(entry.exam)}</text>
    `).join('')}
  `;
}

function setRoute(route) {
  $$('.page').forEach(page => page.classList.toggle('active', page.dataset.page === route));
  $$('.nav-pill').forEach(button => button.classList.toggle('active', button.dataset.route === route));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (route === 'advanced') renderPreview();
  if (route === 'cloud') renderCloud();
}

function buildSectionInputs(exam) {
  const wrap = $('#sectionInputs');
  if (!wrap) return;
  wrap.innerHTML = sectionMap[exam].map(section => `
    <label>${escapeHTML(section)}<input name="section-${escapeHTML(section)}" type="number" min="0" required /></label>
  `).join('');
}

function csvFor(rows) {
  return rows.map(row => row.map(value => `"${String(value ?? '').replaceAll('"', '""')}"`).join(',')).join('\n');
}

function download(filename, content, type = 'text/plain') {
  const blob = content instanceof Blob ? content : new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  setTimeout(() => {
    URL.revokeObjectURL(url);
    anchor.remove();
  }, 0);
}

function rowsForExport(list = entries) {
  return [
    ['Date', 'Exam', 'Category', 'Total Score', 'Section Scores', 'Study Minutes', 'Confidence', 'Notes'],
    ...list.map(entry => [entry.date, entry.exam, entry.category, entry.total, sectionString(entry), entry.minutes, entry.confidence, entry.notes])
  ];
}

function exportSimple() {
  download('scorellama-score-report.csv', csvFor(rowsForExport()), 'text/csv;charset=utf-8');
  toast('Simple export downloaded', 'CSV opens cleanly in Excel or Google Sheets.');
}

function currentModalRows() {
  const start = $('#startDate')?.value || '';
  const end = $('#endDate')?.value || '';
  const exam = $('#modalExamFilter')?.value || 'All';
  const category = $('#modalCategoryFilter')?.value || 'All';
  return entries.filter(entry => (
    (!start || entry.date >= start) &&
    (!end || entry.date <= end) &&
    (exam === 'All' || entry.exam === exam) &&
    (category === 'All' || entry.category === category)
  )).sort((a, b) => b.date.localeCompare(a.date));
}

function renderPreview() {
  const rows = currentModalRows();
  const tbody = $('#previewTable');
  if (tbody) {
    tbody.innerHTML = rows.map(entry => `
      <tr><td>${escapeHTML(fmtDate(entry.date))}</td><td>${escapeHTML(entry.exam)}</td><td>${escapeHTML(entry.category)}</td><td><strong>${escapeHTML(entry.total)}</strong></td></tr>
    `).join('') || '<tr><td colspan="4">No rows match filters.</td></tr>';
  }
  const summary = $('#exportSummary');
  if (!summary) return;
  const exams = [...new Set(rows.map(entry => entry.exam))];
  if (!rows.length) {
    summary.textContent = 'No records match these filters. Adjust dates, exam, or category before exporting.';
  } else if (exams.length > 1) {
    const bestByExam = exams.map(exam => `${exam} best ${Math.max(...rows.filter(row => row.exam === exam).map(row => row.total))}`).join(' · ');
    summary.textContent = `You are about to export ${rows.length} records across ${exams.join(', ')}. ${bestByExam}. Mixed exam scales stay separate in the report.`;
  } else {
    const best = Math.max(...rows.map(entry => entry.total), 0);
    const chronological = [...rows].sort((a, b) => a.date.localeCompare(b.date));
    summary.textContent = `You are about to export ${rows.length} ${exams[0]} records. Average score: ${average(rows)}. Best score: ${best}. Improvement: ${rows.length > 1 ? chronological.at(-1).total - chronological[0].total : 0}.`;
  }
}

function pdfEscape(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[^\x20-\x7E]/g, '')
    .replace(/[\\()]/g, match => `\\${match}`);
}

function wrapText(text, width = 92) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = '';
  words.forEach(word => {
    if ((line + ' ' + word).trim().length > width) {
      if (line) lines.push(line);
      line = word;
    } else {
      line = `${line} ${word}`.trim();
    }
  });
  if (line) lines.push(line);
  return lines.length ? lines : [''];
}

function makePdf(rows, filename) {
  const lines = [
    'ScoreLlama Progress Report',
    `${rows.length} records | Average ${rows.length ? average(rows) : 0}`,
    `Generated ${new Date().toLocaleDateString()}`,
    ''
  ];
  rows.forEach(entry => {
    const row = `${entry.date} | ${entry.exam} | ${entry.category} | ${entry.total} | ${sectionString(entry)} | ${entry.notes}`;
    lines.push(...wrapText(row));
  });
  const visibleLines = lines.slice(0, 36);
  const stream = [
    'BT',
    '/F1 18 Tf',
    '72 760 Td',
    `(${pdfEscape(visibleLines.shift() || filename)}) Tj`,
    '/F1 10 Tf',
    ...visibleLines.map(line => `0 -18 Td (${pdfEscape(line)}) Tj`),
    'ET'
  ].join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach(offset => {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf], { type: 'application/pdf' });
}

function safeFilename(value) {
  return (value || 'scorellama-export').trim().replace(/[^a-z0-9-_]+/gi, '-').replace(/^-+|-+$/g, '') || 'scorellama-export';
}

function addHistory(format, destination, detail) {
  const date = new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  exportHistory = [{ date, format, destination, detail }, ...exportHistory].slice(0, 6);
  renderCloud();
}

function runAdvancedExport() {
  const rows = currentModalRows();
  const filename = safeFilename($('#filenameInput')?.value);
  const loading = $('#loadingStrip');
  const button = $('#runAdvancedExport');
  loading?.classList.add('active');
  button?.setAttribute('disabled', 'true');
  setTimeout(() => {
    loading?.classList.remove('active');
    button?.removeAttribute('disabled');
    if (modalFormat === 'JSON') {
      download(`${filename}.json`, JSON.stringify(rows, null, 2), 'application/json;charset=utf-8');
    } else if (modalFormat === 'PDF') {
      download(`${filename}.pdf`, makePdf(rows, filename), 'application/pdf');
    } else {
      download(`${filename}.csv`, csvFor(rowsForExport(rows)), 'text/csv;charset=utf-8');
    }
    addHistory(modalFormat, 'Downloaded locally', `${rows.length} records`);
    toast('Advanced export ready', `${modalFormat} report prepared with ${rows.length} rows.`);
  }, 650);
}

function renderCloud() {
  const dest = $('#destinationGrid');
  if (dest) {
    dest.innerHTML = [
      ['Google Drive', 'Connected · last sync 2 min ago'],
      ['OneDrive', 'Ready · Vanderbilt account'],
      ['Dropbox', 'Paused · needs approval']
    ].map(([name, detail]) => `
      <div class="destination"><div><b>${escapeHTML(name)}</b><span>${escapeHTML(detail)}</span></div><span class="status-pill live">sync</span></div>
    `).join('');
  }
  const history = $('#historyList');
  if (history) {
    history.innerHTML = exportHistory.map(item => `
      <div class="history-item"><div><b>${escapeHTML(item.date)} · ${escapeHTML(item.format)}</b><span>${escapeHTML(item.destination)}</span></div><span class="status-pill">${escapeHTML(item.detail)}</span></div>
    `).join('');
  }
}

async function copyShareLink() {
  const link = $('#shareLinkText')?.textContent?.trim() || 'https://scorellama.app/s/llama-1490';
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(link);
    else {
      const input = document.createElement('input');
      input.value = link;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
    }
    toast('Share link copied', link);
  } catch {
    toast('Share link ready', link);
  }
}

function cloudAction(id) {
  const rows = currentModalRows();
  if (id === 'emailReport') {
    const recipient = $('#emailRecipient')?.value || 'coach@example.com';
    const template = $('#templateSelect')?.value || 'Student Summary';
    addHistory('PDF', `Email mock to ${recipient}`, `${template} · ${rows.length} records`);
    toast('Email report queued', `${template} prepared for ${recipient}.`);
  }
  if (id === 'sheetsSync') {
    addHistory('Sheets', 'Google Sheets mock sync', `${entries.length} rows`);
    toast('Google Sheets sync mocked', 'A live product would append these rows to a sheet.');
  }
  if (id === 'scheduleExport') {
    const cadence = $('#scheduleCadence')?.value || 'Weekly';
    addHistory('Schedule', cadence, 'automation armed');
    toast('Scheduled export saved', cadence);
  }
  if (id === 'addMockHistory') {
    addHistory('CSV', 'Manual mock history item', `${entries.length} records`);
    toast('Mock export added', 'History list updated.');
  }
}

function init() {
  $$('[data-route]').forEach(element => element.addEventListener('click', event => {
    event.preventDefault();
    setRoute(element.dataset.route);
  }));

  $('#resetDemo')?.addEventListener('click', () => {
    entries = cloneSeeds();
    saveEntries();
    renderAll();
    toast('Demo reset', 'Back to original ScoreLlama sample data.');
  });

  $('#examFilter')?.addEventListener('change', event => {
    activeExam = event.target.value;
    renderChart();
  });

  ['simpleExportTop', 'simpleExportBottom'].forEach(id => $(`#${id}`)?.addEventListener('click', exportSimple));
  $('#openAddFromHero')?.addEventListener('click', () => setRoute('tracker'));

  const formExam = $('#formExam');
  formExam?.addEventListener('change', () => buildSectionInputs(formExam.value));
  if (formExam) buildSectionInputs(formExam.value);
  const dateInput = $('[name="date"]');
  if (dateInput) dateInput.value = new Date().toISOString().slice(0, 10);
  const totalInput = $('[name="total"]');
  if (totalInput) totalInput.value = 1510;

  $('#scoreForm')?.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const exam = formData.get('exam');
    const sections = {};
    sectionMap[exam].forEach(section => { sections[section] = Number(formData.get(`section-${section}`) || 0); });
    entries.push(normalizeEntry({
      id: crypto.randomUUID?.() || `${Date.now()}-${exam}`,
      date: formData.get('date'),
      exam,
      category: formData.get('category'),
      total: formData.get('total'),
      sections,
      minutes: formData.get('minutes'),
      confidence: formData.get('confidence'),
      notes: formData.get('notes') || 'No notes'
    }, entries.length));
    saveEntries();
    activeExam = exam;
    const dashboardFilter = $('#examFilter');
    if (dashboardFilter) dashboardFilter.value = exam;
    renderAll();
    setRoute('dashboard');
    const firstRow = $('#scoreTable tr');
    firstRow?.classList.add('just-added');
    setTimeout(() => firstRow?.classList.remove('just-added'), 4200);
    toast('Score entry added', `${exam} ${Number(formData.get('total'))} is now on the dashboard.`);
    event.currentTarget.reset();
    const dateInput = $('[name="date"]');
    if (dateInput) dateInput.value = new Date().toISOString().slice(0, 10);
    buildSectionInputs(exam);
  });

  $('#openExportModal')?.addEventListener('click', () => {
    renderPreview();
    const modal = $('#exportModal');
    if (modal?.showModal) modal.showModal();
    else modal?.setAttribute('open', '');
  });

  $$('.segment').forEach(button => button.addEventListener('click', () => {
    $$('.segment').forEach(segment => segment.classList.remove('active'));
    button.classList.add('active');
    modalFormat = button.dataset.format;
    renderPreview();
  }));

  ['startDate', 'endDate', 'modalExamFilter', 'modalCategoryFilter', 'filenameInput'].forEach(id => {
    $(`#${id}`)?.addEventListener('input', renderPreview);
    $(`#${id}`)?.addEventListener('change', renderPreview);
  });

  $('#runAdvancedExport')?.addEventListener('click', runAdvancedExport);
  $('#copyLink')?.addEventListener('click', copyShareLink);
  ['emailReport', 'sheetsSync', 'scheduleExport', 'addMockHistory'].forEach(id => {
    $(`#${id}`)?.addEventListener('click', () => cloudAction(id));
  });

  renderAll();
}

function renderAll() {
  renderStats();
  renderTable();
  renderInsights();
  renderChart();
  renderCloud();
  renderPreview();
}

document.addEventListener('DOMContentLoaded', init);
