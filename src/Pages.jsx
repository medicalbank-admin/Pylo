import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X, Users, GraduationCap, HeartHandshake, ShieldCheck, BookOpen, Globe2, Target, Compass, Lightbulb, HandHeart, FileText, CalendarDays, Newspaper, Download, Search, CheckCircle2, CircleHelp, Eye, Scale, LockKeyhole, Sprout, Laptop, MessageCircle, Building2, ChevronDown } from 'lucide-react';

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
const copy=(en,ur)=>[en,ur];
const pageData={
 '/about':{
  eyebrow:copy('ABOUT PYLO','پائلو کا تعارف'),title:copy('Leadership rooted in people.','لوگوں سے جڑی قیادت۔'),
  lead:copy('Pakistan Youth Leadership Organization is a developing, Pakistan-based initiative with an ambition to help young people, women, and communities shape a more inclusive future.','پاکستان یوتھ لیڈرشپ آرگنائزیشن پاکستان میں قائم ایک ابتدائی مرحلے کا اقدام ہے، جس کا مقصد نوجوانوں، خواتین اور کمیونٹیز کو زیادہ جامع مستقبل کی تشکیل میں مدد دینا ہے۔'),
  image:'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=85',
  intro:copy('We believe lasting progress grows when people have the knowledge, confidence, opportunity, and support to shape the decisions that affect their lives.','ہمارا یقین ہے کہ پائیدار ترقی تب ممکن ہوتی ہے جب لوگوں کے پاس اپنی زندگیوں پر اثرانداز ہونے والے فیصلوں میں حصہ لینے کے لیے علم، اعتماد، مواقع اور معاونت ہو۔'),
  features:[
   {icon:Target,title:copy('Our mission','ہمارا مشن'),text:copy('To empower young people, women, and underserved communities through leadership development, education, and social services.','قیادت کی ترقی، تعلیم اور سماجی خدمات کے ذریعے نوجوانوں، خواتین اور کم سہولت یافتہ کمیونٹیز کو بااختیار بنانا۔')},
   {icon:Eye,title:copy('Our vision','ہمارا وژن'),text:copy('A Pakistan where young people—especially young women—can lead community change and essential support reaches those who need it.','ایسا پاکستان جہاں نوجوان، خصوصاً نوجوان خواتین، کمیونٹی کی تبدیلی کی قیادت کر سکیں اور ضروری معاونت مستحق افراد تک پہنچے۔')}
  ],
  values:[
   ['Dignity','وقار','Every person deserves respect and the opportunity to participate.','ہر فرد عزت اور شرکت کے موقع کا حق دار ہے۔'],
   ['Inclusion','شمولیت','We aim to reduce barriers and make opportunities more accessible.','ہم رکاوٹیں کم کرنے اور مواقع کو زیادہ قابلِ رسائی بنانے کا ارادہ رکھتے ہیں۔'],
   ['Transparency','شفافیت','We will communicate honestly about plans, progress, and limitations.','ہم منصوبوں، پیش رفت اور حدود کے بارے میں دیانت داری سے آگاہ کریں گے۔'],
   ['Accountability','جوابدہی','We intend to listen, learn, and take responsibility for our work.','ہم سننے، سیکھنے اور اپنے کام کی ذمہ داری لینے کا ارادہ رکھتے ہیں۔']
  ],
  note:copy('PYLO is in its founding phase. The statements on this page describe its purpose and intended approach, not a claim of completed programmes or verified impact.','پائلو اپنے ابتدائی مرحلے میں ہے۔ اس صفحے پر درج معلومات اس کے مقصد اور مجوزہ طریقۂ کار کی وضاحت کرتی ہیں، مکمل شدہ پروگرامز یا تصدیق شدہ اثرات کا دعویٰ نہیں۔')
 },
 '/programs':{
  eyebrow:copy('OUR PROGRAMMES','ہمارے پروگرامز'),title:copy('Practical pathways to participation.','بامعنی شمولیت کے عملی راستے۔'),
  lead:copy('Our programme direction brings three connected priorities together. We intend to begin with focused, community-informed learning and grow responsibly as capacity and resources develop.','ہمارے مجوزہ پروگرام تین باہم مربوط ترجیحات کو یکجا کرتے ہیں۔ ہمارا ارادہ ہے کہ کمیونٹی کی ضروریات کے مطابق محدود تعلیمی سرگرمیوں سے آغاز کیا جائے اور صلاحیت و وسائل کے مطابق ذمہ داری سے وسعت دی جائے۔'),
  image:'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85',
  pillars:[
   {no:'01',icon:Users,title:copy('Youth Leadership','نوجوانوں کی قیادت'),text:copy('Leadership development, mentoring, communication, teamwork, civic participation, and youth-designed community action.','قیادت کی ترقی، رہنمائی، ابلاغ، ٹیم ورک، شہری شرکت اور نوجوانوں کے تیار کردہ کمیونٹی اقدامات۔'),items:copy(['Leadership and confidence','Communication and teamwork','Community problem-solving'],['قیادت اور اعتماد','ابلاغ اور ٹیم ورک','کمیونٹی مسائل کا حل'])},
   {no:'02',icon:GraduationCap,title:copy('Women’s Education','خواتین کی تعلیم'),text:copy('Accessible learning, digital skills, mentoring, and opportunities for young women to strengthen confidence and capability.','قابلِ رسائی تعلیم، ڈیجیٹل مہارتیں، رہنمائی اور نوجوان خواتین کے اعتماد و صلاحیت میں اضافے کے مواقع۔'),items:copy(['Digital literacy','Learning and career guidance','Mentorship and peer learning'],['ڈیجیٹل خواندگی','تعلیم اور پیشہ ورانہ رہنمائی','مینٹورشپ اور باہمی تعلیم'])},
   {no:'03',icon:HeartHandshake,title:copy('Social Services','سماجی خدمات'),text:copy('Community-rooted initiatives intended to improve access to useful information, practical support, and essential services.','کمیونٹی سے جڑے ایسے اقدامات جن کا مقصد مفید معلومات، عملی معاونت اور ضروری خدمات تک رسائی بہتر بنانا ہے۔'),items:copy(['Community listening','Service awareness and referrals','Local collaboration'],['کمیونٹی کی بات سننا','خدمات سے آگاہی اور رہنمائی','مقامی تعاون'])}
  ],
  pilot:copy('Young Women’s Leadership & Digital Skills','نوجوان خواتین کی قیادت اور ڈیجیٹل مہارتیں'),
  pilotText:copy('A proposed small-cohort pathway combining practical digital learning, leadership practice, mentoring, and a youth-designed community service project. The format, partners, recruitment, dates, and delivery arrangements are not yet confirmed.','ایک مجوزہ مختصر تربیتی پروگرام جس میں عملی ڈیجیٹل تعلیم، قیادت کی مشق، رہنمائی اور نوجوانوں کا تیار کردہ کمیونٹی خدمت منصوبہ شامل ہوگا۔ اس کی ساخت، شراکت دار، بھرتی، تاریخیں اور انعقاد کے انتظامات ابھی تصدیق شدہ نہیں۔')
 },
 '/impact':{
  eyebrow:copy('OUR IMPACT','ہماری پیش رفت'),title:copy('Accountability before claims.','دعووں سے پہلے جوابدہی۔'),
  lead:copy('We believe progress should be measured honestly. As PYLO moves from founding plans into implementation, this page will share verified activities, outcomes, learning, and reports.','ہمارا یقین ہے کہ پیش رفت کو دیانت داری سے ناپنا چاہیے۔ جب پائلو منصوبہ بندی سے عملی کام کی جانب بڑھے گا تو یہاں تصدیق شدہ سرگرمیاں، نتائج، سیکھے گئے اسباق اور رپورٹس شائع کی جائیں گی۔'),
  image:'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1800&q=85',
  statement:copy('No impact figures are claimed at this stage.','اس مرحلے پر اثرات یا کامیابی کے اعداد و شمار کا کوئی دعویٰ نہیں کیا جا رہا۔'),
  steps:[
   ['01','Reach','رسائی','Who had the opportunity to participate?','کن افراد کو شرکت کا موقع ملا؟'],
   ['02','Learning','سیکھنا','What knowledge or skills were strengthened?','کون سا علم یا مہارت بہتر ہوئی؟'],
   ['03','Experience','تجربہ','How did participants and communities experience the work?','شرکاء اور کمیونٹیز نے اس کام کو کیسے محسوس کیا؟'],
   ['04','Change','تبدیلی','What meaningful changes can be evidenced over time?','وقت کے ساتھ کون سی بامعنی تبدیلیاں شواہد سے ثابت ہوئیں؟']
  ],
  sections:[
   [copy('What we intend to report','ہم کیا رپورٹ کرنے کا ارادہ رکھتے ہیں'),copy('Programme reach, participation, completion, learning outcomes, community feedback, and follow-up—where information can be collected responsibly and with consent.','پروگرام تک رسائی، شرکت، تکمیل، تعلیمی نتائج، کمیونٹی کی آراء اور فالو اَپ—جہاں معلومات ذمہ داری اور اجازت کے ساتھ جمع کی جا سکیں۔')],
   [copy('How we intend to learn','ہم کیسے سیکھنے کا ارادہ رکھتے ہیں'),copy('Clear indicators, participant feedback, reflective reviews, and evidence-informed improvements will help guide future decisions.','واضح اشاریے، شرکاء کی آراء، جائزے اور شواہد پر مبنی بہتری مستقبل کے فیصلوں میں مدد دیں گے۔')],
   [copy('Our transparency commitment','شفافیت کا عزم'),copy('No statistics, testimonials, photographs, or outcome claims will be published unless they are genuine, permissioned, and verifiable.','کوئی اعداد و شمار، تاثرات، تصاویر یا نتائج کے دعوے اس وقت تک شائع نہیں ہوں گے جب تک وہ حقیقی، اجازت یافتہ اور قابلِ تصدیق نہ ہوں۔')]
  ]
 },
 '/governance':{
  eyebrow:copy('GOVERNANCE & ACCOUNTABILITY','انتظام و جوابدہی'),title:copy('Trust is built through accountability.','اعتماد جوابدہی سے قائم ہوتا ہے۔'),
  lead:copy('Responsible governance is essential to community trust. PYLO is in its founding phase; formal arrangements and policies will be published only after they are confirmed and adopted.','ذمہ دارانہ انتظام کمیونٹی کے اعتماد کے لیے ضروری ہے۔ پائلو اپنے ابتدائی مرحلے میں ہے؛ باضابطہ انتظامی ڈھانچے اور پالیسیاں تصدیق اور منظوری کے بعد ہی شائع کی جائیں گی۔'),
  image:'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1800&q=85',
  status:copy('Founding-stage organization','ابتدائی مرحلے کی تنظیم'),
  statusText:copy('PYLO is not being presented as a registered organization. Its intended legal structure is under consideration and any registration status will be updated only when formally completed and verified.','پائلو کو رجسٹرڈ ادارے کے طور پر پیش نہیں کیا جا رہا۔ اس کے مجوزہ قانونی ڈھانچے پر غور جاری ہے اور رجسٹریشن کی حیثیت صرف باضابطہ تکمیل اور تصدیق کے بعد اپ ڈیٹ کی جائے گی۔'),
  cards:[
   {icon:Building2,title:copy('Organizational status','تنظیمی حیثیت'),text:copy('Legal registration and organizational details will be published when the relevant process is complete and verifiable.','قانونی رجسٹریشن اور تنظیمی تفصیلات متعلقہ عمل مکمل اور قابلِ تصدیق ہونے پر شائع کی جائیں گی۔')},
   {icon:Users,title:copy('Leadership and oversight','قیادت اور نگرانی'),text:copy('Board, executive, and advisory profiles will appear after appointments are confirmed and permission to publish is obtained.','بورڈ، انتظامی اور مشاورتی اراکین کے تعارف تقرریوں کی تصدیق اور اشاعت کی اجازت کے بعد شامل کیے جائیں گے۔')},
   {icon:Scale,title:copy('Policies and standards','پالیسیاں اور معیار'),text:copy('Safeguarding, privacy, financial accountability, inclusion, complaints, and anti-harassment policies will be published when formally adopted.','تحفظ، رازداری، مالی جوابدہی، شمولیت، شکایات اور ہراسانی کے خلاف پالیسیاں باضابطہ منظوری کے بعد شائع کی جائیں گی۔')},
   {icon:LockKeyhole,title:copy('Privacy and safeguarding','رازداری اور تحفظ'),text:copy('People’s dignity, privacy, and safety should guide any future programme, communication, and data-handling practice.','افراد کا وقار، رازداری اور تحفظ مستقبل کے ہر پروگرام، ابلاغ اور معلومات کے استعمال کی بنیاد ہونا چاہیے۔')}
  ]
 },
 '/news':{
  eyebrow:copy('NEWS & STORIES','خبریں اور کہانیاں'),title:copy('Stories of learning and community.','سیکھنے اور کمیونٹی کی کہانیاں۔'),
  lead:copy('A place for verified organizational updates, programme milestones, community perspectives, and lessons learned. We do not publish fictional stories as real activity.','یہ حصہ تنظیم کی تصدیق شدہ تازہ معلومات، پروگرام کے مراحل، کمیونٹی کے نقطۂ نظر اور سیکھے گئے اسباق کے لیے ہے۔ فرضی کہانیوں کو حقیقی سرگرمی کے طور پر شائع نہیں کیا جائے گا۔'),
  image:'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1800&q=85',
  emptyIcon:Newspaper,
  emptyTitle:copy('No published stories yet','ابھی کوئی خبر شائع نہیں ہوئی'),
  emptyText:copy('PYLO is preparing its public information and programme foundations. Verified updates will appear here when there is something confirmed and appropriate to share.','پائلو اپنی عوامی معلومات اور پروگرام کی بنیادیں تیار کر رہا ہے۔ تصدیق شدہ اور شیئر کرنے کے قابل معلومات دستیاب ہونے پر یہاں شائع کی جائیں گی۔'),
  cards:[
   [copy('Organizational updates','تنظیمی تازہ معلومات'),copy('Confirmed announcements and milestones will be shared with clear dates and context.','تصدیق شدہ اعلانات اور اہم مراحل تاریخ اور پس منظر کے ساتھ شیئر کیے جائیں گے۔')],
   [copy('Community perspectives','کمیونٹی کے نقطۂ نظر'),copy('Stories and images will be shared only with informed consent and appropriate safeguarding.','کہانیاں اور تصاویر صرف باخبر اجازت اور مناسب حفاظتی اقدامات کے ساتھ شیئر کی جائیں گی۔')],
   [copy('Learning notes','سیکھنے کے اسباق'),copy('Reflections will distinguish between plans, ongoing work, and completed activities.','جائزوں میں منصوبوں، جاری کام اور مکمل سرگرمیوں کے درمیان واضح فرق رکھا جائے گا۔')]
  ]
 },
 '/resources':{
  eyebrow:copy('RESOURCE CENTRE','وسائل کا مرکز'),title:copy('Knowledge that opens pathways.','علم جو نئے راستے کھولے۔'),
  lead:copy('A developing library for practical learning in leadership, digital skills, education, and community action. Resources will be listed after review and rights checks.','قیادت، ڈیجیٹل مہارتوں، تعلیم اور کمیونٹی اقدامات سے متعلق عملی سیکھنے کے لیے ایک ترقی پذیر لائبریری۔ مواد کا جائزہ اور حقوق کی تصدیق کے بعد وسائل شامل کیے جائیں گے۔'),
  image:'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1800&q=85',
  categories:[
   {icon:Users,title:copy('Leadership & civic participation','قیادت اور شہری شرکت'),text:copy('Future guides on leadership, communication, teamwork, and responsible community engagement.','قیادت، ابلاغ، ٹیم ورک اور ذمہ دارانہ کمیونٹی شرکت سے متعلق آئندہ رہنما مواد۔')},
   {icon:Laptop,title:copy('Digital skills','ڈیجیٹل مہارتیں'),text:copy('Learning materials for digital confidence, online safety, productivity, and practical technology skills.','ڈیجیٹل اعتماد، آن لائن حفاظت، پیداواری صلاحیت اور عملی ٹیکنالوجی مہارتوں کے لیے تعلیمی مواد۔')},
   {icon:GraduationCap,title:copy('Women’s education','خواتین کی تعلیم'),text:copy('Materials intended to support educational access, confidence, and lifelong learning.','تعلیم تک رسائی، اعتماد اور زندگی بھر سیکھنے میں معاون مواد۔')},
   {icon:HeartHandshake,title:copy('Community action','کمیونٹی اقدامات'),text:copy('Practical information to help communities identify priorities and explore local solutions.','کمیونٹیز کو ترجیحات کی نشاندہی اور مقامی حل تلاش کرنے میں مدد دینے والی عملی معلومات۔')}
  ],
  emptyTitle:copy('Resource library is being prepared','وسائل کی لائبریری تیار کی جا رہی ہے'),
  emptyText:copy('No downloadable files are published yet. Official profiles, programme briefs, reports, and learning materials will be added after review and approval.','ابھی کوئی ڈاؤن لوڈ فائل شائع نہیں کی گئی۔ باضابطہ تعارف، پروگرام بریف، رپورٹس اور تعلیمی مواد جائزے اور منظوری کے بعد شامل کیے جائیں گے۔')
 },
 '/events':{
  eyebrow:copy('EVENTS & ACTIVITIES','تقریبات اور سرگرمیاں'),title:copy('Learning and connection, together.','سیکھنے اور رابطے کے مشترکہ مواقع۔'),
  lead:copy('This page will list confirmed workshops, learning sessions, community activities, and public events. No dates are advertised until formally confirmed.','یہ صفحہ تصدیق شدہ ورکشاپس، تعلیمی نشستوں، کمیونٹی سرگرمیوں اور عوامی تقریبات کی تفصیلات کے لیے ہے۔ باضابطہ تصدیق سے پہلے کسی تاریخ کا اعلان نہیں کیا جائے گا۔'),
  image:'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1800&q=85',
  emptyTitle:copy('No upcoming events confirmed','آنے والی کوئی تقریب تصدیق شدہ نہیں'),
  emptyText:copy('There are currently no confirmed public events to announce. Please revisit this page for verified dates, venues, accessibility information, and registration details.','اس وقت اعلان کے لیے کوئی تصدیق شدہ عوامی تقریب موجود نہیں۔ تصدیق شدہ تاریخوں، مقامات، رسائی کی معلومات اور رجسٹریشن کی تفصیلات کے لیے دوبارہ تشریف لائیں۔'),
  cards:[
   [copy('Workshops and learning sessions','ورکشاپس اور تعلیمی نشستیں'),copy('Future listings will explain the purpose, audience, format, and learning outcomes.','آئندہ اعلانات میں مقصد، شرکاء، طریقۂ انعقاد اور تعلیمی نتائج واضح کیے جائیں گے۔')],
   [copy('Community activities','کمیونٹی سرگرمیاں'),copy('Activities will be described accurately and with respect for the communities involved.','سرگرمیوں کی درست تفصیل اور متعلقہ کمیونٹیز کے احترام کو یقینی بنایا جائے گا۔')],
   [copy('Participation information','شرکت کی معلومات'),copy('Each confirmed listing will explain eligibility, access needs, location or online format, and how to register.','ہر تصدیق شدہ اعلان میں اہلیت، رسائی کی ضروریات، مقام یا آن لائن طریقہ اور رجسٹریشن کا طریقہ بتایا جائے گا۔')]
  ]
 },
 '/get-involved':{
  eyebrow:copy('GET INVOLVED','شامل ہوں'),title:copy('Bring your skills. Share the journey.','اپنی صلاحیتیں لائیں، اس سفر میں شریک ہوں۔'),
  lead:copy('Meaningful community change is a shared effort. We welcome interest from young people, educators, mentors, community organizations, and potential supporters as PYLO develops.','بامعنی کمیونٹی تبدیلی ایک مشترکہ کوشش ہے۔ پائلو کی ترقی کے ساتھ ہم نوجوانوں، معلمین، رہنماؤں، کمیونٹی تنظیموں اور ممکنہ معاونین کی دلچسپی کا خیرمقدم کرتے ہیں۔'),
  image:'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=85',
  ways:[
   {icon:Users,title:copy('Volunteer','رضاکار بنیں'),text:copy('Contribute time and practical skills to future activities as opportunities become available. Roles and safeguarding arrangements will be explained before recruitment.','مواقع دستیاب ہونے پر مستقبل کی سرگرمیوں میں وقت اور عملی مہارتوں کے ذریعے حصہ لیں۔ بھرتی سے پہلے کردار اور حفاظتی انتظامات واضح کیے جائیں گے۔')},
   {icon:Lightbulb,title:copy('Mentor or teach','رہنمائی یا تدریس کریں'),text:copy('Share knowledge, career guidance, digital skills, or leadership experience through future learning opportunities.','مستقبل کے تعلیمی مواقع میں علم، پیشہ ورانہ رہنمائی، ڈیجیٹل مہارتیں یا قیادت کا تجربہ شیئر کریں۔')},
   {icon:Globe2,title:copy('Partner with PYLO','پائلو کے ساتھ شراکت کریں'),text:copy('Explore community collaboration, learning opportunities, and responsible programme partnerships. Partnerships will be named publicly only after agreement.','کمیونٹی تعاون، تعلیمی مواقع اور ذمہ دارانہ پروگرام شراکت داری پر غور کریں۔ شراکت داروں کے نام صرف معاہدے کے بعد ظاہر کیے جائیں گے۔')},
   {icon:HandHeart,title:copy('Support the mission','مشن کی معاونت کریں'),text:copy('Discuss in-kind, technical, or financial support. Verified support channels will be published only when ready; do not send funds to unverified accounts.','اشیاء، تکنیکی یا مالی معاونت پر بات کی جا سکتی ہے۔ تصدیق شدہ معاونتی ذرائع تیار ہونے پر شائع ہوں گے؛ غیر تصدیق شدہ اکاؤنٹس میں رقم نہ بھیجیں۔')}
  ]
 }
};

function Header({ur}){
 const [open,setOpen]=useState(false);
 const langHref=ur?'/Pylo'+window.location.pathname.replace('/Pylo',''):'/Pylo'+window.location.pathname.replace('/Pylo','')+'?lang=ur';
 const choose=v=>v[ur?1:0];
 return <><a className="skip-link" href="#main-content">{choose(copy('Skip to content','مواد پر جائیں'))}</a><header className="header"><a className="brand" href="/Pylo/"><img src={logo} alt={choose(copy('PYLO emblem','پائلو کا نشان'))}/></a><div className="header-actions"><a className={'language-switch'+(ur?' is-urdu':' is-english')} href={langHref} aria-label={choose(copy('Switch language','زبان تبدیل کریں'))}><span className="language-option en">EN</span><span className="language-option ur">اردو</span><span className="language-thumb"/></a><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label={choose(copy('Toggle navigation','نیویگیشن کھولیں یا بند کریں'))}>{open?<X/>:<Menu/>}<span>{choose(copy('MENU','مینو'))}</span></button></div><nav className={open?'nav inner-nav open':'nav inner-nav'} aria-label={choose(copy('Main navigation','مرکزی نیویگیشن'))}>{nav.map(n=><a href={'/Pylo'+n[2]} key={n[2]} onClick={()=>setOpen(false)}>{choose([n[0],n[1]])}</a>)}<a className="nav-cta" href="/Pylo/get-involved" onClick={()=>setOpen(false)}>{choose(copy('Connect','رابطہ کریں'))}<ArrowRight size={16}/></a></nav></header></>;
}
function Footer({ur}){
 const choose=v=>v[ur?1:0];
 return <footer className="footer"><div className="footer-main"><a className="brand footer-brand" href="/Pylo/"><img src={logo} alt={choose(copy('PYLO emblem','پائلو کا نشان'))}/></a><p>{choose(copy('Empowering youth, women, and communities through leadership, education, and social services.','قیادت، تعلیم اور سماجی خدمات کے ذریعے نوجوانوں، خواتین اور کمیونٹیز کو بااختیار بنانا۔'))}</p><div className="footer-links">{nav.map(n=><a href={'/Pylo'+n[2]} key={n[2]}>{choose([n[0],n[1]])}</a>)}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} · {choose(copy('All rights reserved.','جملہ حقوق محفوظ ہیں۔'))}</span><span>{choose(copy('Founding phase · Information updated as confirmed','ابتدائی مرحلہ · تصدیق کے بعد معلومات تازہ ہوں گی'))}</span></div></footer>;
}
function Hero({d,ur}){
 const choose=v=>v[ur?1:0];
 return <section className="detail-hero" style={{'--detail-image':'url('+d.image+')'}}><div className="detail-hero-shade"/><div className="detail-hero-content"><span className="eyebrow light">{choose(d.eyebrow)}</span><h1>{choose(d.title)}</h1><p>{choose(d.lead)}</p><a className="button button-gold" href="/Pylo/get-involved">{choose(copy('Explore ways to connect','رابطے کے طریقے دیکھیے'))}<ArrowRight size={17}/></a></div><span className="detail-hero-index">PYLO&nbsp; / &nbsp;{choose(d.eyebrow)}</span></section>;
}
function PageIntro({label,title,text,ur,icon:Icon=Compass}){const choose=v=>v[ur?1:0];return <div className="detail-intro"><div className="detail-intro-icon"><Icon size={24}/></div><div><span className="eyebrow">{choose(label)}</span><h2>{choose(title)}</h2><p>{choose(text)}</p></div></div>}
function SectionTitle({eyebrow,title,desc,ur}){const choose=v=>v[ur?1:0];return <div className="detail-section-title"><span className="eyebrow">{choose(eyebrow)}</span><h2>{choose(title)}</h2>{desc&&<p>{choose(desc)}</p>}</div>}
function Note({children,ur}){return <div className="detail-note"><ShieldCheck size={20}/><p>{children}</p></div>}
function AboutPage({d,ur}){
 const choose=v=>v[ur?1:0];
 return <><Hero d={d} ur={ur}/><section className="detail-wrap"><PageIntro label={copy('THE REASON WE EXIST','ہمارے وجود کا مقصد')} title={copy('Potential should not depend on circumstance.','صلاحیت کا انحصار حالات پر نہیں ہونا چاہیے۔')} text={d.intro} ur={ur} icon={Sprout}/><div className="mission-grid">{d.features.map((f,i)=><article className="mission-card" key={i}><span className="card-index">0{i+1}</span><f.icon size={27}/><h3>{choose(f.title)}</h3><p>{choose(f.text)}</p></article>)}</div></section><section className="detail-band"><div className="detail-wrap"><SectionTitle eyebrow={copy('THE PRINCIPLES THAT GUIDE US','وہ اصول جو ہماری رہنمائی کرتے ہیں')} title={copy('Values are visible in the way we work.','اقدار ہمارے کام کے طریقے میں نظر آنی چاہئیں۔')} ur={ur}/><div className="values-grid">{d.values.map((v,i)=><article key={v[0]}><span>0{i+1}</span><h3>{ur?v[1]:v[0]}</h3><p>{ur?v[3]:v[2]}</p></article>)}</div></div></section><section className="detail-wrap"><Note ur={ur}>{choose(d.note)}</Note></section></>;
}
function ProgramsPage({d,ur}){
 const choose=v=>v[ur?1:0];
 return <><Hero d={d} ur={ur}/><section className="detail-wrap"><SectionTitle eyebrow={copy('THREE CONNECTED PILLARS','تین باہم مربوط ستون')} title={copy('A connected approach to opportunity.','مواقع کے لیے ایک مربوط طریقۂ کار۔')} desc={copy('Each pillar responds to a different dimension of community wellbeing while contributing to the same purpose.','ہر ستون کمیونٹی کی فلاح کے ایک مختلف پہلو پر توجہ دیتا ہے، مگر سب ایک ہی مقصد میں حصہ ڈالتے ہیں۔')} ur={ur}/><div className="pillar-detail-grid">{d.pillars.map(p=><article className="pillar-detail" key={p.no}><div className="pillar-detail-top"><span>{p.no} / PYLO PILLAR</span><p.icon size={28}/></div><h3>{choose(p.title)}</h3><p>{choose(p.text)}</p><ul>{p.items[ur?1:0].map(item=><li key={item}><CheckCircle2 size={15}/>{item}</li>)}</ul></article>)}</div></section><section className="detail-band"><div className="detail-wrap pilot-layout"><div><span className="eyebrow">{choose(copy('FIRST PROPOSED PILOT','پہلا مجوزہ پائلٹ'))}</span><h2>{choose(d.pilot)}</h2><p>{choose(d.pilotText)}</p><span className="status-pill"><span/> {choose(copy('PROPOSED · NOT YET LAUNCHED','مجوزہ · ابھی شروع نہیں ہوا'))}</span></div><div className="pilot-art"><GraduationCap size={64}/><span>PYLO / 01</span></div></div></section><section className="detail-wrap"><Note ur={ur}>{choose(copy('Programme concepts are priorities under development. No cohort, recruitment date, delivery partner, or completed activity is being announced at this time.','پروگرام کے تصورات زیرِ تیاری ترجیحات ہیں۔ اس وقت کسی گروپ، بھرتی کی تاریخ، شراکت دار یا مکمل سرگرمی کا اعلان نہیں کیا جا رہا۔'))}</Note></section></>;
}
function ImpactPage({d,ur}){
 const choose=v=>v[ur?1:0];
 return <><Hero d={d} ur={ur}/><section className="detail-wrap"><div className="impact-statement"><div className="impact-statement-icon"><Eye size={25}/></div><div><span className="eyebrow">{choose(copy('OUR CURRENT POSITION','ہماری موجودہ حیثیت'))}</span><h2>{choose(d.statement)}</h2></div></div><SectionTitle eyebrow={copy('A RESPONSIBLE MEASUREMENT FRAMEWORK','ذمہ دارانہ پیمائش کا طریقۂ کار')} title={copy('What meaningful progress should answer.','بامعنی پیش رفت کن سوالات کے جواب دے۔')} ur={ur}/><div className="impact-steps">{d.steps.map(s=><article key={s[0]}><span>{s[0]}</span><h3>{ur?s[2]:s[1]}</h3><p>{ur?s[4]:s[3]}</p></article>)}</div><div className="impact-sections">{d.sections.map((s,i)=><article key={i}><span>0{i+1}</span><div><h3>{choose(s[0])}</h3><p>{choose(s[1])}</p></div></article>)}</div></section></>;
}
function GovernancePage({d,ur}){
 const choose=v=>v[ur?1:0];
 return <><Hero d={d} ur={ur}/><section className="detail-wrap"><div className="governance-status"><div className="governance-status-icon"><ShieldCheck size={28}/></div><div><span className="eyebrow">{choose(copy('CURRENT ORGANIZATIONAL STATUS','تنظیمی حیثیت'))}</span><h2>{choose(d.status)}</h2><p>{choose(d.statusText)}</p></div></div><SectionTitle eyebrow={copy('OUR GOVERNANCE COMMITMENTS','ہمارے انتظامی عہد')} title={copy('The foundations we intend to uphold.','وہ بنیادیں جنہیں ہم برقرار رکھنے کا ارادہ رکھتے ہیں۔')} ur={ur}/><div className="governance-grid">{d.cards.map((c,i)=><article key={i}><span className="card-index">0{i+1}</span><c.icon size={27}/><h3>{choose(c.title)}</h3><p>{choose(c.text)}</p></article>)}</div><Note ur={ur}>{choose(copy('No board members, office holders, adopted policies, or legal registration details are being claimed on this page. Confirmed information will be published transparently when available.','اس صفحے پر بورڈ اراکین، عہدیداران، منظور شدہ پالیسیوں یا قانونی رجسٹریشن کا کوئی دعویٰ نہیں کیا جا رہا۔ تصدیق شدہ معلومات دستیاب ہونے پر شفاف انداز میں شائع کی جائیں گی۔'))}</Note></section></>;
}
function NewsPage({d,ur}){
 const choose=v=>v[ur?1:0];const Icon=d.emptyIcon;
 return <><Hero d={d} ur={ur}/><section className="detail-wrap"><div className="empty-state"><div className="empty-state-icon"><Icon size={34}/></div><span className="eyebrow">{choose(copy('PUBLICATION DESK','اشاعت کا شعبہ'))}</span><h2>{choose(d.emptyTitle)}</h2><p>{choose(d.emptyText)}</p><span className="empty-status"><span/> {choose(copy('UPDATES WILL APPEAR HERE','تازہ معلومات یہاں شائع ہوں گی'))}</span></div><SectionTitle eyebrow={copy('WHAT YOU WILL FIND HERE','یہاں آپ کو کیا ملے گا')} title={copy('Information worth sharing.','ایسی معلومات جو شیئر کرنے کے قابل ہوں۔')} ur={ur}/><div className="editorial-grid">{d.cards.map((c,i)=><article key={i}><span>0{i+1}</span><h3>{choose(c[0])}</h3><p>{choose(c[1])}</p></article>)}</div><Note ur={ur}>{choose(copy('Stories, photographs, and quotes will be published only with appropriate consent and verification.','کہانیاں، تصاویر اور اقتباسات مناسب اجازت اور تصدیق کے بعد ہی شائع کیے جائیں گے۔'))}</Note></section></>;
}
function ResourcesPage({d,ur}){
 const choose=v=>v[ur?1:0];const [active,setActive]=useState('all');const [query,setQuery]=useState('');
 const filtered=useMemo(()=>d.categories.filter(c=>(active==='all'||c.title[0]===active)&&(!query||c.title.join(' ').toLowerCase().includes(query.toLowerCase())||c.text.join(' ').toLowerCase().includes(query.toLowerCase()))),[active,query,d]);
 return <><Hero d={d} ur={ur}/><section className="detail-wrap"><SectionTitle eyebrow={copy('LEARNING THEMES','تعلیمی موضوعات')} title={copy('Explore the knowledge areas.','علم کے موضوعات دیکھیے۔')} desc={copy('Browse the themes that will shape the resource library. This catalogue describes planned areas, not a claim that downloadable resources are already available.','ان موضوعات کو دیکھیے جو وسائل کی لائبریری کی بنیاد بنیں گے۔ یہ فہرست مجوزہ شعبوں کی وضاحت کرتی ہے، دستیاب ڈاؤن لوڈ فائلوں کا دعویٰ نہیں۔')} ur={ur}/><div className="resource-toolbar"><label className="resource-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={choose(copy('Search themes','موضوعات تلاش کریں'))}/></label><button className={active==='all'?'filter-chip active':'filter-chip'} onClick={()=>setActive('all')}>{choose(copy('All themes','تمام موضوعات'))}</button></div><div className="resource-grid">{filtered.map((c,i)=><article key={i}><div className="resource-icon"><c.icon size={25}/></div><span className="eyebrow">{choose(copy('LEARNING THEME','تعلیمی موضوع'))}</span><h3>{choose(c.title)}</h3><p>{choose(c.text)}</p><span className="resource-coming">{choose(copy('RESOURCES COMING AFTER REVIEW','جائزے کے بعد وسائل شامل ہوں گے'))}</span></article>)}</div>{filtered.length===0&&<p className="no-results">{choose(copy('No themes match your search.','آپ کی تلاش سے کوئی موضوع نہیں ملا۔'))}</p>}<div className="download-empty"><div><FileText size={24}/><div><h3>{choose(d.emptyTitle)}</h3><p>{choose(d.emptyText)}</p></div></div><span>{choose(copy('NO FILES PUBLISHED','کوئی فائل شائع نہیں ہوئی'))}</span></div></section></>;
}
function EventsPage({d,ur}){
 const choose=v=>v[ur?1:0];
 return <><Hero d={d} ur={ur}/><section className="detail-wrap"><div className="event-empty"><div className="event-calendar"><CalendarDays size={34}/><span>—</span></div><div><span className="eyebrow">{choose(copy('EVENT CALENDAR','تقریبات کا کیلنڈر'))}</span><h2>{choose(d.emptyTitle)}</h2><p>{choose(d.emptyText)}</p><span className="empty-status"><span/>{choose(copy('NO DATES CURRENTLY PUBLISHED','فی الحال کوئی تاریخ شائع نہیں'))}</span></div></div><SectionTitle eyebrow={copy('WHEN ACTIVITIES ARE ANNOUNCED','سرگرمیوں کے اعلان کے وقت')} title={copy('Clear information. Welcoming spaces.','واضح معلومات، سب کے لیے خوش آمدید ماحول۔')} ur={ur}/><div className="editorial-grid">{d.cards.map((c,i)=><article key={i}><span>0{i+1}</span><h3>{choose(c[0])}</h3><p>{choose(c[1])}</p></article>)}</div><Note ur={ur}>{choose(copy('Any future event listing will be published only after the date, venue or online format, accessibility, and registration details are confirmed.','مستقبل میں کسی تقریب کا اعلان تاریخ، مقام یا آن لائن طریقۂ انعقاد، رسائی اور رجسٹریشن کی تفصیلات کی تصدیق کے بعد ہی کیا جائے گا۔'))}</Note></section></>;
}
function InvolvedPage({d,ur}){
 const choose=v=>v[ur?1:0];
 return <><Hero d={d} ur={ur}/><section className="detail-wrap"><SectionTitle eyebrow={copy('WAYS TO CONTRIBUTE','حصہ ڈالنے کے طریقے')} title={copy('Different skills. Shared purpose.','مختلف صلاحیتیں، مشترکہ مقصد۔')} desc={copy('As PYLO develops, these are the kinds of contributions that may help build thoughtful, community-rooted work.','پائلو کی ترقی کے ساتھ یہ وہ طریقے ہیں جن سے بامقصد اور کمیونٹی سے جڑا کام تشکیل دینے میں مدد مل سکتی ہے۔')} ur={ur}/><div className="involvement-grid">{d.ways.map((w,i)=><article key={i}><span className="card-index">0{i+1}</span><w.icon size={29}/><h3>{choose(w.title)}</h3><p>{choose(w.text)}</p><span className="interest-label">{choose(copy('EXPRESSION OF INTEREST','دلچسپی کا اظہار'))}</span></article>)}</div><div className="contact-pending"><div className="contact-pending-icon"><MessageCircle size={25}/></div><div><span className="eyebrow">{choose(copy('STAY CONNECTED','رابطے میں رہیے'))}</span><h2>{choose(copy('Official contact channels are being finalized.','باضابطہ رابطے کے ذرائع حتمی شکل دیے جا رہے ہیں۔'))}</h2><p>{choose(copy('PYLO’s official email address, phone number, and social accounts will be published here after they are confirmed. Please do not send personal documents or money to unverified contacts.','پائلو کا باضابطہ ای میل، فون نمبر اور سوشل میڈیا اکاؤنٹس تصدیق کے بعد یہاں شائع کیے جائیں گے۔ غیر تصدیق شدہ رابطوں کو ذاتی دستاویزات یا رقم نہ بھیجیں۔'))}</p></div></div></section></>;
}
export default function Pages(){
 const pathRaw=window.location.pathname.startsWith('/Pylo')?window.location.pathname.slice(5):window.location.pathname;
 const path=pathRaw.endsWith('/')?pathRaw.slice(0,-1)||'/':pathRaw;
 const d=pageData[path]||pageData['/about'];
 const ur=new URLSearchParams(window.location.search).get('lang')==='ur';
 const choose=v=>v[ur?1:0];
 useEffect(()=>{const title=ur?choose(d.title)+' | پائلو':'PYLO | '+choose(d.title);const description=choose(d.lead);const canonical='https://medicalbank-admin.github.io/Pylo'+(path==='/'?'/':path);document.title=title;document.documentElement.lang=ur?'ur':'en';document.documentElement.dir=ur?'rtl':'ltr';const setMeta=(selector,value)=>{const el=document.querySelector(selector);if(el)el.setAttribute('content',value);};const m=document.querySelector('meta[name="description"]');if(m)m.content=description;setMeta('meta[property="og:title"]',title);setMeta('meta[property="og:description"]',description);setMeta('meta[property="og:url"]',canonical);setMeta('meta[property="og:locale"]',ur?'ur_PK':'en_US');setMeta('meta[name="twitter:title"]',title);setMeta('meta[name="twitter:description"]',description);const c=document.querySelector('link[rel="canonical"]');if(c)c.href=canonical;},[path,ur]);
 const component={'/about':AboutPage,'/programs':ProgramsPage,'/impact':ImpactPage,'/governance':GovernancePage,'/news':NewsPage,'/resources':ResourcesPage,'/events':EventsPage,'/get-involved':InvolvedPage}[path]||AboutPage;
 const Content=component;
 return <div className="site-shell inner-site detail-site" lang={ur?'ur':'en'} dir={ur?'rtl':'ltr'}><Header ur={ur}/><main id="main-content"><Content d={d} ur={ur}/><section className="detail-bottom-cta"><div><span className="eyebrow light">{choose(copy('BUILDING THE FUTURE TOGETHER','مل کر مستقبل کی تعمیر'))}</span><h2>{choose(copy('Progress begins with participation.','ترقی کا آغاز شمولیت سے ہوتا ہے۔'))}</h2></div><a className="button button-gold" href="/Pylo/get-involved">{choose(copy('Get involved','شامل ہوں'))}<ArrowRight size={17}/></a></section></main><Footer ur={ur}/></div>;
}
