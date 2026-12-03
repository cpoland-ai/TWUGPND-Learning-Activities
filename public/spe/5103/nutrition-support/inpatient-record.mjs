// Fictional longitudinal record for the NFS 5103 teaching simulation.
export const admittingDiagnosis = 'Adhesive partial small-bowel obstruction (ICD-10-CM K56.51)';
export const procedure = 'Exploratory laparotomy, lysis of adhesions, and segmental ileal resection with primary anastomosis';
export const bedsideFeed = {
  formula: 'Standard Fiber 1.2',
  rate: '20 mL/hr',
  route: 'Postpyloric feeding tube'
};
const vitals = [
  ['11/13/2028 · 07:15 CT', '101/64', '114', '24', '37.7 °C', '96% room air'],
  ['11/14/2028 · 06:00 CT', '108/67', '105', '22', '38.0 °C', '96% on 2 L/min NC'],
  ['11/15/2028 · 06:00 CT', '108/66', '102', '22', '37.8 °C', '96% on 2 L/min NC']
];
const labs = [
  ['Sodium (mmol/L)', '134', '137', '139'],
  ['Potassium (mmol/L)', '3.4', '3.6', '3.8'],
  ['Magnesium (mg/dL)', '1.6', '1.7', '1.8'],
  ['Phosphorus (mg/dL)', '2.8', '2.9', '3.1'],
  ['Creatinine (mg/dL)', '1.1', '0.9', '0.8'],
  ['Glucose (mg/dL)', '121', '118', '112'],
  ['WBC (×10³/µL)', '15.1', '14.0', '12.8'],
  ['Hemoglobin (g/dL)', '12.6', '10.9', '10.4']
];
const notes = [
  ['11/15/2028 · 08:30 CT — Nursing enteral feed initiation', `Pre-administration assessment: Awake and able to report symptoms. No nausea or emesis at start of shift. Postpyloric tube secured at the nose; external mark unchanged from handoff.
Intervention: Reviewed surgical order and prior radiology report. Elevated head of bed and initiated ${bedsideFeed.formula} at ${bedsideFeed.rate} via the postpyloric tube. Oral intake remains on hold.
Response and follow-up: No immediate discomfort with initiation. Record actual delivered volume in intake and output and reassess for new distention, nausea, or emesis.`],
  ['11/15/2028 · 08:00 CT — Surgery progress note', `Interval events: Postoperative day 2. Passed flatus overnight; no stool recorded. Feeding tube position confirmed on yesterday’s radiograph.
Subjective: Incisional pain with movement and fatigue. Denies vomiting overnight.
Objective: Awake, on 2 L/min nasal cannula. BP 108/66, HR 102. Abdomen soft and less distended than yesterday, with tenderness at the incision. No rebound or guarding. Midline dressing dry.
Assessment: Recovering after open adhesiolysis and ileal resection for adhesive obstruction. Hemodynamically stable.
Plan: Keep NPO by mouth. Postpyloric access cleared for the ordered low-rate feeding trial. Continue IV fluids and strict intake/output. Follow abdominal exam and symptom trend during the trial.`],
  ['11/15/2028 · 06:30 CT — Nursing shift assessment', `General and respiratory: Alert, answers questions appropriately. Respirations unlabored at rest on 2 L/min nasal cannula.
Pain and mobility: Reports incisional pain 3/10 at rest and 6/10 with movement. Requires one-person assistance to sit at the edge of the bed.
GI and wound: Abdomen mildly distended and soft. Reports flatus overnight. No emesis recorded. Midline dressing dry and intact.
Lines and nutrition: Nasal feeding tube secured. Feed has not yet started. Peripheral IV site soft without redness or swelling; lactated Ringer’s infusing at 75 mL/hr. NPO by mouth.`],
  ['11/14/2028 · 14:20 CT — Radiology feeding tube placement', `Indication: Verify position of weighted enteric feeding tube before use.
Technique: Single portable abdominal radiograph.
Findings: Enteric tube courses below the diaphragm and across the duodenum. Tip projects beyond the ligament of Treitz.
Impression: Postpyloric feeding tube tip in the proximal jejunum.`],
  ['11/14/2028 · 10:00 CT — Physical therapy evaluation', `Subjective: Willing to sit up; reports pulling discomfort at the incision with rolling.
Mobility: Required assistance for log roll and supine-to-sit. Sat at the edge of bed with feet supported. Deferred standing because of pain and fatigue.
Response: Returned to supine with assistance. Bedside RN present at handoff.
Plan: Continue progressive bed mobility and transfers as tolerated; coordinate with nursing around symptom control.`],
  ['11/14/2028 · 07:30 CT — Surgery progress note', `Interval events: Transferred from PACU to the surgical floor overnight. No oral intake.
Subjective: Incisional pain with repositioning. No flatus reported at this assessment.
Objective: Abdomen mildly distended, improved from presentation, with expected peri-incisional tenderness. Dressing intact. On 2 L/min nasal cannula.
Assessment: Postoperative day 1 following resection of nonviable ileum for adhesive obstruction.
Plan: Continue bowel rest, IV hydration and intake/output monitoring. Reassess bowel function and verify feeding access before use.`],
  ['11/13/2028 · 18:10 CT — Anesthesia recovery note', `Procedure: Exploratory laparotomy and small bowel resection under general anesthesia.
Airway and oxygenation: Extubated in the operating room. Breathing spontaneously on supplemental oxygen in PACU.
Recovery: Awake and following commands after emergence. Postoperative pain and nausea monitored. Peripheral IV maintained.
Disposition: Handoff to the surgical floor with supplemental oxygen and routine postoperative monitoring.`],
  ['11/13/2028 · 15:40 CT — Operative report', `Preoperative diagnosis: Adhesive partial small-bowel obstruction with concern for compromised bowel.
Postoperative diagnosis: Adhesive small-bowel obstruction with a nonviable segment of ileum.
Procedure: ${procedure}.
Findings and course: An adhesive band tethered the ileum at the transition point. After release, the involved segment remained nonviable and was resected. Bowel continuity was restored with primary anastomosis. The obstruction was relieved and the remaining bowel appeared viable at the end of the operation.
Specimen and disposition: Ileal segment sent to pathology. Patient transferred to PACU after extubation.`],
  ['11/13/2028 · 10:15 CT — General Surgery consult', `History: Persistent abdominal pain, distention, vomiting, and poor intake. Symptoms persisted after initial ED management.
Exam: Distended abdomen with focal lower abdominal tenderness.
Data reviewed: Admission WBC 15.1 ×10³/µL. CT shows a small-bowel transition point with concern for compromised bowel.
Assessment and plan: Adhesive partial small-bowel obstruction with concern for threatened bowel. Keep NPO, continue IV hydration, and proceed with operative evaluation.`],
  ['11/13/2028 · 08:30 CT — Admitting RN · MST', `Unintentional weight loss: Reports losing approximately 3 kg over one month (1 point).
Appetite: Eating poorly because of decreased appetite (1 point).
Screening result: MST 2. RD referral entered.`],
  ['11/13/2028 · 07:45 CT — Emergency medicine admission note', `Chief complaint: Abdominal pain and vomiting.
History: Worsening abdominal pain and distention with recurrent vomiting and reduced oral intake.
Exam: Alert, tachycardic, with abdominal distention and tenderness. Oxygen saturation 96% on room air.
Diagnostics and course: Peripheral IV placed and IV fluids started. CT concerning for partial small-bowel obstruction. General Surgery contacted for evaluation. Patient kept NPO pending surgical assessment.`]
];

const orders = [
  ['11/13/2028 · 08:00 CT', 'NPO; strict intake and output', 'Active'],
  ['11/13/2028 · 18:30 CT', 'Lactated Ringer’s 75 mL/hr IV', 'Active'],
  ['11/13/2028 · 18:30 CT', 'Supplemental oxygen by nasal cannula', 'Active'],
  ['11/14/2028 · 06:00 CT', 'Daily CBC and metabolic panel; magnesium and phosphorus monitored', 'Active'],
  ['11/15/2028 · 08:00 CT', `${bedsideFeed.formula} at ${bedsideFeed.rate} continuously via ${bedsideFeed.route}; RD consult for ongoing EN recommendations`, 'Active']
];
const mar = [
  ['11/13/2028 · 18:45 CT', 'Lactated Ringer’s', 'IV', '75 mL/hr infusion started'],
  ['11/14/2028 · 06:00 CT', 'Lactated Ringer’s', 'IV', 'Infusion verified at 75 mL/hr'],
  ['11/15/2028 · 06:00 CT', 'Lactated Ringer’s', 'IV', 'Infusion verified at 75 mL/hr']
];
// Nonoverlapping observation windows; recorded net excludes unmeasured losses.
const io = [
  ['11/13/2028 18:45 – 11/14/2028 06:00 CT', 844, 0, 550, 240],
  ['11/14/2028 06:00 – 11/15/2028 06:00 CT', 1800, 0, 1080, 180],
  ['11/15/2028 06:00–08:30 CT', 187, 0, 150, 0],
  ['11/15/2028 08:30–11:00 CT', 188, 40, 125, 0]
];
const laterIo = [
  ['11/15/2028 11:00 – 11/16/2028 06:00 CT', 1425, 380, 820, 0],
  ['11/16/2028 06:00 – 11/17/2028 06:00 CT', 1800, 480, 1200, 0],
  ['11/17/2028 06:00 – 11/18/2028 06:00 CT', 1800, 460, 1050, 320],
  ['11/18/2028 06:00 – 11/19/2028 06:00 CT', 1800, 0, 1100, 620]
];
const bedside = [
  ['11/14/2028 · 14:30 CT', 'Lines / Tubes / Drains', 'Postpyloric tube secured; tip position documented by radiology.'],
  ['11/15/2028 · 06:30 CT', 'Neurologic', 'Alert; answers questions appropriately.'],
  ['11/15/2028 · 06:30 CT', 'Cardiovascular', 'BP 108/66 mmHg; HR 102 bpm at 06:00.'],
  ['11/15/2028 · 06:30 CT', 'Respiratory', 'Unlabored at rest on 2 L/min nasal cannula.'],
  ['11/15/2028 · 06:30 CT', 'GI / Nutrition', 'Abdomen soft and mildly distended. Flatus reported. No stool or emesis overnight.'],
  ['11/15/2028 · 06:30 CT', 'GU', 'Urine output measured; see Intake & Output.'],
  ['11/15/2028 · 06:30 CT', 'Skin / Integumentary', 'Midline dressing dry and intact.'],
  ['11/15/2028 · 06:30 CT', 'Mobility / Safety', 'One-person assistance to sit at edge of bed.'],
  ['11/15/2028 · 06:30 CT', 'Pain', 'Incisional pain 3/10 at rest, 6/10 with movement.'],
  ['11/15/2028 · 06:30 CT', 'Lines / Tubes / Drains', 'Feeding tube secured. Peripheral IV without redness or swelling.'],
  ['11/15/2028 · 08:30 CT', 'GI / Nutrition', 'Feed started with head of bed elevated. NPO by mouth. See bedside pump for delivery history.'],
  ['11/15/2028 · 11:00 CT', 'GI / Nutrition', 'No emesis recorded since feed start.']
];
const laterBedside = [
  ['11/16/2028 · 06:00 CT', 'GI / Nutrition', 'No emesis overnight. Postpyloric feed at ordered starter rate.'],
  ['11/18/2028 · 05:00 CT', 'GI / Nutrition', 'Emesis and increased distention. Feed paused; surgical team notified.'],
  ['11/18/2028 · 06:00 CT', 'Lines / Tubes / Drains', 'Separate NG tube to suction per order.'],
  ['11/18/2028 · 16:20 CT', 'Lines / Tubes / Drains', 'Right basilic PICC placed and cleared for use per procedure note.'],
  ['11/19/2028 · 06:15 CT', 'GI / Nutrition', 'Persistent distention. Bilious NG output. Enteral feed remains held.'],
  ['11/19/2028 · 06:15 CT', 'Skin / Integumentary', 'PICC dressing clean, dry, and intact.']
];
const systems = [
  'Neurologic', 'Cardiovascular', 'Respiratory', 'GI / Nutrition', 'GU',
  'Skin / Integumentary', 'Mobility / Safety', 'Pain', 'Lines / Tubes / Drains'
];
const volume = new Intl.NumberFormat('en-US');
function flowsheets(pn) {
  const observations = pn ? [...bedside, ...laterBedside] : bedside;
  const windows = pn ? [...io, ...laterIo] : io;
  const periods = windows.map(([window, iv, feed, urine, gi]) => {
    const endTime = window.split('–').at(-1).trim();
    const timestamp = endTime.includes('/') ? endTime.replace(' ', ' · ') : window.split(' ')[0] + ' · ' + endTime;
    return [timestamp, [window, ...[iv, feed, urine, gi, iv + feed - urine - gi].map(value => volume.format(value))]];
  });
  const timestamps = [...new Set([...observations, ...periods].map(([timestamp]) => timestamp))]
    .sort((a, b) => a.localeCompare(b));
  const groups = systems.map(system => {
    const findings = new Map(observations.filter(([, name]) => name === system).map(([time, , value]) => [time, value]));
    return { title: system, count: findings.size, rows: [['Assessment findings', ...timestamps.map(time => findings.get(time) ?? '—')]] };
  });
  const values = new Map(periods);
  groups.push({
    title: 'Intake & Output',
    count: periods.length,
    rows: ['Observation window', 'IV (mL)', 'Enteral formula (mL)', 'Urine (mL)', 'GI output (mL)', 'Recorded net (mL)']
      .map((label, index) => [label, ...timestamps.map(time => values.get(time)?.[index] ?? '—')])
  });
  return { timestamps, groups };
}
export function inpatientTables(stage) {
  const pn = stage === 'pn';
  const observations = pn ? [...vitals, ['11/19/2028 · 06:00 CT', '112/68', '91', '20', '37.1 °C', '96% on 2 L/min NC']] : vitals;
  const vitalNames = ['Blood pressure (mmHg)', 'Heart rate (bpm)', 'Respiratory rate (/min)', 'Temperature', 'Oxygen saturation'];
  const obstruction = ['Adhesive partial small-bowel obstruction', 'K56.51'];
  return {
    Dashboard: [
      ['Vital sign history', ['Vital sign', ...observations.map(([time]) => time)], vitalNames.map((label, index) => [label, ...observations.map(row => row[index + 1])])],
      ['Active diagnoses', ['Diagnosis', 'ICD-10-CM'], pn ? [obstruction, ['Ileus, unspecified', 'K56.7']] : [obstruction]]
    ],
    Results: ['Laboratory results', ['Test', '11/13/2028 · 07:15 CT', '11/14/2028 · 06:00 CT', '11/15/2028 · 06:00 CT', ...(pn ? ['11/19/2028 · 06:00 CT'] : [])], pn ? labs.map((row, i) => [...row, ['136','3.5','1.7','2.6','0.9','142','—','—'][i]]).concat([['Triglycerides (mg/dL)','—','—','—','148']]) : labs],
    Orders: ['Provider orders', ['Entered', 'Order', 'Status'], pn ? [...orders.map(([day, order, status]) => [day, order, order.includes('Lactated') || order.includes(bedsideFeed.formula) ? 'Superseded' : status]), ['11/18/2028 · 05:45 CT', 'Hold EN; maintain NPO by mouth. NG tube to decompression.', 'Active'], ['11/18/2028 · 06:00 CT', 'Dextrose 5% in 0.45% sodium chloride at 75 mL/hr IV', 'Active'], ['11/19/2028 · 08:00 CT', 'RD consult for initial PN recommendation', 'Active']] : orders],
    MAR: ['Medication administration record', ['Time', 'Medication', 'Route', 'Administration'], pn ? [...mar, ['11/19/2028 · 06:00 CT','Dextrose 5% in 0.45% sodium chloride','IV','Infusing at 75 mL/hr']] : mar],
    Flowsheets: flowsheets(pn),
    Screening: ['Admission malnutrition screening', ['Time', 'Weight loss', 'Poor intake due to decreased appetite', 'MST total'], [['11/13/2028 · 08:30 CT', '3 kg unintentional · 1 point','Yes · 1 point','2 · At risk; RD referral']]]
  };
}
export const pumpHistory = [
  ['11/15/2028 · 08:30 CT', 'Feeding started'],
  ['11/15/2028 · 09:15 CT', 'Pump paused'],
  ['11/15/2028 · 09:45 CT', 'Feeding resumed']
];

export function inpatientNotes(stage) {
  const intervalNotes = [
    ['11/19/2028 · 08:00 CT — Surgery progress note', `Interval events: EN remains on hold. NG decompression yielded 620 mL over the prior 24 hours. Right arm PICC placed yesterday.
Subjective: Persistent bloating and intermittent nausea. No emesis overnight with decompression.
Objective: BP 112/68, HR 91, temperature 37.1 °C. Abdomen distended without guarding. Midline dressing dry. NG aspirate bilious. See Results for morning electrolyte and glucose trend.
Assessment: Persistent postoperative ileus following resection for adhesive obstruction. Unable to meet nutritional needs by the GI route at this time.
Plan: Maintain NPO and NG decompression. Continue IV fluids and strict intake/output. Obtain RD recommendations for initial PN and reassess bowel function daily.`],
    ['11/19/2028 · 06:15 CT — Nursing shift assessment', `GI: Reports bloating and intermittent nausea. No emesis overnight. NG secured and connected to suction; bilious output charted in intake/output. Feeding tube not in use.
Vascular access: Right arm PICC dressing clean, dry, and intact. Maintenance IV fluid infusing; see MAR for rate and solution.
Nutrition and follow-up: No oral intake or tube feeds overnight. Continue to document GI output and report changes in pain, distention, or emesis to the surgical team.`],
    ['11/18/2028 · 16:20 CT — Central line procedure note', `Indication: Central venous access for anticipated nutrition support.
Procedure: Right basilic PICC placed with ultrasound guidance using sterile technique. Catheter secured and sterile dressing applied.
Tip confirmation and disposition: Tip position verified at the cavoatrial junction and documented as cleared for use. No immediate complication noted.`],
    ['11/18/2028 · 05:45 CT — Surgery progress note', `Interval events: Increased abdominal distention and emesis overnight. Bedside RN paused the feed at 05:00 and notified the surgical team.
Subjective: Reports nausea and diffuse bloating.
Objective: Abdomen more distended than on prior exam. Imaging shows diffuse bowel dilation without a discrete transition point.
Assessment: Findings favor postoperative ileus.
Plan: Hold EN, maintain NPO by mouth, and decompress with a separate NG tube. Trend exam, electrolytes, and GI output.`],
    ['11/16/2028 · 06:15 CT — Nursing shift assessment', `GI and nutrition: Postpyloric feed ran at the ordered starter rate overnight. No emesis reported. Oral intake remains on hold.
Lines and wound: Feeding tube secured, peripheral IV infusing. Midline dressing intact.
Follow-up: Actual feed and IV volumes charted in intake/output. Continue serial abdominal assessment.`]
  ];
  const entries = stage === 'pn' ? [...intervalNotes, ...notes] : notes;
  return entries.map(([title, body]) => {
    const [time, type] = title.split(' — ');
    const author = /Surgery|Operative|Surgical|Central line/.test(type) ? 'Maya Patel, MD · General Surgery'
      : /RN|Nursing/.test(type) ? 'Jordan Ellis, RN'
      : /Radiology/.test(type) ? 'Morgan Chen, MD · Radiology'
      : /therapy/.test(type) ? 'Riley Morgan, PT'
      : /Anesthesia/.test(type) ? 'Avery Brooks, MD · Anesthesiology'
      : 'Taylor Reed, MD · Emergency Medicine';
    return title + '\n' + author + ' · ' + time + '\n' + (body.includes('\n') ? body : 'Documentation: ' + body);
  }).join('\n\n');
}
