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
const DEFAULT_CATEGORIES=[
 {title:'موبایل',subtitle:'گوشی و تبلت',icon:'📱',query:'گوشی موبایل'},
 {title:'لپ‌تاپ',subtitle:'کامپیوتر و لوازم',icon:'💻',query:'لپ تاپ'},
 {title:'هدفون',subtitle:'ایرپاد و هدست',icon:'🎧',query:'ایرپاد'},
 {title:'تلویزیون',subtitle:'صوتی و تصویری',icon:'📺',query:'تلویزیون'},
 {title:'ساعت هوشمند',subtitle:'گجت پوشیدنی',icon:'⌚',query:'ساعت هوشمند'},
 {title:'بازی',subtitle:'کنسول و دسته',icon:'🎮',query:'کنسول بازی'},
 {title:'خانه و آشپزخانه',subtitle:'لوازم خانگی',icon:'🏠',query:'یخچال فریزر'},
 {title:'زیبایی',subtitle:'مراقبت شخصی',icon:'✨',query:'ریش تراش'}];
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

function renderCategories(cats){
  $('#categoryGrid').replaceChildren(...cats.slice(0,12).map(c=>{
    const b=document.createElement('button');b.type='button';b.className='cat';
    const ic=document.createElement('span');ic.className='ic';ic.setAttribute('aria-hidden','true');ic.textContent=c.icon||'🛒';
    const t=document.createElement('b');t.textContent=c.title||'';
    const s=document.createElement('small');s.textContent=c.subtitle||'';
    b.append(ic,t,s);
    b.addEventListener('click',()=>{input.value=c.query||c.title;doSearch(c.query||c.title);});
    return b;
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
const ACCESSORY=['قاب','کاور','گلس','محافظ','بند ساعت','کیف','برچسب','استیکر','باتری گوشی','تاچ و ال سی دی','شارژر','کابل شارژ','هندزفری سیمی'];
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
  if(!url){const sp=document.createElement('span');sp.className='buy buy-disabled';sp.textContent='لینک خرید نداره';sp.setAttribute('aria-disabled','true');return sp;}
  const a=document.createElement('a');a.className='buy';a.textContent='مشاهده و خرید';
  a.href=url;a.target='_blank';a.rel='noopener noreferrer nofollow';return a;
}
function cleanItem(it,source,sourceName){
  if(!it||!it.title||!num(it.price))return null;
  let shop=String(it.shop||'فروشگاه تاییدشده').slice(0,80);
  if(HIDDEN_NAMES.some(n=>shop.includes(n)))shop='فروشگاه تاییدشده';
  let title=String(it.title).slice(0,220);
  HIDDEN_NAMES.forEach(n=>{title=title.split(n).join('فروشگاه');});
  return{
    title,price:Math.round(num(it.price)),
    source,sourceName,
    shop,
    city:String(it.city||'').slice(0,40),
    image:safeUrl(it.image||''),
    url:exactProductUrl(it.url||'')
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
const HIDDEN_NAMES=['ترب','دیجی‌کالا','دیجی کالا','ایمالز','باسلام','گوگل','بینگ','اسنپ شاپ','اسنپ‌شاپ'];
function htmlItems(data,source,sourceName){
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
const getFavs=()=>store.get(FAV_KEY,[]);
const getCompare=()=>store.get(COMPARE_KEY,[]);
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
  const hideAcc=$('#hideAccessories').checked&&!ACCESSORY.some(a=>norm(currentQuery).includes(norm(a)));
  const newOnly=$('#newOnly').checked;
  const items=allItems.filter(it=>
    (src==='all'||it.source===src)&&
    (!hideAcc||!ACCESSORY.some(a=>norm(it.title).includes(norm(a))))&&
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
