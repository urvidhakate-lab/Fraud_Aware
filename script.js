const tips=["Never share your OTP or UPI PIN with anyone — not even someone claiming to be from your bank.","If you receive a call saying you're under 'digital arrest' — hang up immediately. It is always a scam.","Always type a bank's URL directly into your browser. Never click links from SMS or WhatsApp.","Guaranteed high returns on investments are always a red flag. Verify any advisor at sebi.gov.in first.","Enable two-factor authentication on your email, banking apps, and social media accounts.","Report suspicious calls or SMS at sancharsaathi.gov.in to protect others from the same number.","Check a website for HTTPS and verify the exact domain spelling before entering any personal data.","Scanning a QR code always deducts money from your account — it never credits or receives money.","Your bank will never ask you to install remote access apps like AnyDesk or TeamViewer.","If you've been defrauded, call 1930 within 30 minutes — critical for freezing the transaction."];

const alertsData=[
  {tag:'act-upi',type:'UPI Fraud',text:'Fake customer care numbers appearing in Google search results for PhonePe and Paytm',detail:{type:'UPI Fraud',desc:'Scammers buy Google Ads to show fake helpline numbers. When you call, they ask for your OTP or install screen-sharing software to access your account.',signs:['Number found via search — not on the official app or the back of your card','Asks you to verify OTP or share screen to process refund','Requests remote access installation'],todo:['Only use helplines printed on official websites or your card','Never share OTP for any refund processing','Hang up and call the official number directly']}},
  {tag:'act-upi',type:'UPI Fraud',text:'UPI PIN is only for sending money — entering it never receives or freezes funds',detail:{type:'UPI Fraud',desc:'Scammers instruct victims to enter their UPI PIN to "receive" a refund or "freeze" an account. Entering your PIN only authorises a debit — it never credits any amount.',signs:['Caller claims "enter PIN to receive your money"','QR code sent to "receive a refund"','Collect request disguised as a payment confirmation'],todo:['Never enter your UPI PIN unless you are intentionally sending money','Reject all unexpected collect requests immediately','Close the app and call your bank if anything seems suspicious']}},
  {tag:'act-imperson',type:'Impersonation',text:'WhatsApp impersonation: fraudsters posing as family members in distress requesting urgent money',detail:{type:'Impersonation Scam',desc:'Scammers create WhatsApp accounts using a relative\'s name and photo, claiming to be in an emergency and urgently needing money to be sent to a new number.',signs:['New unknown number claiming to be a known contact','Request for urgent money transfer to an unfamiliar account','Asks you not to call their usual number'],todo:['Always call the person\'s known number to verify their identity','Establish a private family code word for genuine emergencies','Report and block the impersonation number on WhatsApp']}},
  {tag:'act-invest',type:'Investment Scam',text:'Fake SEBI-registered advisors on Telegram running fraudulent stock tip groups',detail:{type:'Investment Fraud',desc:'Fraudulent Telegram groups pose as SEBI-registered advisors, show fabricated profit screenshots, then demand large payments for "premium tips" that lead to total loss.',signs:['Unsolicited group addition with promises of guaranteed returns','Requests to invest via unofficial apps or foreign platforms','Initial small profits shown to build false trust'],todo:['Verify any advisor registration at sebi.gov.in before investing','Never invest through platforms not registered with SEBI or RBI','Report to SEBI at scores.sebi.gov.in if defrauded']}},
  {tag:'act-kyc',type:'KYC Fraud',text:'Fake KYC expiry SMS messages spreading — your bank never sends KYC links by SMS',detail:{type:'KYC Fraud',desc:'SMS messages claim your bank KYC has expired and will result in account suspension. The link installs malware or redirects to a phishing site to steal your banking credentials.',signs:['SMS from unknown or spoofed sender ID','Link leads to a page asking for Aadhaar, OTP, or card details','Urgent language threatening account block or suspension'],todo:['KYC updates only happen at your branch, official app, or by video call initiated by the bank','Never click any KYC links received via SMS or WhatsApp','Contact your bank directly via the official number if you are concerned']}},
  {tag:'act-digital',type:'Digital Arrest',text:'Digital arrest scam surges — fake police video calls demanding immediate payment to avoid arrest',detail:{type:'Digital Arrest Scam',desc:'Fraudsters impersonate CBI, ED, or police officers via video call, claim you are under "digital arrest" for money laundering, and demand immediate payment while keeping you on screen for hours.',signs:['Video or voice call from someone claiming to be a government officer','Told to stay on camera and not speak to family members','Immediate payment demanded in cash, crypto, or gift cards to "settle the case"'],todo:['Digital arrest does not exist in Indian law — hang up immediately','Call 1930 to report the fraud','File a complaint at cybercrime.gov.in']}}
];

const fraudTypes=[{name:'UPI & Payment Fraud',pct:34},{name:'Investment Scams',pct:22},{name:'KYC / Impersonation',pct:18},{name:'Digital Arrest',pct:12},{name:'Job Scams',pct:8},{name:'Other',pct:6}];

const gameWebsites=[
  {name:'Amazon India',url:'https://www.amazon.in',fake:false},
  {name:'Flipkart Deals Offer',url:'http://flipkart-deals-offer.com',fake:true},
  {name:'State Bank of India',url:'https://www.onlinesbi.sbi',fake:false},
  {name:'SBI Secure Portal',url:'http://sbi-secure-portal.com/verify',fake:true},
  {name:'Paytm',url:'https://paytm.com',fake:false},
  {name:'Paytm KYC Verify',url:'http://paytm-kyc-verify.net/update',fake:true},
  {name:'Google Pay',url:'https://pay.google.com',fake:false},
  {name:'PhonePe Offer Rewards',url:'http://phonepe-offer-rewards.com/claim',fake:true},
  {name:'IRCTC Railway Booking',url:'https://www.irctc.co.in',fake:false},
  {name:'IRCTC Tatkal Fast Track',url:'http://irctc-tatkal-booking.net/fast',fake:true}
];

const quizQuestions=[
  {q:'What is the most common sign of a fake social media profile trying to scam you?',options:['It has fewer than 50 followers','It asks for money or personal information','It uses a profile picture','It posts content regularly'],correct:1},
  {q:'A stranger messages offering free money if you share your bank account details. You should:',options:['Share your details quickly','Recognise it as a scam and ignore it','Ask them for more information first','Share with a family member to decide'],correct:1},
  {q:'You receive "Congratulations! You\'ve won ₹1,00,000. Click here to claim." This message is:',options:['A genuine prize notification','A scam — delete and do not click','Likely from your bank','Safe to click if it looks official'],correct:1},
  {q:'Someone online says a family member is in trouble and asks you to transfer money urgently. You should:',options:['Transfer money immediately','Call the family member\'s known number first to verify','Ask the stranger for their bank details','Video call the stranger to confirm'],correct:1},
  {q:'A WhatsApp message from "Government of India" asks you to verify your Aadhaar by clicking a link. You should:',options:['Click the link and verify','Ignore it — the government does not send KYC requests via WhatsApp','Forward it to friends as a warning','Call the number in the message'],correct:1}
];

const scamKeywords={
  urgent:{risk:15},free:{risk:15},otp:{risk:20},reward:{risk:15},won:{risk:20},
  'click here':{risk:15},kyc:{risk:15},verify:{risk:10},'account suspended':{risk:20},
  'update immediately':{risk:15},'claim now':{risk:15},winner:{risk:20},
  password:{risk:25},pin:{risk:25},'bit.ly':{risk:25},'act now':{risk:15},
  'digital arrest':{risk:30},immediately:{risk:10},congratulations:{risk:10}
};

const translations={
  en:{hero_subtitle:"Learn to identify, avoid, and respond to digital fraud. Build your awareness and protect what matters.",stat_complaints:"Complaints Reported",stat_recovered:"Funds Recovered",stat_awareness:"Your Readiness",live_alerts:"Recent Scam Alerts",ai_scanner:"Scam Message Detector",ai_scanner_desc:"Paste any suspicious SMS, email, or URL. Our detector analyses it for known scam indicators.",btn_analyze:"Analyse Message",modules_title:"Learn & Protect Yourself",card_fake_links:"Fake Website Detection",card_fake_links_desc:"Learn to distinguish real banking, shopping, and government websites from fraudulent impostors.",card_upi:"UPI Safety Guide",card_upi_desc:"Master safe UPI transaction habits and avoid the most common payment scams.",card_social:"Social Media Scams Quiz",card_social_desc:"Test your knowledge on romance scams, impersonation, and fake profiles.",card_password:"Password Security",card_password_desc:"Create strong passwords and protect your digital identity.",card_targeted:"Who Scammers Target",card_targeted_desc:"Understand scams targeting students, seniors, job seekers, and business owners.",card_game:"Spot the Fake Website",card_game_desc:"Sharpen your ability to identify fraudulent websites.",feedback_title:"Share Your Feedback",feedback_name:"Your Name",feedback_email:"Email Address",feedback_rating:"Your Rating",feedback_message:"Your Message",btn_submit:"Submit Feedback",success_title:"Thank You!",success_message:"Your feedback has been received."},
  hi:{hero_subtitle:"डिजिटल धोखाधड़ी को पहचानना, उससे बचना और उसका जवाब देना सीखें।",stat_complaints:"शिकायतें दर्ज",stat_recovered:"वसूली",stat_awareness:"आपकी तैयारी",live_alerts:"हालिया घोटाला अलर्ट",ai_scanner:"घोटाला संदेश डिटेक्टर",ai_scanner_desc:"किसी भी संदिग्ध संदेश, SMS, ईमेल या URL को पेस्ट करें।",btn_analyze:"संदेश विश्लेषण करें",modules_title:"सीखें और खुद को बचाएं",card_fake_links:"नकली वेबसाइट पहचान",card_fake_links_desc:"वास्तविक और नकली वेबसाइटों के बीच अंतर करना सीखें।",card_upi:"UPI सुरक्षा गाइड",card_upi_desc:"सुरक्षित UPI लेनदेन की आदतें सीखें।",card_social:"सोशल मीडिया घोटाला क्विज़",card_social_desc:"रोमांस स्कैम और नकली प्रोफ़ाइल के बारे में अपना ज्ञान परखें।",card_password:"पासवर्ड सुरक्षा",card_password_desc:"मजबूत पासवर्ड बनाएं और अपनी डिजिटल पहचान सुरक्षित रखें।",card_targeted:"घोटालेबाज किसे निशाना बनाते हैं",card_targeted_desc:"विभिन्न समूहों को लक्षित घोटाले समझें।",card_game:"नकली वेबसाइट पहचानें",card_game_desc:"नकली वेबसाइटों को पहचानने की क्षमता बढ़ाएं।",feedback_title:"अपनी प्रतिक्रिया साझा करें",feedback_name:"आपका नाम",feedback_email:"ईमेल पता",feedback_rating:"आपकी रेटिंग",feedback_message:"आपका संदेश",btn_submit:"प्रतिक्रिया जमा करें",success_title:"धन्यवाद!",success_message:"आपकी प्रतिक्रिया प्राप्त हो गई है।"},
  mr:{hero_subtitle:"डिजिटल फसवणूक ओळखणे, टाळणे आणि त्यास प्रतिसाद देणे शिका.",stat_complaints:"तक्रारी दाखल",stat_recovered:"परतावा",stat_awareness:"तुमची तयारी",live_alerts:"अलीकडील घोटाळा अलर्ट",ai_scanner:"घोटाळा संदेश डिटेक्टर",ai_scanner_desc:"कोणताही संशयित संदेश तपासण्यासाठी पेस्ट करा.",btn_analyze:"संदेश विश्लेषण करा",modules_title:"शिका आणि स्वतःचे रक्षण करा",card_fake_links:"बनावट वेबसाइट ओळख",card_fake_links_desc:"वास्तविक आणि बनावट वेबसाइटांमधील फरक ओळखणे शिका.",card_upi:"UPI सुरक्षा मार्गदर्शक",card_upi_desc:"सुरक्षित UPI व्यवहाराच्या सवयी शिका.",card_social:"सोशल मीडिया घोटाळा क्विझ",card_social_desc:"घोटाळ्यांबद्दल तुमचे ज्ञान तपासा.",card_password:"पासवर्ड सुरक्षा",card_password_desc:"मजबूत पासवर्ड तयार करा.",card_targeted:"घोटाळेबाज कोणाला लक्ष्य करतात",card_targeted_desc:"विविध गटांना लक्षित घोटाळे समजून घ्या.",card_game:"बनावट वेबसाइट ओळखा",card_game_desc:"बनावट वेबसाइट ओळखण्याची क्षमता वाढवा.",feedback_title:"तुमचा अभिप्राय द्या",feedback_name:"तुमचे नाव",feedback_email:"ईमेल पत्ता",feedback_rating:"तुमचे मूल्यांकन",feedback_message:"तुमचा संदेश",btn_submit:"अभिप्राय सबमिट करा",success_title:"धन्यवाद!",success_message:"तुमचा अभिप्राय प्राप्त झाला आहे."}
};

/* STATE */
let currentLang='en',progress=0,xpPoints=0,isLoggedIn=false,userName='',userEmail='';
let gameScore=0,gameRound=0,currentWebsite=null,quizScore=0,currentQuestion=0,selectedRating=0;
let currentTip=0,currentAlertIndex=0,wizStep=0,wizAnswers=[],scCurrentIdx=0,scScore=0,scAnswered=false;

/* INIT */
document.addEventListener('DOMContentLoaded',()=>{
  loadFromStorage();initAlerts();initFraudTypes();initAnimations();
  initGame();updateDashboard();checkCookieConsent();rotateTip();
  if(localStorage.getItem('fraudaware_dark')==='true')applyDark(true);
  initScenarios();initWizard();initXP();
  animateVal('statComplaints',0,49573,2200);
  animateVal('statRecovered',0,18.7,2200,true);
  if(currentLang!=='en')applyTranslations(currentLang);
});

/* STORAGE */
function loadFromStorage(){
  try{
    const s=JSON.parse(localStorage.getItem('fraudaware_v2')||'{}');
    progress=s.progress||0;currentLang=s.lang||'en';
    userName=s.userName||'';userEmail=s.userEmail||'';isLoggedIn=s.isLoggedIn||false;
    xpPoints=parseInt(localStorage.getItem('fraudaware_xp')||'0');
    if(s.feedback){document.getElementById('feedbackForm').style.display='none';document.getElementById('successMessage').classList.add('show');}
  }catch(e){}
  updateLoginState();
}
function saveToStorage(){
  localStorage.setItem('fraudaware_v2',JSON.stringify({progress,lang:currentLang,userName,userEmail,isLoggedIn}));
  localStorage.setItem('fraudaware_xp',xpPoints);
}

/* LOGIN */
function handleLogin(){
  const n=document.getElementById('loginName').value.trim(),e=document.getElementById('loginEmail').value.trim();
  if(!n||!e){alert('Please enter your name and email.');return;}
  userName=n;userEmail=e;isLoggedIn=true;saveToStorage();closeModal('loginModal');updateLoginState();openDashboard();
}
function updateLoginState(){
  const lb=document.getElementById('loginBtn'),db=document.getElementById('dashboardBtn');
  if(isLoggedIn&&userName){
    lb.style.display='none';db.style.display='inline-flex';
    document.getElementById('dashAvatar').textContent=userName.charAt(0).toUpperCase();
    document.getElementById('dashName').textContent=userName;
    document.getElementById('dashEmail').textContent=userEmail;
    document.getElementById('xpAvatarEl').textContent=userName.charAt(0).toUpperCase();
  } else {lb.style.display='inline-flex';db.style.display='none';}
}

/* DARK MODE */
function toggleDark(){applyDark(!document.body.classList.contains('dark'));}
function applyDark(on){
  document.body.classList.toggle('dark',on);
  localStorage.setItem('fraudaware_dark',on);
  document.getElementById('themeIcon').innerHTML=on
    ?'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
    :'<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';
}

/* LANGUAGE */
function toggleLangDrop(){document.getElementById('langDrop').classList.toggle('open');}
function changeLang(lang){
  currentLang=lang;
  document.querySelectorAll('.lang-opt').forEach((el,i)=>el.classList.toggle('active',['en','hi','mr'][i]===lang));
  document.getElementById('langLabel').textContent=lang.toUpperCase();
  applyTranslations(lang);
  document.getElementById('langDrop').classList.remove('open');
  saveToStorage();
}
function applyTranslations(lang){
  const t=translations[lang];if(!t)return;
  document.querySelectorAll('[data-translate]').forEach(el=>{const k=el.getAttribute('data-translate');if(t[k])el.textContent=t[k];});
}
document.addEventListener('click',e=>{if(!e.target.closest('.nav-lang'))document.getElementById('langDrop').classList.remove('open');});

/* TIP */
function rotateTip(){currentTip=Math.floor(Math.random()*tips.length);document.getElementById('tipText').textContent=tips[currentTip];}
function refreshTip(){currentTip=(currentTip+1)%tips.length;document.getElementById('tipText').textContent=tips[currentTip];}

/* ALERTS */
function initAlerts(){
  document.getElementById('alertsTrack').innerHTML=alertsData.map((a,i)=>`
    <div class="alert-card" onclick="openAlertDetail(${i})">
      <div class="alert-card-header"><span class="alert-card-type ${a.tag}">${a.type}</span></div>
      <p class="alert-card-text">${a.text}</p>
      <div class="alert-card-more">View details <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></div>
    </div>`).join('');
}
function scrollAlerts(dir){
  const track=document.getElementById('alertsTrack'),cards=track.querySelectorAll('.alert-card');
  currentAlertIndex=Math.max(0,Math.min(cards.length-1,currentAlertIndex+dir));
  track.style.transform=`translateX(-${currentAlertIndex*(cards[0].offsetWidth+14)}px)`;
}
function openAlertDetail(idx){
  const d=alertsData[idx].detail;
  document.getElementById('alertDetailTitle').textContent=d.type;
  document.getElementById('alertDetailBody').innerHTML=`
    <div class="alert-detail">
      <p>${d.desc}</p>
      <h4><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg> Warning Signs</h4>
      <ul class="alert-warn-list">${d.signs.map(s=>`<li>${s}</li>`).join('')}</ul>
      <div class="what-to-do tip-block tb-green"><h4>What to do</h4><ul>${d.todo.map(t=>`<li>${t}</li>`).join('')}</ul></div>
    </div>`;
  showModal('alertDetailModal');
}

/* FRAUD TYPES CHART */
function initFraudTypes(){
  document.getElementById('fraudTypesList').innerHTML=fraudTypes.map(f=>`
    <div class="fraud-type-row">
      <span class="fraud-type-name">${f.name}</span>
      <div class="fraud-type-bar-wrap"><div class="fraud-type-bar" style="width:0%" data-pct="${f.pct}%"></div></div>
      <span class="fraud-type-pct">${f.pct}%</span>
    </div>`).join('');
  setTimeout(()=>document.querySelectorAll('.fraud-type-bar').forEach(b=>b.style.width=b.dataset.pct),500);
}

/* ANIMATIONS */
function initAnimations(){
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');}),{threshold:0.08});
  document.querySelectorAll('.fade-in').forEach(el=>obs.observe(el));
}

/* COUNTER ANIMATION */
function animateVal(id,start,end,dur,isFloat=false){
  const el=document.getElementById(id);if(!el)return;
  const range=end-start,t0=performance.now();
  function upd(t){
    const p=Math.min((t-t0)/dur,1),v=start+range*(1-Math.pow(1-p,4));
    el.textContent=isFloat?v.toFixed(1):Math.floor(v).toLocaleString('en-IN');
    if(p<1)requestAnimationFrame(upd);
  }
  requestAnimationFrame(upd);
}

/* SCROLL */
function scrollToSection(id){const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});}

/* SCANNER */
function analyzeMessage(){
  const rawInput=document.getElementById('scannerInput').value.trim();
  const input=rawInput.toLowerCase();
  if(!input){alert('Please paste a message to analyse.');return;}
  document.getElementById('scannerResults').classList.add('active');
  let totalRisk=0,foundKeywords=[],foundFlags=[];
  const flagMap={
    urgent:{label:'Urgency language',cls:'fp-red'},immediately:{label:'Pressure tactic',cls:'fp-red'},
    'act now':{label:'Pressure tactic',cls:'fp-red'},otp:{label:'OTP request',cls:'fp-red'},
    pin:{label:'PIN request',cls:'fp-red'},password:{label:'Password request',cls:'fp-red'},
    'digital arrest':{label:'Digital Arrest scam',cls:'fp-red'},kyc:{label:'KYC impersonation',cls:'fp-amber'},
    verify:{label:'Verification hook',cls:'fp-amber'},'account suspended':{label:'Account threat',cls:'fp-amber'},
    'click here':{label:'Suspicious link prompt',cls:'fp-blue'},'http://':{label:'Insecure URL',cls:'fp-red'},
    won:{label:'Prize claim',cls:'fp-amber'},winner:{label:'Prize claim',cls:'fp-amber'},
    reward:{label:'Reward bait',cls:'fp-amber'},free:{label:'Free offer lure',cls:'fp-blue'},
    'bit.ly':{label:'Shortened URL',cls:'fp-red'}
  };
  for(const[kw,data]of Object.entries(scamKeywords))if(input.includes(kw)){totalRisk+=data.risk;foundKeywords.push(kw);}
  for(const[kw,flag]of Object.entries(flagMap))if(input.includes(kw)&&!foundFlags.find(f=>f.label===flag.label))foundFlags.push(flag);
  const score=Math.min(totalRisk,100);
  const riskEl=document.getElementById('riskLevel'),barEl=document.getElementById('riskFill');
  if(score<20){riskEl.textContent='LOW RISK';riskEl.style.color='#22C55E';}
  else if(score<40){riskEl.textContent='MEDIUM RISK';riskEl.style.color='#EAB308';}
  else if(score<60){riskEl.textContent='HIGH RISK';riskEl.style.color='#F97316';}
  else{riskEl.textContent='CRITICAL RISK';riskEl.style.color='#EF4444';}
  barEl.style.width=score+'%';
  let hl=rawInput;
  foundKeywords.forEach(kw=>{const re=new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');hl=hl.replace(re,m=>`<mark class="sflag">${m}</mark>`);});
  document.getElementById('scannerHighlighted').innerHTML=hl||'<em style="opacity:.4">—</em>';
  document.getElementById('flagPills').innerHTML=foundFlags.length
    ?foundFlags.map(f=>`<span class="fp ${f.cls}">${f.label}</span>`).join('')
    :'<span class="fp fp-blue">No obvious scam flags detected</span>';
  document.getElementById('scannerActionCard').style.display=score>=20?'block':'none';
  const sn=document.getElementById('scannerSafeNote');if(sn)sn.style.display=score<20?'flex':'none';
  addXP(15);progress=Math.min(100,progress+10);updateProgress();
}

/* XP */
const XP_BADGES=[{name:'Scam Spotter',t:50},{name:'UPI Aware',t:200},{name:'Fake Link Expert',t:450},{name:'First Responder',t:700}];
function addXP(pts){
  xpPoints=Math.min(1000,xpPoints+pts);
  const pct=(xpPoints/1000)*100;
  const barEl=document.getElementById('xpBarFill'),curEl=document.getElementById('xpCurrent');
  if(barEl)barEl.style.width=pct+'%';
  if(curEl)curEl.textContent=xpPoints;
  const be=document.getElementById('xpBadges');
  if(be)be.innerHTML=XP_BADGES.map(b=>`<span class="xp-badge ${xpPoints>=b.t?'':'locked'}">${b.name}</span>`).join('');
  const le=document.getElementById('xpLevel');if(le)le.textContent=Math.floor(xpPoints/200)+1;
  saveToStorage();
}
function initXP(){
  addXP(0);
  const today=new Date().toDateString();
  if(localStorage.getItem('fraudaware_last_day')!==today){
    localStorage.setItem('fraudaware_last_day',today);
    const streak=parseInt(localStorage.getItem('fraudaware_streak')||'0')+1;
    localStorage.setItem('fraudaware_streak',streak);
  }
  const se=document.getElementById('xpStreakNum');
  if(se)se.textContent=parseInt(localStorage.getItem('fraudaware_streak')||'1');
}

/* INTENT */
const INTENTS={
  scam:{title:'Suspicious message path',desc:'The <strong>Scam Detector</strong> and <strong>Scenario Simulator</strong> are your fastest tools. Check your message and learn the warning signs.',chips:[{t:'Scam Detector',c:''},{t:'Scenarios',c:''},{t:'Report it',c:'chip-green'}]},
  scammed:{title:'Emergency recovery path',desc:'The <strong>Recovery Wizard</strong> below will generate your personalised action plan. If this happened in the last 30 minutes, call <strong>1930</strong> right now.',chips:[{t:'Recovery Wizard',c:'chip-red'},{t:'Call 1930',c:'chip-red'},{t:'cybercrime.gov.in',c:''}]},
  protect:{title:'Family protection path',desc:'The <strong>Digital Arrest</strong> and <strong>Vishing</strong> sections cover the scams most commonly targeting elderly relatives. Share this portal with them.',chips:[{t:'Digital Arrest guide',c:''},{t:'Vishing module',c:''},{t:'Family safety',c:'chip-green'}]},
  learn:{title:'Self-learning journey',desc:'Work through the <strong>Scenario Simulator</strong>, module cards, and quizzes to earn XP and reach your Awareness Certificate.',chips:[{t:'Scenarios',c:''},{t:'Quizzes',c:''},{t:'Certificate',c:'chip-green'}]}
};
function selectIntent(el,key){
  document.querySelectorAll('.intent-card').forEach(c=>c.classList.remove('selected'));el.classList.add('selected');
  const d=INTENTS[key],r=document.getElementById('intentResult');
  r.innerHTML=`<strong>${d.title}</strong><br>${d.desc}<div class="intent-chips">${d.chips.map(c=>`<span class="intent-chip ${c.c}">${c.t}</span>`).join('')}</div>`;
  r.className='intent-result show';addXP(50);
  if(key==='scammed')setTimeout(()=>scrollToSection('recoveryWizard'),600);
  if(key==='scam')setTimeout(()=>scrollToSection('scanner'),600);
}

/* SCENARIOS */
const SCENARIOS=[
  {msg:'"URGENT: Your SBI account will be blocked in 2 hours. Click here to verify your KYC immediately: sbi-kyc-verify.in/urgent — Failure to comply results in permanent suspension."',q:'You receive this SMS from an unknown number. What do you do?',choices:['Click the link quickly — I don\'t want my account blocked','Call SBI\'s official number (1800-112-211) to check if there is a real issue','Forward it to family to warn them about the link','Reply STOP to unsubscribe from the messages'],correct:1,explain:'Banks never send KYC update links via SMS. The domain "sbi-kyc-verify.in" is not SBI\'s official domain (onlinesbi.sbi). Always call the number on your card or the official website — never follow links from messages.'},
  {msg:'"Hello, I am Inspector Rohit Sharma from CBI Cyber Crime Division. We have detected illegal transactions from your Aadhaar. You must join a Skype call immediately or we will issue a warrant. This is a DIGITAL ARREST case."',q:'You receive this WhatsApp voice call from an unknown number. What do you do?',choices:['Join the Skype call — it sounds official and serious','Hang up immediately, block the number, and report to cybercrime.gov.in or call 1930','Pay whatever penalty they ask to avoid arrest','Share your Aadhaar to prove you are innocent'],correct:1,explain:'"Digital Arrest" has no legal basis in India. No government agency — CBI, ED, or police — ever arrests anyone via WhatsApp or demands money over a call. Hang up immediately and report at cybercrime.gov.in.'},
  {msg:'"Congratulations! You\'ve been selected for a part-time job: earn ₹5,000/day by liking YouTube videos. Send ₹500 registration fee to UPI: earn.jobs@paytm and start earning today. Limited slots!"',q:'A friend forwards you this message. What do you tell them?',choices:['Tell them to send the ₹500 quickly before slots fill','Warn them: no legitimate employer ever charges a registration fee — this is a job scam','Suggest they try it and report back whether it pays out','Ignore it — it is their decision to make'],correct:1,explain:'Legitimate employers never charge a "registration fee" or "joining fee." Task-based job scams first pay small amounts to build trust, then demand larger deposits that disappear. Any job asking for money upfront is a scam.'},
  {msg:'"Your PhonePe account has been compromised. To protect your funds, immediately scan the QR code sent to your WhatsApp and enter your UPI PIN to freeze the account."',q:'A contact claiming to be "PhonePe Support" sends this. What is the correct action?',choices:['Scan the QR code and enter my PIN to protect my money','Do not scan or enter PIN — this is exactly how scammers steal money. Block the contact.','Share the message on family groups to warn everyone','Call the number in the message to confirm the support request'],correct:1,explain:'Scanning a QR code in a UPI app always deducts money from your account — it can never receive or freeze funds. Real payment apps never ask you to enter your PIN to someone else. Entering your PIN = authorising a transfer to the scammer.'}
];
function initScenarios(){scCurrentIdx=0;scScore=0;scAnswered=false;renderScenario();}
function renderScenario(){
  const sc=SCENARIOS[scCurrentIdx];
  ['scTotal','scNum','scScore','scMax'].forEach((id,i)=>{const el=document.getElementById(id);if(el)el.textContent=[SCENARIOS.length,scCurrentIdx+1,scScore,scCurrentIdx][i];});
  const pe=document.getElementById('scProgDots');
  if(pe)pe.innerHTML=SCENARIOS.map((_,i)=>`<div class="sc-dot ${i<scCurrentIdx?'done':i===scCurrentIdx?'active':''}"></div>`).join('');
  const me=document.getElementById('scMsg'),qe=document.getElementById('scQ'),ce=document.getElementById('scChoices'),fe=document.getElementById('scFeedback'),nb=document.getElementById('scNextBtn');
  if(me)me.textContent=sc.msg;if(qe)qe.textContent=sc.q;
  if(fe){fe.className='scenario-feedback';fe.innerHTML='';}
  if(nb)nb.className='sc-next-btn';
  scAnswered=false;
  if(ce)ce.innerHTML=sc.choices.map((c,i)=>`<button class="sc-choice" onclick="answerScenario(${i})">${c}</button>`).join('');
}
function answerScenario(idx){
  if(scAnswered)return;scAnswered=true;
  const sc=SCENARIOS[scCurrentIdx];
  document.querySelectorAll('.sc-choice').forEach((b,i)=>{if(i===sc.correct)b.classList.add('sc-correct');else if(i===idx)b.classList.add('sc-wrong');else b.classList.add('sc-dim');});
  const correct=idx===sc.correct,xpEarned=correct?100:25;
  const fe=document.getElementById('scFeedback');
  if(fe){fe.className='scenario-feedback show '+(correct?'sfb-correct':'sfb-wrong');fe.innerHTML=`<strong>${correct?'Correct':'Incorrect'}.</strong><span class="sc-xp-pill">+${xpEarned} XP</span><br>${sc.explain}`;}
  if(correct)scScore++;addXP(xpEarned);
  const nb=document.getElementById('scNextBtn');
  if(nb){nb.className='sc-next-btn show';nb.innerHTML=scCurrentIdx+1>=SCENARIOS.length?'Restart Scenarios':'Next Scenario <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>';}
}
function nextScenario(){scCurrentIdx=(scCurrentIdx+1)%SCENARIOS.length;if(scCurrentIdx===0)scScore=0;renderScenario();}

/* RECOVERY WIZARD */
const WIZ_QS=[
  {q:'How did you send money or share information?',opts:['UPI / PhonePe / Google Pay','Bank transfer / NEFT / RTGS','Credit or debit card','Shared OTP, PIN or Aadhaar details','Crypto or gift card voucher']},
  {q:'When did this happen?',opts:['Within the last 30 minutes','Within the last 24 hours','1 to 7 days ago','More than a week ago']},
  {q:'What evidence do you have right now?',opts:["The scammer's phone number","A screenshot of the conversation","The transaction ID or UTR number","None of these yet"]}
];
function initWizard(){wizStep=0;wizAnswers=[];renderWizStep();}
function renderWizStep(){
  WIZ_QS.forEach((_,i)=>{
    const t=document.getElementById('wstab'+i);if(!t)return;
    t.className='wiz-tab '+(i<wizStep?'done':i===wizStep?'active':'');
    t.querySelector('.wiz-tab-num').textContent=i<wizStep?'✓':(i+1);
  });
  const area=document.getElementById('wizQuestionArea'),cl=document.getElementById('wizChecklist');
  if(cl){cl.className='checklist-wrap';cl.innerHTML='';}
  if(wizStep>=WIZ_QS.length){if(area)area.innerHTML='';showWizResult();return;}
  const q=WIZ_QS[wizStep];
  if(area)area.innerHTML=`
    <div class="wizard-q">${q.q}</div>
    <div class="wizard-opts">${q.opts.map((o,i)=>`<button class="wiz-opt" onclick="selectWizOpt(this,${i})">${o}</button>`).join('')}</div>
    <div class="wizard-nav">
      <button class="wiz-back" onclick="wizBack()" ${wizStep===0?'style="visibility:hidden"':''}>Back</button>
      <button class="wiz-next" id="wizNextBtn" onclick="wizNext()" disabled>Continue</button>
    </div>`;
  if(wizAnswers[wizStep]!==undefined){
    const opts=area.querySelectorAll('.wiz-opt');if(opts[wizAnswers[wizStep]])opts[wizAnswers[wizStep]].classList.add('chosen');
    const nb=document.getElementById('wizNextBtn');if(nb)nb.disabled=false;
  }
}
function selectWizOpt(el,idx){document.querySelectorAll('.wiz-opt').forEach(o=>o.classList.remove('chosen'));el.classList.add('chosen');wizAnswers[wizStep]=idx;const nb=document.getElementById('wizNextBtn');if(nb)nb.disabled=false;}
function wizNext(){if(wizAnswers[wizStep]===undefined)return;wizStep++;renderWizStep();}
function wizBack(){if(wizStep>0){wizStep--;renderWizStep();}}
function showWizResult(){
  const timing=wizAnswers[1]||2,isUrgent=timing===0,hasEvidence=wizAnswers[2]<3,paymentType=wizAnswers[0]||0;
  const helplines=['PhonePe: 080-68727374 / Google Pay: 1800-419-0157','Your bank\'s 24-hr helpline (printed on your card)','Your card issuer\'s helpline (on back of card)','Your payment app support team','Local police cybercrime unit'];
  const helpline=helplines[Math.min(paymentType,4)];
  const items=[
    {p:'NOW',cls:'cp-now',title:'Call 1930 — National Cyber Helpline',desc:`${isUrgent?'You are within the critical 30-minute window — they may be able to freeze the transfer immediately.':'Even after 24 hours, reporting creates an official record that is essential for recovery.'}`,ctas:[{t:'Call 1930',c:'cta-red',a:"window.open('tel:1930')"}]},
    {p:'NOW',cls:'cp-now',title:'Contact your payment provider',desc:`Call ${helpline} to report the fraud and request an emergency transaction dispute.`,ctas:[{t:'Call Helpline',c:'cta-red',a:''}]},
    {p:'TODAY',cls:'cp-today',title:'File a complaint at cybercrime.gov.in',desc:'Complete the online form with all transaction details. Note your acknowledgment number for every follow-up.',ctas:[{t:'File Online',c:'cta-blue',a:"window.open('https://cybercrime.gov.in','_blank')"}]},
    {p:'TODAY',cls:'cp-today',title:hasEvidence?'Preserve and upload your evidence':'Gather what evidence you can',desc:hasEvidence?'Screenshot conversations, note transaction IDs (UTR), and upload all evidence to your cybercrime complaint.':'Check your call logs, WhatsApp history, bank SMS alerts, and UPI transaction history for any useful details.',ctas:[]},
    {p:'LATER',cls:'cp-later',title:"Block the scammer's number on WhatsApp and Truecaller",desc:'Reporting on both platforms protects other potential victims from the same number.',ctas:[]},
    {p:'LATER',cls:'cp-later',title:'Change all passwords linked to affected accounts',desc:'Enable two-factor authentication on your banking and UPI apps. Check for any unauthorised linked devices.',ctas:[]}
  ];
  const cl=document.getElementById('wizChecklist');if(!cl)return;
  cl.innerHTML=`
    <div class="cl-banner">
      <div class="cl-banner-title">${isUrgent?'Act in the next 30 minutes — every second counts.':'Start with urgent steps, then work through the full checklist.'}</div>
      <div class="cl-banner-sub">This plan is personalised based on your answers.</div>
    </div>
    ${items.map(it=>`
      <div class="cl-row">
        <span class="cl-pri ${it.cls}">${it.p}</span>
        <div class="cl-content">
          <h4>${it.title}</h4>
          <p>${it.desc}</p>
          ${it.ctas.length?`<div class="cl-cta-row">${it.ctas.map(ct=>`<button class="cl-cta ${ct.c}" onclick="${ct.a}">${ct.t}</button>`).join('')}</div>`:''}
        </div>
      </div>`).join('')}
    <div class="wiz-complete">
      <div class="wiz-done-badge"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Your recovery plan is ready</div>
      <button class="wiz-restart" onclick="initWizard()">Start over</button>
    </div>`;
  cl.className='checklist-wrap show';
  addXP(200);progress=Math.min(100,progress+25);updateProgress();
}

/* PASSWORD */
function checkPasswordStrength(){
  const pw=document.getElementById('passwordInput').value;
  const checks={len:pw.length>=8,upper:/[A-Z]/.test(pw),lower:/[a-z]/.test(pw),num:/[0-9]/.test(pw),sym:/[!@#$%^&*(),.?":{}|<>]/.test(pw)};
  const s=Object.values(checks).filter(Boolean).length;
  const levels=[['s-vweak','Very Weak','Instant'],['s-weak','Weak','Seconds'],['s-medium','Fair','Minutes'],['s-strong','Strong','Days'],['s-vstrong','Very Strong','Centuries']];
  const[cls,label,crack]=levels[Math.min(s,4)];
  document.getElementById('strengthFill').className='strength-fill '+cls;
  document.getElementById('strengthText').textContent=label;
  document.getElementById('crackTime').textContent='Estimated crack time: '+crack;
  document.getElementById('passwordTips').innerHTML=[
    {ok:checks.len,t:'At least 8 characters'},{ok:checks.upper,t:'Uppercase letters'},
    {ok:checks.lower,t:'Lowercase letters'},{ok:checks.num,t:'Numbers'},{ok:checks.sym,t:'Symbols (!@#$…)'}
  ].map(t=>`<li class="pwd-tip ${t.ok?'ok':''}">${t.ok?'✓':'✗'} ${t.t}</li>`).join('');
}
function togglePwdVisibility(){const i=document.getElementById('passwordInput');i.type=i.type==='password'?'text':'password';}

/* GAME */
function initGame(){gameRound=0;gameScore=0;loadNextWebsite();}
function loadNextWebsite(){
  if(gameRound>=5){endGame();return;}
  currentWebsite=[...gameWebsites].sort(()=>Math.random()-.5)[0];
  document.getElementById('gameRound').textContent=`${gameRound+1}/5`;
  document.getElementById('websiteName').textContent=currentWebsite.name;
  document.getElementById('websiteUrl').textContent=currentWebsite.url;
  document.getElementById('gameFeedback').className='game-feedback';
  document.getElementById('gameScore').textContent=gameScore;
}
function guessWebsite(isReal){
  const fb=document.getElementById('gameFeedback');
  const correct=(isReal&&!currentWebsite.fake)||(!isReal&&currentWebsite.fake);
  if(correct){fb.className='game-feedback correct';fb.innerHTML=`<strong>Correct!</strong> This was a ${currentWebsite.fake?'FAKE':'REAL'} website.`;gameScore++;}
  else{fb.className='game-feedback wrong';fb.innerHTML=`<strong>Incorrect.</strong> This was ${currentWebsite.fake?'FAKE':'REAL'}. ${currentWebsite.fake?'The suspicious URL pattern is the giveaway.':'Official sites use verified, secure domains.'}`;}
  document.getElementById('gameScore').textContent=gameScore;
  gameRound++;setTimeout(loadNextWebsite,2200);
}
function endGame(){
  document.getElementById('gameRound').textContent='5/5';
  const msgs=['Keep practising — study URL patterns carefully.','Good effort! Pay closer attention to the domain name.','Well done! You have a good eye for suspicious sites.','Excellent! You can identify most fraudulent websites.','Perfect score! You are fully equipped to spot fakes.'];
  document.getElementById('gameFeedback').className='game-feedback correct';
  document.getElementById('gameFeedback').innerHTML=`<strong>Complete! Score: ${gameScore}/5</strong><br>${msgs[Math.min(gameScore,4)]}`;
  progress=Math.min(100,progress+20);updateProgress();addXP(100);setTimeout(initGame,4000);
}

/* QUIZ */
function selectOption(el,idx){
  document.querySelectorAll('.quiz-option').forEach(o=>o.classList.remove('selected','correct','wrong'));
  el.classList.add('selected');
  const correct=quizQuestions[currentQuestion].correct;
  if(idx===correct){el.classList.add('correct');quizScore++;}
  else{el.classList.add('wrong');document.querySelectorAll('.quiz-option')[correct].classList.add('correct');}
}
function nextQuizQuestion(){
  currentQuestion++;
  if(currentQuestion>=quizQuestions.length){
    document.getElementById('socialQuiz').style.display='none';
    document.getElementById('quizResult').style.display='block';
    document.getElementById('quizScore').textContent=`${quizScore}/${quizQuestions.length}`;
    document.getElementById('quizMessage').textContent=quizScore>=4?'Excellent awareness! You can identify most social media scams.':'Keep learning — review the warning signs to sharpen your skills.';
    progress=Math.min(100,progress+15);updateProgress();addXP(150);
  } else {
    const q=quizQuestions[currentQuestion];
    document.getElementById('quizQuestion').textContent=`Q${currentQuestion+1}: ${q.q}`;
    document.getElementById('quizOptions').innerHTML=q.options.map((o,i)=>`<div class="quiz-option" onclick="selectOption(this,${i})">${o}</div>`).join('');
  }
}

/* FEEDBACK */
function setRating(r){selectedRating=r;document.querySelectorAll('.star').forEach((s,i)=>s.classList.toggle('active',i<r));}
function submitFeedback(e){
  e.preventDefault();
  const saved=JSON.parse(localStorage.getItem('fraudaware_v2')||'{}');
  saved.feedback=true;localStorage.setItem('fraudaware_v2',JSON.stringify(saved));
  document.getElementById('feedbackForm').style.display='none';
  document.getElementById('successMessage').classList.add('show');
  progress=Math.min(100,progress+5);updateProgress();
}

/* DASHBOARD */
function openDashboard(){document.getElementById('dashboardPanel').classList.add('open');document.getElementById('dashOverlay').classList.add('open');updateDashboard();}
function closeDashboard(){document.getElementById('dashboardPanel').classList.remove('open');document.getElementById('dashOverlay').classList.remove('open');}
function updateDashboard(){updateProgress();}
function updateProgress(){
  const pct=Math.round(progress);
  ['progressPercent','progressPct2'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=pct+'%';});
  const pf=document.getElementById('progressFill');if(pf)pf.style.width=pct+'%';
  const rs=document.getElementById('readinessStatVal');if(rs)rs.textContent=pct;
  const sa=document.getElementById('statAwareness');if(sa)sa.textContent=pct;
  updateMilestone('m1',pct>=10);updateMilestone('m2',pct>=30);
  updateMilestone('m3',pct>=55);updateMilestone('m4',pct>=80);
  const cb=document.getElementById('certificateBtn');if(cb)cb.disabled=pct<80;
  saveToStorage();
}
function updateMilestone(id,done){
  const dot=document.getElementById(id+'dot'),st=document.getElementById(id+'status');
  if(!dot||!st)return;
  if(done){dot.className='milestone-dot m-done';dot.textContent='✓';st.className='milestone-status ms-done';st.textContent='Completed';}
  else{dot.className='milestone-dot m-locked';dot.textContent='—';st.className='milestone-status ms-locked';st.textContent='Not started';}
}
function downloadCertificate(){
  const name=userName||'FraudAware User';
  const score=Math.round(progress);
  const dateStr=new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
  // Show the certificate modal
  document.getElementById('certName').textContent=name;
  document.getElementById('certScore').textContent=score+'%';
  document.getElementById('certDate').textContent=dateStr;
  showModal('certificateModal');
}
function downloadCertificatePNG(){
  const canvas=document.getElementById('certCanvas');
  const name=userName||'FraudAware User';
  const score=Math.round(progress);
  const dateStr=new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
  const W=900,H=630;
  canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext('2d');
  // Background
  ctx.fillStyle='#FEFDF8';ctx.fillRect(0,0,W,H);
  // Navy border frame
  ctx.strokeStyle='#0B1829';ctx.lineWidth=12;ctx.strokeRect(6,6,W-12,H-12);
  ctx.strokeStyle='#0D9488';ctx.lineWidth=3;ctx.strokeRect(18,18,W-36,H-36);
  // Top teal banner
  ctx.fillStyle='#0B1829';ctx.fillRect(0,0,W,110);
  // Corner accents (teal)
  ctx.fillStyle='#0D9488';
  ctx.beginPath();ctx.moveTo(18,18);ctx.lineTo(90,18);ctx.lineTo(18,90);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(W-18,18);ctx.lineTo(W-90,18);ctx.lineTo(W-18,90);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(18,H-18);ctx.lineTo(90,H-18);ctx.lineTo(18,H-90);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(W-18,H-18);ctx.lineTo(W-90,H-18);ctx.lineTo(W-18,H-90);ctx.closePath();ctx.fill();
  // Logo shield icon area
  ctx.fillStyle='#0D9488';
  ctx.beginPath();ctx.roundRect(W/2-28,22,56,56,8);ctx.fill();
  ctx.strokeStyle='white';ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(W/2,30);ctx.lineTo(W/2+16,36);ctx.lineTo(W/2+16,50);ctx.quadraticCurveTo(W/2+16,68,W/2,72);ctx.quadraticCurveTo(W/2-16,68,W/2-16,50);ctx.lineTo(W/2-16,36);ctx.closePath();ctx.stroke();
  // Title in banner
  ctx.fillStyle='white';ctx.font='bold 13px "DM Sans",sans-serif';ctx.textAlign='center';
  ctx.letterSpacing='3px';ctx.fillText('FRAUDAWARE INDIA',W/2,98);
  // CERTIFICATE OF COMPLETION
  ctx.fillStyle='#0B1829';ctx.font='bold 38px Georgia,serif';ctx.textAlign='center';
  ctx.fillText('Certificate of Completion',W/2,170);
  // Thin divider
  ctx.strokeStyle='#0D9488';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(W/2-180,185);ctx.lineTo(W/2+180,185);ctx.stroke();
  // "THIS IS TO CERTIFY THAT"
  ctx.fillStyle='#6B7280';ctx.font='12px "DM Sans",sans-serif';ctx.textAlign='center';
  ctx.fillText('THIS IS TO CERTIFY THAT',W/2,218);
  // Name
  ctx.fillStyle='#0B1829';ctx.font='bold 34px Georgia,serif';ctx.textAlign='center';
  ctx.fillText(name,W/2,268);
  // Name underline
  const nw=ctx.measureText(name).width;
  ctx.strokeStyle='#0D9488';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(W/2-nw/2-10,278);ctx.lineTo(W/2+nw/2+10,278);ctx.stroke();
  // Body text
  ctx.fillStyle='#374151';ctx.font='15px "DM Sans",sans-serif';ctx.textAlign='center';
  ctx.fillText('has successfully completed the FraudAware India Scam Awareness Programme',W/2,318);
  ctx.fillText('and demonstrated digital safety awareness skills.',W/2,340);
  // Score pill
  ctx.fillStyle='#CCFBF1';ctx.beginPath();ctx.roundRect(W/2-70,362,140,40,20);ctx.fill();
  ctx.strokeStyle='#0D9488';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(W/2-70,362,140,40,20);ctx.stroke();
  ctx.fillStyle='#0F766E';ctx.font='bold 18px "DM Sans",sans-serif';ctx.textAlign='center';
  ctx.fillText('Readiness Score: '+score+'%',W/2,387);
  // Bottom section
  ctx.strokeStyle='#E1E6EF';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(80,430);ctx.lineTo(W-80,430);ctx.stroke();
  // Gold seal circle
  const grd=ctx.createRadialGradient(W/2,490,5,W/2,490,38);
  grd.addColorStop(0,'#FDE68A');grd.addColorStop(0.5,'#D97706');grd.addColorStop(1,'#92400E');
  ctx.fillStyle=grd;ctx.beginPath();ctx.arc(W/2,490,38,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#FCD34D';ctx.lineWidth=2;ctx.beginPath();ctx.arc(W/2,490,32,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='white';ctx.font='bold 11px "DM Sans",sans-serif';ctx.textAlign='center';
  ctx.fillText('CERTIFIED',W/2,487);ctx.fillText('✓',W/2,503);
  // Date left
  ctx.fillStyle='#6B7280';ctx.font='11px "DM Sans",sans-serif';ctx.textAlign='left';
  ctx.fillText('DATE OF ISSUE',100,460);
  ctx.fillStyle='#0B1829';ctx.font='bold 13px "DM Sans",sans-serif';
  ctx.fillText(dateStr,100,478);
  // Platform right
  ctx.fillStyle='#6B7280';ctx.font='11px "DM Sans",sans-serif';ctx.textAlign='right';
  ctx.fillText('ISSUED BY',W-100,460);
  ctx.fillStyle='#0B1829';ctx.font='bold 13px "DM Sans",sans-serif';
  ctx.fillText('FraudAware India',W-100,478);
  // Tagline bottom
  ctx.fillStyle='#9CA3AF';ctx.font='11px "DM Sans",sans-serif';ctx.textAlign='center';
  ctx.fillText('Educate · Protect · Respond — fraudaware.in',W/2,560);
  // Bottom teal strip
  ctx.fillStyle='#0B1829';ctx.fillRect(0,580,W,50);
  ctx.fillStyle='rgba(255,255,255,0.3)';ctx.font='10px "DM Sans",sans-serif';ctx.textAlign='center';
  ctx.fillText('FraudAware India — National Cyber Safety Platform',W/2,610);
  // Trigger download
  const a=document.createElement('a');
  a.href=canvas.toDataURL('image/png');
  a.download='FraudAware_Certificate_'+name.replace(/\s+/g,'_')+'.png';
  a.click();
}

/* MODALS */
function showModal(id){document.getElementById(id).classList.add('active');}
function closeModal(id){document.getElementById(id).classList.remove('active');}
document.querySelectorAll('.modal-overlay').forEach(o=>o.addEventListener('click',e=>{if(e.target===o)o.classList.remove('active');}));

/* COOKIE */
function checkCookieConsent(){if(!localStorage.getItem('ss_cookie'))setTimeout(()=>document.getElementById('cookieBanner').classList.add('show'),2500);}
function acceptCookies(){localStorage.setItem('ss_cookie','true');document.getElementById('cookieBanner').classList.remove('show');}
function declineCookies(){document.getElementById('cookieBanner').classList.remove('show');}
