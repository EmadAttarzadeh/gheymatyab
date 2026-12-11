'use strict';
const $=s=>document.querySelector(s);
const input=$('#q'),form=$('#searchForm'),box=$('#suggestBox'),list=$('#suggestList'),label=$('#suggestLabel');
const faNum=n=>Number(n).toLocaleString('fa-IR');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/\s+/g,' ').trim().toLowerCase();

const DEFAULT_POPULAR=['گوشی سامسونگ A55','آیفون ۱۶ پرو مکس','ایرپاد پرو ۲','لپ تاپ ایسوس','تلویزیون ال جی','ساعت هوشمند شیائومی','پلی استیشن ۵','هدفون سونی'];
const LOCAL_SUGGEST=[...DEFAULT_POPULAR,
 'آیفون ۱۵','آیفون ۱۶','آیفون ۱۳','گوشی شیائومی ردمی نوت ۱۳','گوشی سامسونگ A35','گوشی سامسونگ S24 اولترا',
 'ایرپاد ۳','ایرپاد مکس','هدفون بلوتوثی','اسپیکر بلوتوثی','لپ تاپ لنوو','لپ تاپ مک بوک ایر','مک بوک پرو',
 'تلویزیون سامسونگ','تلویزیون شیائومی','یخچال فریزر','ماشین لباسشویی','کولر گازی','جاروبرقی','قهوه ساز',
 'ساعت هوشمند اپل واچ','دسته بازی','کنسول بازی ایکس باکس','مانیتور گیمینگ','کیبورد مکانیکی','ماوس گیمینگ',
 'هارد اکسترنال','فلش مموری','پاوربانک','شارژر سریع','دوربین عکاسی','پرینتر','تبلت سامسونگ','آیپد',
 'دوچرخه','کفش رانینگ','عطر مردانه','عطر زنانه','کرم ضد آفتاب','ریش تراش','سشوار','اتوی مو'];
let popular=[...DEFAULT_POPULAR];

/* settings from CMS, fallback defaults */
fetch('content/settings.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(s=>{
  if(!s)return;
  if(s.tagline){const lead=document.querySelector('.lead');if(lead)lead.textContent=s.tagline;}
  if(s.announcement){const a=$('#announcement');a.textContent=s.announcement;a.hidden=false;}
  const listPop=Array.isArray(s.popular_searches)?s.popular_searches.map(x=>typeof x==='string'?x:(x&&x.term)).filter(Boolean):[];
  if(listPop.length)popular=listPop.slice(0,12);
  renderPopular();
}).catch(()=>{});

/* theme */
$('#themeBtn').addEventListener('click',()=>{
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=next;
  try{localStorage.setItem('gheymatyab-theme',next);}catch(e){}
});

/* toast, share, copy */
let toastTimer;
function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2600);}
async function shareSite(){
  const data={title:'قیمت‌یاب',text:'ارزان‌ترین قیمت محصول را در قیمت‌یاب پیدا کن',url:'https://gheymatyab.cv/'};
  try{if(navigator.share){await navigator.share(data);return;}}catch(e){if(e.name==='AbortError')return;}
  copyLink();
}
async function copyLink(){
  try{await navigator.clipboard.writeText('https://gheymatyab.cv/');toast('لینک سایت کپی شد');}
  catch(e){toast('کپی نشد، آدرس سایت gheymatyab.cv است');}
}
$('#shareBtn').addEventListener('click',shareSite);
$('#copyBtn').addEventListener('click',copyLink);

/* recent searches */
const RECENT_KEY='gheymatyab-recent';
function getRecent(){try{return JSON.parse(localStorage.getItem(RECENT_KEY))||[];}catch(e){return[];}}
function saveRecent(q){
  const items=[q,...getRecent().filter(x=>norm(x)!==norm(q))].slice(0,8);
  try{localStorage.setItem(RECENT_KEY,JSON.stringify(items));}catch(e){}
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
document.querySelectorAll('.cat').forEach(c=>c.addEventListener('click',()=>{input.value=c.dataset.q;doSearch(c.dataset.q);}));

/* autocomplete */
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
    const cb='__gheymatyabSuggest'+(++suggestSeq)+'_'+Date.now();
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
  if(!q){renderSuggestions(popular.slice(0,8),'','پیشنهادهای محبوب');return;}
  renderSuggestions(localSuggestions(q),q,'پیشنهادهای محبوب');
  const seq=++suggestSeq;
  try{
    const live=await googleSuggest(q);
    if(seq!==suggestSeq||norm(input.value)!==norm(q))return;
    if(live.length)renderSuggestions(live,q,'پرجستجوترین جستجوهای کاربران در گوگل');
  }catch(e){/* local suggestions stay, honestly labelled */}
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

/* price sources */
const ACCESSORY=['قاب','کاور','گلس','محافظ صفحه','محافظ لنز','بند ساعت','کیف گوشی','برچسب','استیکر'];
const USED=['کارکرده','دست دوم','دست‌دوم','استوک'];
function num(v){const n=Number(String(v??'').replace(/[^0-9.]/g,''));return Number.isFinite(n)&&n>0?n:null;}
function pick(obj,keys){for(const k of keys){if(obj&&obj[k]!=null&&obj[k]!=='')return obj[k];}return null;}

async function fetchJSON(url,ms=9000){
  const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),ms);
  try{
    const r=await fetch(url,{signal:ctrl.signal,headers:{Accept:'application/json'}});
    if(!r.ok)throw new Error('http '+r.status);
    return await r.json();
  }finally{clearTimeout(t);}
}
function torobItems(data){
  const arr=data?.results||data?.data?.results||data?.products||[];
  if(!Array.isArray(arr))return[];
  return arr.map(it=>{
    const price=num(pick(it,['price','min_price','price_min','selling_price']));
    const title=[it.name1,it.name2].filter(Boolean).join(' ')||pick(it,['name','title','title_fa']);
    const url=pick(it,['web_client_absolute_url','absolute_url','url','link']);
    return title&&price?{
      title:String(title),price,source:'torob',sourceName:'ترب',
      shop:pick(it,['shop_name','shopName','seller_name'])||'فروشگاه‌های ترب',
      city:pick(it,['city','shop_city'])||'',
      image:pick(it,['image_url','image','img_url'])||'',
      url:url?(String(url).startsWith('http')?String(url):'https://torob.com'+url):'https://torob.com/search/?query='+encodeURIComponent(title)
    }:null;
  }).filter(Boolean);
}
function digikalaItems(data){
  const arr=data?.data?.products||data?.products||data?.data?.items||[];
  if(!Array.isArray(arr))return[];
  return arr.map(it=>{
    const variant=it.default_variant||{};
    let price=num(variant.price?.selling_price??pick(it,['price','selling_price','min_price']));
    if(price&&price>5000000)price=Math.round(price/10); /* Digikala API prices are in Rial */
    const title=pick(it,['title_fa','title','name']);
    const uri=it.url?.uri||pick(it,['url','link']);
    return title&&price?{
      title:String(title),price,source:'digikala',sourceName:'دیجی‌کالا',
      shop:variant.seller?.title||'دیجی‌کالا',city:'',
      image:it.images?.main?.url?.[0]||pick(it,['image','image_url'])||'',
      url:uri?(String(uri).startsWith('http')?String(uri):'https://www.digikala.com'+uri):'https://www.digikala.com/search/?q='+encodeURIComponent(title)
    }:null;
  }).filter(Boolean);
}
async function searchTorob(q){
  const urls=[
    'https://api.torob.com/v4/base-product/search/?q='+encodeURIComponent(q)+'&page=0&size=24&source=next_desktop',
    'https://api.torob.com/v4/base-product/search/?q='+encodeURIComponent(q)+'&page=0&size=24'
  ];
  let lastErr;
  for(const u of urls){try{return torobItems(await fetchJSON(u));}catch(e){lastErr=e;}}
  throw lastErr;
}
async function searchDigikala(q){
  const data=await fetchJSON('https://api.digikala.com/v1/search/?q='+encodeURIComponent(q));
  return digikalaItems(data);
}

/* results */
let allItems=[],currentQuery='',sortAsc=true;
function directLinks(q){
  const e=encodeURIComponent(q);
  return [
    ['جستجو در ترب','https://torob.com/search/?query='+e],
    ['جستجو در دیجی‌کالا','https://www.digikala.com/search/?q='+e],
    ['جستجو در ایمالز','https://emalls.ir/search?q='+e],
    ['جستجو در گوگل شاپینگ','https://www.google.com/search?tbm=shop&q='+e]
  ];
}
function visibleItems(){
  const src=$('#sourceFilter').value;
  const hideAcc=$('#hideAccessories').checked&&!ACCESSORY.some(a=>norm(currentQuery).includes(norm(a)));
  const newOnly=$('#newOnly').checked;
  let items=allItems.filter(it=>
    (src==='all'||it.source===src)&&
    (!hideAcc||!ACCESSORY.some(a=>norm(it.title).includes(norm(a))))&&
    (!newOnly||!USED.some(u=>norm(it.title).includes(norm(u))))
  );
  items.sort((a,b)=>sortAsc?a.price-b.price:b.price-a.price);
  return items;
}
function renderResults(){
  const items=visibleItems();
  const section=$('#resultsSection');
  section.hidden=false;
  $('#resultsTitle').textContent='قیمت‌های «'+currentQuery+'»';
  const sources=[...new Set(allItems.map(i=>i.sourceName))].join(' و ');
  $('#resultsMeta').textContent=faNum(items.length)+' نتیجه از '+sources+'، مرتب‌شده از '+(sortAsc?'ارزان‌ترین':'گران‌ترین');
  const prices=items.map(i=>i.price).sort((a,b)=>a-b);
  if(prices.length){
    const median=prices[Math.floor(prices.length/2)];
    $('#summary').innerHTML=
      '<div class="sum-card best"><small>ارزان‌ترین</small><b>'+faNum(prices[0])+' تومان</b></div>'+
      '<div class="sum-card"><small>قیمت میانی</small><b>'+faNum(median)+' تومان</b></div>'+
      '<div class="sum-card"><small>گران‌ترین</small><b>'+faNum(prices[prices.length-1])+' تومان</b></div>'+
      '<div class="sum-card"><small>تعداد نتیجه</small><b>'+faNum(prices.length)+'</b></div>';
  }else{$('#summary').innerHTML='';}
  const cheapest=prices.length?prices[0]:null;
  $('#cards').replaceChildren(...items.map(it=>{
    const card=document.createElement('article');
    card.className='card'+(sortAsc&&it.price===cheapest?' cheapest':'');
    card.innerHTML=
      (sortAsc&&it.price===cheapest?'<span class="badge">ارزان‌ترین قیمت</span>':'')+
      (it.image?'<img loading="lazy" alt="" src="'+esc(it.image)+'" onerror="this.remove()">':'')+
      '<h3>'+esc(it.title)+'</h3>'+
      '<div class="meta"><span>منبع: '+esc(it.sourceName)+'</span><span>فروشنده: '+esc(it.shop)+'</span>'+
      (it.city?'<span>شهر: '+esc(it.city)+'</span>':'')+'</div>'+
      '<div class="price">'+faNum(it.price)+' <small>تومان</small></div>'+
      '<a class="buy" href="'+esc(it.url)+'" target="_blank" rel="noopener nofollow">مشاهده و خرید</a>';
    return card;
  }));
  $('#emptyFiltered').hidden=items.length>0;
}
['sourceFilter','hideAccessories','newOnly'].forEach(id=>$('#'+id).addEventListener('change',renderResults));
$('#sortBtn').addEventListener('click',()=>{
  sortAsc=!sortAsc;
  $('#sortBtn').textContent=sortAsc?'ارزان‌ترین اول ↓':'گران‌ترین اول ↑';
  $('#sortBtn').setAttribute('aria-pressed',String(!sortAsc));
  renderResults();
});

async function doSearch(raw){
  const q=String(raw||'').trim();
  if(!q){input.focus();return;}
  currentQuery=q;clearTimeout(debounceTimer);closeSuggestions();saveRecent(q);
  const url=new URL(location.href);url.searchParams.set('q',q);history.replaceState(null,'',url);
  const status=$('#status');
  status.hidden=false;
  status.innerHTML='<div class="spinner" aria-hidden="true"></div><p>داریم قیمت‌های «'+esc(q)+'» را از فروشگاه‌ها می‌گیریم...</p>';
  $('#resultsSection').hidden=true;$('#fallback').hidden=true;
  status.scrollIntoView({behavior:'smooth',block:'center'});
  const settled=await Promise.allSettled([searchTorob(q),searchDigikala(q)]);
  allItems=settled.flatMap(r=>r.status==='fulfilled'?r.value:[]);
  /* de-duplicate same title+price+source */
  const seen=new Set();
  allItems=allItems.filter(it=>{const k=it.source+'|'+norm(it.title)+'|'+it.price;if(seen.has(k))return false;seen.add(k);return true;});
  status.hidden=true;
  if(allItems.length){
    renderResults();
    $('#resultsSection').scrollIntoView({behavior:'smooth',block:'start'});
  }else{
    const fb=$('#fallback');fb.hidden=false;
    $('#fallbackLinks').replaceChildren(...directLinks(q).map(([t,u])=>{
      const a=document.createElement('a');a.textContent=t;a.href=u;a.target='_blank';a.rel='noopener nofollow';return a;
    }));
    fb.scrollIntoView({behavior:'smooth',block:'center'});
  }
}
form.addEventListener('submit',e=>{e.preventDefault();doSearch(input.value);});

/* initial query from URL */
const initial=new URLSearchParams(location.search).get('q');
if(initial){input.value=initial;doSearch(initial);}
