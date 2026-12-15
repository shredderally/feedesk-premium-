(()=>{
const C=[['tuition','Tuition'],['pta','PTA'],['feeding','Feeding'],['transport','Transport'],['books','Books']],CN=Object.fromEntries(C);
const K='feedesk_v2',CF=window.FD_CONFIG||{},$=s=>document.querySelector(s);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cur=n=>'GHS '+(Math.round(n*100)/100).toLocaleString('en-GH',{maximumFractionDigits:2});
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),today=()=>new Date().toISOString().slice(0,10);
const blank=()=>({v:3,school:{name:'',phone:'',year:'2026/2027',term:'Term 1',deadline:''},amounts:{tuition:0,pta:0,feeding:0,transport:0,books:0},students:[],payments:[],audit:[],pin:null,salt:''});
let S=load(),unlocked=false,view='home',sid=null,q='',flt='all',msg='',dlg=null,pre=null,cloud=JSON.parse(localStorage.getItem('fd_cloud')||'null'),ver=null,sub=null,unsynced=false;
function load(){try{return Object.assign(blank(),JSON.parse(localStorage.getItem(K)))}catch(e){return blank()}}
function save(){localStorage.setItem(K,JSON.stringify(S));if(cloud&&sub)push()}
const act=()=>S.students.filter(s=>!s.archived),find=id=>S.students.find(s=>s.id===id);
const paid=(id,k)=>S.payments.filter(p=>p.sid===id&&!p.void&&(!k||p.cat===k)).reduce((a,p)=>a+p.amt,0);
const asg=(s,k)=>s.fees&&s.fees[k]!=null&&s.fees[k]!==''?+s.fees[k]:null;
const due=(s,k)=>asg(s,k)==null?0:asg(s,k)-paid(s.id,k);
const tot=s=>C.reduce((a,[k])=>a+(asg(s,k)||0),0),bal=s=>C.reduce((a,[k])=>a+due(s,k),0);
const status=(s,k)=>{const a=asg(s,k);if(a==null)return'N/A';const p=paid(s.id,k);return p>=a?'Paid':p>0?'Part':'Unpaid'};
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const v=id=>($('#'+id)||{}).value||'';
const phone=p=>{p=String(p).replace(/\D/g,'');return p.startsWith('0')?'233'+p.slice(1):p};
const mobile=()=>/Android|iPhone|iPad/i.test(navigator.userAgent);
function dl(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click()}
const ask=(t,cb,input)=>{dlg={t,cb,input};R()};
const say=m=>{msg=m;R()};

/* ---------- views ---------- */
const lockUI=m=>`<div class="lock"><h1>FeeDesk</h1><p class="mut">${m==='setup'?'Create a 4–6 digit PIN. The PIN locks the app. It does not encrypt your data.':'Enter your PIN'}</p><input id="p1" type="password" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="PIN">${m==='setup'?'<input id="p2" type="password" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="Confirm PIN">':''}<button onclick="A.${m==='setup'?'setPin':'login'}()">${m==='setup'?'Create PIN':'Unlock'}</button><div class="err">${esc(msg)}</div></div>`;
const card=(a,b)=>`<div class="card"><span>${a}</span><b>${b}</b></div>`;
const badge=(s,k)=>{const t=status(s,k);return`<span class="${t==='Paid'?'ok':t==='N/A'?'mut':'bad'}">${t}</span>`};
const payRow=p=>{const s=find(p.sid);return`<div class="row ${p.void?'void':''}"><div><b>${esc(s?s.name:'?')}</b><br><span class="mut">${CN[p.cat]} · ${p.date} · ${p.method}${p.ref?' · '+esc(p.ref):''}</span></div><b>${cur(p.amt)}</b></div>`};
function home(){const L=act(),ex=L.reduce((a,s)=>a+tot(s),0),co=L.reduce((a,s)=>a+paid(s.id),0),rec=S.payments.slice(-5).reverse();
return`<h2>${esc(S.school.name||'Your school')}</h2><div class="cards">${card('Pupils',L.length)}${card('Expected',cur(ex))}${card('Collected',cur(co))}${card('Outstanding',cur(ex-co))}${card('Pupils owing',L.filter(s=>bal(s)>0).length)}</div>
<h3>Recent payments</h3>${rec.length?rec.map(payRow).join(''):'<p class="mut">No payments yet.</p>'}
${!S.students.length?'<div class="box"><b>Empty.</b> Add a pupil, or try sample data.<br><button onclick="A.go(\'add\')">Add pupil</button><button class="g" onclick="A.sample()">Load sample data</button></div>':''}`}
const plist=()=>{let L=S.students.filter(s=>flt==='arch'?s.archived:!s.archived);const n=q.toLowerCase();
L=L.filter(s=>!n||[s.name,s.adm,s.cls,s.guardian].join(' ').toLowerCase().includes(n));
if(flt==='owing')L=L.filter(s=>bal(s)>0);if(flt==='clear')L=L.filter(s=>bal(s)<=0);
return L.length?L.map(s=>`<div class="row" onclick="A.open('${s.id}')"><div><b>${esc(s.name)}</b><br><span class="mut">${esc(s.cls)} · ${esc(s.adm)}</span></div><b class="${bal(s)>0?'bad':'ok'}">${bal(s)>0?cur(bal(s)):'Cleared'}</b></div>`).join(''):'<p class="mut">No pupils match.</p>'};
const pupils=()=>`<h2>Pupils</h2><input placeholder="Search name, ID, class" value="${esc(q)}" oninput="A.search(this.value)"><select onchange="A.flt(this.value)">${[['all','All active'],['owing','Owing'],['clear','Cleared'],['arch','Archived']].map(([k,n])=>`<option value="${k}"${flt===k?' selected':''}>${n}</option>`).join('')}</select><button onclick="A.go('add')">+ Add pupil</button><div id="list">${plist()}</div>`;
function form(){const s=sid?find(sid):null,f=s?s.fees:S.amounts;
return`<h2>${s?'Edit':'Add'} pupil</h2><input id="n" placeholder="Pupil name" value="${esc(s&&s.name)}"><input id="adm" placeholder="Admission / ID number" value="${esc(s&&s.adm)}"><input id="cls" placeholder="Class" value="${esc(s&&s.cls)}"><input id="g" placeholder="Parent / guardian name" value="${esc(s&&s.guardian)}"><input id="ph" inputmode="tel" placeholder="Guardian phone (0244…)" value="${esc(s&&s.phone)}">
<h3>Fees for this pupil (untick = not applicable)</h3>${C.map(([k,n])=>`<div class="na"><input type="checkbox" id="c_${k}"${f[k]!=null&&f[k]!==''?' checked':''}><label for="c_${k}">${n}</label><input type="number" min="0" step="0.01" id="a_${k}" value="${f[k]??S.amounts[k]}"></div>`).join('')}
<button onclick="A.saveStu()">Save</button><button class="g" onclick="A.go('${sid?'stu':'pupils'}')">Cancel</button>`}
function stu(){const s=find(sid);if(!s)return pupils();const pp=S.payments.filter(p=>p.sid===s.id).slice().reverse(),d=pre||{};
return`<h2>${esc(s.name)}</h2><p class="mut">${esc(s.cls)} · ${esc(s.adm)} · ${esc(s.guardian)} ${esc(s.phone)}${s.archived?' · ARCHIVED':''}</p>
<table><tr><th>Fee</th><th>Fee</th><th>Paid</th><th>Owing</th><th></th></tr>${C.map(([k,n])=>`<tr><td>${n}</td><td>${asg(s,k)==null?'–':asg(s,k)}</td><td>${asg(s,k)==null?'–':paid(s.id,k)}</td><td>${asg(s,k)==null?'–':due(s,k)}</td><td>${badge(s,k)}</td></tr>`).join('')}<tr><td><b>Total</b></td><td><b>${tot(s)}</b></td><td><b>${paid(s.id)}</b></td><td><b>${bal(s)}</b></td><td></td></tr></table>
<h3>Record payment</h3><select id="pc">${C.filter(([k])=>asg(s,k)!=null).map(([k,n])=>`<option value="${k}"${d.cat===k?' selected':''}>${n}</option>`).join('')}</select><input id="pa" type="number" min="0" step="0.01" placeholder="Amount (GHS)" value="${d.amt||''}"><input id="pd" type="date" value="${d.date||today()}"><select id="pm">${['Cash','Mobile Money','Bank Transfer','Cheque','Other'].map(m=>`<option${d.method===m?' selected':''}>${m}</option>`).join('')}</select><input id="pr" placeholder="Reference (optional)" value="${esc(d.ref)}"><input id="pn" placeholder="Note (optional)" value="${esc(d.note)}"><button onclick="A.pay()">Save payment</button>
<h3>Remind parent</h3><select id="rc"><option value="all">All outstanding</option>${C.filter(([k])=>asg(s,k)!=null&&due(s,k)>0).map(([k,n])=>`<option value="${k}">${n} only</option>`).join('')}</select><button onclick="A.remind('wa')">Open WhatsApp</button><button class="g" onclick="A.remind('sms')">Send SMS</button><p class="mut">You review the message, then press send yourself. Nothing is sent automatically.</p>
<h3>Payments</h3>${pp.length?pp.map(p=>`<div class="row ${p.void?'void':''}"><div>${cur(p.amt)} · ${CN[p.cat]}<br><span class="mut">${p.date} · ${p.method}${p.ref?' · '+esc(p.ref):''}${p.void?' · VOID: '+esc(p.void.reason):''}</span></div>${p.void?'':`<div><button class="g" onclick="A.fix('${p.id}')">Correct</button><button class="r" onclick="A.voidP('${p.id}')">Void</button></div>`}</div>`).join(''):'<p class="mut">None yet.</p>'}
<button class="g" onclick="A.go('add',true)">Edit pupil</button><button class="g" onclick="A.arch()">${s.archived?'Restore':'Archive'}</button>`}
function rep(){const wk=flt==='wk',from=new Date(Date.now()-7*864e5).toISOString().slice(0,10),L=act();
const rows=C.map(([k,n])=>{const ex=L.reduce((a,s)=>a+(asg(s,k)||0),0),pd=L.reduce((a,s)=>a+paid(s.id,k),0),per=S.payments.filter(p=>!p.void&&p.cat===k&&(!wk||p.date>=from)&&find(p.sid)&&!find(p.sid).archived).reduce((a,p)=>a+p.amt,0);return`<tr><td>${n}</td><td>${per}</td><td>${ex}</td><td>${ex-pd}</td></tr>`}).join('');
return`<h2>Reports</h2><select onchange="A.flt(this.value)"><option value="all"${wk?'':' selected'}>Termly (all time)</option><option value="wk"${wk?' selected':''}>Weekly (last 7 days)</option></select>
<table><tr><th>Category</th><th>Collected</th><th>Expected</th><th>Owing</th></tr>${rows}</table>
<h3>Transactions</h3><input placeholder="Search name, reference, method" oninput="A.tsearch(this.value)"><div id="tx">${txs('')}</div>`}
const txs=n=>{n=n.toLowerCase();const L=S.payments.slice().reverse().filter(p=>!n||[(find(p.sid)||{}).name,p.ref,p.method,CN[p.cat]].join(' ').toLowerCase().includes(n)).slice(0,60);return L.length?L.map(payRow).join(''):'<p class="mut">No transactions.</p>'};
function more(){const s=S.school;return`<h2>Settings</h2><div class="box"><h3>School</h3><input id="sn" placeholder="School name" value="${esc(s.name)}"><input id="sp" placeholder="School phone" value="${esc(s.phone)}"><input id="sy" placeholder="Academic year" value="${esc(s.year)}"><input id="st" placeholder="Term" value="${esc(s.term)}"><input id="sd" type="date" value="${esc(s.deadline)}"><h3>Default fee amounts (GHS) for new pupils</h3>${C.map(([k,n])=>`<label>${n}<input id="d_${k}" type="number" min="0" value="${S.amounts[k]}"></label>`).join('')}<button onclick="A.saveSet()">Save settings</button></div>
<div class="box"><h3>Data</h3><button onclick="A.backup()">Download backup (JSON)</button><button class="g" onclick="A.csv()">Export CSV</button><input id="rf" type="file" accept=".json" onchange="A.restore(this)"><p class="mut">Records live in this browser on this device. Download a backup every week.</p></div>
<div class="box"><h3>PIN</h3><input id="op" type="password" inputmode="numeric" placeholder="Current PIN"><input id="np" type="password" inputmode="numeric" maxlength="6" placeholder="New PIN (4–6 digits)"><button onclick="A.chPin()">Change PIN</button><button class="g" onclick="A.lock()">Lock now</button></div>
${cloudUI()}<div class="box"><h3>Sample data</h3><button class="g" onclick="A.sample()">Load sample</button><button class="g" onclick="A.rmSample()">Remove sample data</button><button class="r" onclick="A.wipe()">Erase everything</button></div>`}
function cloudUI(){if(!CF.SUPABASE_URL)return'<div class="box"><h3>Cloud (optional)</h3><p class="mut">Not set up. The app works fully on this phone. See README to switch on cloud records.</p></div>';
if(!cloud)return'<div class="box"><h3>Cloud records</h3><input id="ce" type="email" placeholder="Email"><input id="cp" type="password" placeholder="Password (8+ characters)"><button onclick="A.auth(\'in\')">Sign in</button><button class="g" onclick="A.auth(\'up\')">Create account</button></div>';
return`<div class="box"><h3>Cloud records</h3><p>${esc(cloud.email)}<br><span class="mut">${sub?'Active until '+sub.slice(0,10):'No active subscription'}${unsynced?' · NOT SAVED TO CLOUD':''}</span></p>${sub?'<button onclick="A.pull()">Pull from cloud</button><button class="g" onclick="A.push()">Save to cloud</button>':'<button onclick="A.subscribe(\'6m\')">6 months · GHS 1,200</button><button onclick="A.subscribe(\'12m\')">12 months · GHS 2,400</button>'}<button class="g" onclick="A.out()">Sign out</button></div>`}
const nav=()=>`<nav>${[['home','Home'],['pupils','Pupils'],['rep','Reports'],['more','Settings']].map(([k,n])=>`<button class="${view===k||(k==='pupils'&&(view==='stu'||view==='add'))?'on':''}" onclick="A.go('${k}')">${n}</button>`).join('')}</nav>`;
function R(){const a=$('#app');let h;
if(!S.pin)h=lockUI('setup');else if(!unlocked)h=lockUI('login');
else{h=({home,pupils,add:form,stu,rep,more}[view]||home)();h=(msg?`<div class="msg">${esc(msg)}</div>`:'')+h+nav()}
if(dlg)h+=`<div class="ov"><div class="box"><p>${esc(dlg.t)}</p>${dlg.input?'<input id="dv" placeholder="Reason">':''}<button onclick="A.ok()">OK</button><button class="g" onclick="A.no()">Cancel</button></div></div>`;
a.innerHTML=h;msg=''}

/* ---------- actions ---------- */
const A={
go(x,edit){view=x;if(x==='add'&&!edit)sid=null;if(x==='pupils'||x==='rep')flt='all';R();scrollTo(0,0)},
open(id){sid=id;pre=null;view='stu';R();scrollTo(0,0)},
search(x){q=x;$('#list').innerHTML=plist()},tsearch(x){$('#tx').innerHTML=txs(x)},flt(x){flt=x;R()},
ok(){const d=dlg,val=v('dv');if(d.input&&!val.trim())return;dlg=null;d.cb(val.trim())},no(){dlg=null;R()},
async setPin(){const a=v('p1'),b=v('p2');if(!/^\d{4,6}$/.test(a))return say('PIN must be 4 to 6 digits.');if(a!==b)return say('PINs do not match.');
S.salt=uid();S.pin=await sha(S.salt+a);unlocked=true;save();R()},
async login(){if(await sha(S.salt+v('p1'))===S.pin){unlocked=true;R();if(cloud)A.checkSub()}else say('Wrong PIN.')},
lock(){unlocked=false;view='home';R()},
async chPin(){if(await sha(S.salt+v('op'))!==S.pin)return say('Current PIN is wrong.');if(!/^\d{4,6}$/.test(v('np')))return say('New PIN must be 4 to 6 digits.');S.salt=uid();S.pin=await sha(S.salt+v('np'));S.audit.push({at:Date.now(),a:'PIN changed'});save();say('PIN changed.')},
saveStu(){const n=v('n').trim(),adm=v('adm').trim();if(!n||!adm)return say('Name and ID are required.');
if(S.students.some(s=>s.adm.toLowerCase()===adm.toLowerCase()&&s.id!==sid))return say('That ID already exists.');
const fees={};for(const[k]of C){const on=$('#c_'+k).checked,a=parseFloat(v('a_'+k));if(on&&(isNaN(a)||a<0))return say('Check the '+CN[k]+' amount.');fees[k]=on?a:null}
const o={name:n,adm,cls:v('cls').trim(),guardian:v('g').trim(),phone:v('ph').trim(),fees};
if(sid){const s=find(sid);for(const[k]of C){if(fees[k]!=null&&paid(s.id,k)>fees[k])return say(CN[k]+' is below what was already paid.');if(fees[k]==null&&paid(s.id,k)>0)return say('Cannot mark '+CN[k]+' as N/A: payments exist.')}Object.assign(s,o)}
else{sid=uid();S.students.push({id:sid,...o})}
save();view='stu';say('Saved.')},
arch(){const s=find(sid);s.archived=!s.archived;S.audit.push({at:Date.now(),a:(s.archived?'Archived ':'Restored ')+s.name});save();say(s.archived?'Archived.':'Restored.')},
pay(){const s=find(sid),cat=v('pc'),amt=parseFloat(v('pa')),date=v('pd'),ref=v('pr').trim();
if(!cat)return say('No fee applies to this pupil.');if(!(amt>0))return say('Enter an amount above 0.');if(!date)return say('Pick a date.');
if(amt>due(s,cat)+1e-9)return say('That is more than the '+CN[cat]+' balance of '+cur(due(s,cat))+'.');
if(S.payments.some(p=>!p.void&&p.sid===s.id&&p.cat===cat&&p.amt===amt&&p.date===date&&(p.ref||'')===ref))return say('Duplicate: an identical payment is already recorded.');
if(ref&&S.payments.some(p=>!p.void&&p.ref&&p.ref.toLowerCase()===ref.toLowerCase()))return say('That reference was already used.');
S.payments.push({id:uid(),sid:s.id,cat,amt,date,method:v('pm'),ref,note:v('pn').trim(),at:Date.now()});pre=null;save();say('Payment saved.')},
voidP(id){ask('Void this payment? Give a reason. It stays in the history.',r=>{const p=S.payments.find(x=>x.id===id);p.void={at:Date.now(),reason:r};S.audit.push({at:Date.now(),a:'Voided payment '+id+': '+r});save();say('Voided.')},true)},
fix(id){ask('Correct this payment: the old one is voided and its details are copied into the form. Reason?',r=>{const p=S.payments.find(x=>x.id===id);p.void={at:Date.now(),reason:'Corrected: '+r};pre={...p};S.audit.push({at:Date.now(),a:'Corrected payment '+id+': '+r});save();say('Old payment voided. Edit the details and save.')},true)},
msgFor(s,c){const sc=S.school,L=C.filter(([k])=>due(s,k)>0&&(c==='all'||c===k)),t=L.reduce((a,[k])=>a+due(s,k),0);
return`Dear ${s.guardian||'Parent/Guardian'}, this is a reminder from ${sc.name||'the school'}. ${s.name} (${s.cls}) has an outstanding balance of ${cur(t)}: ${L.map(([k,n])=>n+' '+cur(due(s,k))).join(', ')}.${sc.deadline?' Please pay by '+sc.deadline+'.':''}${sc.phone?' Contact: '+sc.phone+'.':''} Thank you.`},
remind(t){const s=find(sid),c=v('rc');if(bal(s)<=0)return say('Nothing is outstanding for this pupil.');if(!s.phone)return say('Add a guardian phone first.');
const m=A.msgFor(s,c),n=phone(s.phone);
if(t==='wa')return window.open('https://wa.me/'+n+'?text='+encodeURIComponent(m),'_blank');
if(mobile())return location.href='sms:+'+n+'?&body='+encodeURIComponent(m);
(navigator.clipboard?navigator.clipboard.writeText('+'+n+'\n'+m):Promise.reject()).then(()=>say('A computer cannot send SMS. Number and message copied. Paste into your phone.'),()=>say('Copy this: +'+n+' — '+m))},
saveSet(){S.school={name:v('sn').trim(),phone:v('sp').trim(),year:v('sy').trim(),term:v('st').trim(),deadline:v('sd')};for(const[k]of C)S.amounts[k]=Math.max(0,parseFloat(v('d_'+k))||0);save();say('Settings saved.')},
backup(){dl('feedesk-backup-'+today()+'.json',JSON.stringify(S),'application/json')},
csv(){const e=x=>'"'+String(x??'').replace(/"/g,'""')+'"',r=[['Name','ID','Class','Guardian','Phone',...C.map(c=>c[1]+' owing'),'Total owing'].map(e).join(',')];
S.students.forEach(s=>r.push([s.name,s.adm,s.cls,s.guardian,s.phone,...C.map(([k])=>asg(s,k)==null?'N/A':due(s,k)),bal(s)].map(e).join(',')));
r.push('');r.push(['Date','Pupil','Category','Amount','Method','Reference','Status'].map(e).join(','));
S.payments.forEach(p=>r.push([p.date,(find(p.sid)||{}).name,CN[p.cat],p.amt,p.method,p.ref,p.void?'VOID':'OK'].map(e).join(',')));dl('feedesk-'+today()+'.csv','\ufeff'+r.join('\n'),'text/csv')},
restore(el){const f=el.files[0];if(!f)return;f.text().then(t=>{let d;try{d=JSON.parse(t)}catch(e){return say('That file is not a FeeDesk backup.')}
if(!Array.isArray(d.students)||!Array.isArray(d.payments))return say('That file is not a FeeDesk backup.');
ask('Replace ALL current records with this backup ('+d.students.length+' pupils)?',()=>{S=Object.assign(blank(),d,{pin:S.pin,salt:S.salt});save();say('Backup restored.')})})},
sample(){if(S.students.length&&!S.students.every(s=>s.sample))return say('Sample data is only for an empty app.');
const N=[['Ama Mensah','P3','Kofi Mensah'],['Kwesi Boateng','P4','Efua Boateng'],['Akosua Owusu','P5','Yaw Owusu'],['Yaw Asante','JHS1','Abena Asante'],['Esi Quaye','P2','Nii Quaye'],['Kojo Appiah','P6','Mary Appiah']],D={tuition:600,pta:50,feeding:300,transport:150,books:80};
S.school.name=S.school.name||'Sample Academy';S.amounts={...D};
N.forEach((n,i)=>{const id=uid();S.students.push({id,sample:true,name:n[0],adm:'S'+(100+i),cls:n[1],guardian:n[2],phone:'02440000'+(10+i),fees:{...D,transport:i%2?150:null,feeding:i===4?null:300}});
if(i<5)S.payments.push({id:uid(),sample:true,sid:id,cat:'tuition',amt:i===0?600:i*100,date:today(),method:'Cash',ref:'',note:'',at:Date.now()})});
save();say('Sample data loaded.')},
rmSample(){ask('Remove sample pupils and their payments?',()=>{const ids=S.students.filter(s=>s.sample).map(s=>s.id);S.students=S.students.filter(s=>!s.sample);S.payments=S.payments.filter(p=>!ids.includes(p.sid));save();say('Sample data removed.')})},
wipe(){ask('Erase ALL records on this device? Download a backup first. This cannot be undone.',()=>{const p=S.pin,sl=S.salt;S=blank();S.pin=p;S.salt=sl;save();say('Erased.')})},
/* cloud */
async auth(m){const email=v('ce').trim(),password=v('cp');if(!email||password.length<8)return say('Enter an email and a password of 8+ characters.');
try{const r=await sb(m==='up'?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email,password})}),j=await r.json();
if(!j.access_token)return say(j.msg||j.error_description||(m==='up'?'Check your email to confirm, then sign in.':'Sign in failed.'));
cloud={token:j.access_token,email,uid:j.user.id};localStorage.setItem('fd_cloud',JSON.stringify(cloud));await A.checkSub();R()}catch(e){say('No internet connection.')}},
out(){cloud=null;sub=null;ver=null;localStorage.removeItem('fd_cloud');R()},
async checkSub(){try{const r=await sb('/rest/v1/subscriptions?select=expires_at&order=expires_at.desc&limit=1');if(r.status===401){cloud=null;localStorage.removeItem('fd_cloud');return say('Cloud session expired. Sign in again.')}
const j=await r.json(),e=j[0]&&j[0].expires_at;sub=e&&new Date(e)>new Date()?e:null;const ref=new URLSearchParams(location.search).get('reference');
if(ref&&!sub){const r2=await fetch((CF.API_BASE||'')+'/api/verify',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+cloud.token},body:JSON.stringify({reference:ref})}),j2=await r2.json();history.replaceState(null,'',location.pathname);if(j2.expires_at)sub=j2.expires_at;else msg=j2.error||'Payment not confirmed yet.'}
R()}catch(e){}},
async subscribe(plan){try{const r=await fetch((CF.API_BASE||'')+'/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+cloud.token},body:JSON.stringify({plan})}),j=await r.json();j.url?location.href=j.url:say(j.error||'Could not start payment.')}catch(e){say('No internet connection.')}},
async pull(){try{const r=await sb('/rest/v1/school_data?select=data,updated_at'),j=await r.json();if(!j.length)return say('Nothing in the cloud yet. Press Save to cloud.');
ask('Replace this phone’s records with the cloud copy?',()=>{S=Object.assign(blank(),j[0].data,{pin:S.pin,salt:S.salt});ver=j[0].updated_at;unsynced=false;localStorage.setItem(K,JSON.stringify(S));say('Pulled from cloud.')})}catch(e){say('No internet connection.')}},
async push(){if(!cloud||!sub)return;const now=new Date().toISOString(),body=JSON.stringify({data:{...S,pin:null,salt:''},updated_at:now});
try{if(ver===null){const r=await sb('/rest/v1/school_data?select=updated_at');const j=await r.json();if(j.length)ver=j[0].updated_at}
let r;if(ver){r=await sb('/rest/v1/school_data?user_id=eq.'+cloud.uid+'&updated_at=eq.'+encodeURIComponent(ver),{method:'PATCH',headers:{Prefer:'return=representation'},body});const j=await r.json();
if(!Array.isArray(j)||!j.length){unsynced=true;return say('Cloud copy changed elsewhere. Press Pull from cloud first. Your phone copy is kept.')}}
else{r=await sb('/rest/v1/school_data',{method:'POST',body:JSON.stringify({user_id:cloud.uid,data:{...S,pin:null,salt:''},updated_at:now})});if(!r.ok){unsynced=true;return say('Cloud save failed.')}}
ver=now;unsynced=false;if(view==='more')R()}catch(e){unsynced=true}}
};
const sb=(p,o={})=>fetch(CF.SUPABASE_URL+p,{...o,headers:{apikey:CF.SUPABASE_ANON_KEY,'Content-Type':'application/json',...(cloud?{Authorization:'Bearer '+cloud.token}:{}),...(o.headers||{})}});
window.A=A;window.FD={S:()=>S,paid,due,bal,tot,msgFor:A.msgFor,phone};
R();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
