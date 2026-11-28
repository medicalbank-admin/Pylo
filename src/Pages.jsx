import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';

const logo='/Pylo/2353CEAE-6FA5-4849-A5CD-87667D819D14.png';
const nav=[
 ['About PYLO','پائلو کا تعارف','/about'],
 ['Our Programs','ہمارے پروگرامز','/programs'],
 ['Our Impact','ہماری پیش رفت','/impact'],
 ['News & Stories','خبریں اور کہانیاں','/news'],
 ['Resources','وسائل','/resources'],
 ['Events','تقریبات','/events'],
 ['Governance','انتظام و نگرانی','/governance'],
 ['Get Involved','شامل ہوں','/get-involved']
];
const pages={
 '/about':{
  eyebrow:['WHO WE ARE','ہم کون ہیں'],title:['Leadership rooted in people.','لوگوں سے جڑی قیادت۔'],
  lead:['Pakistan Youth Leadership Organization (PYLO) is a developing, Pakistan-based initiative working towards a more inclusive future through youth leadership, women’s education, and social services.','پاکستان یوتھ لیڈرشپ آرگنائزیشن (پائلو) پاکستان میں قائم ایک ابتدائی مرحلے کا اقدام ہے، جو نوجوانوں کی قیادت، خواتین کی تعلیم اور سماجی خدمات کے ذریعے زیادہ جامع مستقبل کے لیے کام کرنے کا ارادہ رکھتا ہے۔'],
  sections:[
   [['Our mission','ہمارا مشن'],['To empower young people, women, and underserved communities through leadership development, education, and social services.','قیادت کی ترقی، تعلیم اور سماجی خدمات کے ذریعے نوجوانوں، خواتین اور کم سہولت یافتہ کمیونٹیز کو بااختیار بنانا۔']],
   [['Our vision','ہمارا وژن'],['A Pakistan where young people—especially young women—can lead community change and where essential social services reach those who need them.','ایسا پاکستان جہاں نوجوان، خصوصاً نوجوان خواتین، کمیونٹی کی تبدیلی کی قیادت کر سکیں اور ضروری سماجی خدمات مستحق افراد تک پہنچیں۔']],
   [['Our values','ہماری اقدار'],['Dignity, transparency, inclusion, community trust, accountability, and hope guide the way we intend to work.','وقار، شفافیت، شمولیت، کمیونٹی کا اعتماد، جوابدہی اور امید ہمارے مجوزہ طریقۂ کار کی بنیاد ہیں۔']],
   [['Our approach','ہمارا طریقۂ کار'],['We aim to work alongside communities, listen before designing activities, make learning accessible in Urdu and English, and grow only as capacity and resources allow.','ہم کمیونٹیز کے ساتھ مل کر کام کرنے، سرگرمیاں ترتیب دینے سے پہلے ان کی بات سننے، اردو اور انگریزی میں قابلِ رسائی تعلیم فراہم کرنے اور صلاحیت و وسائل کے مطابق آگے بڑھنے کا ارادہ رکھتے ہیں۔']]
  ]},
 '/programs':{
  eyebrow:['OUR PROGRAMMES','ہمارے پروگرامز'],title:['Practical pathways to participation.','بامعنی شمولیت کے عملی راستے۔'],
  lead:['PYLO’s programme direction is organized around three connected pillars. We intend to begin with focused, community-informed activities and grow responsibly as partnerships and resources develop.','پائلو کے مجوزہ پروگرام تین باہم مربوط ستونوں پر مبنی ہیں۔ ہمارا ارادہ ہے کہ کمیونٹی کی ضروریات کو سمجھتے ہوئے محدود اور واضح سرگرمیوں سے آغاز کیا جائے اور شراکت داری و وسائل کے مطابق ذمہ داری سے وسعت دی جائے۔'],
  sections:[
   [['Youth Leadership','نوجوانوں کی قیادت'],['Leadership development, mentoring, civic participation, teamwork, and youth-designed community action.','قیادت کی ترقی، رہنمائی، شہری شرکت، ٹیم ورک اور نوجوانوں کے تیار کردہ کمیونٹی اقدامات۔']],
   [['Women’s Education','خواتین کی تعلیم'],['Accessible education, digital skills, mentoring, and opportunities for young women to build confidence and capability.','قابلِ رسائی تعلیم، ڈیجیٹل مہارتیں، رہنمائی اور نوجوان خواتین کے اعتماد و صلاحیت میں اضافے کے مواقع۔']],
   [['Social Services','سماجی خدمات'],['Community-rooted initiatives intended to improve access to useful information, support, and essential services.','کمیونٹی سے جڑے ایسے اقدامات جن کا مقصد مفید معلومات، معاونت اور ضروری خدمات تک رسائی بہتر بنانا ہے۔']],
   [['First proposed pilot','پہلا مجوزہ پائلٹ'],['Young Women’s Leadership & Digital Skills: a proposed small-cohort pathway combining digital learning, leadership practice, mentoring, and a youth-designed community service project. This is a proposal, not a launched programme.','نوجوان خواتین کی قیادت اور ڈیجیٹل مہارتیں: ایک مجوزہ مختصر تربیتی پروگرام جس میں ڈیجیٹل تعلیم، قیادت کی عملی مشق، رہنمائی اور نوجوانوں کا تیار کردہ کمیونٹی خدمت منصوبہ شامل ہوگا۔ یہ ایک تجویز ہے، شروع شدہ پروگرام نہیں۔']]
  ]},
 '/impact':{
  eyebrow:['OUR IMPACT','ہماری پیش رفت'],title:['Accountability before claims.','دعووں سے پہلے جوابدہی۔'],
  lead:['We believe progress should be measured honestly. As PYLO moves from founding plans into implementation, this page will share verified activities, outcomes, learning, and reports. No impact figures are claimed at this stage.','ہمارا یقین ہے کہ پیش رفت کو دیانت داری سے ناپنا چاہیے۔ جب پائلو منصوبہ بندی سے عملی کام کی جانب بڑھے گا تو یہاں تصدیق شدہ سرگرمیاں، نتائج، سیکھے گئے اسباق اور رپورٹس شائع کی جائیں گی۔ اس مرحلے پر کسی اثر یا کامیابی کے اعداد و شمار کا دعویٰ نہیں کیا جا رہا۔'],
  sections:[
   [['What we will report','ہم کیا رپورٹ کریں گے'],['Programme reach, participation, completion, learning outcomes, community feedback, and follow-up where data can be collected responsibly.','پروگرام تک رسائی، شرکت، تکمیل، تعلیمی نتائج، کمیونٹی کی آراء اور فالو اَپ—جہاں ذمہ داری سے معلومات جمع کی جا سکیں۔']],
   [['How we will learn','ہم کیسے سیکھیں گے'],['Use clear indicators, participant feedback, reflective reviews, and evidence-informed improvements.','واضح اشاریے، شرکاء کی آراء، جائزوں اور شواہد کی بنیاد پر بہتری کے اقدامات استعمال کیے جائیں گے۔']],
   [['Transparency commitment','شفافیت کا عزم'],['No impact figures, testimonials, or programme outcomes will be published unless they are genuine, permissioned, and verifiable.','کسی بھی اعداد و شمار، تاثرات یا پروگرام کے نتائج کو اس وقت تک شائع نہیں کیا جائے گا جب تک وہ حقیقی، اجازت یافتہ اور قابلِ تصدیق نہ ہوں۔']]
  ]},
 '/governance':{
  eyebrow:['LEADERSHIP & GOVERNANCE','قیادت اور انتظام'],title:['Trust is built through accountability.','اعتماد جوابدہی سے قائم ہوتا ہے۔'],
  lead:['PYLO is in its founding phase. Governance arrangements, leadership appointments, and formal policies will be published here once they are confirmed and adopted.','پائلو اپنے ابتدائی مرحلے میں ہے۔ انتظامی ڈھانچے، قیادت کی تقرریوں اور باضابطہ پالیسیوں کی تصدیق اور منظوری کے بعد تفصیلات یہاں شائع کی جائیں گی۔'],
  sections:[
   [['Organizational status','تنظیمی حیثیت'],['PYLO’s intended legal structure is under consideration. PYLO should not be understood as registered until formal registration is completed and verified.','پائلو کے لیے مجوزہ قانونی ڈھانچے پر غور جاری ہے۔ باضابطہ رجسٹریشن مکمل اور تصدیق ہونے تک پائلو کو رجسٹرڈ ادارہ نہ سمجھا جائے۔']],
   [['Leadership','قیادت'],['Board, executive, and advisory profiles will be added after appointments are confirmed and consent to publish is obtained.','بورڈ، انتظامی اور مشاورتی اراکین کے تعارف تقرریوں کی تصدیق اور اشاعت کی اجازت ملنے کے بعد شامل کیے جائیں گے۔']],
   [['Policies','پالیسیاں'],['Safeguarding, privacy, financial accountability, inclusion, complaints, and anti-harassment policies will be published when formally adopted.','تحفظ، رازداری، مالی جوابدہی، شمولیت، شکایات اور ہراسانی کے خلاف پالیسیاں باضابطہ منظوری کے بعد شائع کی جائیں گی۔']]
  ]},
 '/news':{
  eyebrow:['NEWS & STORIES','خبریں اور کہانیاں'],title:['Stories of learning and community.','سیکھنے اور کمیونٹی کی کہانیاں۔'],
  lead:['This space will share verified PYLO updates, programme milestones, community perspectives, and learning. No sample stories are presented as real activities.','یہ حصہ پائلو کی تصدیق شدہ تازہ معلومات، پروگرام کے مراحل، کمیونٹی کے نقطۂ نظر اور سیکھے گئے اسباق کے لیے مختص ہے۔ فرضی کہانیوں کو حقیقی سرگرمی کے طور پر پیش نہیں کیا جائے گا۔'],
  sections:[
   [['Updates from PYLO','پائلو کی تازہ معلومات'],['News and announcements will appear here when activities, milestones, or organizational updates are confirmed and approved for publication.','سرگرمیوں، اہم مراحل یا تنظیمی معلومات کی تصدیق اور اشاعت کی منظوری کے بعد خبریں یہاں شامل کی جائیں گی۔']],
   [['Community stories','کمیونٹی کی کہانیاں'],['Participant stories and photographs will only be shared with informed permission and appropriate safeguarding.','شرکاء کی کہانیاں اور تصاویر صرف باخبر اجازت اور مناسب حفاظتی اقدامات کے ساتھ شیئر کی جائیں گی۔']],
   [['Editorial standards','ادارتی معیار'],['Published stories will be accurate, respectful, accessible, and clear about whether an activity is proposed, ongoing, or completed.','شائع شدہ مواد درست، باوقار اور قابلِ رسائی ہوگا اور واضح کرے گا کہ سرگرمی مجوزہ، جاری یا مکمل ہے۔']]
  ]},
 '/resources':{
  eyebrow:['RESOURCE CENTRE','وسائل کا مرکز'],title:['Knowledge that opens pathways.','علم جو نئے راستے کھولے۔'],
  lead:['A developing library for practical learning in leadership, digital skills, education, and community action. Resources will be added after review and rights checks.','قیادت، ڈیجیٹل مہارتوں، تعلیم اور کمیونٹی اقدامات سے متعلق عملی سیکھنے کے لیے ایک ترقی پذیر لائبریری۔ مواد کا جائزہ اور حقوق کی تصدیق کے بعد وسائل شامل کیے جائیں گے۔'],
  sections:[
   [['Leadership & civic participation','قیادت اور شہری شرکت'],['Guides and learning materials to support youth leadership, teamwork, communication, and responsible community engagement.','نوجوانوں کی قیادت، ٹیم ورک، ابلاغ اور ذمہ دارانہ کمیونٹی شرکت کے لیے رہنما مواد۔']],
   [['Digital skills','ڈیجیٹل مہارتیں'],['Accessible learning resources for digital confidence, online safety, productivity, and practical technology skills.','ڈیجیٹل اعتماد، آن لائن حفاظت، پیداواری صلاحیت اور عملی ٹیکنالوجی مہارتوں کے لیے قابلِ رسائی تعلیمی وسائل۔']],
   [['Women’s education','خواتین کی تعلیم'],['Learning materials and signposting intended to support educational access, confidence, and lifelong learning.','تعلیم تک رسائی، اعتماد اور زندگی بھر سیکھنے میں معاون تعلیمی مواد اور رہنمائی۔']],
   [['Downloads','ڈاؤن لوڈز'],['Official organizational profiles, programme briefs, reports, and publications will be listed here once approved for release. No unverified downloads are provided.','ادارے کے باضابطہ تعارف، پروگرام بریف، رپورٹس اور مطبوعات منظوری کے بعد یہاں دستیاب ہوں گی۔ فی الحال غیر تصدیق شدہ فائلیں فراہم نہیں کی جا رہیں۔']]
  ]},
 '/events':{
  eyebrow:['EVENTS & ACTIVITIES','تقریبات اور سرگرمیاں'],title:['Learning and connection, together.','سیکھنے اور رابطے کے مشترکہ مواقع۔'],
  lead:['This page will list confirmed workshops, learning sessions, community activities, and public events. No dates or events are advertised until formally confirmed.','یہ صفحہ تصدیق شدہ ورکشاپس، تعلیمی نشستوں، کمیونٹی سرگرمیوں اور عوامی تقریبات کی تفصیلات کے لیے ہے۔ باضابطہ تصدیق سے پہلے کسی تاریخ یا تقریب کا اعلان نہیں کیا جائے گا۔'],
  sections:[
   [['Upcoming events','آنے والی تقریبات'],['There are no confirmed public events to announce at this time. Please check back for verified dates and registration details.','اس وقت اعلان کے لیے کوئی تصدیق شدہ عوامی تقریب موجود نہیں۔ تصدیق شدہ تاریخوں اور رجسٹریشن کی تفصیلات کے لیے دوبارہ تشریف لائیں۔']],
   [['Past activities','گزشتہ سرگرمیاں'],['A record of completed activities will be published after delivery, with accurate descriptions and appropriate participant consent.','مکمل سرگرمیوں کا ریکارڈ انعقاد کے بعد درست تفصیلات اور شرکاء کی مناسب اجازت کے ساتھ شائع کیا جائے گا۔']],
   [['Event participation','تقریبات میں شرکت'],['When registration opens, each listing will explain eligibility, location or online format, accessibility, and any relevant participation requirements.','رجسٹریشن شروع ہونے پر ہر تقریب میں اہلیت، مقام یا آن لائن طریقۂ شرکت، رسائی اور ضروری شرائط واضح کی جائیں گی۔']]
  ]},
 '/get-involved':{
  eyebrow:['GET INVOLVED','شامل ہوں'],title:['Bring your skills. Share the journey.','اپنی صلاحیتیں لائیں، اس سفر میں شریک ہوں۔'],
  lead:['Meaningful community change is a shared effort. We welcome expressions of interest from young people, educators, mentors, community organizations, and potential supporters. Formal opportunities and contact channels will be published when ready.','بامعنی کمیونٹی تبدیلی ایک مشترکہ کوشش ہے۔ ہم نوجوانوں، معلمین، رہنماؤں، کمیونٹی تنظیموں اور ممکنہ معاونین کی دلچسپی کا خیرمقدم کرتے ہیں۔ باضابطہ مواقع اور رابطے کی تفصیلات تیار ہونے پر شائع کی جائیں گی۔'],
  sections:[
   [['Volunteer','رضاکار بنیں'],['Contribute time and practical skills to future activities as opportunities become available. Roles, expectations, and safeguarding arrangements will be explained before recruitment.','مواقع دستیاب ہونے پر مستقبل کی سرگرمیوں میں وقت اور عملی مہارتوں کے ذریعے حصہ لیں۔ بھرتی سے پہلے کردار، توقعات اور حفاظتی انتظامات واضح کیے جائیں گے۔']],
   [['Mentor or teach','رہنمائی یا تدریس کریں'],['Share knowledge, career guidance, digital skills, or leadership experience through future learning opportunities.','مستقبل کے تعلیمی مواقع میں علم، پیشہ ورانہ رہنمائی، ڈیجیٹل مہارتیں یا قیادت کا تجربہ شیئر کریں۔']],
   [['Partner with PYLO','پائلو کے ساتھ شراکت کریں'],['Explore community collaboration, learning opportunities, and responsible programme partnerships. Any partnership will be described publicly only after it is formally agreed.','کمیونٹی تعاون، تعلیمی مواقع اور ذمہ دارانہ پروگرام شراکت داری پر غور کریں۔ کسی شراکت کا عوامی ذکر صرف باضابطہ معاہدے کے بعد کیا جائے گا۔']],
   [['Support the mission','مشن کی معاونت کریں'],['Discuss in-kind, technical, or financial support. Donation channels will be published only after they are verified and ready; no payment should be sent to unverified accounts.','اشیاء، تکنیکی یا مالی معاونت پر بات کی جا سکتی ہے۔ عطیات کے ذرائع صرف تصدیق اور تیاری کے بعد شائع ہوں گے؛ غیر تصدیق شدہ اکاؤنٹس میں رقم نہ بھیجیں۔']]
  ]}
};
export default function Pages(){
 const [open,setOpen]=useState(false);
 const pathRaw=window.location.pathname.startsWith('/Pylo')?window.location.pathname.slice(5):window.location.pathname;
 const path=pathRaw.endsWith('/')?pathRaw.slice(0,-1)||'/':pathRaw;
 const d=pages[path]||pages['/about'];
 const ur=new URLSearchParams(window.location.search).get('lang')==='ur';
 const choose=(v)=>ur?v[1]:v[0];
 const langHref=ur?'/Pylo'+path:'/Pylo'+path+'?lang=ur';
 useEffect(()=>{const title=choose(d.title);document.title=(ur?title+' | پائلو':'PYLO | '+title);document.documentElement.lang=ur?'ur':'en';document.documentElement.dir=ur?'rtl':'ltr';const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=choose(d.lead);},[path,ur]);
 const close=()=>setOpen(false);
 return <div className="site-shell inner-site" lang={ur?'ur':'en'} dir={ur?'rtl':'ltr'}>
  <a className="skip-link" href="#main-content">{choose(['Skip to content','مواد پر جائیں'])}</a>
  <header className="header"><a className="brand" href="/Pylo/"><img src={logo} alt={choose(['PYLO emblem','پائلو کا نشان'])}/></a><div className="header-actions"><a className={'language-switch'+(ur?' is-urdu':' is-english')} href={langHref} aria-label={choose(['Switch language to Urdu','زبان انگریزی میں تبدیل کریں'])} title={choose(['Switch to Urdu','انگریزی میں تبدیل کریں'])}><span className="language-option en">EN</span><span className="language-option ur">اردو</span><span className="language-thumb"/></a><button className="menu-toggle" aria-label={choose(['Toggle navigation menu','نیویگیشن مینو کھولیں یا بند کریں'])} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}<span>{choose(['MENU','مینو'])}</span></button></div><nav className={open?'nav inner-nav open':'nav inner-nav'} aria-label={choose(['Main navigation','مرکزی نیویگیشن'])}>{nav.map(n=><a href={'/Pylo'+n[2]} key={n[2]} onClick={close}>{ur?n[1]:n[0]}</a>)}<a className="nav-cta" href="/Pylo/get-involved" onClick={close}>{choose(['Connect','رابطہ کریں'])} <ArrowRight size={16}/></a></nav></header>
  <main id="main-content"><section className="inner-hero"><div className="eyebrow light">{choose(d.eyebrow)}</div><h1>{choose(d.title)}</h1><p>{choose(d.lead)}</p><a className="button button-gold" href="/Pylo/get-involved">{choose(['Explore ways to connect','رابطے کے طریقے دیکھیے'])} <ArrowRight size={17}/></a></section>
   <section className="inner-content section-wrap"><aside className="inner-aside"><span className="eyebrow">PYLO / {choose(d.eyebrow)}</span><p>{choose(['Empowering youth, women, and communities.','نوجوانوں، خواتین اور کمیونٹیز کو بااختیار بنانا۔'])}</p><div className="inner-page-links">{nav.map(n=><a href={'/Pylo'+n[2]} key={n[2]}>{ur?n[1]:n[0]} <ArrowUpRight size={14}/></a>)}</div></aside><div className="inner-sections">{d.sections.map((s,i)=><article className="inner-section" key={i}><span className="inner-number">{String(i+1).padStart(2,'0')}</span><div><h2>{choose(s[0])}</h2><p>{choose(s[1])}</p></div></article>)}</div></section>
   <section className="inner-cta"><div><span className="eyebrow light">{choose(['TAKE THE NEXT STEP','اگلا قدم اٹھائیں'])}</span><h2>{choose(['Let’s make progress','آئیے پیش رفت کریں'])}<br/><em>{choose(['a shared effort.','ایک مشترکہ کوشش کے طور پر۔'])}</em></h2></div><a className="button button-gold" href="/Pylo/get-involved">{choose(['Get involved','شامل ہوں'])} <ArrowRight size={17}/></a></section>
  </main>
  <footer className="footer"><div className="footer-main"><a className="brand footer-brand" href="/Pylo/"><img src={logo} alt={choose(['PYLO emblem','پائلو کا نشان'])}/></a><p>{choose(['Empowering youth, women, and communities through leadership, education, and social services.','قیادت، تعلیم اور سماجی خدمات کے ذریعے نوجوانوں، خواتین اور کمیونٹیز کو بااختیار بنانا۔'])}</p><div className="footer-links">{nav.map(n=><a href={'/Pylo'+n[2]} key={n[2]}>{ur?n[1]:n[0]}</a>)}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} · {choose(['All rights reserved.','جملہ حقوق محفوظ ہیں۔'])}</span><span>{choose(['Founding phase · Information updated as confirmed','ابتدائی مرحلہ · تصدیق کے بعد معلومات تازہ ہوں گی'])}</span></div></footer>
 </div>
}