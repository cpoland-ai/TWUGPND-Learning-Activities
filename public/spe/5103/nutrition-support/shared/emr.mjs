import {REFERENCE_TAB} from './reference-catalog.mjs';
import {renderDietReference} from './reference-view.mjs';
import { clinicalText,flowSections } from './chart-format.mjs';
import {el} from './shared.mjs';
const lines=text=>String(text||'').split('\n').map(s=>s.trim()).filter(Boolean);
const pairs=text=>lines(text).filter(s=>s.includes(':')).map(s=>{const i=s.indexOf(':');return [s.slice(0,i),s.slice(i+1).trim()];});
function table(title,headers,rows){const card=el('section',undefined,{class:'emr-card'});card.append(el('h4',title));const wrap=el('div',undefined,{class:'emr-table-scroll',tabindex:'0',role:'region','aria-label':title+' table'}),t=el('table'),caption=el('caption',title,{class:'sr-only'}),head=el('thead'),tr=el('tr');headers.forEach(h=>tr.append(el('th',h,{scope:'col'})));head.append(tr);const body=el('tbody');for(const values of rows){const row=el('tr');values.forEach((v,i)=>row.append(el(i?'td':'th',v,i?{}:{scope:'row'})));body.append(row);}if(!rows.length){const row=el('tr');row.append(el('td','No entries recorded.',{colspan:String(headers.length)}));body.append(row);}t.append(caption,head,body);wrap.append(t);card.append(wrap);return card;}
function card(title,content){const s=el('section',undefined,{class:'emr-card'});s.append(el('h4',title));const b=el('div',undefined,{class:'emr-card-content'});if(typeof content==='string')b.append(el('p',content));else for(const n of content)b.append(n);s.append(b);return s;}
function inlineComments(panel,text,name,patient){let extra=lines(text).slice(1).filter(line=>!line.startsWith('•')&&!line.includes('|'));if(name==='Snapshot'){const facts=Object.values(patient).map(v=>String(v).toLowerCase().replace(/[.]$/,''));extra=extra.filter(line=>{if(panel.textContent.includes(line))return false;const at=line.indexOf(':');return at<0||!facts.includes(line.slice(at+1).trim().toLowerCase().replace(/[.]$/,''));});}else if(name!=='Orders')extra=extra.filter(line=>!line.includes(':'));if(extra.length){const block=el('div',undefined,{class:'emr-context'});for(const line of extra)block.append(el('p',line));panel.append(block);}}
function notes(text,updates=[]){const chunks=String(text||'').split(/\n\s*\n/).filter(s=>s.trim());const out=[];for(const chunk of chunks){const l=chunk.split('\n'),isHeading=/^(?:[A-Z][a-z]+ \d{1,2}, \d{4}|\d{1,2}\/\d{1,2}\/\d{4}(?: · \d{2}:\d{2} CT)?|\d{4}-\d{2}-\d{2}(?: \d{2}:\d{2}:\d{2})?)\s*[—–-]/.test(l[0]);if(isHeading||!out.length)out.push({title:l.shift(),body:l.join('\n')});else out.at(-1).body+='\n\n'+chunk;}for(const u of updates)out.unshift({title:u.title,body:u.content});return out;}
function renderNotes(panel,text,updates){const entries=notes(text,updates),layout=el('div',undefined,{class:'emr-notes'}),list=el('div',undefined,{class:'emr-note-list'}),reader=el('article',undefined,{class:'emr-note-reader','aria-label':'Selected clinical note'}),search=el('input',undefined,{type:'search',id:'note-search',placeholder:'Search notes'}),choices=el('div');list.append(el('label','Find a note',{for:'note-search'}),search,choices);let active=0;const choose=(i,focus=false)=>{active=i;for(const b of choices.querySelectorAll('button'))b.setAttribute('aria-pressed',String(Number(b.dataset.note)===i));const n=entries[i];const [stamp, type] = n.title.split(' — ');const [meta,...sections]=n.body.split('\n');reader.replaceChildren(el('p','SIGNED',{class:'emr-kicker'}),el('h4',type||n.title,{tabindex:'-1'}));if(type)reader.append(el('p',meta,{class:'provider-meta'}));for(const line of type?sections:[n.body]){const split=line.indexOf(': '),block=el('section',undefined,{class:'provider-section'});if(split>0)block.append(el('h5',line.slice(0,split)));block.append(el('p',split>0?line.slice(split+2):line));reader.append(block);}if(focus)reader.querySelector('h4').focus();};const render=()=>{choices.replaceChildren();entries.forEach((n,i)=>{if(search.value&&!((n.title+' '+n.body).toLowerCase().includes(search.value.toLowerCase())))return;const b=el('button',n.title,{type:'button','data-note':String(i),'aria-pressed':String(active===i)});b.onclick=()=>choose(i);choices.append(b);});if(!choices.children.length)choices.append(el('p','No matching notes.'));};search.oninput=render;render();if(entries.length)choose(0);else reader.append(el('p','No clinical notes documented.'));layout.append(list,reader);panel.append(layout);}
function renderNursingHistory(panel, { timestamps, groups }) {
 const history = table('Nursing assessment and intake/output history', ['Assessment / test', ...timestamps], []);
 history.classList.add('emr-nursing-history');
 const body = history.querySelector('tbody');
 body.replaceChildren();
 for (const { title, count, rows } of groups) {
  const heading = el('tr', undefined, { class: 'nursing-group' });
  const label = el('th', undefined, { scope: 'row' });
  const button = el('button', title, { type: 'button', 'aria-expanded': 'false' });
  label.append(button);
  heading.append(label, el('td', `${count} recorded ${count === 1 ? 'assessment' : 'assessments'}`, { colspan: String(timestamps.length) }));
  body.append(heading);
  const details = rows.map(([name, ...findings]) => {
   const row = el('tr');
   row.hidden = true;
   row.append(el('th', name, { scope: 'row' }), ...findings.map(value => el('td', value)));
   body.append(row);
   return row;
  });
  button.onclick = () => {
   const expanded = button.getAttribute('aria-expanded') === 'true';
   button.setAttribute('aria-expanded', String(!expanded));
   for (const row of details) row.hidden = expanded;
  };
 }
 panel.append(history);
}
export function renderChartPanel(panel,c,name,updates=[]){panel.replaceChildren(el('div',undefined,{class:'emr-panel-heading'}));panel.firstChild.append(el('h3',name==='Snapshot'?'Patient Snapshot':name==='MAR'?'Medication Administration Record':name==='Notes'?'Clinical Notes':name),el('span','CURRENT ENCOUNTER · READ ONLY',{class:'emr-kicker'}));const text=clinicalText(c.chart[name]),p=c.patient;
 if (name === 'Dashboard' && c.tables?.Dashboard) {
  for (const section of c.tables.Dashboard) panel.append(table(...section));
  return;
 }
 if (name === 'Flowsheets' && c.tables?.Flowsheets?.groups) {
  renderNursingHistory(panel, c.tables.Flowsheets);
  return;
 }
 const structuredTable = c.tables?.[name];
 if (structuredTable) {
  const tables = Array.isArray(structuredTable[0]) ? structuredTable : [structuredTable];
  for (const entry of tables) panel.append(table(...entry));
  return;
 }
 if(name==='Snapshot'){
  const grid=el('div',undefined,{class:'emr-snapshot-grid'}),vitals=pairs(clinicalText(c.chart.Vitals)).filter(([key])=>/temperature|heart rate|respiratory rate|blood pressure|oxygen saturation/i.test(key)),vitalGrid=el('div',undefined,{class:'emr-vital-grid'});for(const [label,value] of vitals){const d=el('div');d.append(el('span',label),el('strong',value));vitalGrid.append(d);}grid.append(card('Latest vital signs',[vitalGrid]));const info=el('dl',undefined,{class:'emr-info-list'});for(const [label,value] of [['Care location',p.location],['Primary diagnosis',p.diagnosis],['Nutrition consult',p.consult]]){const row=el('div');row.append(el('dt',label),el('dd',value));info.append(row);}grid.append(card('Encounter summary',[info]));panel.append(grid);const status=lines(text).filter(l=>/^(Current status|Oral meal|Oral intake)/.test(l));panel.append(card('Clinical status',status.map(s=>el('p',s))),card('Active clinical problem',p.diagnosis));
 }else if(name==='Results'){
  const records=lines(text),rows=[];for(let i=0;i<records.length;i++){const line=records[i],colon=line.indexOf(':');if(colon<1||/reference|interval/i.test(line.slice(0,colon)))continue;const following=records[i+1]||'',reference=/reference|interval/i.test(following)&&following.includes(':')?following.slice(following.indexOf(':')+1).trim():'Not recorded';rows.push([line.slice(0,colon),c.patient.encounter,line.slice(colon+1).trim(),reference]);}panel.append(table('Laboratory results',['Test','Date','Result','Reference interval'],rows));
 }else if(name==='Vitals'){
  panel.append(table('Recorded observations',['Observation','Value'],pairs(text)));
 }else if(name==='Weight History'){
  const records=lines(text).filter(s=>s.includes('|')).slice(1).map(s=>s.split('|').map(x=>x.trim()));panel.append(table('Weight measurements',['Date','Weight','Measurement source / context'],records));for(const line of lines(text).filter(s=>!s.includes('|')))panel.append(el('p',line,{class:'emr-context'}));
 }else if(name==='Flowsheets'){
  if(c.clinicalRecord){const record=c.clinicalRecord;panel.append(el('p','Nursing assessment recorded '+record.nursingTime.replace('T',' '),{class:'emr-context'}));for(const group of record.systems)panel.append(table(group.title,['Assessment component','Documentation'],group.rows));const io=record.io;panel.append(el('h4','Intake & Output'),el('p',io.start.replace('T',' ')+' — '+io.end.replace('T',' '),{class:'emr-context'}));if(io.intake.length||io.output.length){panel.append(table('INTAKE',['Source','Volume (mL)'],io.intake.map(([k,v])=>[k,String(v)])),table('OUTPUT',['Source','Volume (mL)'],io.output.map(([k,v])=>[k,String(v)])));const input=io.intake.reduce((sum,row)=>sum+row[1],0),output=io.output.reduce((sum,row)=>sum+row[1],0);panel.append(card('Recorded fluid balance','Intake '+input+' mL · Output '+output+' mL · Balance '+(input-output>=0?'+':'')+(input-output)+' mL'));}panel.append(el('p',io.note,{class:'emr-context'}));return;}
  const flow=flowSections(c);for(const group of flow.groups)panel.append(table(group.title,['Observation','Documentation'],group.rows));panel.append(table('HEIGHT / WEIGHT',['Date / measurement','Value','Source / context'],flow.measurements));
 }else if(name==='Orders'){
  panel.append(table('Encounter order summary',['Record','Order / documented details'],lines(text).filter(s=>s.startsWith('•')).map((s,i)=>[String(i+1),s.replace(/^•\s*/, '')])));
 }else if(name==='MAR'){
  if(c.clinicalRecord){const record=c.clinicalRecord;const mar=table('Medication Administration Record',['Medication','Dose / concentration','Route','Frequency','Administration time','Status','Administration details'],record.mar.map(r=>[r.medication,r.dose,r.route,r.frequency,r.time,r.status,r.documentation]));mar.classList.add('emr-mar');panel.append(mar);if(record.marNote)panel.append(el('p',record.marNote,{class:'emr-context'}));return;}
  panel.append(table('Medication and fluid administrations',['Medication / fluid','Administration'],pairs(text)));
 }else if(name==='Notes'){renderNotes(panel,text,updates);return;}
 if(!['Dashboard','Snapshot','Results','Flowsheets','Vitals','Orders','MAR','Notes','Weight History'].includes(name))panel.append(el('div',text,{class:'chart-record'}));
 if(['Snapshot','Results','Vitals','Orders','MAR'].includes(name))inlineComments(panel,text,name,p);
}
export function renderEMRView(host,{caseData:c,selectedTab='Snapshot',updates=[],onSelect=()=>{},assessmentLink=true,customPanel=()=>false,onReferenceUse=()=>{}}){
 const p=c.patient;host.replaceChildren();host.classList.add('emr-shell');const header=el('div',undefined,{class:'patient-header emr-banner'});header.append(el('p',p.location.toUpperCase()+' · NUTRITION CONSULTATION',{class:'emr-kicker'}),el('h3',p.name));const facts=el('dl',undefined,{class:'patient-facts'});for(const [label,value] of [['MRN',p.mrn],['Age / sex',p.age+' / '+p.sex],['Encounter',p.encounter],['Unit',p.location],['Admission',p.admission],['Height',p.height]]){const d=el('div');d.append(el('dt',label),el('dd',value));facts.append(d);}header.append(facts);const role=el('div',undefined,{class:'emr-role'});role.append(el('strong','Registered dietitian'),el('span','Chart review · Individual clinical encounter'));host.append(header,role);
 const layout=el('div',undefined,{class:'emr-layout'}),sidebar=el('aside',undefined,{class:'emr-sidebar','aria-label':'Patient summary'}),avatar=el('div',p.name.split(/\s+/).map(s=>s[0]).slice(0,2).join(''),{class:'emr-avatar','aria-hidden':'true'});sidebar.append(avatar,el('h3',p.name),el('p',p.age+' years · '+p.sex));for(const [label,value] of [['Primary diagnosis',p.diagnosis],['Care location',p.location],['Allergies / code status','Not documented']]){const s=el('section');s.append(el('h4',label),el('p',value));sidebar.append(s);}const work=el('div',undefined,{class:'emr-main'}),nav=el('div',undefined,{class:'chart-tabs',role:'tablist','aria-label':'Patient chart sections'}),panel=el('div',undefined,{class:'chart-panel',role:'tabpanel',id:'chart-panel',tabindex:'0'}),names=[...['Dashboard','Snapshot','Results','Flowsheets','Vitals','Orders','MAR','Notes','Weight History'].filter(name=>name in c.chart),...Object.keys(c.chart).filter(name=>!['Dashboard','Snapshot','Results','Flowsheets','Vitals','Orders','MAR','Notes','Weight History','Nutrition'].includes(name))],isReference=name=>['Clinical References',REFERENCE_TAB].includes(name);if(!names.some(isReference))names.push(REFERENCE_TAB);function select(i,focus=false){[...nav.children].forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1;});panel.setAttribute('aria-labelledby','chart-tab-'+i);if(isReference(names[i]))renderDietReference(panel,c,onReferenceUse);else if(!customPanel(panel,c,names[i],updates))renderChartPanel(panel,c,names[i],names[i]==='Notes'?updates:[]);onSelect(names[i]);if(focus)nav.children[i].focus();}
 names.forEach((name,i)=>{const b=el('button',isReference(name)?REFERENCE_TAB:name,{type:'button',role:'tab',id:'chart-tab-'+i,'aria-controls':'chart-panel'});b.onclick=()=>select(i);b.onkeydown=e=>{const n=e.key==='ArrowRight'?(i+1)%names.length:e.key==='ArrowLeft'?(i+names.length-1)%names.length:e.key==='Home'?0:e.key==='End'?names.length-1:null;if(n!==null){e.preventDefault();select(n,true);}};nav.append(b);});work.append(nav,panel);layout.append(sidebar,work);host.append(layout);const footer=el('div',undefined,{class:'emr-footer'});footer.append(el('span','SIMULATION — NOT FOR CLINICAL USE'));if(assessmentLink)footer.append(el('a','Open nutrition assessment workspace →',{href:'#assessment-heading'}));host.append(footer);select(Math.max(0,names.indexOf(selectedTab===REFERENCE_TAB?names.find(isReference):selectedTab)));
}
