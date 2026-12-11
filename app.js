'use strict';
/* ===== تنظیمات اتصال به سرور واسط قیمت =====
   وقتی آدرس سرور واسط آماده شد فقط همین یک خط رو پر کن.
   مثال: const API_BASE='https://pingyou-api.example.workers.dev';
   خالی باشه یعنی تلاش مستقیم از مرورگر و در صورت خطا نمایش لینک جایگزین. */
const API_BASE='https://gheymatyab-api.freemasonry.workers.dev';
const SITE_URL='https://pingyou.ir/';
/* آمار بازدید حریم‌خصوصی‌محور: پیش‌فرض خاموش هست. برای فعال کردن آدرس اسکریپت آمار رو اینجا بذار. */
const ANALYTICS_SRC='';

const $=s=>document.querySelector(s);
const input=$('#q'),form=$('#searchForm'),box=$('#suggestBox'),list=$('#suggestList'),label=$('#suggestLabel');
const faNum=n=>Number(n).toLocaleString('fa-IR');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/\s+/g,' ').trim().toLowerCase();
const safeUrl=u=>{try{const x=new URL(String(u),location.href);return ['http:','https:'].includes(x.protocol)?x.href:'';}catch(e){return '';}};
const store={
  get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d;}catch(e){return d;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
};

const DEFAULT_POPULAR=['گوشی سامسونگ A55','آیفون ۱۶ پرو مکس','ایرپاد پرو ۲','لپ تاپ ایسوس','تلویزیون ال جی','ساعت هوشمند شیائومی','پلی استیشن ۵','هدفون سونی'];
const LOCAL_SUGGEST=[...DEFAULT_POPULAR,
 'آیفون ۱۵','آیفون ۱۶','آیفون ۱۳','گوشی شیائومی ردمی نوت ۱۳','گوشی سامسونگ A35','گوشی سامسونگ S24 اولترا',
 'ایرپاد ۳','ایرپاد مکس','هدفون بلوتوثی','اسپیکر بلوتوثی','لپ تاپ لنوو','لپ تاپ مک بوک ایر','مک بوک پرو',
 'تلویزیون سامسونگ','تلویزیون شیائومی','یخچال فریزر','ماشین لباسشویی','کولر گازی','جاروبرقی','قهوه ساز',
 'ساعت هوشمند اپل واچ','دسته بازی','کنسول بازی ایکس باکس','مانیتور گیمینگ','کیبورد مکانیکی','ماوس گیمینگ',
 'هارد اکسترنال','فلش مموری','پاوربانک','شارژر سریع','دوربین عکاسی','پرینتر','تبلت سامسونگ','آیپد',
 'دوچرخه','کفش رانینگ','عطر مردانه','عطر زنانه','کرم ضد آفتاب','ریش تراش','سشوار','اتوی مو'];
let popular=[...DEFAULT_POPULAR];

/* ===== داده‌های پیش‌فرض بخش‌ها (اگه فایل محتوا نیاید) ===== */
const DEFAULT_CATEGORIES=[{"title": "موبایل", "subtitle": "گوشی و هر چی دور و برشه", "icon": "mobile", "color": "#0b6e4f", "query": "گوشی موبایل", "subs": [{"title": "گوشی موبایل", "query": "گوشی موبایل"}, {"title": "آیفون", "query": "آیفون"}, {"title": "گوشی سامسونگ", "query": "گوشی سامسونگ"}, {"title": "گوشی شیائومی", "query": "گوشی شیائومی"}, {"title": "قاب و کاور گوشی", "query": "قاب و کاور گوشی"}, {"title": "شارژر گوشی", "query": "شارژر گوشی"}, {"title": "کابل شارژ", "query": "کابل شارژ"}, {"title": "هندزفری", "query": "هندزفری"}, {"title": "ایرپاد", "query": "ایرپاد"}, {"title": "ساعت هوشمند", "query": "ساعت هوشمند"}, {"title": "تبلت", "query": "تبلت"}, {"title": "پاوربانک", "query": "پاوربانک"}, {"title": "محافظ صفحه گوشی", "query": "محافظ صفحه گوشی"}]}, {"title": "لپ‌تاپ و کامپیوتر", "subtitle": "لپ‌تاپ، قطعه و لوازمش", "icon": "laptop", "color": "#2563eb", "query": "لپ تاپ", "subs": [{"title": "لپ تاپ", "query": "لپ تاپ"}, {"title": "لپ تاپ گیمینگ", "query": "لپ تاپ گیمینگ"}, {"title": "مک بوک", "query": "مک بوک"}, {"title": "کامپیوتر", "query": "کامپیوتر"}, {"title": "مانیتور", "query": "مانیتور"}, {"title": "کیبورد", "query": "کیبورد"}, {"title": "ماوس", "query": "ماوس"}, {"title": "هارد اکسترنال", "query": "هارد اکسترنال"}, {"title": "فلش مموری", "query": "فلش مموری"}, {"title": "کارت گرافیک", "query": "کارت گرافیک"}, {"title": "رم کامپیوتر", "query": "رم کامپیوتر"}, {"title": "پرینتر", "query": "پرینتر"}, {"title": "مودم", "query": "مودم"}, {"title": "هدفون گیمینگ", "query": "هدفون گیمینگ"}]}, {"title": "صوتی و تصویری", "subtitle": "تلویزیون، صدا و سینما", "icon": "tv", "color": "#7c3aed", "query": "تلویزیون", "subs": [{"title": "تلویزیون", "query": "تلویزیون"}, {"title": "تلویزیون ال جی", "query": "تلویزیون ال جی"}, {"title": "تلویزیون سامسونگ", "query": "تلویزیون سامسونگ"}, {"title": "ساندبار", "query": "ساندبار"}, {"title": "اسپیکر بلوتوثی", "query": "اسپیکر بلوتوثی"}, {"title": "هدفون", "query": "هدفون"}, {"title": "ایرپاد", "query": "ایرپاد"}, {"title": "دوربین عکاسی", "query": "دوربین عکاسی"}, {"title": "پروژکتور", "query": "پروژکتور"}, {"title": "کنسول بازی", "query": "کنسول بازی"}, {"title": "پلی استیشن ۵", "query": "پلی استیشن ۵"}, {"title": "دسته بازی", "query": "دسته بازی"}]}, {"title": "لوازم خانگی", "subtitle": "بزرگ و کوچیک خونه", "icon": "home", "color": "#0891b2", "query": "یخچال فریزر", "subs": [{"title": "یخچال فریزر", "query": "یخچال فریزر"}, {"title": "ماشین لباسشویی", "query": "ماشین لباسشویی"}, {"title": "ماشین ظرفشویی", "query": "ماشین ظرفشویی"}, {"title": "کولر گازی", "query": "کولر گازی"}, {"title": "جاروبرقی", "query": "جاروبرقی"}, {"title": "جارو شارژی", "query": "جارو شارژی"}, {"title": "بخاری", "query": "بخاری"}, {"title": "پنکه", "query": "پنکه"}, {"title": "تصفیه هوا", "query": "تصفیه هوا"}, {"title": "اتو بخار", "query": "اتو بخار"}, {"title": "چرخ خیاطی", "query": "چرخ خیاطی"}]}, {"title": "آشپزخانه", "subtitle": "پخت و پز و دم و دستگاه", "icon": "kitchen", "color": "#ea580c", "query": "قهوه ساز", "subs": [{"title": "قهوه ساز", "query": "قهوه ساز"}, {"title": "اسپرسو ساز", "query": "اسپرسو ساز"}, {"title": "سرخ کن بدون روغن", "query": "سرخ کن بدون روغن"}, {"title": "مایکروویو", "query": "مایکروویو"}, {"title": "غذاساز", "query": "غذاساز"}, {"title": "مخلوط کن", "query": "مخلوط کن"}, {"title": "آبمیوه گیری", "query": "آبمیوه گیری"}, {"title": "کتری برقی", "query": "کتری برقی"}, {"title": "توستر", "query": "توستر"}, {"title": "پلوپز", "query": "پلوپز"}, {"title": "قابلمه", "query": "قابلمه"}, {"title": "سرویس چاقو", "query": "سرویس چاقو"}, {"title": "ظروف آشپزخانه", "query": "ظروف آشپزخانه"}]}, {"title": "زیبایی و سلامت", "subtitle": "مراقبت پوست، مو و بدن", "icon": "beauty", "color": "#db2777", "query": "ریش تراش", "subs": [{"title": "ریش تراش", "query": "ریش تراش"}, {"title": "سشوار", "query": "سشوار"}, {"title": "اتوی مو", "query": "اتوی مو"}, {"title": "ماشین اصلاح", "query": "ماشین اصلاح"}, {"title": "کرم ضد آفتاب", "query": "کرم ضد آفتاب"}, {"title": "عطر مردانه", "query": "عطر مردانه"}, {"title": "عطر زنانه", "query": "عطر زنانه"}, {"title": "لوازم آرایشی", "query": "لوازم آرایشی"}, {"title": "کرم مرطوب کننده", "query": "کرم مرطوب کننده"}, {"title": "مسواک برقی", "query": "مسواک برقی"}, {"title": "ترازو", "query": "ترازو"}, {"title": "ماساژور", "query": "ماساژور"}]}, {"title": "پوشاک", "subtitle": "لباس، کفش و اکسسوری", "icon": "shirt", "color": "#9333ea", "query": "کفش رانینگ", "subs": [{"title": "کفش رانینگ", "query": "کفش رانینگ"}, {"title": "کتونی", "query": "کتونی"}, {"title": "تیشرت", "query": "تیشرت"}, {"title": "شلوار جین", "query": "شلوار جین"}, {"title": "مانتو", "query": "مانتو"}, {"title": "پیراهن مردانه", "query": "پیراهن مردانه"}, {"title": "کیف زنانه", "query": "کیف زنانه"}, {"title": "کوله پشتی", "query": "کوله پشتی"}, {"title": "عینک آفتابی", "query": "عینک آفتابی"}, {"title": "ساعت مچی", "query": "ساعت مچی"}, {"title": "کمربند", "query": "کمربند"}, {"title": "لباس ورزشی", "query": "لباس ورزشی"}]}, {"title": "ورزش و سفر", "subtitle": "تمرین، طبیعت و راه", "icon": "sport", "color": "#16a34a", "query": "دوچرخه", "subs": [{"title": "دوچرخه", "query": "دوچرخه"}, {"title": "تردمیل", "query": "تردمیل"}, {"title": "دمبل", "query": "دمبل"}, {"title": "تشک یوگا", "query": "تشک یوگا"}, {"title": "چادر مسافرتی", "query": "چادر مسافرتی"}, {"title": "کوله کوهنوردی", "query": "کوله کوهنوردی"}, {"title": "کفش کوهنوردی", "query": "کفش کوهنوردی"}, {"title": "چمدان", "query": "چمدان"}, {"title": "توپ فوتبال", "query": "توپ فوتبال"}, {"title": "راکت", "query": "راکت"}, {"title": "مکمل ورزشی", "query": "مکمل ورزشی"}, {"title": "لباس ورزشی", "query": "لباس ورزشی"}]}, {"title": "خودرو و ابزار", "subtitle": "ماشین، موتور و کار فنی", "icon": "car", "color": "#475569", "query": "ابزار برقی", "subs": [{"title": "لاستیک خودرو", "query": "لاستیک خودرو"}, {"title": "باتری خودرو", "query": "باتری خودرو"}, {"title": "ضبط خودرو", "query": "ضبط خودرو"}, {"title": "دوربین دنده عقب", "query": "دوربین دنده عقب"}, {"title": "ابزار برقی", "query": "ابزار برقی"}, {"title": "دریل", "query": "دریل"}, {"title": "آچار", "query": "آچار"}, {"title": "کمپرسور هوا", "query": "کمپرسور هوا"}, {"title": "کلاه موتور", "query": "کلاه موتور"}, {"title": "لوازم موتور", "query": "لوازم موتور"}, {"title": "روغن موتور", "query": "روغن موتور"}, {"title": "جارو فندکی", "query": "جارو فندکی"}]}, {"title": "کتاب و لوازم تحریر", "subtitle": "کتاب، دفتر و هنر", "icon": "book", "color": "#b45309", "query": "کتاب", "subs": [{"title": "کتاب", "query": "کتاب"}, {"title": "کتاب رمان", "query": "کتاب رمان"}, {"title": "لوازم تحریر", "query": "لوازم تحریر"}, {"title": "دفتر", "query": "دفتر"}, {"title": "خودکار", "query": "خودکار"}, {"title": "مداد رنگی", "query": "مداد رنگی"}, {"title": "کیف مدرسه", "query": "کیف مدرسه"}, {"title": "ماشین حساب", "query": "ماشین حساب"}, {"title": "چاپگر", "query": "چاپگر"}, {"title": "لوازم نقاشی", "query": "لوازم نقاشی"}, {"title": "کتاب کودک", "query": "کتاب کودک"}, {"title": "تقویم", "query": "تقویم"}]}, {"title": "اسباب‌بازی و کودک", "subtitle": "بازی، نوزاد و بچه‌ها", "icon": "toy", "color": "#e11d48", "query": "اسباب بازی", "subs": [{"title": "اسباب بازی", "query": "اسباب بازی"}, {"title": "لگو", "query": "لگو"}, {"title": "عروسک", "query": "عروسک"}, {"title": "ماشین کنترلی", "query": "ماشین کنترلی"}, {"title": "کالسکه", "query": "کالسکه"}, {"title": "صندلی کودک", "query": "صندلی کودک"}, {"title": "پوشک بچه", "query": "پوشک بچه"}, {"title": "شیشه شیر", "query": "شیشه شیر"}, {"title": "لباس بچه", "query": "لباس بچه"}, {"title": "دوچرخه کودک", "query": "دوچرخه کودک"}, {"title": "بازی فکری", "query": "بازی فکری"}, {"title": "پازل", "query": "پازل"}]}, {"title": "خوراکی و سوپرمارکت", "subtitle": "خوراکی و نیاز روزانه", "icon": "basket", "color": "#65a30d", "query": "قهوه", "subs": [{"title": "قهوه", "query": "قهوه"}, {"title": "چای", "query": "چای"}, {"title": "عسل", "query": "عسل"}, {"title": "روغن زیتون", "query": "روغن زیتون"}, {"title": "شکلات", "query": "شکلات"}, {"title": "آجیل", "query": "آجیل"}, {"title": "برنج", "query": "برنج"}, {"title": "زعفران", "query": "زعفران"}, {"title": "مواد شوینده", "query": "مواد شوینده"}, {"title": "شامپو", "query": "شامپو"}, {"title": "دستمال کاغذی", "query": "دستمال کاغذی"}, {"title": "غذای حیوانات", "query": "غذای حیوانات"}]}];
const DEFAULT_DEALS=[
 {title:'آیفون ۱۶ پرو مکس',note:'پرجستجوترین گوشی این روزها، قبل خرید ارزون‌ترین رو ببین',badge:'داغ',query:'آیفون ۱۶ پرو مکس'},
 {title:'گوشی سامسونگ A55',note:'میان‌رده محبوب با اختلاف قیمت زیاد بین فروشگاها',badge:'پیشنهاد ما',query:'گوشی سامسونگ A55'},
 {title:'ایرپاد پرو ۲',note:'قیمتش بین فروشگاها حسابی فرق می‌کنه',badge:'چک کن',query:'ایرپاد پرو ۲'}];
const DEFAULT_FAQ=[
 {question:'قیمتا چقدر تازه‌ان؟',answer:'قیمتا موقع جستجو زنده از فروشگاهای آنلاین گرفته میشن. با این حال ممکنه قیمت یا موجودی تو فروشگاه تغییر کرده باشه، پس قبل پرداخت همون‌جا چک کن.'},
 {question:'چرا اسم فروشگاها رو نشون نمیدین؟',answer:'واسه اینکه مقایسه‌ات فقط روی قیمت و شرایط خرید باشه، نه روی اسم. با دکمه مشاهده و خرید مستقیم به صفحه همون محصول تو فروشگاه میری.'},
 {question:'خرید از خود PingYou انجام میشه؟',answer:'نه. پینگ‌یو فقط مقایسه می‌کنه. خرید و پرداخت تو خود فروشگاه انجام میشه و مسئولیتی بابت سفارش با فروشگاه هست.'},
 {question:'اگه قیمت زنده برنگشت چه کار کنم؟',answer:'بعضی وقتا فروشگاها درخواست مستقیم مرورگر رو می‌بندن. تو اون حالت قیمت ساختگی نشون نمیدیم و لینک مستقیم همون جستجو تو هر فروشگاه رو میدیم.'},
 {question:'علاقه‌مندی و هشدار قیمت کجا ذخیره میشه؟',answer:'فعلا فقط روی همین دستگاه و مرورگر خودت ذخیره میشه و جایی فرستاده نمیشه.'}];

/* ===== بارگذاری محتوای مدیریت‌شده از CMS ===== */
async function loadJSON(path){try{const r=await fetch(path,{cache:'no-cache'});return r.ok?await r.json():null;}catch(e){return null;}}
loadJSON('content/settings.json').then(s=>{
  if(!s)return;
  if(s.tagline){const lead=document.querySelector('.lead');if(lead)lead.textContent=s.tagline;}
  if(s.announcement){const a=$('#announcement');a.textContent=s.announcement;a.hidden=false;}
  const listPop=Array.isArray(s.popular_searches)?s.popular_searches.map(x=>typeof x==='string'?x:(x&&x.term)).filter(Boolean):[];
  if(listPop.length)popular=listPop.slice(0,12);
  renderPopular();
});
loadJSON('content/categories.json').then(d=>renderCategories(Array.isArray(d?.categories)&&d.categories.length?d.categories:DEFAULT_CATEGORIES));
loadJSON('content/deals.json').then(d=>renderDeals(Array.isArray(d?.deals)&&d.deals.length?d.deals:DEFAULT_DEALS));
loadJSON('content/faq.json').then(d=>renderFaq(Array.isArray(d?.faq)&&d.faq.length?d.faq:DEFAULT_FAQ));
loadJSON('content/blog.json').then(d=>renderBlog(Array.isArray(d?.posts)?d.posts:[]));

/* آیکون‌های گرافیکی دسته‌ها، طراحی اصل با خط ساده */
const CAT_ICONS={
 mobile:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
 laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2.5 19.5h19l-1.8-3.5H4.3Z"/>',
 tv:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M9 21h6M12 17v4"/>',
 home:'<path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
 kitchen:'<path d="M4 10h16v3a8 8 0 0 1-16 0Z"/><path d="M2.5 10h19M9 6c0-1.5 6-1.5 6 0M12 21v-1"/>',
 beauty:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
 shirt:'<path d="M8 4 3 8l3 3 2-1v10h8V10l2 1 3-3-5-4a4 4 0 0 1-8 0Z"/>',
 sport:'<path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11"/>',
 car:'<path d="M4 16l1.5-6A2 2 0 0 1 7.4 8.5h9.2a2 2 0 0 1 1.9 1.5L20 16"/><path d="M3 16h18v4h-2.5M3 20h2.5"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/><path d="M9.3 18h5.4"/>',
 book:'<path d="M5 3.5h13A1.5 1.5 0 0 1 19.5 5v15.5H6.5A1.5 1.5 0 0 1 5 19Z"/><path d="M5 19a1.5 1.5 0 0 1 1.5-1.5H19.5"/>',
 toy:'<rect x="3.5" y="12" width="8" height="8" rx="1.5"/><rect x="12.5" y="12" width="8" height="8" rx="1.5"/><rect x="8" y="3.5" width="8" height="8" rx="1.5"/>',
 basket:'<path d="M4 9h16l-1.6 10a2 2 0 0 1-2 1.7H7.6a2 2 0 0 1-2-1.7Z"/><path d="M8 9l3.5-5.5M16 9l-3.5-5.5M9 13v4M12 13v4M15 13v4"/>'};
function catIcon(name){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');
  svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
  svg.innerHTML=CAT_ICONS[name]||CAT_ICONS.basket;
  return svg;
}
function renderCategories(cats){
  const grid=$('#categoryGrid');
  grid.replaceChildren(...cats.slice(0,12).map((c,i)=>{
    const card=document.createElement('div');card.className='cat-card';
    card.style.setProperty('--cat',c.color||'var(--brand)');
    const head=document.createElement('button');head.type='button';head.className='cat';
    head.setAttribute('aria-expanded','false');
    head.setAttribute('aria-controls','catSubs'+i);
    const ic=document.createElement('span');ic.className='ic';ic.appendChild(catIcon(c.icon));
    const tx=document.createElement('span');tx.className='cat-text';
    const t=document.createElement('b');t.textContent=c.title||'';
    const s=document.createElement('small');s.textContent=c.subtitle||'';
    tx.append(t,s);
    const arrow=document.createElement('span');arrow.className='cat-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='⌄';
    head.append(ic,tx,arrow);
    const panel=document.createElement('div');panel.className='cat-subs';panel.id='catSubs'+i;panel.hidden=true;
    const subs=Array.isArray(c.subs)?c.subs:[];
    const all=document.createElement('button');all.type='button';all.className='sub-chip all';
    all.textContent='همه '+(c.title||'');
    all.addEventListener('click',()=>{input.value=c.query||c.title;doSearch(c.query||c.title);});
    panel.appendChild(all);
    subs.forEach(sub=>{
      const title=typeof sub==='string'?sub:(sub&&sub.title)||'';
      const query=typeof sub==='string'?sub:(sub&&sub.query)||title;
      if(!title)return;
      const chip=document.createElement('button');chip.type='button';chip.className='sub-chip';
      chip.textContent=title;
      chip.addEventListener('click',()=>{input.value=query;doSearch(query);});
      panel.appendChild(chip);
    });
    head.addEventListener('click',()=>{
      const open=panel.hidden;
      grid.querySelectorAll('.cat-subs').forEach(p=>{p.hidden=true;});
      grid.querySelectorAll('.cat').forEach(b=>b.setAttribute('aria-expanded','false'));
      grid.querySelectorAll('.cat-card').forEach(x=>x.classList.remove('open'));
      if(open){panel.hidden=false;head.setAttribute('aria-expanded','true');card.classList.add('open');}
    });
    card.append(head,panel);
    return card;
  }));
}
function renderDeals(deals){
  $('#dealGrid').replaceChildren(...deals.slice(0,9).map(d=>{
    const b=document.createElement('button');b.type='button';b.className='deal';
    if(d.badge){const badge=document.createElement('span');badge.className='deal-badge';badge.textContent=d.badge;b.appendChild(badge);}
    const h=document.createElement('h3');h.textContent=d.title||'';
    const p=document.createElement('p');p.textContent=d.note||'';
    const cta=document.createElement('span');cta.className='deal-cta';cta.textContent='دیدن ارزون‌ترین قیمت ←';
    b.append(h,p,cta);
    b.addEventListener('click',()=>{input.value=d.query||d.title;doSearch(d.query||d.title);});
    return b;
  }));
}
function renderFaq(items){
  $('#faqList').replaceChildren(...items.map(it=>{
    const wrap=document.createElement('div');wrap.className='faq-item';
    const btn=document.createElement('button');btn.type='button';btn.setAttribute('aria-expanded','false');
    const q=document.createElement('span');q.textContent=it.question||'';
    const chev=document.createElement('span');chev.className='chev';chev.textContent='▾';chev.setAttribute('aria-hidden','true');
    btn.append(q,chev);
    const a=document.createElement('div');a.className='faq-a';a.hidden=true;a.textContent=it.answer||'';
    btn.addEventListener('click',()=>{
      const open=a.hidden;a.hidden=!open;wrap.classList.toggle('open',open);
      btn.setAttribute('aria-expanded',String(open));
    });
    wrap.append(btn,a);return wrap;
  }));
}
let blogPosts=[];
function renderBlog(posts){
  blogPosts=posts;
  const grid=$('#blogGrid');
  if(!posts.length){grid.innerHTML='<p class="empty-box">به‌زودی راهنمای خرید و نکته‌های ارزون‌تر خریدن اینجا منتشر میشه.</p>';return;}
  grid.replaceChildren(...posts.slice(0,9).map((p,i)=>{
    const b=document.createElement('button');b.type='button';b.className='blog-card';
    const img=safeUrl(p.image);
    if(img){const im=document.createElement('img');im.loading='lazy';im.alt='';im.src=img;im.addEventListener('error',()=>im.remove());b.appendChild(im);}
    const body=document.createElement('div');body.className='blog-body';
    if(p.date){const t=document.createElement('time');t.textContent=new Date(p.date).toLocaleDateString('fa-IR');body.appendChild(t);}
    const h=document.createElement('h3');h.textContent=p.title||'';
    const d=document.createElement('p');d.textContent=p.description||'';
    body.append(h,d);b.appendChild(body);
    b.addEventListener('click',()=>openBlog(i));
    return b;
  }));
}
function openBlog(i){
  const p=blogPosts[i];if(!p)return;
  const body=$('#modalBody');body.replaceChildren();
  const img=safeUrl(p.image);
  if(img){const im=document.createElement('img');im.alt='';im.src=img;body.appendChild(im);}
  String(p.body||'').split(/\n{2,}/).forEach(par=>{
    const t=par.trim();if(!t)return;
    if(t.startsWith('## ')){const h=document.createElement('h3');h.textContent=t.slice(3);body.appendChild(h);}
    else{const el=document.createElement('p');el.textContent=t.replace(/^#+\s*/,'');body.appendChild(el);}
  });
  openModal(p.title||'وبلاگ');
}

/* ===== مودال ===== */
let lastFocus=null;
function openModal(title){
  lastFocus=document.activeElement;
  $('#modalTitle').textContent=title;
  $('#modal').hidden=false;
  $('.modal-close').focus();
}
function closeModal(){$('#modal').hidden=true;if(lastFocus)lastFocus.focus();}
document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeModal));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').hidden)closeModal();});

/* ===== تم، اشتراک، کپی ===== */
$('#themeBtn').addEventListener('click',()=>{
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=next;
  try{localStorage.setItem('pingyou-theme',next);}catch(e){}
});
let toastTimer;
function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2800);}
async function copyText(text,msg){
  try{await navigator.clipboard.writeText(text);toast(msg);}
  catch(e){toast('کپی نشد، آدرس سایت pingyou.ir است');}
}
async function shareSite(){
  const data={title:'PingYou',text:'قیمت رو پینگ کن، ارزون‌ترین رو پیدا کن. PingYou',url:SITE_URL};
  try{if(navigator.share){await navigator.share(data);return;}}catch(e){if(e.name==='AbortError')return;}
  copyText(SITE_URL,'لینک سایت کپی شد');
}
$('#shareBtn').addEventListener('click',shareSite);
$('#copyBtn').addEventListener('click',()=>copyText(SITE_URL,'لینک سایت کپی شد'));
$('#shareCopy').addEventListener('click',()=>copyText(SITE_URL,'لینک سایت کپی شد'));
(function initShareLinks(){
  const text=encodeURIComponent('قیمت رو پینگ کن، ارزون‌ترین رو پیدا کن. PingYou');
  const url=encodeURIComponent(SITE_URL);
  $('#shareTelegram').href='https://t.me/share/url?url='+url+'&text='+text;
  $('#shareWhatsapp').href='https://wa.me/?text='+text+'%20'+url;
  $('#shareX').href='https://x.com/intent/post?text='+text+'&url='+url;
})();

/* ===== جستجوهای اخیر و پرطرفدار ===== */
const RECENT_KEY='pingyou-recent';
const getRecent=()=>store.get(RECENT_KEY,[]);
function saveRecent(q){
  store.set(RECENT_KEY,[q,...getRecent().filter(x=>norm(x)!==norm(q))].slice(0,8));
  renderRecent();
}
function chip(text){const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=text;b.addEventListener('click',()=>{input.value=text;doSearch(text);});return b;}
function renderRecent(){
  const items=getRecent();$('#recentWrap').hidden=!items.length;
  $('#recentChips').replaceChildren(...items.map(chip));
}
$('#clearRecent').addEventListener('click',()=>{try{localStorage.removeItem(RECENT_KEY);}catch(e){}renderRecent();});
function renderPopular(){$('#popularChips').replaceChildren(...popular.map(chip));}
renderPopular();renderRecent();

/* ===== پیشنهاد زنده موقع تایپ ===== */
let suggestions=[],activeIndex=-1,suggestSeq=0,debounceTimer=null;
function localSuggestions(q){
  const nq=norm(q);
  if(!nq)return popular.slice(0,8);
  const starts=LOCAL_SUGGEST.filter(x=>norm(x).startsWith(nq));
  const contains=LOCAL_SUGGEST.filter(x=>!starts.includes(x)&&norm(x).includes(nq));
  const words=LOCAL_SUGGEST.filter(x=>!starts.includes(x)&&!contains.includes(x)&&nq.split(' ').every(w=>norm(x).includes(w)));
  return [...starts,...contains,...words].slice(0,8);
}
function boldSuffix(text,q){
  const nt=norm(text),nq=norm(q);
  if(nq&&nt.startsWith(nq))return esc(text.slice(0,q.length))+'<b>'+esc(text.slice(q.length))+'</b>';
  const idx=nq?nt.indexOf(nq):-1;
  if(idx>=0)return esc(text.slice(0,idx+q.length))+'<b>'+esc(text.slice(idx+q.length))+'</b>';
  return '<b>'+esc(text)+'</b>';
}
function renderSuggestions(items,q,sourceLabel){
  suggestions=items.slice(0,8);activeIndex=-1;
  label.textContent=sourceLabel;
  list.replaceChildren(...suggestions.map((text,i)=>{
    const li=document.createElement('li');
    li.id='sug-'+i;li.setAttribute('role','option');li.setAttribute('aria-selected','false');
    li.innerHTML=boldSuffix(text,q);
    li.addEventListener('mousedown',e=>{e.preventDefault();pickSuggestion(text);});
    li.addEventListener('mouseenter',()=>setActive(i));
    return li;
  }));
  const open=suggestions.length>0;
  box.hidden=!open;
  input.setAttribute('aria-expanded',String(open));
  input.setAttribute('aria-activedescendant','');
}
function setActive(i){
  activeIndex=i;
  [...list.children].forEach((li,j)=>{li.classList.toggle('active',j===i);li.setAttribute('aria-selected',String(j===i));});
  input.setAttribute('aria-activedescendant',i>=0?'sug-'+i:'');
}
function closeSuggestions(){box.hidden=true;input.setAttribute('aria-expanded','false');activeIndex=-1;}
function pickSuggestion(text){input.value=text;closeSuggestions();doSearch(text);}
function googleSuggest(q){
  return new Promise((resolve,reject)=>{
    const cb='__pingyouSuggest'+(++suggestSeq)+'_'+Date.now();
    const script=document.createElement('script');
    const timer=setTimeout(()=>{cleanup();reject(new Error('timeout'));},3500);
    function cleanup(){clearTimeout(timer);delete window[cb];script.remove();}
    window[cb]=data=>{cleanup();resolve(Array.isArray(data)&&Array.isArray(data[1])?data[1].filter(x=>typeof x==='string'):[]);};
    script.onerror=()=>{cleanup();reject(new Error('network'));};
    script.src='https://suggestqueries.google.com/complete/search?client=chrome&hl=fa&q='+encodeURIComponent(q)+'&callback='+cb;
    document.head.appendChild(script);
  });
}
async function updateSuggestions(){
  const q=input.value.trim();
  $('#clearBtn').hidden=!input.value;
  if(!q){renderSuggestions(popular.slice(0,8),'','پیشنهادای محبوب');return;}
  renderSuggestions(localSuggestions(q),q,'پیشنهادای محبوب');
  const seq=++suggestSeq;
  try{
    const live=await googleSuggest(q);
    if(seq!==suggestSeq||norm(input.value)!==norm(q))return;
    if(live.length)renderSuggestions(live,q,'پرجستجوترین عبارتای کاربرا');
  }catch(e){/* پیشنهاد محلی میمونه */}
}
input.addEventListener('input',()=>{clearTimeout(debounceTimer);debounceTimer=setTimeout(updateSuggestions,140);});
input.addEventListener('focus',updateSuggestions);
document.addEventListener('click',e=>{if(!e.target.closest('.combo'))closeSuggestions();});
$('#clearBtn').addEventListener('click',()=>{input.value='';input.focus();updateSuggestions();});
input.addEventListener('keydown',e=>{
  if(box.hidden)return;
  if(e.key==='ArrowDown'){e.preventDefault();setActive(Math.min(activeIndex+1,suggestions.length-1));}
  else if(e.key==='ArrowUp'){e.preventDefault();setActive(Math.max(activeIndex-1,-1));}
  else if(e.key==='Enter'&&activeIndex>=0){e.preventDefault();pickSuggestion(suggestions[activeIndex]);}
  else if(e.key==='Escape'){closeSuggestions();}
});

/* ===== منابع قیمت (نام منبع هرگز به کاربر نشان داده نمیشه) ===== */
const ACCESSORY=['بند ساعت','مچ بند','مچ‌بند','بند سیلیکونی','بند چرمی','بند فلزی','بند','کابل','قاب','کاور','گلس','محافظ صفحه','محافظ','شارژر','آداپتور','هولدر','پایه نگهدارنده','کیف','برچسب','استیکر','باتری','تاچ و ال سی دی','ال سی دی','قطعه یدکی','فریم','شیشه محافظ','هندزفری سیمی','داک شارژ','استند'];
function isAccessory(title){
  const t=' '+norm(title).replace(/قابلیت/g,'')+' ';
  return ACCESSORY.some(a=>t.includes(norm(a)));
}
const USED=['کارکرده','دست دوم','دست‌دوم','استوک'];
const SOURCE_LABELS=['منبع اول','منبع دوم','منبع سوم','منبع چهارم','منبع پنجم','منبع ششم'];
function num(v){const n=Number(String(v??'').replace(/[^0-9.]/g,''));return Number.isFinite(n)&&n>0?n:null;}
function pick(obj,keys){for(const k of keys){if(obj&&obj[k]!=null&&obj[k]!=='')return obj[k];}return null;}
async function fetchJSON(url,ms=12000){
  const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),ms);
  try{
    const r=await fetch(url,{signal:ctrl.signal,headers:{Accept:'application/json'},referrerPolicy:'strict-origin-when-cross-origin'});
    if(!r.ok)throw new Error('http '+r.status);
    return await r.json();
  }finally{clearTimeout(t);}
}
function exactProductUrl(u){
  const url=safeUrl(u||'');if(!url)return'';
  if(/\/search|search\?|skey|tbm=shop|\/shop\?|[?&]q=|\/s\?query=/.test(url))return'';
  return url;
}
function buyLink(it){
  const url=exactProductUrl(it.url||'');
  const a=document.createElement('a');a.className='buy';a.textContent='مشاهده و خرید';
  a.href=url;a.target='_blank';a.rel='noopener noreferrer nofollow';return a;
}
function cleanItem(it,source,sourceName){
  if(!it||!it.title||!num(it.price))return null;
  const url=exactProductUrl(it.url||'');
  if(!url)return null; /* کارت بدون لینک دقیق محصول هرگز نشان داده نمیشه */
  let shop=String(it.shop||'فروشگاه تاییدشده').slice(0,80);
  const shopNorm=norm(shop).replace(/[\s\u200c-]/g,'');
  if(HIDDEN_NAMES.some(n=>shopNorm.includes(norm(n).replace(/[\s\u200c-]/g,''))))shop='فروشگاه تاییدشده';
  let title=String(it.title).slice(0,220);
  HIDDEN_NAMES.forEach(n=>{title=title.split(n).join('فروشگاه');});
  return{
    title,price:Math.round(num(it.price)),
    source,sourceName,
    shop,
    city:String(it.city||'').slice(0,40),
    image:safeUrl(it.image||''),
    url
  };
}
function torobItems(data,sourceName){
  const arr=data?.results||data?.data?.results||data?.products
    ||data?.nextData?.props?.pageProps?.products
    ||data?.props?.pageProps?.products||[];
  if(!Array.isArray(arr))return[];
  return arr.map(it=>{
    const title=it.name1||pick(it,['name','title','title_fa']);
    const url=pick(it,['web_client_absolute_url','absolute_url','url','link']);
    const city=it.delivery_city_name&&it.delivery_city_name!=='None'?it.delivery_city_name:pick(it,['city','shop_city']);
    return cleanItem({
      title,price:pick(it,['price','min_price','price_min','selling_price']),
      shop:pick(it,['shop_name','shopName','seller_name','shop_text']),city,
      image:pick(it,['image_url','image','img_url']),
      url:url?(String(url).startsWith('http')?String(url):'https://torob.com'+url):''
    },'s1',sourceName);
  }).filter(Boolean);
}
/* منابع HTML سرور واسط: متن صفحه به شکل «عنوان / قیمت / مشاهده فروشندگان» هست */
const faDigits=s=>String(s||'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const HIDDEN_NAMES=['ترب','دیجی‌کالا','دیجی کالا','دیجی','می دیجی','ایمالز','باسلام','گوگل','بینگ','اسنپ شاپ','اسنپ‌شاپ','اسنپ','torob','digikala','emalls','basalam'];
function htmlItems(data,source,sourceName){
  return[]; /* منبع متنی لینک دقیق محصول نداره، کارت ازش ساخته نمیشه */
  if(!data||typeof data.text!=='string')return[];
  const lines=data.text.split('\n').map(s=>s.trim()).filter(Boolean);
  const items=[];
  for(let i=1;i<lines.length;i++){
    const priceLine=faDigits(lines[i]).replace(/[,٬٫\s]/g,'');
    if(!/^[0-9]{5,}$/.test(priceLine))continue;
    const title=lines[i-1];
    if(!title||title.length<8||title.length>220)continue;
    if(/مشاهده فروشندگان|خرید از|هیچ موردی|ترتیب نمایش|فیلتر/.test(title))continue;
    if(HIDDEN_NAMES.some(n=>title.includes(n)))continue;
    const next=lines[i+1]||'';
    let shop='فروشگاه تاییدشده';
    const sellers=next.match(/مشاهده فروشندگان\s*\(([۰-۹0-9]+)\)/);
    if(sellers)shop='در '+sellers[1]+' فروشگاه';
    else if(next.startsWith('خرید')&&!HIDDEN_NAMES.some(n=>next.includes(n))){
      const seller=next.replace(/^خرید\s*‌?از\s*/,'').trim();
      if(seller&&seller.length<=40)shop=seller;
    }
    const item=cleanItem({title,price:Number(priceLine),shop,city:'',image:'',url:''},source,sourceName);
    if(item)items.push(item);
    if(items.length>=30)break;
  }
  return items;
}
function digikalaItems(data,sourceName){
  const arr=data?.data?.products||data?.products||data?.data?.items||[];
  if(!Array.isArray(arr))return[];
  return arr.map(it=>{
    const variant=it.default_variant||{};
    let price=num(variant.price?.selling_price??pick(it,['price','selling_price','min_price']));
    if(price&&price>5000000)price=Math.round(price/10);
    const uri=it.url?.uri||pick(it,['url','link']);
    return cleanItem({
      title:pick(it,['title_fa','title','name']),price,
      shop:variant.seller?.title,city:'',
      image:it.images?.main?.url?.[0]||pick(it,['image','image_url']),
      url:uri?(String(uri).startsWith('http')?String(uri):'https://www.digikala.com'+uri):''
    },'s2',sourceName);
  }).filter(Boolean);
}
function genericItems(data,source,sourceName){
  const arr=Array.isArray(data)?data:(data?.items||data?.results||data?.products||[]);
  if(!Array.isArray(arr))return[];
  return arr.map(it=>cleanItem({
    title:pick(it,['title','name','title_fa']),
    price:pick(it,['price','min_price','selling_price']),
    shop:pick(it,['shop','shop_name','seller','seller_name']),
    city:pick(it,['city','shop_city']),
    image:pick(it,['image','image_url','img_url']),
    url:pick(it,['url','link','absolute_url'])
  },source,sourceName)).filter(Boolean);
}
/* سرور واسط: پاسخ {sources:{...}} با کلیدهای داخلی، برچسب نمایشی همیشه عمومی هست */
async function searchViaApi(q){
  const data=await fetchJSON(API_BASE.replace(/\/$/,'')+'/search?q='+encodeURIComponent(q),20000);
  const sources=data?.sources||{};
  const items=[];
  Object.keys(sources).forEach((key,i)=>{
    const payload=sources[key];if(!payload)return;
    const label=SOURCE_LABELS[i]||('منبع '+(i+1));
    if(key==='torob')items.push(...torobItems(payload,label));
    else if(key==='digikala'){
      const dk=digikalaItems(payload,label);
      items.push(...(dk.length?dk:htmlItems(payload,'s'+(i+1),label)));
    }
    else{
      const generic=genericItems(payload,'s'+(i+1),label);
      items.push(...(generic.length?generic:htmlItems(payload,'s'+(i+1),label)));
    }
  });
  if(!items.length&&data?.torob)items.push(...torobItems(data.torob,SOURCE_LABELS[0]));
  if(!items.length&&data?.digikala)items.push(...digikalaItems(data.digikala,SOURCE_LABELS[1]));
  return items;
}
async function searchDirect(q){
  const jobs=[
    fetchJSON('https://api.torob.com/v4/base-product/search/?q='+encodeURIComponent(q)+'&page=0&size=24').then(d=>torobItems(d,SOURCE_LABELS[0])),
    fetchJSON('https://api.digikala.com/v1/search/?q='+encodeURIComponent(q)).then(d=>digikalaItems(d,SOURCE_LABELS[1]))
  ];
  const settled=await Promise.allSettled(jobs);
  return settled.flatMap(r=>r.status==='fulfilled'?r.value:[]);
}

/* ===== علاقه‌مندی و مقایسه ===== */
const FAV_KEY='pingyou-favorites',COMPARE_KEY='pingyou-compare';
const itemKey=it=>norm(it.title)+'|'+it.price;
const getFavs=()=>store.get(FAV_KEY,[]).filter(it=>exactProductUrl(it.url||''));
const getCompare=()=>store.get(COMPARE_KEY,[]).filter(it=>exactProductUrl(it.url||''));
function toggleFav(it){
  const favs=getFavs();const k=itemKey(it);
  const exists=favs.some(f=>itemKey(f)===k);
  store.set(FAV_KEY,exists?favs.filter(f=>itemKey(f)!==k):[it,...favs].slice(0,60));
  toast(exists?'از علاقه‌مندی‌ها برداشته شد':'به علاقه‌مندی‌ها اضافه شد ❤️');
  renderFavs();renderResults(false);
}
function toggleCompare(it){
  const listCmp=getCompare();const k=itemKey(it);
  if(listCmp.some(f=>itemKey(f)===k)){store.set(COMPARE_KEY,listCmp.filter(f=>itemKey(f)!==k));}
  else if(listCmp.length>=3){toast('حداکثر سه محصول رو میتونی مقایسه کنی');return;}
  else{store.set(COMPARE_KEY,[...listCmp,it]);toast('به مقایسه اضافه شد');}
  renderCompareTray();renderResults(false);
}
function renderCompareTray(){
  const listCmp=getCompare();
  $('#compareTray').hidden=!listCmp.length;
  $('#compareInfo').textContent=faNum(listCmp.length)+' محصول واسه مقایسه انتخاب شده';
}
const clearCompare=()=>{store.set(COMPARE_KEY,[]);renderCompareTray();renderResults(false);};
$('#compareClear').addEventListener('click',clearCompare);
$('#compareClose').addEventListener('click',clearCompare);
$('#compareOpen').addEventListener('click',()=>{
  const items=getCompare();if(!items.length)return;
  const min=Math.min(...items.map(i=>i.price));
  const rows=[
    ['محصول',items.map(i=>i.title)],
    ['قیمت',items.map(i=>faNum(i.price)+' تومان')],
    ['فروشنده',items.map(i=>i.shop||'فروشگاه تاییدشده')],
    ['شهر',items.map(i=>i.city||'—')],
    ['منبع',items.map(i=>i.sourceName||'')]
  ];
  const wrap=document.createElement('div');wrap.className='table-scroll';
  const table=document.createElement('table');table.className='compare-table';
  rows.forEach(([head,cells])=>{
    const tr=document.createElement('tr');
    const th=document.createElement('th');th.textContent=head;tr.appendChild(th);
    cells.forEach((c,i)=>{
      const td=document.createElement('td');td.textContent=c;
      if(head==='قیمت'&&items[i].price===min)td.className='best-price';
      tr.appendChild(td);
    });
    table.appendChild(tr);
  });
  const tr=document.createElement('tr');
  const th=document.createElement('th');th.textContent='خرید';tr.appendChild(th);
  items.forEach(i=>{
    const td=document.createElement('td');
    td.appendChild(buyLink(i));tr.appendChild(td);
  });
  table.appendChild(tr);wrap.appendChild(table);
  const tabs=document.createElement('div');tabs.className='compare-tabs';tabs.setAttribute('role','tablist');
  const priceTab=document.createElement('button');priceTab.type='button';priceTab.textContent='قیمت';priceTab.className='tab-btn on';priceTab.setAttribute('role','tab');
  const specsTab=document.createElement('button');specsTab.type='button';specsTab.textContent='مشخصات فنی';specsTab.className='tab-btn';specsTab.setAttribute('role','tab');
  tabs.append(priceTab,specsTab);
  const specsPane=document.createElement('div');specsPane.hidden=true;
  let specsLoaded=false;
  const showTab=which=>{
    priceTab.classList.toggle('on',which==='price');
    specsTab.classList.toggle('on',which==='specs');
    wrap.hidden=which!=='price';specsPane.hidden=which!=='specs';
    if(which==='specs'&&!specsLoaded){specsLoaded=true;renderSpecsTab(specsPane,items);}
  };
  priceTab.addEventListener('click',()=>showTab('price'));
  specsTab.addEventListener('click',()=>showTab('specs'));
  $('#modalBody').replaceChildren(tabs,wrap,specsPane);
  openModal('مقایسه محصولا');
});

/* ===== مشخصات فنی مقایسه ===== */
const SPEC_LABELS={display:'نمایشگر',screen:'نمایشگر',chipset:'پردازنده',cpu:'پردازنده',ram:'حافظه رم',memory:'حافظه رم',storage:'حافظه داخلی',camera:'دوربین',main_camera:'دوربین اصلی',selfie:'دوربین سلفی',battery:'باتری',weight:'وزن',os:'سیستم عامل',dimensions:'ابعاد',resolution:'وضوح تصویر',refresh_rate:'نرخ نوسازی',charging:'شارژ',network:'شبکه',sim:'سیم کارت',brand:'برند',model:'مدل',release:'سال عرضه',gpu:'پردازنده گرافیکی',sensors:'حسگرها',water_resistance:'مقاومت در برابر آب',colors:'رنگ ها'};
function specsFromTitle(title){
  const t=faDigits(title);const out={};
  const ram=t.match(/(?:رم|RAM)\s*([0-9]+)\s*(?:گیگ|GB)/i)||t.match(/([0-9]+)\s*\/\s*([0-9]+)\s*(?:گیگ|GB)/i);
  if(ram)out['حافظه رم']=ram[1]+' گیگابایت';
  const st=t.match(/(?:حافظه|ظرفیت)\s*([0-9]+)\s*(?:گیگ|GB|ترابایت|TB)/i)||t.match(/([0-9]+)\s*(?:گیگابایت|GB)\b/i);
  if(st)out['حافظه داخلی']=st[1]+' گیگابایت';
  if(/5G/i.test(t))out['شبکه']='5G';
  return out;
}
function normalizeSpecs(data){
  if(!data||typeof data!=='object')return{};
  let raw=data.specs||data.specifications||data;
  if(Array.isArray(data.items)){raw={};data.items.forEach(x=>{if(x&&(x.label||x.name))raw[x.label||x.name]=x.value??x.text??'';});}
  if(Array.isArray(data.products)&&data.products[0])return normalizeSpecs(data.products[0]);
  if(Array.isArray(raw)){const o={};raw.forEach(x=>{if(x&&(x.label||x.name))o[x.label||x.name]=x.value??x.text??'';});raw=o;}
  const out={};
  Object.entries(raw||{}).forEach(([k,v])=>{
    if(v==null||typeof v==='object')return;
    const label=SPEC_LABELS[String(k).toLowerCase()]||k;
    if(['sources','source','query','title','name'].includes(String(k).toLowerCase()))return;
    out[label]=String(v).slice(0,160);
  });
  return out;
}
async function fetchSpecs(it){
  try{
    const data=await fetchJSON(API_BASE.replace(/\/$/,'')+'/specs?q='+encodeURIComponent(it.title),15000);
    const specs=normalizeSpecs(data);
    if(Object.keys(specs).length)return{specs,fromTitle:false};
  }catch(e){}
  return{specs:specsFromTitle(it.title),fromTitle:true};
}
async function renderSpecsTab(container,items){
  container.replaceChildren();
  const note=document.createElement('p');note.className='specs-note';
  note.textContent='مشخصات از منابع معتبر داخلی و خارجی بررسی میشه.';
  const loading=document.createElement('p');loading.textContent='مشخصات داره بارگذاری میشه از منابع...';
  container.append(note,loading);
  const results=await Promise.all(items.map(fetchSpecs));
  const keys=[...new Set(results.flatMap(r=>Object.keys(r.specs)))];
  container.replaceChildren(note);
  if(!keys.length){
    const p=document.createElement('p');
    p.textContent='مشخصات فنی این محصولا هنوز از منابع برنگشته. کمی بعد دوباره امتحان کن.';
    container.appendChild(p);return;
  }
  if(results.some(r=>r.fromTitle)){
    const warn=document.createElement('p');warn.className='specs-note';
    warn.textContent='بخشی از مشخصات فعلا از عنوان محصول خوانده شده و برچسب داره. مشخصات کامل از منابع در حال آماده سازی هست.';
    container.appendChild(warn);
  }
  const wrap=document.createElement('div');wrap.className='table-scroll';
  const table=document.createElement('table');table.className='compare-table specs-table';
  const head=document.createElement('tr');
  const th0=document.createElement('th');th0.textContent='مشخصه';head.appendChild(th0);
  items.forEach(it=>{const th=document.createElement('th');th.textContent=it.title;head.appendChild(th);});
  table.appendChild(head);
  keys.forEach(k=>{
    const tr=document.createElement('tr');
    const th=document.createElement('th');th.textContent=k;tr.appendChild(th);
    results.forEach(r=>{
      const td=document.createElement('td');
      td.textContent=r.specs[k]?(r.specs[k]+(r.fromTitle?' (از عنوان)':'')):'—';
      tr.appendChild(td);
    });
    table.appendChild(tr);
  });
  wrap.appendChild(table);container.appendChild(wrap);
}

function productCard(it,rank,cheapest){
  const card=document.createElement('article');
  card.className='card'+(cheapest?' cheapest':'');
  const rankEl=document.createElement('span');rankEl.className='rank';rankEl.textContent=faNum(rank);card.appendChild(rankEl);
  const tools=document.createElement('div');tools.className='card-tools';
  const favOn=getFavs().some(f=>itemKey(f)===itemKey(it));
  const favBtn=document.createElement('button');favBtn.type='button';
  favBtn.className='tool-btn'+(favOn?' on':'');favBtn.textContent=favOn?'♥':'♡';
  favBtn.setAttribute('aria-label',favOn?'برداشتن از علاقه‌مندی‌ها':'افزودن به علاقه‌مندی‌ها');
  favBtn.addEventListener('click',()=>toggleFav(it));
  const cmpOn=getCompare().some(f=>itemKey(f)===itemKey(it));
  const cmpBtn=document.createElement('button');cmpBtn.type='button';
  cmpBtn.className='tool-btn'+(cmpOn?' compare-on':'');cmpBtn.textContent='⇄';
  cmpBtn.setAttribute('aria-label','افزودن به مقایسه');
  cmpBtn.addEventListener('click',()=>toggleCompare(it));
  tools.append(favBtn,cmpBtn);card.appendChild(tools);
  if(cheapest){const b=document.createElement('span');b.className='badge';b.textContent='ارزون‌ترین قیمت';card.appendChild(b);}
  if(it.image){
    const im=document.createElement('img');im.loading='lazy';im.alt='';im.src=it.image;
    im.addEventListener('error',()=>im.remove());card.appendChild(im);
  }
  const h=document.createElement('h3');h.textContent=it.title;card.appendChild(h);
  const meta=document.createElement('div');meta.className='meta';
  const verified=document.createElement('span');verified.className='verified';verified.textContent='✓ فروشنده تاییدشده';
  const src=document.createElement('span');src.textContent=it.sourceName||'';
  const shop=document.createElement('span');shop.textContent='فروشنده: '+(it.shop||'فروشگاه تاییدشده');
  meta.append(verified,src,shop);
  if(it.city){const c=document.createElement('span');c.textContent='شهر: '+it.city;meta.appendChild(c);}
  card.appendChild(meta);
  const price=document.createElement('div');price.className='price';
  price.textContent=faNum(it.price)+' ';
  const small=document.createElement('small');small.textContent='تومان';price.appendChild(small);
  card.appendChild(price);
  card.appendChild(buyLink(it));
  return card;
}
function renderFavs(){
  const favs=getFavs();
  const badge=$('#favCount');badge.hidden=!favs.length;badge.textContent=faNum(favs.length);
  $('#favEmpty').hidden=favs.length>0;
  $('#favGrid').replaceChildren(...favs.map((it,i)=>productCard(it,i+1,false)));
}
$('#favBtn').addEventListener('click',()=>$('#favorites').scrollIntoView({behavior:'smooth'}));

/* ===== نتیجه‌ها ===== */
let allItems=[],currentQuery='',sortAsc=true;
function directLinks(q){
  const e=encodeURIComponent(q);
  return [
    ['جستجوی جایگزین ۱','https://torob.com/search/?query='+e],
    ['جستجوی جایگزین ۲','https://www.digikala.com/search/?q='+e],
    ['جستجوی جایگزین ۳','https://emalls.ir/search?q='+e],
    ['جستجوی جایگزین ۴','https://www.google.com/search?tbm=shop&q='+e]
  ];
}
function visibleItems(){
  const src=$('#sourceFilter').value;
  const hideAcc=$('#hideAccessories').checked&&!isAccessory(currentQuery);
  const newOnly=$('#newOnly').checked;
  const items=allItems.filter(it=>
    (src==='all'||it.source===src)&&
    (!hideAcc||!isAccessory(it.title))&&
    exactProductUrl(it.url||'')&&
    (!newOnly||!USED.some(u=>norm(it.title).includes(norm(u))))
  );
  items.sort((a,b)=>sortAsc?a.price-b.price:b.price-a.price);
  return items;
}
function renderResults(scroll=true){
  if(!allItems.length)return;
  const items=visibleItems();
  $('#resultsSection').hidden=false;
  $('#resultsTitle').textContent='قیمتای «'+currentQuery+'»';
  const sources=[...new Set(allItems.map(i=>i.sourceName))].join(' و ');
  $('#resultsMeta').textContent=faNum(items.length)+' نتیجه از '+sources+'، مرتب‌شده از '+(sortAsc?'ارزون‌ترین':'گرون‌ترین');
  const prices=items.map(i=>i.price).sort((a,b)=>a-b);
  const summary=$('#summary');summary.replaceChildren();
  if(prices.length){
    const median=prices[Math.floor(prices.length/2)];
    [['ارزون‌ترین',faNum(prices[0])+' تومان',true],['قیمت میانی',faNum(median)+' تومان',false],
     ['گرون‌ترین',faNum(prices[prices.length-1])+' تومان',false],['تعداد نتیجه',faNum(prices.length),false]
    ].forEach(([labelText,value,best])=>{
      const d=document.createElement('div');d.className='sum-card'+(best?' best':'');
      const s=document.createElement('small');s.textContent=labelText;
      const b=document.createElement('b');b.textContent=value;
      d.append(s,b);summary.appendChild(d);
    });
  }
  const cheapest=prices.length?prices[0]:null;
  $('#cards').replaceChildren(...items.map((it,i)=>productCard(it,i+1,sortAsc&&it.price===cheapest)));
  $('#emptyFiltered').hidden=items.length>0;
  if(scroll)$('#resultsSection').scrollIntoView({behavior:'smooth',block:'start'});
}
['sourceFilter','hideAccessories','newOnly'].forEach(id=>$('#'+id).addEventListener('change',()=>renderResults(false)));
$('#sortBtn').addEventListener('click',()=>{
  sortAsc=!sortAsc;
  $('#sortBtn').textContent=sortAsc?'ارزون‌ترین اول ↓':'گرون‌ترین اول ↑';
  $('#sortBtn').setAttribute('aria-pressed',String(!sortAsc));
  renderResults(false);
});
function rebuildSourceFilter(){
  const sel=$('#sourceFilter');const current=sel.value;
  const seen=new Map();allItems.forEach(i=>seen.set(i.source,i.sourceName));
  sel.replaceChildren();
  const all=document.createElement('option');all.value='all';all.textContent='همه منابع';sel.appendChild(all);
  seen.forEach((name,value)=>{
    const o=document.createElement('option');o.value=value;o.textContent=name;sel.appendChild(o);
  });
  sel.value=[...seen.keys()].includes(current)?current:'all';
}

/* ===== روند قیمت از جستجوهای ذخیره‌شده ===== */
const HISTORY_KEY='pingyou-price-history';
function recordHistory(q,minPrice){
  const hist=store.get(HISTORY_KEY,{});
  const arr=Array.isArray(hist[norm(q)])?hist[norm(q)]:[];
  arr.push({q,price:minPrice,at:Date.now()});
  hist[norm(q)]=arr.slice(-30);
  store.set(HISTORY_KEY,hist);
  renderHistory();
}
function sparkline(points){
  const w=560,h=74,pad=8;
  const prices=points.map(p=>p.price);
  const min=Math.min(...prices),max=Math.max(...prices),range=(max-min)||1;
  const coords=points.map((p,i)=>{
    const x=points.length===1?w/2:pad+(w-2*pad)*i/(points.length-1);
    const y=h-pad-(h-2*pad)*(p.price-min)/range;
    return x.toFixed(1)+','+y.toFixed(1);
  }).join(' ');
  return '<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" role="img" aria-label="نمودار روند قیمت">'
    +'<polyline points="'+coords+'" fill="none" stroke="var(--brand)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>';
}
function renderHistory(){
  const hist=store.get(HISTORY_KEY,{});
  const entries=Object.values(hist).filter(a=>Array.isArray(a)&&a.length)
    .sort((a,b)=>b[b.length-1].at-a[a.length-1].at).slice(0,4);
  const boxEl=$('#historyBox');
  if(!entries.length){
    boxEl.innerHTML='<p class="muted no-margin">هنوز جستجویی ذخیره نشده. یه محصول رو جستجو کن تا روند قیمتش اینجا ساخته شود.</p>';
    return;
  }
  boxEl.replaceChildren();
  const wrap=document.createElement('div');wrap.className='spark-wrap';
  entries.forEach(points=>{
    const item=document.createElement('div');item.className='spark-item';
    const h=document.createElement('h3');h.textContent=points[points.length-1].q;
    item.appendChild(h);
    if(points.length>=2){
      const holder=document.createElement('div');holder.innerHTML=sparkline(points);item.appendChild(holder);
    }
    const meta=document.createElement('p');meta.className='spark-meta';
    const first=points[0],last=points[points.length-1];
    meta.textContent='آخرین ارزون‌ترین قیمت: '+faNum(last.price)+' تومان'
      +(points.length>=2?'، نسبت به اولین جستجو '+faNum(Math.abs(last.price-first.price))+' تومان '+(last.price<=first.price?'ارزون‌تر':'گرون‌تر'):'، واسه دیدن روند بعدا دوباره جستجو کن');
    item.appendChild(meta);wrap.appendChild(item);
  });
  boxEl.appendChild(wrap);
}

/* ===== جستجو ===== */
async function doSearch(raw){
  const q=String(raw||'').trim().slice(0,120);
  if(!q){input.focus();return;}
  currentQuery=q;clearTimeout(debounceTimer);closeSuggestions();saveRecent(q);
  const url=new URL(location.href);url.searchParams.set('q',q);history.replaceState(null,'',url);
  const status=$('#status');
  status.hidden=false;
  status.replaceChildren();
  const spinner=document.createElement('div');spinner.className='spinner';spinner.setAttribute('aria-hidden','true');
  const p=document.createElement('p');p.textContent='داریم قیمتای «'+q+'» رو از فروشگاها می‌گیریم...';
  status.append(spinner,p);
  $('#resultsSection').hidden=true;$('#fallback').hidden=true;
  status.scrollIntoView({behavior:'smooth',block:'center'});
  try{
    allItems=API_BASE?await searchViaApi(q):await searchDirect(q);
  }catch(e){allItems=[];}
  const seen=new Set();
  allItems=allItems.filter(it=>{const k=it.source+'|'+norm(it.title)+'|'+it.price;if(seen.has(k))return false;seen.add(k);return true;});
  status.hidden=true;
  if(allItems.length){
    rebuildSourceFilter();
    recordHistory(q,Math.min(...allItems.map(i=>i.price)));
    renderResults();
  }else{
    const fb=$('#fallback');fb.hidden=false;
    $('#fallbackLinks').replaceChildren(...directLinks(q).map(([t,u])=>{
      const a=document.createElement('a');a.textContent=t;a.href=u;a.target='_blank';a.rel='noopener noreferrer nofollow';return a;
    }));
    fb.scrollIntoView({behavior:'smooth',block:'center'});
  }
}
form.addEventListener('submit',e=>{e.preventDefault();doSearch(input.value);});

/* ===== هشدار قیمت و خبرنامه (با تله اسپم) ===== */
const ALERT_KEY='pingyou-alerts';
function renderAlerts(){
  const alerts=store.get(ALERT_KEY,[]);
  $('#alertList').replaceChildren(...alerts.map((a,i)=>{
    const li=document.createElement('li');
    const text=document.createElement('span');
    text.textContent='🔔 '+a.product+'، وقتی به '+faNum(a.price)+' تومان رسید'+(a.contact?' ('+a.contact+')':'');
    const actions=document.createElement('span');
    const mail=document.createElement('a');
    mail.textContent='ارسال با ایمیل';mail.className='text-btn';
    mail.href='mailto:?subject='+encodeURIComponent('هشدار قیمت '+a.product)
      +'&body='+encodeURIComponent('قیمت هدف '+a.product+' در PingYou: '+a.price+' تومان. '+SITE_URL+'?q='+encodeURIComponent(a.product));
    const del=document.createElement('button');del.type='button';del.className='text-btn';del.textContent='حذف';
    del.addEventListener('click',()=>{
      store.set(ALERT_KEY,store.get(ALERT_KEY,[]).filter((_,j)=>j!==i));renderAlerts();
    });
    actions.append(mail,del);li.append(text,actions);return li;
  }));
}
$('#alertForm').addEventListener('submit',e=>{
  e.preventDefault();
  if(e.target.querySelector('[name="website"]')?.value)return; /* تله اسپم */
  const product=$('#alertProduct').value.trim().slice(0,100);
  const price=num($('#alertPrice').value.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
  const contact=$('#alertContact').value.trim().slice(0,80);
  if(!product||!price){toast('نام محصول و قیمت هدف رو درست بنویس');return;}
  store.set(ALERT_KEY,[{product,price,contact,at:Date.now()},...store.get(ALERT_KEY,[])].slice(0,30));
  e.target.reset();renderAlerts();
  toast('هشدار قیمت روی همین دستگاه ثبت شد 🔔');
});
$('#newsletterForm').addEventListener('submit',e=>{
  e.preventDefault();
  if(e.target.querySelector('[name="website"]')?.value)return;
  const email=$('#newsletterEmail').value.trim().slice(0,120);
  if(!email)return;
  store.set('pingyou-newsletter',email);
  e.target.reset();
  toast('ایمیلت روی همین دستگاه ذخیره شد. خبرنامه که راه افتاد خبرت می‌کنیم');
});

/* ===== نصب اپ، سرویس‌ورکر، حریم خصوصی، آمار ===== */
let installPrompt=null;
const installBtns=[$('#installBtn'),$('#installBtnHero')].filter(Boolean);
const isStandalone=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function showInstallBtns(show){installBtns.forEach(b=>{b.hidden=!show;});}
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();installPrompt=e;
  if(!isStandalone)showInstallBtns(true);
});
async function promptInstall(){
  if(!installPrompt)return;
  installPrompt.prompt();
  const choice=await installPrompt.userChoice;
  installPrompt=null;
  if(choice&&choice.outcome==='accepted')showInstallBtns(false);
}
installBtns.forEach(b=>b.addEventListener('click',promptInstall));
window.addEventListener('appinstalled',()=>{installPrompt=null;showInstallBtns(false);const h=$('#iosInstallHint');if(h)h.hidden=true;});
if(isIOS&&!isStandalone){const h=$('#iosInstallHint');if(h)h.hidden=false;}
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
(function privacyNotice(){
  if(store.get('pingyou-privacy-ok',false))return;
  const bar=document.createElement('div');bar.className='compare-tray privacy-bar';
  const text=document.createElement('span');
  text.textContent='علاقه‌مندی و جستجوهات فقط روی همین دستگاه ذخیره میشه.';
  const ok=document.createElement('button');ok.type='button';ok.className='search-btn small';ok.textContent='فهمیدم';
  ok.addEventListener('click',()=>{store.set('pingyou-privacy-ok',true);bar.remove();});
  bar.append(text,ok);document.body.appendChild(bar);
})();
if(ANALYTICS_SRC){
  const s=document.createElement('script');s.defer=true;s.src=ANALYTICS_SRC;document.head.appendChild(s);
}

/* ===== شروع ===== */
renderFavs();renderCompareTray();renderAlerts();renderHistory();
const initial=new URLSearchParams(location.search).get('q');
if(initial){input.value=initial.slice(0,120);doSearch(initial);}
