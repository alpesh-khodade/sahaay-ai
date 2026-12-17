'use strict';
const $=s=>document.querySelector(s);
const escapeHTML=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dict={};
const words=(key,en,hi,mr)=>dict[key]=[en,hi,mr];
words('dashboard','Dashboard','डैशबोर्ड','डॅशबोर्ड');
words('requests','Help requests','सहायता अनुरोध','मदत विनंत्या');
words('donations','Donations','दान','देणग्या');
words('matches','Volunteer matching','स्वयंसेवक मिलान','स्वयंसेवक जुळवणी');
words('assistant','AI assistant','AI सहायक','AI सहाय्यक');
words('privacy','Privacy & safety','गोपनीयता और सुरक्षा','गोपनीयता व सुरक्षा');
words('user','Community member','समुदाय सदस्य','समुदाय सदस्य');
words('volunteer','Volunteer','स्वयंसेवक','स्वयंसेवक');
words('admin','Demo administrator','डेमो व्यवस्थापक','डेमो प्रशासक');
words('role','Demo role','डेमो भूमिका','डेमो भूमिका');
words('demo','Demo only','केवल डेमो','फक्त डेमो');
words('subtitle','Community assistance','सामुदायिक सहायता','समुदाय सहाय्य');
words('welcome','Welcome to Sahaay AI','सहाय AI में आपका स्वागत है','सहाय AI मध्ये आपले स्वागत');
words('intro','A little help can make a big difference.','थोड़ी मदद बड़ा बदलाव ला सकती है।','थोडी मदत मोठा बदल घडवू शकते.');
words('hero','Help is closer than you think.','मदद आपके पास है।','मदत तुमच्या अगदी जवळ आहे.');
words('herotext','Request support, donate essentials or volunteer your time. Explore a safe, simulated community experience.','सहायता माँगें, आवश्यक वस्तुएँ दान करें या स्वयंसेवा करें। यह एक सुरक्षित डेमो है।','मदत मागा, आवश्यक वस्तू दान करा किंवा स्वयंसेवा करा. हा सुरक्षित डेमो आहे.');
words('newrequest','Request help','मदद माँगें','मदत मागा');
words('newdonation','Donate items','वस्तुएँ दान करें','वस्तू दान करा');
words('active','Active requests','सक्रिय अनुरोध','सक्रिय विनंत्या');
words('completed','Completed','पूर्ण','पूर्ण');
words('available','Available donations','उपलब्ध दान','उपलब्ध देणग्या');
words('volunteers','Sample volunteers','उदाहरण स्वयंसेवक','नमुना स्वयंसेवक');
words('category','Category','श्रेणी','श्रेणी');
words('food','Food support','भोजन सहायता','अन्न सहाय्य');
words('books','Books','किताबें','पुस्तके');
words('education','Education','शिक्षा','शिक्षण');
words('elderly','Elderly assistance','वरिष्ठ नागरिक सहायता','ज्येष्ठ नागरिक सहाय्य');
words('accessibility','Accessibility support','सुगम्यता सहायता','सुलभता सहाय्य');
words('essentials','Daily essentials','दैनिक आवश्यकताएँ','दैनंदिन गरजा');
words('other','Other help','अन्य मदद','इतर मदत');
words('recent','Recent requests','हाल के अनुरोध','अलीकडील विनंत्या');
words('viewall','View all','सभी देखें','सर्व पहा');
words('choose','How can we help?','हम कैसे मदद करें?','आम्ही कशी मदत करू?');
words('pending','Pending review','समीक्षा लंबित','पुनरावलोकन बाकी');
words('open','Open','खुला','खुली');
words('assigned','Assigned','सौंपा गया','सोपवले');
words('rejected','Rejected','अस्वीकृत','नाकारले');
words('cancelled','Cancelled','रद्द','रद्द');
words('area','General area','सामान्य क्षेत्र','सामान्य परिसर');
words('description','Short fictional description','संक्षिप्त काल्पनिक विवरण','संक्षिप्त काल्पनिक वर्णन');
words('consent','I will use fictional details only, not personal, medical or contact information.','मैं केवल काल्पनिक विवरण दूँगा, निजी या संपर्क जानकारी नहीं।','मी केवळ काल्पनिक माहिती देईन, वैयक्तिक किंवा संपर्क माहिती नाही.');
words('notice','Prototype: no real volunteers, NGOs, AI model, messages or emergency services are connected. Do not enter personal information.','प्रोटोटाइप: वास्तविक स्वयंसेवक, NGO, AI मॉडल या आपात सेवाएँ नहीं जुड़ी हैं। निजी जानकारी न दें।','प्रोटोटाइप: वास्तविक स्वयंसेवक, NGO, AI मॉडेल किंवा आपत्कालीन सेवा जोडलेल्या नाहीत. वैयक्तिक माहिती देऊ नका.');
words('submit','Submit demo','डेमो जमा करें','डेमो सादर करा');
words('cancel','Cancel','रद्द करें','रद्द करा');
words('saved','Demo change saved','डेमो बदलाव सहेजा गया','डेमो बदल जतन झाला');
words('search','Search descriptions','विवरण खोजें','वर्णन शोधा');
words('all','All statuses','सभी स्थितियाँ','सर्व स्थिती');
words('empty','No matching records','कोई मिलान नहीं','जुळणारी नोंद नाही');
words('approve','Approve','स्वीकृत करें','मंजूर करा');
words('reject','Reject','अस्वीकृत करें','नाकारा');
words('accept','Accept task','कार्य स्वीकारें','काम स्वीकारा');
words('complete','Mark complete','पूर्ण करें','पूर्ण करा');
words('claim','Reserve donation','दान आरक्षित करें','देणगी राखून ठेवा');
words('match','Find matches','मिलान खोजें','जुळवणी शोधा');
words('register','Volunteer profile','स्वयंसेवक प्रोफ़ाइल','स्वयंसेवक प्रोफाइल');
words('skill','Preferred skill','पसंदीदा कौशल','आवडते कौशल्य');
words('score','Demo match score','डेमो मिलान स्कोर','डेमो जुळवणी गुण');
words('assign','Assign sample volunteer','उदाहरण स्वयंसेवक सौंपें','नमुना स्वयंसेवक सोपवा');
words('matchtext','Matches use category and general area only. Scores are simple rules, not live availability.','मिलान श्रेणी और क्षेत्र पर आधारित है। स्कोर सरल नियम हैं, वास्तविक उपलब्धता नहीं।','जुळवणी श्रेणी आणि परिसरावर आधारित आहे. गुण साध्या नियमांवर आधारित आहेत.');
words('chatintro','Hello! I am a rule-based demo assistant. Ask about food, books, volunteering or privacy. I cannot contact anyone.','नमस्ते! मैं नियम-आधारित डेमो सहायक हूँ। भोजन, किताबें, स्वयंसेवा या गोपनीयता के बारे में पूछें।','नमस्कार! मी नियमांवर आधारित डेमो सहाय्यक आहे. अन्न, पुस्तके, स्वयंसेवा किंवा गोपनीयतेबद्दल विचारा.');
words('chatplaceholder','Type a fictional question…','काल्पनिक प्रश्न लिखें…','काल्पनिक प्रश्न लिहा…');
words('send','Send','भेजें','पाठवा');
words('clear','Reset demo data','डेमो डेटा रीसेट करें','डेमो डेटा रीसेट करा');
words('confirm','Reset all demo changes?','सभी डेमो बदलाव रीसेट करें?','सर्व डेमो बदल रीसेट करायचे?');
words('safety','Do not share names, phone numbers, precise addresses, health records, ID numbers or payment details. No payment or contact is requested.','नाम, फोन, सटीक पता, स्वास्थ्य रिकॉर्ड, पहचान या भुगतान विवरण न दें।','नावे, फोन, अचूक पत्ते, आरोग्य नोंदी, ओळखपत्र किंवा पेमेंट माहिती देऊ नका.');
words('data','Demo changes are isolated to this browser or anonymous server session. Role switching is for demonstration, not real access control.','डेमो बदलाव इस ब्राउज़र या अनाम सत्र तक सीमित हैं। भूमिका बदलना केवल प्रदर्शन है।','डेमो बदल या ब्राउझर किंवा अनाम सत्रापुरते आहेत. भूमिका बदलणे फक्त प्रात्यक्षिक आहे.');
words('emergency','Not for emergencies. Contact local emergency services directly if someone is in immediate danger.','आपातकाल के लिए नहीं। तत्काल खतरे में स्थानीय आपात सेवा से सीधे संपर्क करें।','आपत्कालीन परिस्थितीसाठी नाही. तातडीचा धोका असल्यास स्थानिक आपत्कालीन सेवांशी थेट संपर्क करा.');
words('foodsafe','Food donations must be unopened, in date and shelf-stable in this demo.','डेमो में भोजन सीलबंद, वैध अवधि वाला और सुरक्षित भंडारण योग्य होना चाहिए।','डेमोमध्ये अन्न सीलबंद, वैध मुदतीचे व टिकाऊ असावे.');
words('review','Review and moderate demo records.','डेमो रिकॉर्ड की समीक्षा करें।','डेमो नोंदी तपासा.');
words('volintro','Explore open requests and accept a fictional task.','खुले अनुरोध देखें और काल्पनिक कार्य स्वीकारें।','खुल्या विनंत्या पहा व काल्पनिक काम स्वीकारा.');
words('safe','Safety first','सुरक्षा पहले','सुरक्षा प्रथम');
words('session','Fictional records only','केवल काल्पनिक रिकॉर्ड','फक्त काल्पनिक नोंदी');
words('my','My demo requests','मेरे डेमो अनुरोध','माझ्या डेमो विनंत्या');
words('storage','Storage','भंडारण','साठवण');
words('local','Browser-local demo','ब्राउज़र डेमो','ब्राउझर डेमो');
words('server','Anonymous server demo','अनाम सर्वर डेमो','अनाम सर्व्हर डेमो');
words('noPII','Please remove phone numbers, emails or long ID-like numbers.','फोन, ईमेल या पहचान नंबर हटाएँ।','फोन, ईमेल किंवा ओळख क्रमांक काढा.');
words('suggest','For this topic, open Help requests, choose the relevant category and submit fictional details. For books or food, use Donations.','इस विषय के लिए सहायता अनुरोध खोलें, श्रेणी चुनें और काल्पनिक विवरण दें। किताबें या भोजन दान करने के लिए दान खोलें।','या विषयासाठी मदत विनंत्या उघडा, श्रेणी निवडा आणि काल्पनिक माहिती द्या. पुस्तक किंवा अन्नासाठी देणग्या वापरा.');
words('chatvol','Open Volunteer matching, create a sample profile and select a request. Matching is simulated.','स्वयंसेवक मिलान खोलें, उदाहरण प्रोफ़ाइल बनाएँ और अनुरोध चुनें। मिलान डेमो है।','स्वयंसेवक जुळवणी उघडा, नमुना प्रोफाइल बनवा आणि विनंती निवडा. जुळवणी डेमो आहे.');
const langs=['en','hi','mr'];let lang=localStorage.getItem('sahaay-lang')||'en';const t=k=>dict[k]?.[Math.max(0,langs.indexOf(lang))]||k;
const cats=['food','education','elderly','accessibility','essentials','other'];const areas=['Pune','Wagholi','Hadapsar','Kothrud','Pimpri'];const icons={food:'🍲',books:'📚',education:'🎓',elderly:'🤝',accessibility:'♿',essentials:'🧺',other:'♡',dashboard:'⌂',requests:'▤',donations:'♧',matches:'◎',assistant:'✳',privacy:'⚿'};
const volunteers=[{name:'Asha (demo)',area:'Wagholi',category:'elderly'},{name:'Rohan (demo)',area:'Pune',category:'education'},{name:'Meera (demo)',area:'Hadapsar',category:'food'},{name:'Kiran (demo)',area:'Kothrud',category:'essentials'}];
const seed=()=>({requests:[{id:'r1',category:'education',area:'Pune',description:'School supplies for a fictional student.',status:'open',mine:false},{id:'r2',category:'elderly',area:'Wagholi',description:'Grocery collection for a fictional resident.',status:'assigned',mine:true,volunteer:'Asha (demo)'},{id:'r3',category:'food',area:'Hadapsar',description:'Sealed food parcels for a fictional family.',status:'pending',mine:false}],donations:[{id:'d1',category:'books',area:'Pune',description:'5 used textbooks, good condition.',status:'open',mine:false},{id:'d2',category:'food',area:'Kothrud',description:'3 sealed shelf-stable food packets.',status:'open',mine:false}],profile:null});
let data=seed(),api=false,role='user',page='dashboard',filter='all',query='',selected='',messages=[],toastTimer,saving=Promise.resolve();
const btn=(label,act,cls='')=>'<button class="btn '+cls+'" data-act="'+act+'">'+t(label)+'</button>';
const opts=(arr,chosen)=>arr.map(x=>'<option value="'+escapeHTML(x)+'" '+(x===chosen?'selected':'')+'>'+escapeHTML(t(x))+'</option>').join('');
const notice=()=>'<div class="notice">'+t('notice')+'</div>';
function toast(msg){$('#toast').className='toast';$('#toast').textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('#toast').textContent='';$('#toast').className=''},2600)}
async function init(){try{const response=await fetch('./api/state',{headers:{Accept:'application/json'}});if(response.ok&&response.headers.get('content-type')?.includes('application/json')){data=await response.json();api=true;}}catch{}if(!api){try{const raw=localStorage.getItem('sahaay-data-v1');if(raw)data=JSON.parse(raw)}catch{}}render()}
function persist(){if(api){const snapshot=JSON.stringify(data);saving=saving.catch(()=>{}).then(async()=>{const r=await fetch('./api/state',{method:'PUT',headers:{'Content-Type':'application/json'},body:snapshot});if(!r.ok)throw Error('Save failed');toast(t('saved'))}).catch(()=>toast('Demo server save failed. Changes are temporary.'));}else{try{localStorage.setItem('sahaay-data-v1',JSON.stringify(data));toast(t('saved'))}catch{toast('Changes are temporary.')}}render()}
function go(p){page=p;query='';filter='all';render();window.scrollTo(0,0)}
function header(title,sub,action=''){return '<div class="title-row"><div><h1>'+t(title)+'</h1><p class="muted">'+t(sub)+'</p></div>'+action+'</div>'}
function status(x){return '<span class="status '+x.status+'">'+t(x.status)+'</span>'}
function item(x){return '<div class="item"><div class="item-icon">'+icons[x.category]+'</div><div class="item-body"><h3>'+t(x.category)+'</h3><p>'+escapeHTML(x.description)+'</p><p>'+escapeHTML(x.area)+'</p></div>'+status(x)+'</div>'}
function stats(){const counts=[data.requests.filter(x=>['open','pending','assigned'].includes(x.status)).length,data.requests.filter(x=>x.status==='completed').length,data.donations.filter(x=>x.status==='open').length,volunteers.length];return '<div class="stats">'+['active','completed','available','volunteers'].map((k,i)=>'<div class="stat"><div class="stat-icon">'+['▤','✓','♧','◎'][i]+'</div><div class="number">'+counts[i]+'</div><span>'+t(k)+'</span></div>').join('')+'</div>'}
function dashboard(){return header(role==='user'?'welcome':role,role==='admin'?'review':role==='volunteer'?'volintro':'intro',role==='admin'?'':btn(role==='volunteer'?'register':'newrequest',role==='volunteer'?'profile':'request'))+'<section class="hero"><div class="hero-copy"><div class="eyebrow">'+t('subtitle')+'</div><h2>'+t('hero')+'</h2><p>'+t('herotext')+'</p><div class="actions">'+btn('newrequest','request','white')+btn('newdonation','donation','ghost')+'</div></div><div class="hero-icon" aria-hidden="true">♡</div></section>'+stats()+'<div class="split"><section class="card"><div class="section-heading"><h2>'+t('choose')+'</h2></div><div class="categories">'+cats.map(c=>'<button class="category" data-act="request:'+c+'"><span>'+icons[c]+'</span><strong>'+t(c)+'</strong></button>').join('')+'</div></section><section class="card"><div class="section-heading"><h2>'+t('recent')+'</h2><button class="link-btn" data-act="go:requests">'+t('viewall')+'</button></div>'+data.requests.slice(0,3).map(item).join('')+'</section></div>'+notice()}
function recordActions(x,type){const r=type==='requests';let a='';if(role==='admin'&&x.status==='pending')a+=btn('approve','state:'+type+':'+x.id+':open')+btn('reject','state:'+type+':'+x.id+':rejected','danger');if(role==='volunteer'&&x.status==='open'&&r)a+=btn('accept','state:'+type+':'+x.id+':assigned');if(role==='volunteer'&&x.status==='assigned'&&r)a+=btn('complete','state:'+type+':'+x.id+':completed');if(role!=='admin'&&x.status==='open'&&!r&&!x.mine)a+=btn('claim','state:'+type+':'+x.id+':assigned');if((x.mine||role==='admin')&&['open','pending','assigned'].includes(x.status))a+=btn('cancel','state:'+type+':'+x.id+':cancelled','ghost');if(r&&x.status==='open')a+=btn('match','match:'+x.id,'ghost');return a}
function list(type){const r=type==='requests';const values=data[type].filter(x=>(filter==='all'||x.status===filter)&&(!query||(x.description+' '+x.area+' '+t(x.category)).toLowerCase().includes(query.toLowerCase())));return header(type,role==='admin'?'review':'session',btn(r?'newrequest':'newdonation',r?'request':'donation'))+notice()+'<div class="toolbar"><input id="search" aria-label="'+t('search')+'" placeholder="'+t('search')+'" value="'+escapeHTML(query)+'"><select id="filter" aria-label="'+t('all')+'">'+opts(['all','pending','open','assigned','completed','rejected','cancelled'],filter)+'</select></div><div class="page-grid" id="records">'+(values.length?values.map(x=>'<article class="card request-card"><div class="section-heading"><h2>'+icons[x.category]+' '+t(x.category)+'</h2>'+status(x)+'</div><p>'+escapeHTML(x.description)+'</p><p>'+t('area')+': '+escapeHTML(x.area)+(x.volunteer?' · '+escapeHTML(x.volunteer):'')+'</p><div class="actions">'+recordActions(x,type)+'</div></article>').join(''):'<div class="empty">'+t('empty')+'</div>')+'</div>'}
function matching(){const eligible=data.requests.filter(x=>x.status==='open');let current=eligible.find(x=>x.id===selected)||eligible[0];const v=[...volunteers,...(data.profile?[{name:'Your demo profile',...data.profile}]:[])];const matches=current?v.map(x=>({...x,score:20+(x.category===current.category?50:0)+(x.area===current.area?30:0)})).sort((a,b)=>b.score-a.score):[];return header('matches','matchtext',btn('register','profile'))+notice()+'<div class="card"><label for="matchselect">'+t('requests')+'</label><select id="matchselect">'+eligible.map(x=>'<option value="'+x.id+'" '+(current?.id===x.id?'selected':'')+'>'+t(x.category)+' · '+escapeHTML(x.area)+' · '+escapeHTML(x.description)+'</option>').join('')+'</select>'+(current?'':'<p>'+t('empty')+'</p>')+'</div><div class="page-grid">'+matches.map(x=>'<div class="card"><div class="section-heading"><h2>'+escapeHTML(x.name)+'</h2><span class="match-score">'+x.score+'%</span></div><p>'+t(x.category)+' · '+escapeHTML(x.area)+'</p><div class="progress"><div style="width:'+x.score+'%"></div></div><p>'+t('score')+'</p>'+btn('assign','assign:'+current.id+':'+encodeURIComponent(x.name))+'</div>').join('')+'</div>'}
function chat(){return header('assistant','demo')+notice()+'<div class="card chat"><div class="messages" aria-live="polite"><div class="bubble">'+t('chatintro')+'</div>'+messages.map(m=>'<div class="bubble '+(m.me?'me':'')+'">'+escapeHTML(m.me?m.text:t(m.text))+'</div>').join('')+'</div><form id="chatForm" class="chat-input"><input name="message" maxlength="250" required aria-label="'+t('chatplaceholder')+'" placeholder="'+t('chatplaceholder')+'"><button class="btn">'+t('send')+'</button></form></div>'}
function privacy(){return header('privacy','safe')+'<div class="card"><h2>'+t('safe')+'</h2><ul class="privacy-list">'+['safety','data','emergency','foodsafe'].map(k=>'<li>'+t(k)+'</li>').join('')+'</ul><p>'+t('storage')+': '+t(api?'server':'local')+'</p>'+btn('clear','reset','danger')+'</div>'+notice()}
function render(){document.documentElement.lang=lang;$('#app').innerHTML='<div class="shell"><aside class="side"><div class="brand"><div class="logo">♡</div><div><strong>Sahaay AI</strong><small>'+t('subtitle')+'</small></div></div><div class="role"><label for="role">'+t('role')+'</label><select id="role">'+opts(['user','volunteer','admin'],role)+'</select></div><nav class="nav" aria-label="Main navigation">'+['dashboard','requests','donations','matches','assistant','privacy'].map(k=>'<button class="'+(page===k?'active':'')+'" data-act="go:'+k+'"><span class="glyph" aria-hidden="true">'+icons[k]+'</span>'+t(k)+'</button>').join('')+'</nav><div class="sidebar-bottom"><strong>♡ '+t('safe')+'</strong>'+t('session')+'</div></aside><main class="main"><div class="top"><strong>'+t(page)+'</strong><div class="top-right"><span class="demo">'+t('demo')+'</span><select class="lang" id="lang" aria-label="Language"><option value="en" '+(lang==='en'?'selected':'')+'>English</option><option value="hi" '+(lang==='hi'?'selected':'')+'>हिन्दी</option><option value="mr" '+(lang==='mr'?'selected':'')+'>मराठी</option></select><div class="avatar">SA</div></div></div><div class="content">'+(page==='dashboard'?dashboard():page==='requests'||page==='donations'?list(page):page==='matches'?matching():page==='assistant'?chat():privacy())+'<footer class="footer">Sahaay AI · '+t('demo')+' · '+t(api?'server':'local')+'</footer></div></main></div>'}
const pii=x=>/[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\d[\s-]?){9,}/i.test(x);
function modal(kind,category){const isProfile=kind==='profile',isDonation=kind==='donation';const title=isProfile?'register':isDonation?'newdonation':'newrequest';$('#modal').innerHTML='<div class="modal-back"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="section-heading"><h2 id="modal-title">'+t(title)+'</h2><button class="close" data-act="close" aria-label="'+t('cancel')+'">×</button></div><form id="entryForm" data-kind="'+kind+'"><div class="field"><label for="cat">'+t(isProfile?'skill':'category')+'</label><select id="cat" name="category">'+opts(isDonation?['food','books']:cats,category||data.profile?.category)+'</select></div><div class="field"><label for="area">'+t('area')+'</label><select name="area" id="area">'+opts(areas,data.profile?.area)+'</select></div>'+(isProfile?'':'<div class="field"><label for="desc">'+t('description')+'</label><textarea id="desc" name="description" required maxlength="300"></textarea></div>')+(isDonation?'<div class="notice">'+t('foodsafe')+'</div>':'')+'<label class="checkbox"><input type="checkbox" required>'+t('consent')+'</label><button class="btn">'+t('submit')+'</button></form></div></div>';$('#cat').focus()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const [act,a,c,d]=b.dataset.act.split(':');if(act==='go')go(a);else if(['request','donation','profile'].includes(act))modal(act,a);else if(act==='close')$('#modal').innerHTML='';else if(act==='state'){const x=data[a].find(q=>q.id===c);if(x){x.status=d;if(a==='requests'&&d==='assigned')x.volunteer='Your demo profile';persist()}}else if(act==='match'){selected=a;go('matches')}else if(act==='assign'){const x=data.requests.find(q=>q.id===a&&q.status==='open');if(x){x.status='assigned';x.volunteer=decodeURIComponent(c);persist();go('requests')}}else if(act==='reset'&&confirm(t('confirm'))){data=seed();messages=[];persist()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#modal').innerHTML=''});
document.addEventListener('change',e=>{if(e.target.id==='lang'){lang=e.target.value;localStorage.setItem('sahaay-lang',lang);render()}if(e.target.id==='role'){role=e.target.value;go('dashboard')}if(e.target.id==='filter'){filter=e.target.value;render()}if(e.target.id==='matchselect'){selected=e.target.value;render()}});
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;const pos=e.target.selectionStart;render();$('#search').focus();$('#search').setSelectionRange(pos,pos)}});
document.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);if(e.target.id==='entryForm'){const k=e.target.dataset.kind;const description=String(f.get('description')||'').trim();if(k!=='profile'&&(!description||pii(description))){toast(t('noPII'));return}if(k==='profile')data.profile={category:f.get('category'),area:f.get('area')};else data[k==='request'?'requests':'donations'].unshift({id:crypto.randomUUID(),category:f.get('category'),area:f.get('area'),description,status:'pending',mine:true});$('#modal').innerHTML='';persist();go(k==='profile'?'matches':k==='request'?'requests':'donations')}else if(e.target.id==='chatForm'){const q=String(f.get('message')).trim();if(!q)return;if(pii(q)){toast(t('noPII'));return}messages.push({me:true,text:q},{me:false,text:/emergency|danger|urgent|आपात|धोका/i.test(q)?'emergency':/privacy|private|गोपनीय|सुरक्षा/i.test(q)?'safety':/volunteer|स्वयंसेवक/i.test(q)?'chatvol':'suggest'});render()}});
init();
