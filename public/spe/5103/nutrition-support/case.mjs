import { downloadNotePdf } from './shared/note-pdf.mjs';
import { renderEMRView } from './shared/emr.mjs';
import { admittingDiagnosis, bedsideFeed, inpatientNotes, inpatientTables, procedure, pumpHistory } from './inpatient-record.mjs';

const patient = {
  name: 'Elena Reyes', age: '58', sex: 'Female', mrn: 'SIM-5103-031',
  location: 'Surgical inpatient', admission: '11/13/2028 · 07:15 CT', height: '165 cm',
  diagnosis: admittingDiagnosis
};

const weightHistory = 'Date | Weight | Source\nAdmission | 66 kg | Standing scale\nOne month before admission | 69 kg | Outpatient chart';
const encounters = {
  en: {
    title: 'EN consult · 11/15/2028 · 11:00 CT',
    consult: 'Verify the running feed and recommend ongoing enteral nutrition.',
    chart: {
      'Weight History': weightHistory
    }
  },
  pn: {
    title: 'PN consult · 11/19/2028 · 09:00 CT',
    consult: 'Develop the initial parenteral nutrition recommendation.',
    chart: {
      'Weight History': weightHistory
    }
  }
};

const element = id => document.getElementById(id);
function readNote(stage) {
  try {
    return JSON.parse(localStorage.getItem(`nfs5103-elena-${stage}`));
  } catch {
    return null;
  }
}
const enExportKey = 'nfs5103-elena-en-pdf-exported';
function hasEnExport(getStorage) {
  try {
    return getStorage().getItem(enExportKey) === 'true';
  } catch {
    return false;
  }
}
const enExported = hasEnExport(() => localStorage) || hasEnExport(() => sessionStorage);
const params = new URLSearchParams(location.search);
const facultyPreview = location.hostname === 'deploy-preview-1--twugpnd-learning-activities.netlify.app'
  && params.get('view') === 'faculty';
const stage = (facultyPreview || enExported) && params.get('encounter') === 'pn' ? 'pn' : 'en';
if (facultyPreview) {
  const controls = element('faculty-preview');
  controls.hidden = false;
  controls.querySelector(`[data-phase="${stage}"]`).setAttribute('aria-current', 'page');
}
const encounter = encounters[stage];
element('encounter-heading').textContent = encounter.title;
const composer = element('note-composer');
const noteContext = element('note-context');
for (const [label, value] of [
  ['Admitting diagnosis', admittingDiagnosis], ['Current diet', 'NPO by mouth'],
  ['Height', patient.height], ['Admission weight', '66 kg'], ['Prior weight', '69 kg'],
  ['Admission BMI', '24.2 kg/m²'], ['Admission MST', '2'], ['Consult', encounter.title]
]) {
  const tile = document.createElement('div');
  const term = document.createElement('dt');
  const detail = document.createElement('dd');
  term.textContent = label;
  detail.textContent = value;
  tile.append(term, detail);
  noteContext.append(tile);
}
const form = element('nutrition-note');
const formulaCheck = element('formula-check');
if (stage === 'en') {
  formulaCheck.hidden = false;
  formulaCheck.querySelector('textarea').disabled = false;
}
const fields = Array.from(form.querySelectorAll('[name]:enabled'));
const savedNote = facultyPreview ? null : readNote(stage);
const encounterLink = element('other-encounter');
element('save-note').textContent = `Export ${stage.toUpperCase()} note as PDF`;
if (savedNote) {
  for (const field of fields) field.value = savedNote[field.name] ?? '';
}
const noteStatus = element('note-status');
const exportButton = element('save-note');
function showEncounterLink() {
  if (stage !== 'en') return;
  encounterLink.href = '?encounter=pn';
  encounterLink.textContent = 'Open updated chart';
  encounterLink.hidden = false;
}
if (!facultyPreview && enExported && stage === 'en') showEncounterLink();

form.addEventListener('submit', async event => {
  event.preventDefault();
  const note = Object.fromEntries(fields.map(field => [field.name, field.value.trim()]));
  if (fields.some(field => field.required && !note[field.name])) {
    noteStatus.textContent = 'Complete the required sections before exporting.';
    return;
  }

  exportButton.disabled = true;
  noteStatus.textContent = 'Generating your PDF…';
  try {
    const exportedAt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago', dateStyle: 'short', timeStyle: 'short', hourCycle: 'h23'
    }).format(new Date());
    const sections = fields.filter(field => note[field.name])
      .map(field => [field.labels[0].textContent.trim(), note[field.name]]);
    await downloadNotePdf(
      `NFS5103-Elena-Reyes-${stage.toUpperCase()}-Note.pdf`,
      'RD Nutrition Assessment / Progress Note',
      [
        `Simulation · ${patient.name} · ${encounter.title}`,
        `Exported ${exportedAt} CT`,
        `${admittingDiagnosis}. ${procedure}.`,
        'Admission weight 66 kg · Height 165 cm · MST 2'
      ],
      sections
    );
  } catch (error) {
    noteStatus.textContent = /cannot encode/i.test(error.message)
      ? 'PDF export could not render a character in your note. Replace any unusual symbols and try again.'
      : 'PDF export failed. Your entries are still here. Try again.';
    return;
  } finally {
    exportButton.disabled = false;
  }

  if (facultyPreview) {
    noteStatus.textContent = 'Preview PDF generated.';
    return;
  }

  try {
    if (stage === 'en') localStorage.setItem(enExportKey, 'true');
    localStorage.setItem(`nfs5103-elena-${stage}`, JSON.stringify(note));
  } catch {
    try {
      if (stage === 'en') sessionStorage.setItem(enExportKey, 'true');
    } catch {
      noteStatus.textContent = 'PDF generated. This browser could not unlock the updated chart because browser storage is blocked.';
      return;
    }
    noteStatus.textContent = 'PDF generated. Keep this tab open to continue. Your note could not be retained.';
    showEncounterLink();
    return;
  }

  noteStatus.textContent = stage === 'en'
    ? 'EN note exported. A new update is available in Elena’s chart.'
    : 'PN note exported. Submit your note PDF and PlayLab conversation export in Canvas.';
  showEncounterLink();
});

const chart = element('emr-workspace');
renderEMRView(chart, {
  caseData: {
    patient: { ...patient, encounter: encounter.title, consult: encounter.consult },
    chart: { Dashboard: "", Results: "", Flowsheets: "", Orders: "", MAR: "", Notes: inpatientNotes(stage), ...encounter.chart, Screening: "" },
    tables: inpatientTables(stage)
  },
  selectedTab: "Dashboard",
  onSelect(name) {
    if (name !== 'Notes') return;
    const panel = chart.querySelector('[role="tabpanel"]');
    const toolbar = document.createElement('div');
    toolbar.className = 'gpnd-nav notes-toolbar';
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = '+ Documentation';
    button.setAttribute('aria-controls', composer.id);
    button.setAttribute('aria-expanded', String(!composer.hidden));
    button.onclick = () => {
      composer.hidden = !composer.hidden;
      button.setAttribute('aria-expanded', String(!composer.hidden));
      if (!composer.hidden) composer.querySelector('select').focus();
    };
    toolbar.append(button);
    panel.prepend(toolbar);
    toolbar.after(composer);
  },
  assessmentLink: false
});

const room = element('patient-room');
const pump = element('pump-reading');
if (stage === 'en') {
  pump.hidden = false;
  element('pump-formula').textContent = bedsideFeed.formula;
  const dialog = element('pump-dialog');
  const history = element('pump-history');
  const keys = element('pump-keys');
  let mode = 'running';
  let hours = 1;
  function showPump() {
    const activeKey = document.activeElement?.textContent;
    const refocus = keys.contains(document.activeElement);
    const titles = { running: 'RUNNING', holding: 'HOLDING', history: 'HISTORY' };
    element('pump-mode').textContent = titles[mode];
    element('pump-value').textContent = mode === 'history' ? `Past ${hours} h` : bedsideFeed.rate;
    // At the simulated 11:00 clock, the preceding one, two, and three hours include 60, 90, and 120 minutes of feeding.
    const feedMl = [20, 30, 40][Math.min(hours, 3) - 1];
    element('pump-detail').textContent = mode === 'history'
      ? `FEED ${feedMl} mL · FLUSH 0 mL` : '40 mL fed · continuous';
    history.hidden = mode !== 'history';
    const options = {
      running: [['HOLD', () => { mode = 'holding'; }]],
      holding: [['RUN', () => { mode = 'running'; }], ['HISTORY', () => { mode = 'history'; }]],
      history: [['+ HOUR', () => { hours = Math.min(72, hours + 1); }], ['− HOUR', () => { hours = Math.max(1, hours - 1); }], ['DONE', () => { mode = 'holding'; }]]
    };
    keys.replaceChildren();
    for (const [label, action] of options[mode]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = `▸ ${label}`;
      button.onclick = () => { action(); showPump(); };
      keys.append(button);
    }
    if (refocus) (Array.from(keys.children).find(key => key.textContent === activeKey) ?? keys.firstElementChild).focus();
  }
  pump.onclick = () => {
    mode = 'running';
    hours = 1;
    history.open = false;
    showPump();
    dialog.showModal();
  };
  for (const [time, event] of pumpHistory) {
    const entry = document.createElement('li');
    entry.textContent = time + ' — ' + event;
    history.querySelector('ol').append(entry);
  }
} else {
  element('room-photo').src = 'room-pn.webp';
  element('room-photo').alt = 'Elena Reyes in a hospital bed beside a computer and IV pump';
}

const chartView = element('chart-view');
const openChart = element('open-chart');
element('back-room').addEventListener('click', () => {
  chartView.hidden = true;
  room.hidden = false;
  openChart.focus();
});
openChart.addEventListener('click', () => {
  room.hidden = true;
  chartView.hidden = false;
  chart.querySelector('[role="tab"][aria-selected="true"]').focus();
});

if (stage === 'pn') {
  element('encounter-workflow').hidden = facultyPreview;
  openChart.click();
}
