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
const safeUrl=u=>{if(!u||!String(u).trim())return '';try{const x=new URL(String(u),location.href);return ['http:','https:'].includes(x.protocol)?x.href:'';}catch(e){return '';}};
const store={
  get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d;}catch(e){return d;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
};

const DEFAULT_POPULAR=['گوشی سامسونگ A55','آیفون ۱۶ پرو مکس','ایرپاد پرو ۲','لپ تاپ ایسوس','تلویزیون ال جی','ساعت هوشمند شیائومی','پلی استیشن ۵','هدفون سونی'];
const LOCAL_SUGGEST=[...DEFAULT_POPULAR,
 'آیفون ۱۵','آیفون ۱۶','آیفون ۱۳','گوشی شیائومی ردمی نوت ۱۳','گوشی سامسونگ A35','گوشی سامسونگ S24 اولترا',
 'ایرپاد ۳','ایرپاد مکس','هدفون Bluetooth','اسپیکر Bluetooth','لپ تاپ لنوو','لپ تاپ مک بوک ایر','مک بوک پرو',
 'تلویزیون سامسونگ','تلویزیون شیائومی','یخچال فریزر','ماشین لباسشویی','کولر گازی','جاروبرقی','قهوه ساز',
 'ساعت هوشمند اپل واچ','دسته بازی','کنسول بازی ایکس باکس','مانیتور گیمینگ','کیبورد مکانیکی','ماوس گیمینگ',
 'هارد اکسترنال','فلش مموری','پاوربانک','شارژر سریع','دوربین عکاسی','پرینتر','تبلت سامسونگ','آیپد',
 'دوچرخه','کفش رانینگ','عطر مردانه','عطر زنانه','کرم ضد آفتاب','ریش تراش','سشوار','اتوی مو'];
const EN_SUGGEST=['samsung galaxy a55','samsung galaxy a35','samsung galaxy s24 ultra','samsung galaxy s25 ultra','samsung tv','samsung watch','samsung tablet','iphone 16 pro max','iphone 16','iphone 15','iphone 13','ipad pro','ipad air','airpods pro 2','airpods max','apple watch','macbook air','macbook pro','xiaomi redmi note 13','xiaomi poco x7','poco x7 pro','poco f6','redmi note 14','laptop asus','laptop lenovo','laptop hp','laptop dell','laptop gaming','lenovo legion','asus rog','asus vivobook','hp pavilion','dell monitor','lg tv','lg oled tv','sony tv','sony headphones','playstation 5','ps5 controller','xbox series x','nintendo switch','smart watch','smart tv','wireless headphones','bluetooth speaker','gaming monitor','mechanical keyboard','gaming mouse','power bank','fast charger','external hard drive','flash memory','camera canon','camera sony','printer hp','tablet samsung','monitor dell','monitor samsung','refrigerator samsung','washing machine lg','air conditioner','vacuum cleaner','coffee maker','electric kettle','hair dryer','electric shaver','perfume men','perfume women','running shoes','nike shoes','adidas shoes','backpack','sunglasses','smartphone samsung','smartphone xiaomi','honor phone','huawei phone','nokia phone','realme phone','oneplus phone','google pixel','pixel 9 pro','galaxy buds','galaxy watch','redmi watch','mi band','dji drone','gopro camera','logitech mouse','razer keyboard','steelseries headset','jbl speaker','bose headphones','beats headphones','marshall speaker','philips air fryer','nespresso coffee','dyson vacuum','bosch washing machine','snowa tv','tcl tv','hisense tv','xiaomi tv','apple tv','chromecast','router tp-link','modem','ssd samsung','graphics card','rtx 4060','rtx 4070','cpu intel','ryzen 7','motherboard asus','ram ddr5'];
LOCAL_SUGGEST.push(...EN_SUGGEST);
/* واژه‌نامه کامل انگلیسی: همه برندها و دسته‌ها، نه فقط چند مدل */
const EN_BRANDS=['samsung','apple','xiaomi','sony','lg','hp','asus','lenovo','dell','acer','msi','huawei','honor','nokia','realme','oneplus','google','microsoft','logitech','razer','jbl','bose','beats','marshall','philips','bosch','siemens','dyson','nespresso','delonghi','tefal','moulinex','kenwood','braun','panasonic','toshiba','sharp','tcl','hisense','snowa','daewoo','electrolux','whirlpool','beko','vestel','canon','nikon','fujifilm','gopro','dji','insta360','nike','adidas','puma','reebok','new balance','asics','skechers','converse','vans','zara','h&m','levis','casio','citizen','seiko','fossil','garmin','fitbit','amazfit','anker','baseus','ugreen','tp-link','d-link','netgear','intel','amd','nvidia','kingston','sandisk','western digital','seagate','crucial','corsair','steelseries','hyperx','cherry','keychron','ikea','muji','lego','barbie','hot wheels','playstation','xbox','nintendo','ea','ubisoft','chanel','dior','gucci','versace','armani','hugo boss','calvin klein','lacoste','ralph lauren','tommy hilfiger','nivea','loreal','garnier','cerave','la roche posay','the ordinary','mac cosmetics','maybelline','revlon','oral-b','colgate','gillette','philips avent','chicco','pampers','huggies','michelin','bridgestone','continental','hankook','castrol','mobil','shell','bosch tools','makita','dewalt','stanley','black decker','einhell','karcher','honda','yamaha','suzuki','kawasaki','bmw','mercedes','audi','toyota','hyundai','kia','peugeot','renault','fiat','volkswagen','ford','chevrolet','jeep','land rover','porsche','ferrari','lamborghini','maserati','bentley','rolls royce','tesla','byd','geely','chery','mg','haval','jac','fownix','lamari','kerman motor','iran khodro','saipa'];
const EN_CATS=['phone','smartphone','mobile','iphone','tablet','laptop','notebook','computer','pc','monitor','tv','television','oled tv','qled tv','smart tv','headphones','earbuds','airpods','speaker','soundbar','camera','lens','drone','watch','smart watch','smartwatch','fitness band','console','game console','controller','keyboard','mouse','gaming chair','chair','office chair','desk','sofa','couch','bed','mattress','table','dining table','wardrobe','bookshelf','lamp','light','fridge','refrigerator','freezer','washing machine','washer','dryer','dishwasher','oven','microwave','air conditioner','heater','fan','vacuum cleaner','robot vacuum','coffee maker','espresso machine','kettle','toaster','blender','juicer','food processor','air fryer','rice cooker','iron','hair dryer','hair straightener','shaver','trimmer','toothbrush','perfume','cologne','fragrance','makeup','lipstick','foundation','sunscreen','shampoo','skincare','serum','cream','shoes','sneakers','running shoes','boots','sandals','t-shirt','shirt','jeans','pants','dress','jacket','coat','hoodie','backpack','bag','handbag','wallet','sunglasses','glasses','hat','cap','bicycle','bike','motorcycle','car','tire','battery','charger','power bank','cable','adapter','hard drive','ssd','flash drive','memory card','ram','graphics card','cpu','motherboard','printer','scanner','router','modem','projector','toy','lego set','doll','puzzle','baby stroller','baby clothes','diaper','book','novel','notebook paper','pen','pencil','guitar','piano','violin','drum','microphone','treadmill','dumbbell','yoga mat','tent','suitcase','luggage','jewelry','ring','necklace','bracelet','gold','silver','diamond','plant','flower','pet food','dog food','cat food','aquarium','drill','saw','tool','wrench','hammer','screwdriver','generator','pump','paint','faucet','shower','toilet','sink','mirror','carpet','rug','curtain','pillow','blanket','towel','kitchenware','cookware','pot','pan','knife set','dinnerware','glassware','water bottle','thermos','umbrella','stroller','wheelchair','blood pressure monitor','thermometer','massager','scale','air purifier','humidifier','dehumidifier','water heater','boiler','radiator','door lock','security camera','smart lock','smart bulb','vr headset','headset','webcam','microphone stand','tripod','gimbal','action camera','ebook reader','kindle','calculator','clock','alarm clock','calendar','wallet leather','belt','scarf','gloves','socks','underwear','swimsuit','sportswear','tracksuit','formal shoes','heels','flat shoes','kids shoes','school bag','lunch box','water flask','coffee beans','tea','honey','chocolate','nuts','saffron','olive oil','rice','pasta','snack','protein powder','vitamin','supplement'];
const EN_MODS=['gaming','office','leather','men','women','kids','wireless','bluetooth','smart','electric','portable','waterproof','original','new','2026','2025','pro','max','ultra','plus','mini','lite','air','baby','best','cheap'];
function enGenerated(q){
  const nq=norm(q),out=[];
  if(!/^[a-z0-9][a-z0-9 &.-]*$/.test(nq))return out;
  const last=nq.split(' ').pop(),head=nq.slice(0,nq.length-last.length).trim();
  for(const b of EN_BRANDS)if(b.startsWith(nq)){out.push(b);for(const c of ['phone','tv','laptop','headphones','watch','shoes','perfume','chair','fridge','washing machine','camera','speaker','tablet','console','bag','sunglasses'])out.push(b+' '+c);}
  for(const c of EN_CATS)if(c.startsWith(nq)){out.push(c);for(const m of EN_MODS)out.push(c+' '+m);for(const b of EN_BRANDS)out.push(c+' '+b);}
  if(head){for(const b of EN_BRANDS)if(b.startsWith(last))out.push(head+' '+b);for(const c of EN_CATS)if(c.startsWith(last))out.push(head+' '+c);for(const m of EN_MODS)if(m.startsWith(last))out.push(head+' '+m);}
  for(const b of EN_BRANDS)for(const c of EN_CATS)if((b+' '+c).startsWith(nq)||(c+' '+b).startsWith(nq))out.push((b+' '+c).startsWith(nq)?b+' '+c:c+' '+b);
  if(EN_BRANDS.includes(nq)||EN_CATS.includes(nq)||nq.includes(' '))for(const m of [...EN_MODS,'55 inch','65 inch','43 inch','32 inch','128gb','256gb','512gb','1tb','16gb ram','32gb ram'])out.push(nq+' '+m);
  return [...new Set(out)];
}

let popular=[...DEFAULT_POPULAR];

/* ===== داده‌های پیش‌فرض بخش‌ها (اگه فایل محتوا نیاید) ===== */
const DEFAULT_CATEGORIES=[{"title": "موبایل", "subtitle": "گوشی و هر چی دور و برشه", "icon": "mobile", "color": "#0b6e4f", "query": "گوشی موبایل", "subs": [{"title": "گوشی موبایل", "query": "گوشی موبایل"}, {"title": "آیفون", "query": "آیفون"}, {"title": "گوشی سامسونگ", "query": "گوشی سامسونگ"}, {"title": "گوشی شیائومی", "query": "گوشی شیائومی"}, {"title": "قاب و کاور گوشی", "query": "قاب و کاور گوشی"}, {"title": "شارژر گوشی", "query": "شارژر گوشی"}, {"title": "کابل شارژ", "query": "کابل شارژ"}, {"title": "هندزفری", "query": "هندزفری"}, {"title": "ایرپاد", "query": "ایرپاد"}, {"title": "ساعت هوشمند", "query": "ساعت هوشمند"}, {"title": "تبلت", "query": "تبلت"}, {"title": "پاوربانک", "query": "پاوربانک"}, {"title": "محافظ صفحه گوشی", "query": "محافظ صفحه گوشی"}], "rank": 1, "badge": "پربازدیدترین"}, {"title": "لپ‌تاپ و کامپیوتر", "subtitle": "لپ‌تاپ، قطعه و لوازمش", "icon": "laptop", "color": "#2563eb", "query": "لپ تاپ", "subs": [{"title": "لپ تاپ", "query": "لپ تاپ"}, {"title": "لپ تاپ گیمینگ", "query": "لپ تاپ گیمینگ"}, {"title": "مک بوک", "query": "مک بوک"}, {"title": "کامپیوتر", "query": "کامپیوتر"}, {"title": "مانیتور", "query": "مانیتور"}, {"title": "کیبورد", "query": "کیبورد"}, {"title": "ماوس", "query": "ماوس"}, {"title": "هارد اکسترنال", "query": "هارد اکسترنال"}, {"title": "فلش مموری", "query": "فلش مموری"}, {"title": "کارت گرافیک", "query": "کارت گرافیک"}, {"title": "RAM کامپیوتر", "query": "RAM کامپیوتر"}, {"title": "پرینتر", "query": "پرینتر"}, {"title": "مودم", "query": "مودم"}, {"title": "هدفون گیمینگ", "query": "هدفون گیمینگ"}], "rank": 2, "badge": "پرجستجو"}, {"title": "صوتی و تصویری", "subtitle": "تلویزیون، صدا و سینما", "icon": "tv", "color": "#7c3aed", "query": "تلویزیون", "subs": [{"title": "تلویزیون", "query": "تلویزیون"}, {"title": "تلویزیون ال جی", "query": "تلویزیون ال جی"}, {"title": "تلویزیون سامسونگ", "query": "تلویزیون سامسونگ"}, {"title": "ساندبار", "query": "ساندبار"}, {"title": "اسپیکر Bluetooth", "query": "اسپیکر Bluetooth"}, {"title": "هدفون", "query": "هدفون"}, {"title": "ایرپاد", "query": "ایرپاد"}, {"title": "دوربین عکاسی", "query": "دوربین عکاسی"}, {"title": "پروژکتور", "query": "پروژکتور"}, {"title": "کنسول بازی", "query": "کنسول بازی"}, {"title": "پلی استیشن ۵", "query": "پلی استیشن ۵"}, {"title": "دسته بازی", "query": "دسته بازی"}], "rank": 3, "badge": "پرجستجو"}, {"title": "لوازم خانگی", "subtitle": "بزرگ و کوچیک خونه", "icon": "home", "color": "#0891b2", "query": "یخچال فریزر", "subs": [{"title": "یخچال فریزر", "query": "یخچال فریزر"}, {"title": "ماشین لباسشویی", "query": "ماشین لباسشویی"}, {"title": "ماشین ظرفشویی", "query": "ماشین ظرفشویی"}, {"title": "کولر گازی", "query": "کولر گازی"}, {"title": "جاروبرقی", "query": "جاروبرقی"}, {"title": "جارو شارژی", "query": "جارو شارژی"}, {"title": "بخاری", "query": "بخاری"}, {"title": "پنکه", "query": "پنکه"}, {"title": "تصفیه هوا", "query": "تصفیه هوا"}, {"title": "اتو بخار", "query": "اتو بخار"}, {"title": "چرخ خیاطی", "query": "چرخ خیاطی"}], "rank": 4}, {"title": "زیبایی و سلامت", "subtitle": "مراقبت پوست، مو و بدن", "icon": "beauty", "color": "#db2777", "query": "ریش تراش", "subs": [{"title": "ریش تراش", "query": "ریش تراش"}, {"title": "سشوار", "query": "سشوار"}, {"title": "اتوی مو", "query": "اتوی مو"}, {"title": "ماشین اصلاح", "query": "ماشین اصلاح"}, {"title": "کرم ضد آفتاب", "query": "کرم ضد آفتاب"}, {"title": "عطر مردانه", "query": "عطر مردانه"}, {"title": "عطر زنانه", "query": "عطر زنانه"}, {"title": "لوازم آرایشی", "query": "لوازم آرایشی"}, {"title": "کرم مرطوب کننده", "query": "کرم مرطوب کننده"}, {"title": "مسواک برقی", "query": "مسواک برقی"}, {"title": "ترازو", "query": "ترازو"}, {"title": "ماساژور", "query": "ماساژور"}], "rank": 5}, {"title": "پوشاک", "subtitle": "لباس، کفش و اکسسوری", "icon": "shirt", "color": "#9333ea", "query": "کفش رانینگ", "subs": [{"title": "کفش رانینگ", "query": "کفش رانینگ"}, {"title": "کتونی", "query": "کتونی"}, {"title": "تیشرت", "query": "تیشرت"}, {"title": "شلوار جین", "query": "شلوار جین"}, {"title": "مانتو", "query": "مانتو"}, {"title": "پیراهن مردانه", "query": "پیراهن مردانه"}, {"title": "کیف زنانه", "query": "کیف زنانه"}, {"title": "کوله پشتی", "query": "کوله پشتی"}, {"title": "عینک آفتابی", "query": "عینک آفتابی"}, {"title": "ساعت مچی", "query": "ساعت مچی"}, {"title": "کمربند", "query": "کمربند"}, {"title": "لباس ورزشی", "query": "لباس ورزشی"}], "rank": 6}, {"title": "ساعت هوشمند و گجت", "subtitle": "ساعت، ایرپاد و گجتای باحال", "icon": "watch", "color": "#0d9488", "query": "ساعت هوشمند", "subs": [{"title": "ساعت هوشمند", "query": "ساعت هوشمند"}, {"title": "اپل واچ", "query": "اپل واچ"}, {"title": "ساعت هوشمند شیائومی", "query": "ساعت هوشمند شیائومی"}, {"title": "ساعت هوشمند سامسونگ", "query": "ساعت هوشمند سامسونگ"}, {"title": "مچ بند هوشمند", "query": "مچ بند هوشمند"}, {"title": "ایرپاد", "query": "ایرپاد"}, {"title": "هندزفری Bluetooth", "query": "هندزفری Bluetooth"}, {"title": "هدفون بی سیم", "query": "هدفون بی سیم"}, {"title": "پاوربانک", "query": "پاوربانک"}, {"title": "اسپیکر Bluetooth", "query": "اسپیکر Bluetooth"}, {"title": "ردیاب هوشمند", "query": "ردیاب هوشمند"}, {"title": "عینک هوشمند", "query": "عینک هوشمند"}], "rank": 7}, {"title": "کنسول و بازی", "subtitle": "کنسول، دسته و لوازم گیمینگ", "icon": "gamepad", "color": "#4f46e5", "query": "کنسول بازی", "subs": [{"title": "کنسول بازی", "query": "کنسول بازی"}, {"title": "پلی استیشن ۵", "query": "پلی استیشن ۵"}, {"title": "ایکس باکس", "query": "ایکس باکس"}, {"title": "دسته بازی", "query": "دسته بازی"}, {"title": "بازی پلی استیشن ۵", "query": "بازی پلی استیشن ۵"}, {"title": "صندلی گیمینگ", "query": "صندلی گیمینگ"}, {"title": "کیبورد گیمینگ", "query": "کیبورد گیمینگ"}, {"title": "ماوس گیمینگ", "query": "ماوس گیمینگ"}, {"title": "هدفون گیمینگ", "query": "هدفون گیمینگ"}, {"title": "مانیتور گیمینگ", "query": "مانیتور گیمینگ"}, {"title": "فرمان بازی", "query": "فرمان بازی"}, {"title": "عینک واقعیت مجازی", "query": "عینک واقعیت مجازی"}], "rank": 8}, {"title": "آشپزخانه", "subtitle": "پخت و پز و دم و دستگاه", "icon": "kitchen", "color": "#ea580c", "query": "قهوه ساز", "subs": [{"title": "قهوه ساز", "query": "قهوه ساز"}, {"title": "اسپرسو ساز", "query": "اسپرسو ساز"}, {"title": "سرخ کن بدون روغن", "query": "سرخ کن بدون روغن"}, {"title": "مایکروویو", "query": "مایکروویو"}, {"title": "غذاساز", "query": "غذاساز"}, {"title": "مخلوط کن", "query": "مخلوط کن"}, {"title": "آبمیوه گیری", "query": "آبمیوه گیری"}, {"title": "کتری برقی", "query": "کتری برقی"}, {"title": "توستر", "query": "توستر"}, {"title": "پلوپز", "query": "پلوپز"}, {"title": "قابلمه", "query": "قابلمه"}, {"title": "سرویس چاقو", "query": "سرویس چاقو"}, {"title": "ظروف آشپزخانه", "query": "ظروف آشپزخانه"}], "rank": 9}, {"title": "ورزش و سفر", "subtitle": "تمرین، طبیعت و راه", "icon": "sport", "color": "#16a34a", "query": "دوچرخه", "subs": [{"title": "دوچرخه", "query": "دوچرخه"}, {"title": "تردمیل", "query": "تردمیل"}, {"title": "دمبل", "query": "دمبل"}, {"title": "تشک یوگا", "query": "تشک یوگا"}, {"title": "چادر مسافرتی", "query": "چادر مسافرتی"}, {"title": "کوله کوهنوردی", "query": "کوله کوهنوردی"}, {"title": "کفش کوهنوردی", "query": "کفش کوهنوردی"}, {"title": "چمدان", "query": "چمدان"}, {"title": "توپ فوتبال", "query": "توپ فوتبال"}, {"title": "راکت", "query": "راکت"}, {"title": "مکمل ورزشی", "query": "مکمل ورزشی"}, {"title": "لباس ورزشی", "query": "لباس ورزشی"}], "rank": 10}, {"title": "خودرو و ابزار", "subtitle": "ماشین، موتور و کار فنی", "icon": "car", "color": "#475569", "query": "ابزار برقی", "subs": [{"title": "لاستیک خودرو", "query": "لاستیک خودرو"}, {"title": "باتری خودرو", "query": "باتری خودرو"}, {"title": "ضبط خودرو", "query": "ضبط خودرو"}, {"title": "دوربین دنده عقب", "query": "دوربین دنده عقب"}, {"title": "ابزار برقی", "query": "ابزار برقی"}, {"title": "دریل", "query": "دریل"}, {"title": "آچار", "query": "آچار"}, {"title": "کمپرسور هوا", "query": "کمپرسور هوا"}, {"title": "کلاه موتور", "query": "کلاه موتور"}, {"title": "لوازم موتور", "query": "لوازم موتور"}, {"title": "روغن موتور", "query": "روغن موتور"}, {"title": "جارو فندکی", "query": "جارو فندکی"}], "rank": 11}, {"title": "کودک و اسباب‌بازی", "subtitle": "بازی، نوزاد و بچه‌ها", "icon": "toy", "color": "#e11d48", "query": "اسباب بازی", "subs": [{"title": "اسباب بازی", "query": "اسباب بازی"}, {"title": "لگو", "query": "لگو"}, {"title": "عروسک", "query": "عروسک"}, {"title": "ماشین کنترلی", "query": "ماشین کنترلی"}, {"title": "کالسکه", "query": "کالسکه"}, {"title": "صندلی کودک", "query": "صندلی کودک"}, {"title": "پوشک بچه", "query": "پوشک بچه"}, {"title": "شیشه شیر", "query": "شیشه شیر"}, {"title": "لباس بچه", "query": "لباس بچه"}, {"title": "دوچرخه کودک", "query": "دوچرخه کودک"}, {"title": "بازی فکری", "query": "بازی فکری"}, {"title": "پازل", "query": "پازل"}], "rank": 12}, {"title": "کتاب و لوازم تحریر", "subtitle": "کتاب، دفتر و هنر", "icon": "book", "color": "#b45309", "query": "کتاب", "subs": [{"title": "کتاب", "query": "کتاب"}, {"title": "کتاب رمان", "query": "کتاب رمان"}, {"title": "لوازم تحریر", "query": "لوازم تحریر"}, {"title": "دفتر", "query": "دفتر"}, {"title": "خودکار", "query": "خودکار"}, {"title": "مداد رنگی", "query": "مداد رنگی"}, {"title": "کیف مدرسه", "query": "کیف مدرسه"}, {"title": "ماشین حساب", "query": "ماشین حساب"}, {"title": "چاپگر", "query": "چاپگر"}, {"title": "لوازم نقاشی", "query": "لوازم نقاشی"}, {"title": "کتاب کودک", "query": "کتاب کودک"}, {"title": "تقویم", "query": "تقویم"}]}, {"title": "خوراکی و سوپرمارکت", "subtitle": "خوراکی و نیاز روزانه", "icon": "basket", "color": "#65a30d", "query": "قهوه", "subs": [{"title": "قهوه", "query": "قهوه"}, {"title": "چای", "query": "چای"}, {"title": "عسل", "query": "عسل"}, {"title": "روغن زیتون", "query": "روغن زیتون"}, {"title": "شکلات", "query": "شکلات"}, {"title": "آجیل", "query": "آجیل"}, {"title": "برنج", "query": "برنج"}, {"title": "زعفران", "query": "زعفران"}, {"title": "مواد شوینده", "query": "مواد شوینده"}, {"title": "شامپو", "query": "شامپو"}, {"title": "دستمال کاغذی", "query": "دستمال کاغذی"}, {"title": "غذای حیوانات", "query": "غذای حیوانات"}]}, {"title": "حیوانات خانگی", "subtitle": "غذا و لوازم پت خونگی", "icon": "paw", "color": "#a16207", "query": "غذای سگ", "subs": [{"title": "غذای سگ", "query": "غذای سگ"}, {"title": "غذای گربه", "query": "غذای گربه"}, {"title": "خاک گربه", "query": "خاک گربه"}, {"title": "قلاده سگ", "query": "قلاده سگ"}, {"title": "آکواریوم", "query": "آکواریوم"}, {"title": "غذای پرنده", "query": "غذای پرنده"}, {"title": "اسباب بازی حیوانات", "query": "اسباب بازی حیوانات"}, {"title": "باکس حمل حیوانات", "query": "باکس حمل حیوانات"}]}, {"title": "گل و گیاه", "subtitle": "گل، گلدون و باغچه", "icon": "flower", "color": "#15803d", "query": "گل آپارتمانی", "subs": [{"title": "گل آپارتمانی", "query": "گل آپارتمانی"}, {"title": "گلدون", "query": "گلدون"}, {"title": "بذر گل", "query": "بذر گل"}, {"title": "کود گیاه", "query": "کود گیاه"}, {"title": "گل مصنوعی", "query": "گل مصنوعی"}, {"title": "ابزار باغبانی", "query": "ابزار باغبانی"}, {"title": "درختچه", "query": "درختچه"}, {"title": "سمپاش", "query": "سمپاش"}]}, {"title": "طلا و زیورآلات", "subtitle": "طلا، نقره و بدلیجات", "icon": "gem", "color": "#b45309", "query": "گردنبند طلا", "subs": [{"title": "گردنبند طلا", "query": "گردنبند طلا"}, {"title": "انگشتر طلا", "query": "انگشتر طلا"}, {"title": "دستبند طلا", "query": "دستبند طلا"}, {"title": "سکه طلا", "query": "سکه طلا"}, {"title": "نیم ست طلا", "query": "نیم ست طلا"}, {"title": "زیورآلات نقره", "query": "زیورآلات نقره"}, {"title": "ساعت لوکس", "query": "ساعت لوکس"}, {"title": "بدلیجات", "query": "بدلیجات"}]}, {"title": "تجهیزات پزشکی", "subtitle": "سلامت و مراقبت خونه", "icon": "medical", "color": "#dc2626", "query": "فشارسنج", "subs": [{"title": "فشارسنج", "query": "فشارسنج"}, {"title": "دستگاه تست قند خون", "query": "دستگاه تست قند خون"}, {"title": "تب سنج", "query": "تب سنج"}, {"title": "پالس اکسیمتر", "query": "پالس اکسیمتر"}, {"title": "ویلچر", "query": "ویلچر"}, {"title": "عصا", "query": "عصا"}, {"title": "تشک طبی", "query": "تشک طبی"}, {"title": "دستگاه بخور", "query": "دستگاه بخور"}]}, {"title": "ابزار صنعتی", "subtitle": "کارگاه و کار فنی سنگین", "icon": "factory", "color": "#334155", "query": "دستگاه جوش", "subs": [{"title": "دستگاه جوش", "query": "دستگاه جوش"}, {"title": "کمپرسور صنعتی", "query": "کمپرسور صنعتی"}, {"title": "ژنراتور برق", "query": "ژنراتور برق"}, {"title": "پمپ آب", "query": "پمپ آب"}, {"title": "اره برقی", "query": "اره برقی"}, {"title": "سنگ فرز", "query": "سنگ فرز"}, {"title": "ابزار اندازه گیری", "query": "ابزار اندازه گیری"}, {"title": "جک هیدرولیک", "query": "جک هیدرولیک"}]}, {"title": "هنر و صنایع دستی", "subtitle": "نقاشی، بافت و دست‌ساز", "icon": "palette", "color": "#c026d3", "query": "لوازم نقاشی", "subs": [{"title": "لوازم نقاشی", "query": "لوازم نقاشی"}, {"title": "بوم نقاشی", "query": "بوم نقاشی"}, {"title": "رنگ روغن", "query": "رنگ روغن"}, {"title": "کاموا", "query": "کاموا"}, {"title": "چرم دوزی", "query": "چرم دوزی"}, {"title": "سفالگری", "query": "سفالگری"}, {"title": "خوشنویسی", "query": "خوشنویسی"}, {"title": "صنایع دستی", "query": "صنایع دستی"}]}, {"title": "کالای دیجیتال", "subtitle": "گجت و لوازم الکترونیکی", "icon": "chip", "color": "#0369a1", "query": "گجت هوشمند", "subs": [{"title": "گجت هوشمند", "query": "گجت هوشمند"}, {"title": "دوربین مداربسته", "query": "دوربین مداربسته"}, {"title": "هارد اکسترنال", "query": "هارد اکسترنال"}, {"title": "فلش مموری", "query": "فلش مموری"}, {"title": "مودم", "query": "مودم"}, {"title": "پرینتر سه بعدی", "query": "پرینتر سه بعدی"}, {"title": "درون", "query": "درون"}, {"title": "ربات هوشمند", "query": "ربات هوشمند"}]}, {"title": "مبلمان و دکوراسیون", "subtitle": "مبل، نور و چیدمان خونه", "icon": "sofa", "color": "#92400e", "query": "مبل راحتی", "subs": [{"title": "مبل راحتی", "query": "مبل راحتی"}, {"title": "میز ناهارخوری", "query": "میز ناهارخوری"}, {"title": "تخت خواب", "query": "تخت خواب"}, {"title": "کمد لباس", "query": "کمد لباس"}, {"title": "لوستر", "query": "لوستر"}, {"title": "فرش", "query": "فرش"}, {"title": "پرده", "query": "پرده"}, {"title": "آینه دکوراتیو", "query": "آینه دکوراتیو"}]}, {"title": "ساختمان و تاسیسات", "subtitle": "شیرآلات، رنگ و مصالح", "icon": "building", "color": "#57534e", "query": "شیرآلات", "subs": [{"title": "شیرآلات", "query": "شیرآلات"}, {"title": "رنگ ساختمان", "query": "رنگ ساختمان"}, {"title": "کاشی و سرامیک", "query": "کاشی و سرامیک"}, {"title": "درب ضد سرقت", "query": "درب ضد سرقت"}, {"title": "پکیج دیواری", "query": "پکیج دیواری"}, {"title": "رادیاتور", "query": "رادیاتور"}, {"title": "سیم و کابل", "query": "سیم و کابل"}, {"title": "قفل دیجیتال", "query": "قفل دیجیتال"}]}, {"title": "موسیقی و ساز", "subtitle": "ساز، صدا و استودیو", "icon": "music", "color": "#7e22ce", "query": "گیتار", "subs": [{"title": "گیتار", "query": "گیتار"}, {"title": "پیانو دیجیتال", "query": "پیانو دیجیتال"}, {"title": "سنتور", "query": "سنتور"}, {"title": "ویولن", "query": "ویولن"}, {"title": "میکروفن استودیویی", "query": "میکروفن استودیویی"}, {"title": "کارت صدا", "query": "کارت صدا"}, {"title": "هدفون استودیویی", "query": "هدفون استودیویی"}, {"title": "دف", "query": "دف"}]}];
const DEFAULT_DEALS=[
 {title:'آیفون ۱۶ پرو مکس',note:'پرجستجوترین گوشی این روزها، قبل خرید ارزون‌ترین رو ببین',badge:'داغ',query:'آیفون ۱۶ پرو مکس'},
 {title:'گوشی سامسونگ A55',note:'میان‌رده محبوب با اختلاف قیمت زیاد بین فروشگاها',badge:'پیشنهاد ما',query:'گوشی سامسونگ A55'},
 {title:'ایرپاد پرو ۲',note:'قیمتش بین فروشگاها حسابی فرق می‌کنه',badge:'چک کن',query:'ایرپاد پرو ۲'}];
const DEFAULT_FAQ=[
 {question:'قیمتا چقدر تازه‌ان؟',answer:'قیمتا موقع جستجو زنده از فروشگاهای آنلاین گرفته میشن. با این حال ممکنه قیمت یا موجودی تو فروشگاه تغییر کرده باشه، پس قبل پرداخت همون‌جا چک کن.'},
 {question:'اسم فروشگاه رو نشون میدین؟',answer:'آره، اسم فروشنده روی هر کارت و صفحه جزئیات محصول هست. جلوی فروشگاهایی که سایت رسمی دارن یا تایید شدن هم نشان تایید شده میاد تا راحت‌تر تصمیم بگیری.'},
 {question:'خرید از خود PingYou انجام میشه؟',answer:'نه. پینگ‌یو فقط مقایسه می‌کنه. خرید و پرداخت تو خود فروشگاه انجام میشه و مسئولیتی بابت سفارش با فروشگاه هست.'},
 {question:'اگه قیمت زنده برنگشت چه کار کنم؟',answer:'بعضی وقتا فروشگاها درخواست مستقیم مرورگر رو می‌بندن. تو اون حالت قیمت ساختگی نشون نمیدیم و لینک مستقیم همون جستجو تو هر فروشگاه رو میدیم.'},
 {question:'علاقه‌مندی و هشدار قیمت کجا ذخیره میشه؟',answer:'علاقه‌مندیات روی همین دستگاه میمونه. هشدار قیمت با ایمیلت روی سرور PingYou ثبت میشه تا وقتی قیمت به هدفت رسید خبرت کنیم.'}];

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
document.addEventListener('DOMContentLoaded',()=>{});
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
 watch:'<rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9.5 6V3h5v3M9.5 18v3h5v-3M12 9.5V12l2 1.5"/>',
 gamepad:'<path d="M7 8h10a5 5 0 0 1 5 5v1a3 3 0 0 1-5.4 1.8L15 14H9l-1.6 1.8A3 3 0 0 1 2 14v-1a5 5 0 0 1 5-5Z"/><path d="M7.5 10.8v3.4M5.8 12.5h3.4"/><circle cx="16" cy="11" r=".6" fill="currentColor"/><circle cx="18" cy="13" r=".6" fill="currentColor"/>',
 paw:'<circle cx="6" cy="9" r="1.8"/><circle cx="10" cy="5.8" r="1.9"/><circle cx="14.5" cy="5.8" r="1.9"/><circle cx="18.2" cy="9.2" r="1.8"/><path d="M12 11c3 0 5.5 2.4 5.5 5 0 1.9-1.5 3-3.4 3-1.3 0-2.8-.6-4.2 0-1.9.8-3.9-.4-3.9-2.4C6 13.7 8.8 11 12 11Z"/>',
 flower:'<circle cx="12" cy="8" r="2.2"/><path d="M12 3a2.4 2.4 0 0 1 2.4 2.4c0 1-1 2-2.4 2.6-1.4-.6-2.4-1.6-2.4-2.6A2.4 2.4 0 0 1 12 3ZM7.2 5.6a2.4 2.4 0 0 1 3.4 0c.7.7.8 2 .3 3.4-1.4.5-2.7.3-3.4-.4a2.4 2.4 0 0 1-.3-3ZM16.8 5.6a2.4 2.4 0 0 1-.3 3c-.7.7-2 .9-3.4.4-.5-1.4-.4-2.7.3-3.4a2.4 2.4 0 0 1 3.4 0ZM12 12.5V21M12 16c-2.5 0-4.5-1.6-5-4 2.5 0 4.5 1.6 5 4ZM12 18.5c2.5 0 4.5-1.6 5-4-2.5 0-4.5 1.6-5 4Z"/>',
 gem:'<path d="M7 3.5h10L21 9l-9 11.5L3 9Z"/><path d="M3 9h18M12 20.5 8.5 9 12 3.5 15.5 9Z"/>',
 medical:'<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M12 9v7M8.5 12.5h7M9 5V3.5h6V5"/>',
 factory:'<path d="M3 21V10l6 4v-4l6 4V6h6v15Z"/><path d="M7 17.5h.01M12 17.5h.01M17 17.5h.01"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.6-2.2-.3-1 .5-1.8 1.6-1.8H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10Z"/><circle cx="7.5" cy="10.5" r="1.1" fill="currentColor"/><circle cx="12" cy="7.5" r="1.1" fill="currentColor"/><circle cx="16.5" cy="10.5" r="1.1" fill="currentColor"/>',
 chip:'<rect x="7" y="7" width="10" height="10" rx="2"/><rect x="10.5" y="10.5" width="3" height="3" rx="1"/><path d="M9.5 7V3.5M14.5 7V3.5M9.5 20.5V17M14.5 20.5V17M7 9.5H3.5M7 14.5H3.5M20.5 9.5H17M20.5 14.5H17"/>',
 sofa:'<path d="M6 11V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4"/><path d="M4 13a2 2 0 0 1 4 0v1h8v-1a2 2 0 0 1 4 0v4H4Z"/><path d="M6 20v-3M18 20v-3"/>',
 building:'<path d="M5 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17"/><path d="M15 9h3a1 1 0 0 1 1 1v11M3 21h18"/><path d="M8.5 7h.01M11.5 7h.01M8.5 11h.01M11.5 11h.01M8.5 15h.01M11.5 15h.01"/>',
 music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 basket:'<path d="M4 9h16l-1.6 10a2 2 0 0 1-2 1.7H7.6a2 2 0 0 1-2-1.7Z"/><path d="M8 9l3.5-5.5M16 9l-3.5-5.5M9 13v4M12 13v4M15 13v4"/>'};
function catIcon(name){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');
  svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
  svg.innerHTML=CAT_ICONS[name]||CAT_ICONS.basket;
  return svg;
}

function catSubs(c){return Array.isArray(c.subs)?c.subs:[];}
function subBtn(c,sub,cls){
  const title=typeof sub==='string'?sub:(sub&&sub.title)||'';
  const query=typeof sub==='string'?sub:(sub&&sub.query)||title;
  const chip=document.createElement('button');chip.type='button';chip.className=cls||'sub-chip';
  chip.textContent=title;
  chip.addEventListener('click',()=>{closeMega();input.value=query;doSearch(query);});
  return chip;
}
function renderCategories(cats){
  const grid=$('#categoryGrid');
  const featured=cats.filter(c=>c.rank).sort((a,b)=>a.rank-b.rank);
  const middle=(featured.length?featured:cats).slice(0,12);
  grid.replaceChildren(...middle.map((c,i)=>{
    const card=document.createElement('div');card.className='cat-card';
    card.style.setProperty('--cat',c.color||'var(--brand)');
    const head=document.createElement('button');head.type='button';head.className='cat';
    head.setAttribute('aria-expanded','false');head.setAttribute('aria-controls','catSubs'+i);
    const ic=document.createElement('span');ic.className='ic';ic.appendChild(catIcon(c.icon));
    const tx=document.createElement('span');tx.className='cat-text';
    const t=document.createElement('b');t.textContent=c.title||'';
    const s=document.createElement('small');s.textContent=c.subtitle||'';
    tx.append(t,s);
    if(c.badge){const bd=document.createElement('span');bd.className='cat-badge';bd.textContent='🔥 '+c.badge;tx.appendChild(bd);}
    const rank=document.createElement('span');rank.className='cat-rank';rank.textContent=faNum(c.rank||i+1);
    rank.title='رتبه جستجو';
    const arrow=document.createElement('span');arrow.className='cat-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='⌄';
    head.append(ic,tx,rank,arrow);
    const panel=document.createElement('div');panel.className='cat-subs';panel.id='catSubs'+i;panel.hidden=true;
    const all=document.createElement('button');all.type='button';all.className='sub-chip all';
    all.textContent='همه '+(c.title||'');
    all.addEventListener('click',()=>{input.value=c.query||c.title;doSearch(c.query||c.title);});
    panel.appendChild(all);
    catSubs(c).forEach(sub=>{if(sub)panel.appendChild(subBtn(c,sub));});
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
  renderMega(cats);
}
/* ===== مگامنوی همه دسته‌ها بالای سایت ===== */
let megaCats=[];
function megaPanel(c){
  const panel=$('#megaPanel');
  panel.style.setProperty('--cat',c.color||'var(--brand)');
  const head=document.createElement('div');head.className='mega-panel-head';
  const ic=document.createElement('span');ic.className='ic';ic.appendChild(catIcon(c.icon));
  const tx=document.createElement('span');
  const t=document.createElement('b');t.textContent=c.title||'';
  const s=document.createElement('small');s.textContent=c.subtitle||'';
  tx.append(t,s);head.append(ic,tx);
  const grid=document.createElement('div');grid.className='mega-subs';
  const all=document.createElement('button');all.type='button';all.className='mega-sub all';
  all.textContent='همه '+(c.title||'')+' ←';
  all.addEventListener('click',()=>{closeMega();input.value=c.query||c.title;doSearch(c.query||c.title);});
  grid.appendChild(all);
  catSubs(c).forEach(sub=>{if(sub)grid.appendChild(subBtn(c,sub,'mega-sub'));});
  panel.replaceChildren(head,grid);
}
function renderMega(cats){
  megaCats=cats;
  const list=$('#megaList');if(!list)return;
  list.replaceChildren(...cats.map((c,i)=>{
    const item=document.createElement('div');item.className='mega-item';
    item.style.setProperty('--cat',c.color||'var(--brand)');
    const btn=document.createElement('button');btn.type='button';btn.className='mega-cat';
    btn.setAttribute('aria-expanded','false');
    const ic=document.createElement('span');ic.className='ic';ic.appendChild(catIcon(c.icon));
    const t=document.createElement('span');t.className='mega-cat-title';t.textContent=c.title||'';
    const arrow=document.createElement('span');arrow.className='mega-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='‹';
    btn.append(ic,t,arrow);
    const acc=document.createElement('div');acc.className='mega-acc';acc.hidden=true;
    const all=document.createElement('button');all.type='button';all.className='mega-sub all';
    all.textContent='همه '+(c.title||'');
    all.addEventListener('click',()=>{closeMega();input.value=c.query||c.title;doSearch(c.query||c.title);});
    acc.appendChild(all);
    catSubs(c).forEach(sub=>{if(sub)acc.appendChild(subBtn(c,sub,'mega-sub'));});
    const activate=()=>{
      list.querySelectorAll('.mega-item').forEach(x=>x.classList.remove('active'));
      item.classList.add('active');megaPanel(c);
    };
    btn.addEventListener('mouseenter',()=>{if(window.innerWidth>820)activate();});
    btn.addEventListener('focus',()=>{if(window.innerWidth>820)activate();});
    btn.addEventListener('click',()=>{
      if(window.innerWidth<=820){
        const open=acc.hidden;
        list.querySelectorAll('.mega-acc').forEach(p=>{p.hidden=true;});
        list.querySelectorAll('.mega-cat').forEach(b=>b.setAttribute('aria-expanded','false'));
        list.querySelectorAll('.mega-item').forEach(x=>x.classList.remove('open'));
        if(open){acc.hidden=false;btn.setAttribute('aria-expanded','true');item.classList.add('open');}
      }else activate();
    });
    item.append(btn,acc);
    if(i===0){item.classList.add('active');}
    return item;
  }));
  if(cats.length)megaPanel(cats[0]);
}
function openMega(){
  const w=$('#megaWrap');if(!w)return;
  w.hidden=false;document.body.classList.add('mega-open');
  $('#megaBtn').setAttribute('aria-expanded','true');
}
function closeMega(){
  const w=$('#megaWrap');if(!w||w.hidden)return;
  w.hidden=true;document.body.classList.remove('mega-open');
  const b=$('#megaBtn');if(b)b.setAttribute('aria-expanded','false');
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
function closeModal(){
  $('#modal').hidden=true;
  if(location.hash.startsWith('#p='))history.replaceState(null,'',location.pathname+location.search);
  if(lastFocus&&document.contains(lastFocus))lastFocus.focus();
}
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
  const gen=enGenerated(nq).filter(x=>!starts.includes(x)&&!contains.includes(x));
  return [...starts,...gen,...contains,...words].slice(0,8);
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
    li.dir=/[a-z]/i.test(text)?'ltr':'rtl';li.style.textAlign=/[a-z]/i.test(text)?'left':'right';li.innerHTML='<span>'+boldSuffix(text,q)+'</span>';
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
    script.src='https://suggestqueries.google.com/complete/search?client=chrome&hl='+(/[a-z]/i.test(q)?'en':'fa')+'&q='+encodeURIComponent(q)+'&callback='+cb;
    document.head.appendChild(script);
  });
}
async function updateSuggestions(){
  const q=input.value.trim();
  $('#clearBtn').hidden=!input.value;
  if(!q){renderSuggestions(popular.slice(0,8),'','پیشنهادای محبوب');return;}
  const local=localSuggestions(q);
  renderSuggestions(local,q,'پیشنهادای محبوب');
  const seq=++suggestSeq;
  try{
    let live=[];
    try{const r=await fetch(API_BASE+'/suggest?q='+encodeURIComponent(q));if(r.ok){const d=await r.json();live=Array.isArray(d)?d:(d.suggestions||d.items||[]);}}catch(e){}
    if(!live.length)live=await googleSuggest(q);
    if(seq!==suggestSeq||norm(input.value)!==norm(q))return;
    const liveOnly=live.filter(x=>!local.some(y=>norm(y)===norm(x)));const merged=[...local.slice(0,3),...liveOnly,...local.slice(3)];
    if(merged.length)renderSuggestions(merged,q,'پیشنهادای زنده');
  }catch(e){/* پیشنهاد محلی میمونه */}
}
input.addEventListener('input',()=>{clearTimeout(debounceTimer);debounceTimer=setTimeout(updateSuggestions,80);});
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
const ACCESSORY=['بند ساعت','بند سیلیکونی','بند چرمی','بند فلزی','بند','کابل','قاب','کاور','گلس','محافظ صفحه','محافظ لنز','محافظ','شارژر','آداپتور','هولدر','پایه نگهدارنده','کیف','برچسب','استیکر','باتری','تاچ و ال سی دی','ال سی دی','قطعه یدکی','فریم','شیشه محافظ','شیشه','داک شارژ','استند','لنز محافظ','کانکتور','مبدل','فلت','بازر','برد شارژ','برد','بلندگو','سنسور','سوکت','درگاه شارژ','خشاب سیم','درب پشت','شاسی','قطعه','لوازم جانبی','اکسسوری','کیت تعمیر','ابزار تعمیر','موتور ویبره','سیم کارت خوان','پیچ قاب','پیچ','دوربین عقب','دوربین جلو','اسپیکر بالا','اسپیکر مکالمه','هندزفری','cover back','earpiece'];
const PRODUCT_TYPES=['گوشی','موبایل','ساعت هوشمند','مچ بند هوشمند','مچ‌بند هوشمند','لپ تاپ','لپ‌تاپ','تبلت','هدفون','ایرپاد','هندزفری','تلویزیون','یخچال','ماشین لباسشویی','کنسول','دوربین','اسپیکر','مانیتور','کیبورد','ماوس'];
function isAccessory(title){
  const t=norm(title).replace(/قابلیت/g,'');
  const words=t.split(' ');
  const head=words.slice(0,4).join(' ');
  const hasAcc=ACCESSORY.some(a=>t.includes(norm(a)));
  if(!hasAcc)return false;
  /* خود محصوله و فقط توی توضیحش از بند یا قاب گفته، مثلا ساعت هوشمند با بند سیلیکونی */
  const startsProduct=PRODUCT_TYPES.some(p=>t.startsWith(norm(p)));
  const STRONG=['قاب','کاور','گلس','محافظ صفحه','هولدر','کیف','برچسب','استیکر','قطعه یدکی','لوازم جانبی','هندزفری','دوربین عقب','دوربین جلو','اسپیکر بالا','اسپیکر مکالمه','پیچ','خشاب سیم','درب پشت','تاچ و ال سی دی','باتری','برد شارژ','کانکتور','فلت'];
  if(ACCESSORY.some(a=>t.startsWith(norm(a))))return true;
  if(STRONG.some(x=>t.includes(norm(x)))&&!PRODUCT_TYPES.some(p=>t.startsWith(norm(p))&&!STRONG.some(x=>norm(p).includes(norm(x)))))return true;
  if(startsProduct&&!t.includes('مناسب برای')&&!t.includes('مناسب جهت'))return false;
  /* وسیله جانبی اول عنوان اومده، مثلا بند سیلیکونی ساعت یا قاب گوشی */
  if(ACCESSORY.some(a=>head.includes(norm(a))))return true;
  if(t.includes('مناسب'))return true;
  if(!PRODUCT_TYPES.some(p=>t.includes(norm(p))))return true;
  return false;
}
/* ===== امتیاز ربط نتیجه به جستجو ===== */
const TOKEN_ALIASES={poco:['پوکو'],xiaomi:['شیائومی'],samsung:['سامسونگ'],iphone:['آیفون','ايفون'],apple:['اپل'],galaxy:['گلکسی'],redmi:['ردمی'],watch:['ساعت'],band:['بند'],pro:['پرو'],ultra:['اولترا'],plus:['پلاس'],max:['مکس'],lite:['لایت'],mini:['مینی'],x:['ایکس'],a:['ای']};
function tokenVariants(token){
  const out=new Set([token]);
  (TOKEN_ALIASES[token]||[]).forEach(v=>out.add(v));
  Object.entries(TOKEN_ALIASES).forEach(([k,vs])=>{if(vs.includes(token))out.add(k);});
  /* مدل‌هایی مثل x7 به شکل ایکس ۷ و ایکس7 هم نوشته میشن */
  const m=token.match(/^([a-z]+)(\d+)$/);
  if(m){out.add(m[1]+' '+m[2]);(TOKEN_ALIASES[m[1]]||[]).forEach(v=>{out.add(v+' '+m[2]);out.add(v+m[2]);});}
  return [...out];
}
function relevance(title,query){
  const t=' '+norm(title).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d))+' ';
  const q=norm(query).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
  const tokens=q.split(' ').filter(w=>w.length>1||/\d/.test(w));
  const queryIsAccessory=isAccessory(query)||ACCESSORY.some(a=>q.includes(norm(a)));
  const accessory=!queryIsAccessory&&isAccessory(title);
  let score=0,matched=0;
  tokens.forEach(token=>{
    const hit=tokenVariants(token).some(v=>t.includes(v));
    if(hit){matched++;score+=/\d/.test(token)?30:15;}
  });
  if(q&&t.includes(q))score+=50;
  if(PRODUCT_TYPES.some(p=>q.includes(norm(p))&&t.includes(norm(p))))score+=10;
  /* مدل دیگه‌ای از همون برند، مثلا Poco C81 وقتی کاربر x7 خواسته */
  const modelTokens=tokens.filter(w=>/\d/.test(w));
  const missingModel=modelTokens.some(w=>!tokenVariants(w).some(v=>t.includes(v)));
  /* نسخه دیگه همون مدل، مثلا X7 Pro وقتی کاربر فقط x7 خواسته */
  const variantWords=['pro','پرو','ultra','اولترا','plus','پلاس','max','مکس','lite','لایت','mini','مینی','fe'];
  const extraVariant=variantWords.some(v=>t.includes(' '+v+' ')||t.includes(' '+v+'|'))&&!variantWords.some(v=>q.includes(v));
  let tier;
  if(accessory)tier=4;
  else if(tokens.length&&matched===tokens.length&&!extraVariant)tier=0;
  else if(tokens.length&&matched===tokens.length)tier=1;
  else if(matched>=Math.ceil(tokens.length/2)&&!missingModel)tier=2;
  else if(matched>0)tier=3;
  else tier=4;
  if(accessory)score-=100;
  if(extraVariant)score-=8;
  return {tier,score,accessory};
}
const USED=['کارکرده','دست دوم','دست‌دوم','استوک'];
const SOURCE_LABELS=['منبع اول','منبع دوم','منبع سوم','منبع چهارم','منبع پنجم','منبع ششم'];
function num(v){
  const s=String(v??'')
    .replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[,٬٫.\s]/g,'');
  const n=Number(s.replace(/[^0-9.]/g,''));
  return Number.isFinite(n)&&n>0?n:null;
}
function pick(obj,keys){for(const k of keys){if(obj&&obj[k]!=null&&obj[k]!=='')return obj[k];}return null;}
async function fetchJSON(url,ms=12000){
  const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),ms);
  try{
    const r=await fetch(url,{signal:ctrl.signal,headers:{Accept:'application/json'},referrerPolicy:'strict-origin-when-cross-origin'});
    if(!r.ok)throw new Error('http '+r.status);
    return await r.json();
  }finally{clearTimeout(t);}
}
const BLOCKED_BUY_HOSTS=['torob.com','emalls.ir','w3.org','schema.org','t.me','telegram.me','telegram.org','wa.me','whatsapp.com','instagram.com','facebook.com'];
function decodeText(v){const t=document.createElement('textarea');t.innerHTML=String(v||'');return t.value.replace(/\s+/g,' ').trim();}
function exactProductUrl(u){
  let raw=String(u||'').trim().replace(/\/?u002[dD]/g,'-').replace(/\\u003[dD]/g,'=').replace(/\\u0026/g,'&');
  try{const q=new URL(raw);['utm_source','utm_medium','utm_campaign','torob_clid'].forEach(k=>q.searchParams.delete(k));raw=q.href;}catch(e){}
  if(!/^https?:\/\//i.test(raw))return'';
  let parsed;
  try{parsed=new URL(raw);}catch(e){return'';}
  if(!['http:','https:'].includes(parsed.protocol))return'';
  const host=parsed.hostname.toLowerCase().replace(/\.$/,'');
  if(!host||host==='localhost'||!host.includes('.'))return'';
  if(!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host))return'';
  if(!/\.[a-z]{2,}$/.test(host))return'';
  if(/^\d+\.\d+\.\d+\.\d+$/.test(host))return'';
  if(BLOCKED_BUY_HOSTS.some(blocked=>host===blocked||host.endsWith('.'+blocked)))return'';
  const url=parsed.href;
  if(/\/search|search\?|skey|tbm=shop|\/shop\?|[?&]q=|\/s\?query=/.test(url))return'';
  return url;
}
/* راه تماس فروشنده: تلگرام و واتساپ و تلفن فقط تو صفحه جزئیات میان، نه به جای لینک خرید */
function classifyLink(u){
  const raw=String(u||'').trim();if(!raw)return null;
  if(/^tel:/i.test(raw)){const ph=raw.replace(/[^0-9+]/g,'');return ph.length>=10?{type:'phone',href:'tel:'+ph}:null;}
  const handle=raw.match(/^@([A-Za-z0-9_]{4,})$/);
  if(handle)return{type:'telegram',href:'https://t.me/'+handle[1]};
  let parsed;try{parsed=new URL(raw);}catch(e){return null;}
  if(!['http:','https:'].includes(parsed.protocol))return null;
  const host=parsed.hostname.toLowerCase().replace(/^www\./,'');
  if(['t.me','telegram.me','telegram.org'].some(h=>host===h||host.endsWith('.'+h)))return{type:'telegram',href:parsed.href};
  if(['wa.me','whatsapp.com','api.whatsapp.com'].some(h=>host===h||host.endsWith('.'+h)))return{type:'whatsapp',href:parsed.href};
  if(host==='instagram.com'||host.endsWith('.instagram.com'))return{type:'instagram',href:parsed.href};
  if(host.includes('maps.google')||host==='google.com'&&parsed.pathname.includes('/maps')||host.includes('openstreetmap')||host.includes('neshan.org')||host.includes('balad.ir'))return{type:'map',href:parsed.href};
  if(['torob.com','emalls.ir'].some(h=>host===h||host.endsWith('.'+h)))return null;
  const store=exactProductUrl(raw);
  return store?{type:'website',href:store}:null;
}
function extractContacts(it,urlRaw){
  const contacts={};
  const nested={...((it&&typeof it.contact==='object'&&it.contact)||{}),...((it&&typeof it.contacts==='object'&&it.contacts)||{})};
  const seller=(it&&typeof it.seller==='object'&&it.seller)||{};
  const candidates=[
    it&&it.telegram,it&&it.telegram_url,it&&it.telegram_link,nested.telegram,seller.telegram,
    it&&it.whatsapp,it&&it.whatsapp_url,nested.whatsapp,seller.whatsapp,
    it&&it.instagram,it&&it.instagram_url,nested.instagram,seller.instagram,
    it&&it.phone,it&&it.mobile,it&&it.tel,nested.phone,seller.phone,
    it&&it.contact,it&&it.seller_contact,it&&it.shop_contact,urlRaw,
    ...(Array.isArray(it?._dbg?.cand)?it._dbg.cand:[]),it?._dbg?.tail||''
  ];
  [it&&it.phone,it&&it.mobile,it&&it.tel,nested.phone,nested.mobile,seller.phone,seller.mobile].forEach(v=>{
    if(v==null||contacts.phone)return;
    const digits=faDigits(String(v)).replace(/[^0-9+]/g,'');
    let d=digits.replace(/\D/g,'');
    if(d.startsWith('0098'))d='0'+d.slice(4);
    else if(d.startsWith('98')&&d.length===12)d='0'+d.slice(2);
    if(/^0\d{10}$/.test(d))contacts.phone='tel:'+d;
    else if(digits.startsWith('+')&&d.length>=10&&d.length<=15)contacts.phone='tel:+'+d;
  });
  candidates.forEach(v=>{
    if(v==null)return;
    const text=String(v).trim();if(!text)return;
    const found=classifyLink(text);
    if(found&&found.type!=='website'&&!contacts[found.type])contacts[found.type]=found.href;
    const tg=text.match(/(?:t\.me|telegram\.me)\/([A-Za-z0-9_]{4,})/i);
    if(tg&&!contacts.telegram)contacts.telegram='https://t.me/'+tg[1];
    const ph=faDigits(text).match(/(?:\+98|0098|0)?9\d{9}/);
    if(ph&&!contacts.phone){
      let digits=ph[0].replace(/\D/g,'');
      if(digits.startsWith('0098'))digits=digits.slice(2);
      if(digits.startsWith('98')&&digits.length===12)digits='0'+digits.slice(2);
      if(digits.length===10)digits='0'+digits;
      if(/^09\d{9}$/.test(digits))contacts.phone='tel:'+digits;
    }
  });
  const tail=String(it?._dbg?.tail||'');
  const addr=tail.match(/آدرس[^<]{0,20}<[^>]+>\s*([^<]{5,160})/)||tail.match(/آدرس[:：]\s*([^<\n]{5,160})/);
  if(addr&&!contacts.address)contacts.address=decodeText(addr[1]);
  if(it?.address&&!contacts.address)contacts.address=decodeText(it.address);
  if(nested.address&&!contacts.address)contacts.address=decodeText(nested.address);
  if(nested.map&&!contacts.map){const m=classifyLink(nested.map);if(m)contacts.map=m.href;}
  return contacts;
}
function cleanSpecs(v){
  if(!v||typeof v!=='object')return null;
  const out={};
  const entries=Array.isArray(v)?v.map(x=>[x&&(x.label||x.name),x&&(x.value??x.text)]):Object.entries(v);
  entries.slice(0,24).forEach(([k,val])=>{
    if(k&&val!=null&&typeof val!=='object')out[String(k).slice(0,60)]=String(val).slice(0,180);
  });
  return Object.keys(out).length?out:null;
}
function shopDisplayName(it){
  return (it&&it.shop)||shopNameFrom(it,exactProductUrl((it&&it.url)||''));
}
function shopPhrase(it){
  const shop=shopDisplayName(it);
  return /^(فروشگاه|فروشنده)\s/.test(shop)?shop:'فروشگاه '+shop;
}
function phoneDisplay(href){
  let d=faDigits(String(href||'')).replace(/[^0-9+]/g,'');
  if(d.startsWith('+98'))d='0'+d.slice(3);
  else if(d.startsWith('0098'))d='0'+d.slice(4);
  return d;
}
/* تلفن فروشگاه و لینک خرید محصول در همون فروشگاه، جدا از هم میان */
function buyLink(it){
  const wrap=document.createElement('div');wrap.className='store-actions';
  const shop=shopPhrase(it);
  const url=exactProductUrl(it.url||'');
  const phone=it.contacts&&it.contacts.phone;
  if(url){
    const a=document.createElement('a');a.className='buy buy-store';
    a.textContent='خرید از '+shop;
    a.href=url;a.target='_blank';a.rel='noopener noreferrer nofollow';
    a.setAttribute('aria-label','خرید این محصول از '+shop);
    wrap.appendChild(a);
  }
  if(phone){
    const a=document.createElement('a');a.className='buy buy-phone';
    const label=document.createElement('span');label.textContent='تماس با '+shop;
    const numEl=document.createElement('span');numEl.className='phone-num';numEl.dir='ltr';
    numEl.textContent=phoneDisplay(phone);
    a.append(label,numEl);
    a.href=phone.startsWith('tel:')?phone:'tel:'+phoneDisplay(phone);
    a.setAttribute('aria-label','تماس با '+shop+' '+phoneDisplay(phone));
    wrap.appendChild(a);
  }
  if(!url&&!phone){
    const b=document.createElement('button');b.type='button';b.className='buy buy-detail';
    b.textContent='مشاهده جزئیات و راه تماس '+shop;
    b.addEventListener('click',()=>openProductDetail(it));
    wrap.appendChild(b);
  }
  return wrap;
}
const AGGREGATOR_NAMES=['ترب','ایمالز','torob','emalls'];
/* فروشگاه‌های اصلی شناخته‌شده، اسم و نشان تایید شده از دامنه رسمی‌شون میاد */
const KNOWN_STORES={'digikala.com':'دیجی‌کالا','technolife.ir':'تکنولایف','mobit.ir':'مبیت','meghdadit.com':'مقداد آی‌تی','kalatik.com':'کالاتیک','topafzar.com':'تاپ‌افزار','mobile140.com':'موبایل ۱۴۰','basalam.com':'باسلام','snapp.shop':'اسنپ‌شاپ','okala.com':'اُکالا','khanomi.com':'خانومی','digistyle.com':'دیجی‌استایل','bamilo.com':'بامیلو','modiseh.com':'مدیسه','shixon.com':'شیکسون','afrangdigital.com':'افرنگ دیجیتال','exo.ir':'اگزو','lioncomputer.com':'لیون کامپیوتر','rayansaba.com':'رایان صبا','alldigitall.ir':'آل دیجیتال','digikala.business':'دیجی‌کالا'};
function hostOf(u){try{return new URL(u).hostname.toLowerCase().replace(/^www\./,'');}catch(e){return '';}}
function isAggregatorName(name){
  const n=norm(name||'').replace(/[\s\u200c-]/g,'');
  return !!n&&AGGREGATOR_NAMES.some(a=>n.includes(norm(a).replace(/[\s\u200c-]/g,'')));
}
function shopNameFrom(it,url){
  const seller=(it&&typeof it.seller==='object'&&it.seller)||{};
  const shopObj=(it&&typeof it.shop==='object'&&it.shop)||{};
  const cands=[typeof it?.shop==='string'?it.shop:null,it?.shop_name,it?.shopName,it?.seller_name,
    typeof it?.seller==='string'?it.seller:null,seller.title,seller.name,seller.shop_name,
    shopObj.title,shopObj.name,it?.store_name,it?.store,it?.vendor_name,it?.shop_text];
  for(const c of cands){
    let name=decodeText(c);
    name=name.replace(/^(خرید از|در)\s+/,'').replace(/^(فروشگاه|فروشنده)[:：]\s*/,'').trim();
    const half=name.length/2;if(Number.isInteger(half)&&name.slice(0,half).trim()===name.slice(half).trim())name=name.slice(0,half).trim();
    if(name&&name.length<=60&&!isAggregatorName(name)&&!/^(فروشگاه|فروشنده)( تاییدشده| تایید شده)?$/.test(name))return name;
  }
  const host=hostOf(url);
  if(host){
    for(const [domain,label] of Object.entries(KNOWN_STORES))if(host===domain||host.endsWith('.'+domain))return label;
    const base=host.split('.').slice(0,-1).join('.');
    if(base)return base;
  }
  return 'فروشنده آنلاین';
}
function serverVerified(it){
  const seller=(it&&typeof it.seller==='object'&&it.seller)||{};
  const vals=[it?.verified,it?.trusted,it?.is_verified,it?.isVerified,it?.shop_verified,
    seller.verified,seller.trusted,seller.is_verified];
  return vals.some(v=>v===true||v===1||v==='true'||v==='yes'||v==='تایید شده');
}
function isVerifiedStore(it){
  if(!it)return false;
  if(it.verified===true)return true;
  const url=exactProductUrl(it.url||'');
  const host=hostOf(it.url||'');
  if(host&&Object.keys(KNOWN_STORES).some(d=>host===d||host.endsWith('.'+d)))return true;
  return false;
}
function shopLineEl(it,cls){
  const wrap=document.createElement('span');wrap.className=cls||'shop-line';
  const label=document.createElement('span');label.className='shop-label';label.textContent='فروشگاه: ';
  const name=document.createElement('b');name.className='shop-name';name.textContent=it.shop||shopNameFrom(it,exactProductUrl(it.url||''));
  wrap.append(label,name);
  if(isVerifiedStore(it)){
    const badge=document.createElement('span');badge.className='verified-badge';badge.textContent='✓ تایید شده';
    badge.title='این فروشگاه سایت رسمی داره یا تایید شده';
    wrap.appendChild(badge);
  }
  return wrap;
}
function cleanItem(it,source,sourceName){
  if(!it||!it.title||!num(it.price))return null;
  const url=exactProductUrl(it.url||'');
  const contacts=extractContacts(it,it.url||'');
  const shop=shopNameFrom(it,url).slice(0,80);
  const verified=serverVerified(it)||Object.keys(KNOWN_STORES).some(d=>{const h=hostOf(url);return h===d||h.endsWith('.'+d);});
  const hasContact=Object.keys(contacts).length>0;
  const resolveUrl=typeof it.resolveUrl==='string'&&it.resolveUrl.startsWith('/resolve?')?it.resolveUrl:'';
  if(shop==='فروشنده آنلاین'&&!url&&!hasContact&&!resolveUrl&&!it.contactPending)return null;
  let title=decodeText(it.title).replace(/<[^>]*>.*$/,'').replace(/\s+[۰-۹0-9]{1,3}(?:[,٬٫][۰-۹0-9]{3})+\s*تومان.*$/,'').replace(/\s*(از\s*)?[۰-۹0-9]{1,3}(?:[,٬٫][۰-۹0-9]{3})+\s*تومان\s*$/,'').trim().slice(0,220);
  if(/^(https?:\/\/|www\.)/i.test(title)||/(torob\.com|emalls\.ir|storeyab\.com|basalam\.com)/i.test(title))return null;
  AGGREGATOR_NAMES.forEach(n=>{title=title.split(n).join('فروشگاه');});
  return{
    title,price:Math.round(num(it.price)),
    source,sourceName,
    shop,verified,
    city:String(it.city||'').slice(0,40),
    image:safeUrl(it.image||''),
    url,contacts,resolveUrl,specs:cleanSpecs(it.specs||it.specifications)
  };
}
function torobItems(data,sourceName){
  const arr=[data?.results,data?.data?.results,data?.products,data?.items,
    data?.nextData?.props?.pageProps?.products,
    data?.props?.pageProps?.products].filter(a=>Array.isArray(a)).flat();
  if(!Array.isArray(arr))return[];
  return arr.map(it=>{
    const title=it.name1||pick(it,['name','title','title_fa']);
    const url=pick(it,['web_client_absolute_url','absolute_url','url','link']);
    const city=it.delivery_city_name&&it.delivery_city_name!=='None'?it.delivery_city_name:pick(it,['city','shop_city']);
    return cleanItem({
      title,price:pick(it,['price','price_text','min_price','price_min','selling_price']),
      shop:pick(it,['shop','shop_name','shopName','seller_name','seller','shop_text']),city,
      telegram:pick(it,['telegram','telegram_url']),whatsapp:pick(it,['whatsapp','whatsapp_url']),phone:pick(it,['phone','mobile']),contact:pick(it,['contact','seller_contact']),contacts:it.contacts,seller:it.seller,_dbg:it._dbg,resolveUrl:it.resolveUrl,contactPending:it.contactPending,specs:it.specs,verified:it.verified,trusted:it.trusted,is_verified:it.is_verified,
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
  const arr=[data?.data?.products,data?.products,data?.results,data?.data?.items,data?.items].filter(a=>Array.isArray(a)).flat();
  if(!Array.isArray(arr))return[];
  return arr.map(it=>{
    const variant=it.default_variant||{};
    let price=num(variant.price?.selling_price??pick(it,['price','selling_price','min_price']));
    if(price&&variant.price?.selling_price)price=Math.round(price/10); /* قیمت واریانت ریالیه */
    const uri=it.url?.uri||pick(it,['url','link']);
    return cleanItem({
      title:pick(it,['title_fa','title','name']),price,
      shop:pick(it,['shop','shop_name'])||variant.seller?.title,city:'',
      telegram:pick(it,['telegram','telegram_url']),whatsapp:pick(it,['whatsapp','whatsapp_url']),phone:pick(it,['phone','mobile']),contact:pick(it,['contact','seller_contact']),contacts:it.contacts,seller:it.seller,_dbg:it._dbg,resolveUrl:it.resolveUrl,contactPending:it.contactPending,specs:it.specs,verified:it.verified,trusted:it.trusted,is_verified:it.is_verified,
      image:it.images?.main?.url?.[0]||pick(it,['image','image_url']),
      url:uri?(String(uri).startsWith('http')?String(uri):'https://www.digikala.com'+uri):''
    },'s2',sourceName);
  }).filter(Boolean);
}
function genericItems(data,source,sourceName){
  const arr=Array.isArray(data)?data:(Array.isArray(data?.sellers)?data.sellers:[data?.stores,data?.items,data?.results,data?.products,data?.data?.sellers,data?.data?.stores,data?.data?.items,data?.data?.results,data?.data?.products].find(a=>Array.isArray(a))||[]);
  if(!Array.isArray(arr))return[];
  return arr.map(it=>cleanItem({
    title:String(pick(it,['title','name1','name','title_fa'])||'').replace(/ /g,' ').replace(/\s+/g,' ').trim(),
    price:pick(it,['price','priceText','price_text','min_price','selling_price']),
    shop:pick(it,['shop','shop_name','seller','seller_name','shop_text']),
    city:pick(it,['city','shop_city']),
    image:pick(it,['image','image_url','img_url','thumbnail']),
    url:pick(it,['url','link','absolute_url','web_client_absolute_url']),
    telegram:pick(it,['telegram','telegram_url','telegram_link']),
    whatsapp:pick(it,['whatsapp','whatsapp_url']),
    instagram:pick(it,['instagram','instagram_url']),
    phone:pick(it,['phone','mobile','tel']),
    contact:pick(it,['contact','seller_contact','shop_contact']),
    contacts:it.contacts,seller:it.seller,_dbg:it._dbg,resolveUrl:it.resolveUrl,contactPending:it.contactPending,verified:it.verified,trusted:it.trusted,is_verified:it.is_verified,
    specs:it.specs||it.specifications
  },source,sourceName)).filter(Boolean);
}
/* سرور واسط: پاسخ {sources:{...}} با کلیدهای داخلی، برچسب نمایشی همیشه عمومی هست */
async function searchViaApi(q,retried){
  if(retried)return searchViaApiOnce(q,true);
  const variant=q.replace(/\biphone\b/i,'گوشی آیفون').replace(/\bsamsung\b/i,'گوشی سامسونگ').replace(/\bpoco\b/i,'گوشی پوکو').replace(/\bxiaomi\b/i,'گوشی شیائومی');
  if(variant===q)return searchViaApiOnce(q,false);
  const [main,extra]=await Promise.all([searchViaApiOnce(q,true).catch(()=>[]),searchViaApiOnce(variant,true).catch(()=>[])]);
  const seen=new Set();return [...main,...extra].filter(it=>{const k=norm(it.title)+'|'+it.price+'|'+norm(it.shop);if(seen.has(k))return false;seen.add(k);return true;});
}
async function searchViaApiOnce(q,retried){
  const data=await fetchJSON(API_BASE.replace(/\/$/,'')+'/search?q='+encodeURIComponent(q)+'&limit=80&resolve=12',35000);
  const sources=data?.sources||{};
  const items=[];
  /* پاسخ تازه سرور فروشنده‌ها رو بالای پاسخ میده: sellers/stores/results */
  items.push(...genericItems(data,'sellers',SOURCE_LABELS[0]));
  Object.keys(sources).forEach((key,i)=>{
    const payload=sources[key];if(!payload)return;
    const label=SOURCE_LABELS[i]||('منبع '+(i+1));
    if(key==='torob'){
      const tb=torobItems(payload,label);
      items.push(...(tb.length?tb:genericItems(payload,'s'+(i+1),label)));
    }
    else if(key==='digikala'){
      const dk=digikalaItems(payload,label);
      const gen=genericItems(payload,'s'+(i+1),label);
      items.push(...(dk.length?dk:gen.length?gen:htmlItems(payload,'s'+(i+1),label)));
    }
    else{
      const generic=genericItems(payload,'s'+(i+1),label);
      items.push(...(generic.length?generic:htmlItems(payload,'s'+(i+1),label)));
    }
  });
  if(!items.length&&data?.torob)items.push(...torobItems(data.torob,SOURCE_LABELS[0]));
  if(!items.length&&data?.digikala)items.push(...digikalaItems(data.digikala,SOURCE_LABELS[1]));
  const seenItems=new Set();
  for(let i=items.length-1;i>=0;i--){const it=items[i];const k=(it.url||'')+'|'+norm(it.title)+'|'+it.price+'|'+norm(it.shop);if(seenItems.has(k))items.splice(i,1);else seenItems.add(k);}
  /* نتایج کم: یک جستجوی مکمل با حذف کلمات عمومی/مترادف و ادغام، برای پوشش بیشتر منابع */
  if(items.length&&items.length<8&&!retried){
    const broad=q.replace(/^(گوشی|خرید|قیمت)\s+/,'').replace('ظرف غذا','کاسه غذا').replace('ظرف غذای','کاسه غذای');
    if(broad&&broad!==q){
      const extra=await searchViaApi(broad,true).catch(()=>[]);
      const keys=new Set(items.map(it=>(it.url||'')+'|'+norm(it.title)+'|'+it.price+'|'+norm(it.shop)));
      extra.forEach(it=>{const k=(it.url||'')+'|'+norm(it.title)+'|'+it.price+'|'+norm(it.shop);if(!keys.has(k)){keys.add(k);items.push(it);}});
    }
  }
  const cacheKey='pingyou-lastgood:'+norm(q);
  if(items.length){try{store.set(cacheKey,{at:Date.now(),items:items.slice(0,60)});}catch(e){}}
  else if(!retried){
    /* منبع زنده گاهی خالی برمیگرده. یک بار خودکار دوباره و با مترادف رایج */
    const alt=q.replace('ظرف غذا','کاسه غذا').replace('ظرف غذای','کاسه غذای');
    const again=await searchViaApi(alt!==q?alt:q,true).catch(()=>[]);
    if(again.length)return again;
    const cached=store.get(cacheKey,null);if(cached?.items?.length)return cached.items;
  }
  else{const cached=store.get(cacheKey,null);if(cached?.items?.length)return cached.items;}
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
const getFavs=()=>store.get(FAV_KEY,[]).filter(it=>it&&it.title&&num(it.price));
const getCompare=()=>store.get(COMPARE_KEY,[]).filter(it=>it&&it.title&&num(it.price));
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
    ['فروشگاه',items.map(i=>(i.shop||shopNameFrom(i,i.url))+(isVerifiedStore(i)?' ✓ تایید شده':''))],
    ['شهر',items.map(i=>i.city||'—')]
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
function preserveTechTerms(t){return String(t||'').replace(/چهار\s*جی/g,'4G').replace(/پنج\s*جی/g,'5G').replace(/وای[‌\s-]*فای/g,'WiFi').replace(/بلوتوثی/g,'Bluetooth').replace(/بلوتوث/g,'Bluetooth').replace(/یو\s*اس\s*بی/g,'USB').replace(/اچ\s*دی\s*ام\s*آی/g,'HDMI')}
const SPEC_LABELS={display:'نمایشگر',screen:'نمایشگر',size:'اندازه',chipset:'پردازنده',cpu:'پردازنده (CPU)',ram:'حافظه (RAM)',memory:'حافظه (RAM)',storage:'حافظه داخلی',camera:'دوربین',main_camera:'دوربین اصلی',frontcamera:'دوربین سلفی',front_camera:'دوربین سلفی',selfie:'دوربین سلفی',battery:'باتری',weight:'وزن',os:'سیستم عامل',dimensions:'ابعاد',resolution:'وضوح تصویر',refresh_rate:'نرخ نوسازی',refreshrate:'نرخ نوسازی',charging:'شارژ',network:'شبکه',sim:'سیم کارت',brand:'برند',model:'مدل',release:'سال عرضه',gpu:'پردازنده گرافیکی (GPU)',sensors:'حسگرها',water_resistance:'مقاومت در برابر آب',colors:'رنگ ها',color:'رنگ',material:'جنس',capacity:'ظرفیت',power:'توان',voltage:'ولتاژ',ports:'درگاه ها',connectivity:'اتصال',panel:'پنل',brightness:'روشنایی',contrast:'کنتراست',response_time:'زمان پاسخ',speaker:'بلندگو',warranty:'گارانتی',origin:'کشور سازنده',type:'نوع',features:'ویژگی ها',description:'توضیحات',sound:'صدا',bluetooth:'Bluetooth',wifi:'WiFi',usb:'USB',hdmi:'HDMI'};
function specsFromTitle(title){
  const t=faDigits(title);const out={};
  const ram=t.match(/(?:رم|RAM)\s*([0-9]+)\s*(?:گیگ|GB)/i)||t.match(/([0-9]+)\s*\/\s*([0-9]+)\s*(?:گیگ|GB)/i);
  if(ram)out['حافظه (RAM)']=ram[1]+' گیگابایت';
  const st=t.match(/(?:حافظه|ظرفیت)\s*([0-9]+)\s*(?:گیگ|GB|ترابایت|TB)/i)||t.match(/([0-9]+)\s*(?:گیگابایت|GB)\b/i);
  if(st)out['حافظه داخلی']=st[1]+' گیگابایت';
  if(/5G/i.test(t))out['شبکه']='5G'; else if(/4G/i.test(t))out['شبکه']='4G';
  const inch=t.match(/([0-9]+(?:\.[0-9]+)?)\s*(?:اینچ|inch|")/i); if(inch)out['اندازه نمایشگر']=inch[1]+' اینچ';
  const res=t.match(/\b(8K|4K|QHD|FHD|Full HD|UHD|HD)\b/i); if(res)out['وضوح تصویر']=res[1].toUpperCase();
  const panel=t.match(/\b(OLED|QLED|Mini LED|IPS|VA|TN|AMOLED|Super AMOLED)\b/i); if(panel)out['پنل']=panel[1];
  const hz=t.match(/([0-9]+)\s*(?:هرتز|Hz)/i); if(hz)out['نرخ نوسازی']=hz[1]+' هرتز';
  const cap=t.match(/([0-9]+(?:\.[0-9]+)?)\s*(لیتر|کیلوگرم|کیلو|گرم|میلی لیتر|ml|kg|L)\b/i); if(cap)out['ظرفیت']=cap[1]+' '+cap[2];
  const watt=t.match(/([0-9]+)\s*(?:وات|W)\b/i); if(watt)out['توان']=watt[1]+' وات';
  const mat=t.match(/(استیل|پلاستیک|سرامیک|شیشه|چوب|فلزی|سیلیکون|چرم|پارچه)/); if(mat)out['جنس']=mat[1];
  const col=t.match(/(مشکی|سفید|آبی|قرمز|سبز|خاکستری|نقره ای|طلایی|صورتی|کرم)/); if(col)out['رنگ']=col[1];
  const ports=[]; ['HDMI','USB','USB-C','Bluetooth','WiFi'].forEach(x=>{if(new RegExp(x,'i').test(t))ports.push(x)}); if(ports.length)out['اتصال و درگاه']=ports.join('، ');
  const model=t.match(/\b[A-Z]{1,4}[0-9]{2,}[A-Z0-9-]*\b/); if(model)out['مدل']=model[0];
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
    let val=preserveTechTerms(String(v).replace(/\s+/g,' ').trim());
    if(!val||val.length>220||/[{}]|ویرایش|منتقد|اشتراک‌گذاری|\[\s*[0-9]+\s*\]/.test(val))return;
    if(label==='دوربین'&&!/مگاپیکسل|MP|f\//i.test(val))return;
    if(label==='حافظه (RAM)')val=val.replace(/^and\s+/i,'');
    out[label]=val.slice(0,220);
  });
  return out;
}
const SPEC_CATS=[['مانیتور','monitor'],['تلویزیون','tv','television'],['تبلت','tablet','ipad'],['گوشی','موبایل','phone','iphone','galaxy'],['لپ‌تاپ','لپ تاپ','laptop','macbook'],['ساعت','watch'],['هدفون','headphone','airpods'],['یخچال','refrigerator'],['لباسشویی','washing']];
function specsRelevant(title,specs){
  const t=norm(title), vals=norm(Object.values(specs).join(' '));
  for(const cat of SPEC_CATS){
    const inTitle=cat.some(c=>t.includes(norm(c)));
    const inSpecs=cat.some(c=>vals.includes(norm(c)));
    if(inSpecs&&!inTitle)return false; /* مشخصات دسته دیگه روی این محصول نمیاد */
  }
  if(/مانیتور|تلویزیون|monitor/.test(t)&&specs['باتری'])return false;
  return true;
}
async function fetchSpecs(it){
  const fromTitle=specsFromTitle(it.title);
  const queries=[it.title,it.title.replace(/^(مانیتور|تلویزیون|گوشی|موبایل)\s+/,'')];
  for(const q of [...new Set(queries)]){
    try{
      const data=await fetchJSON(API_BASE.replace(/\/$/,'')+'/specs?q='+encodeURIComponent(q),15000);
      let specs=normalizeSpecs(data);
      if(!specsRelevant(it.title,specs))specs={};
      if(!/گوشی|موبایل|تبلت|لپ|ساعت هوشمند|هدفون|phone|tablet|laptop/i.test(it.title))delete specs['باتری'];
      specs={...fromTitle,...specs};
      if(Object.keys(specs).length)return{specs,fromTitle:Object.keys(specs).length===Object.keys(fromTitle).length};
    }catch(e){}
  }
  return{specs:fromTitle,fromTitle:true};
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

function cardPlaceholder(){
  const d=document.createElement('div');d.className='card-placeholder';d.setAttribute('aria-hidden','true');
  d.innerHTML='<svg viewBox="0 0 64 64" width="72" height="72" fill="none"><path d="M32 58S12 40 12 25a20 20 0 1 1 40 0c0 15-20 33-20 33Z" fill="currentColor" opacity=".16"/><circle cx="32" cy="25" r="8" fill="currentColor"/><path d="M44 8a18 18 0 0 1 12 12M48 3a24 24 0 0 1 13 17" stroke="#e08a1e" stroke-width="4" stroke-linecap="round"/></svg>';
  return d;
}

/* ===== صفحه موقت جزئیات محصول =====
   لینک موقت با هش ساخته میشه و داده محصول تو خود لینکه، سرور لازم نداره */
function encodeProduct(it){
  const data={t:it.title,p:it.price,s:it.shop||'',v:isVerifiedStore(it)?1:0,c:it.city||'',i:it.image||'',u:exactProductUrl(it.url||''),ct:it.contacts||{},sp:it.specs||null};
  const bytes=new TextEncoder().encode(JSON.stringify(data));
  let bin='';bytes.forEach(b=>bin+=String.fromCharCode(b));
  return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function decodeProduct(code){
  try{
    const b64=code.replace(/-/g,'+').replace(/_/g,'/');
    const bin=atob(b64+'='.repeat((4-b64.length%4)%4));
    const bytes=Uint8Array.from(bin,ch=>ch.charCodeAt(0));
    const d=JSON.parse(new TextDecoder().decode(bytes));
    if(!d||!d.t||!num(d.p))return null;
    return cleanItem({title:d.t,price:d.p,shop:d.s,verified:d.v===1,city:d.c,image:d.i,url:d.u,
      telegram:d.ct&&d.ct.telegram,whatsapp:d.ct&&d.ct.whatsapp,
      instagram:d.ct&&d.ct.instagram,phone:d.ct&&d.ct.phone,contact:d.ct&&d.ct.map,address:d.ct&&d.ct.address,specs:d.sp},'detail','');
  }catch(e){return null;}
}
function contactBtn(label,href,cls){
  const a=document.createElement('a');a.className='contact-btn '+(cls||'');
  a.textContent=label;a.href=href;a.target='_blank';a.rel='noopener noreferrer nofollow';
  return a;
}
function openProductDetail(it,push=true){
  if(!it)return;
  if(it.resolveUrl&&!it._resolved&&!exactProductUrl(it.url||'')&&!Object.keys(it.contacts||{}).length){
    it._resolved=true;
    fetchJSON(API_BASE.replace(/\/$/,'')+it.resolveUrl,20000).then(d=>{
      const fixed=cleanItem({title:it.title,price:it.price,shop:d?.seller||it.shop,city:it.city,image:it.image,
        url:d?.website||d?.url||'',contact:d?.contact,contacts:d?.contact,specs:it.specs},it.source,it.sourceName);
      if(fixed&&(fixed.url||Object.keys(fixed.contacts||{}).length||fixed.shop!==it.shop)){
        Object.assign(it,fixed,{resolveUrl:it.resolveUrl,_resolved:true});
        if(!$('#modal').hidden)openProductDetail(it,false);
      }
    }).catch(()=>{});
  }
  if(push){
    const hash='#p='+encodeProduct(it);
    if(location.hash!==hash)history.pushState(null,'',location.pathname+location.search+hash);
  }
  const body=$('#modalBody');body.replaceChildren();
  const wrap=document.createElement('div');wrap.className='detail';
  const media=document.createElement('div');media.className='detail-media';
  if(it.image){
    const im=document.createElement('img');im.alt=it.title;im.src=it.image;
    im.addEventListener('error',()=>im.replaceWith(cardPlaceholder()));
    media.appendChild(im);
  }else media.appendChild(cardPlaceholder());
  const info=document.createElement('div');info.className='detail-info';
  const h=document.createElement('h3');h.className='detail-title';h.textContent=it.title;
  const shopLine=document.createElement('p');shopLine.className='detail-shop';
  shopLine.appendChild(shopLineEl(it,'shop-line detail-shop-line'));
  if(it.city){const c=document.createElement('span');c.textContent='، شهر: '+it.city;shopLine.appendChild(c);}
  const price=document.createElement('div');price.className='detail-price';
  price.textContent=faNum(it.price)+' تومان';
  const note=document.createElement('p');note.className='detail-note';
  note.textContent='قیمت و موجودی ممکنه تغییر کرده باشه. قبل پرداخت، با فروشنده چک کن.';
  info.append(h,shopLine,price,note);

  const actions=document.createElement('div');actions.className='detail-actions';
  const storeUrl=exactProductUrl(it.url||'');
  const shopName=shopPhrase(it);
  const ct=it.contacts||{};
  if(storeUrl)actions.appendChild(contactBtn('خرید از '+shopName,storeUrl,'primary'));
  if(ct.phone){
    const a=contactBtn('',ct.phone.startsWith('tel:')?ct.phone:'tel:'+phoneDisplay(ct.phone),'phone');
    const label=document.createElement('span');label.textContent='تماس با '+shopName;
    const numEl=document.createElement('span');numEl.className='phone-num';numEl.dir='ltr';
    numEl.textContent=phoneDisplay(ct.phone);
    a.append(label,numEl);a.removeAttribute('target');actions.appendChild(a);
  }
  if(ct.telegram)actions.appendChild(contactBtn('پیام در تلگرام '+shopName,ct.telegram,'telegram'));
  if(ct.whatsapp)actions.appendChild(contactBtn('پیام در واتساپ '+shopName,ct.whatsapp,'whatsapp'));
  if(ct.instagram)actions.appendChild(contactBtn('اینستاگرام '+shopName,ct.instagram,'instagram'));
  if(ct.address){const ad=document.createElement('p');ad.className='detail-note';ad.textContent='آدرس فروشگاه: '+ct.address;actions.appendChild(ad);}
  if(ct.map)actions.appendChild(contactBtn('مشاهده آدرس روی نقشه',ct.map,'map'));
  if(!actions.children.length){
    const none=document.createElement('p');none.className='detail-none';
    none.textContent='راه تماس مستقیم این فروشنده هنوز ثبت نشده. لینک موقت این صفحه رو نگه دار و کمی بعد دوباره سر بزن.';
    actions.appendChild(none);
  }
  const share=document.createElement('button');share.type='button';share.className='contact-btn share';
  share.textContent='کپی لینک موقت این محصول';
  share.addEventListener('click',()=>copyText(location.origin+location.pathname+'#p='+encodeProduct(it),'لینک موقت محصول کپی شد'));
  actions.appendChild(share);
  info.appendChild(actions);
  wrap.append(media,info);
  body.appendChild(wrap);

  const specsBox=document.createElement('div');specsBox.className='detail-specs';
  const specsHead=document.createElement('h3');specsHead.textContent='مشخصات محصول';
  specsBox.appendChild(specsHead);
  body.appendChild(specsBox);
  const renderSpecs=specs=>{
    const keys=Object.keys(specs||{});
    if(!keys.length){
      const empty=document.createElement('p');empty.className='detail-note';
      empty.textContent='مشخصات کامل این محصول هنوز از منابع معتبر برنگشته.';
      specsBox.appendChild(empty);return;
    }
    const table=document.createElement('table');table.className='compare-table';
    keys.forEach(k=>{
      const tr=document.createElement('tr');
      const th=document.createElement('th');th.textContent=k;
      const td=document.createElement('td');td.textContent=specs[k];
      tr.append(th,td);table.appendChild(tr);
    });
    specsBox.appendChild(table);
  };
  if(it.specs&&Object.keys(it.specs).length)renderSpecs(it.specs);
  else{
    const loading=document.createElement('p');loading.className='detail-note';
    loading.textContent='مشخصات داره از منابع معتبر بررسی میشه...';
    specsBox.appendChild(loading);
    fetchSpecs(it).then(r=>{loading.remove();renderSpecs(r.specs);}).catch(()=>{loading.remove();renderSpecs({});});
  }
  openModal('جزئیات محصول');
}
function openProductFromHash(){
  if(!location.hash.startsWith('#p='))return false;
  const it=decodeProduct(location.hash.slice(3));
  if(it){openProductDetail(it,false);return true;}
  return false;
}
window.addEventListener('hashchange',()=>{
  if(location.hash.startsWith('#p='))openProductFromHash();
  else if(!$('#modal').hidden)closeModal();
});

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
  const mediaBtn=document.createElement('button');mediaBtn.type='button';mediaBtn.className='card-media';
  mediaBtn.setAttribute('aria-label','مشاهده جزئیات '+it.title);
  mediaBtn.addEventListener('click',()=>openProductDetail(it));
  if(it.image){
    const im=document.createElement('img');im.loading='lazy';im.alt='';im.src=it.image;
    im.addEventListener('error',()=>{im.replaceWith(cardPlaceholder());});mediaBtn.appendChild(im);
  }else mediaBtn.appendChild(cardPlaceholder());
  card.appendChild(mediaBtn);
  const h=document.createElement('h3');
  const titleBtn=document.createElement('button');titleBtn.type='button';titleBtn.className='card-title-btn';
  titleBtn.textContent=it.title;
  titleBtn.addEventListener('click',()=>openProductDetail(it));
  h.appendChild(titleBtn);card.appendChild(h);
  const meta=document.createElement('div');meta.className='meta';
  meta.appendChild(shopLineEl(it));
  if(it.city){const c=document.createElement('span');c.textContent='شهر: '+it.city;meta.appendChild(c);}
  card.appendChild(meta);
  const price=document.createElement('div');price.className='price';
  price.textContent=faNum(it.price)+' ';
  const small=document.createElement('small');small.textContent='تومان';price.appendChild(small);
  card.appendChild(price);
  const actions=document.createElement('div');actions.className='card-actions';
  actions.appendChild(buyLink(it));
  if(exactProductUrl(it.url||'')||(it.contacts&&it.contacts.phone)){
    const detailBtn=document.createElement('button');detailBtn.type='button';detailBtn.className='detail-btn';
    detailBtn.textContent='جزئیات و مشخصات';
    detailBtn.addEventListener('click',()=>openProductDetail(it));
    actions.appendChild(detailBtn);
  }
  card.appendChild(actions);
  return card;
}
function renderFavs(){
  const favs=getFavs();
  const badge=$('#favCount');badge.hidden=!favs.length;badge.textContent=faNum(favs.length);
  $('#favEmpty').hidden=favs.length>0;
  $('#favGrid').replaceChildren(...favs.map((it,i)=>productCard(it,i+1,false)));
}
$('#favBtn').addEventListener('click',()=>$('#favorites').scrollIntoView({behavior:'smooth'}));

async function enrichUnknown(items,query){
  const cands=items.filter(it=>it.resolveUrl&&!it._resolved&&(it.shop==='فروشنده آنلاین'||!exactProductUrl(it.url||'')))
    .sort((a,b)=>relevance(a.title,query).tier-relevance(b.title,query).tier||a.price-b.price).slice(0,24);
  for(let i=0;i<cands.length;i+=6){
    await Promise.all(cands.slice(i,i+6).map(async it=>{
      it._resolved=true;
      try{
        const d=await fetchJSON(API_BASE.replace(/\/$/,'')+it.resolveUrl,15000);
        const fixed=cleanItem({title:it.title,price:it.price,shop:d?.seller||d?.shop||it.shop,city:d?.city||it.city,image:it.image,
          url:d?.website||d?.url||d?.link||'',contact:d?.contact,contacts:d?.contact,specs:it.specs},it.source,it.sourceName);
        if(fixed)Object.assign(it,fixed,{resolveUrl:it.resolveUrl,_resolved:true});
      }catch(e){}
    }));
  }
  return items;
}
/* ===== نتیجه‌ها ===== */
let allItems=[],currentQuery='',sortAsc=true;
const PAGE_SIZE=12;let shownCount=PAGE_SIZE,currentItems=[],currentCheapest=null,loadObserver=null;
function directLinks(q){return[];} /* لینک صفحه جستجو به جای محصول نمیاد */
function visibleItems(){
  const src=$('#sourceFilter').value;
  const hideAcc=$('#hideAccessories').checked&&!isAccessory(currentQuery);
  const newOnly=$('#newOnly').checked;
  const items=allItems.filter(it=>
    (src==='all'||it.shop===src)&&
    (!hideAcc||!relevance(it.title,currentQuery).accessory)&&
    (!newOnly||!USED.some(u=>norm(it.title).includes(norm(u))))
  );
  /* اول خود محصول و مرتبط‌ترینا، بعد ارزون‌ترین توی هر سطح. وسایل جانبی همیشه آخرن */
  items.forEach(it=>{const r=relevance(it.title,currentQuery);it._tier=r.tier;it._score=r.score;it._accessory=r.accessory;});
  items.sort((a,b)=>a._tier-b._tier||(sortAsc?a.price-b.price:b.price-a.price)||b._score-a._score);
  return items;
}
function updateLoadMore(){
  const wrap=$('#loadMoreWrap'),total=currentItems.length;
  wrap.hidden=!total;
  $('#shownCount').textContent=faNum(Math.min(shownCount,total))+' از '+faNum(total)+' نتیجه نشون داده شده';
  $('#loadMoreBtn').hidden=shownCount>=total;
  if(loadObserver)loadObserver.disconnect();
  if(shownCount<total&&'IntersectionObserver' in window){
    loadObserver=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))loadMoreResults();},{rootMargin:'700px 0px'});
    loadObserver.observe($('#loadMoreSentinel'));
  }
}
function appendBatch(from,to){
  const frag=document.createDocumentFragment();
  currentItems.slice(from,to).forEach((it,i)=>frag.appendChild(productCard(it,from+i+1,sortAsc&&it.price===currentCheapest)));
  $('#cards').appendChild(frag);
}
function loadMoreResults(){
  if(shownCount>=currentItems.length)return;
  const from=shownCount;shownCount=Math.min(currentItems.length,shownCount+PAGE_SIZE);
  appendBatch(from,shownCount);updateLoadMore();
}
$('#loadMoreBtn').addEventListener('click',loadMoreResults);
function renderResults(scroll=true,reset=scroll){
  if(!allItems.length)return;
  const items=visibleItems();currentItems=items;
  if(reset)shownCount=PAGE_SIZE;
  shownCount=Math.max(PAGE_SIZE,Math.min(shownCount,items.length||PAGE_SIZE));
  $('#resultsSection').hidden=false;
  $('#resultsTitle').textContent='قیمتای «'+currentQuery+'»';
  const shopCount=new Set(items.map(i=>i.shop).filter(x=>x&&x!=='فروشنده آنلاین')).size;
  $('#resultsMeta').textContent=faNum(items.length)+' نتیجه از '+faNum(shopCount)+' فروشگاه، اول خود محصول و مرتبط‌ترینا، بعد '+(sortAsc?'ارزون‌ترین':'گرون‌ترین');
  /* خلاصه قیمت از خود محصول حساب میشه، نه وسایل جانبی */
  const tier0=/\d/.test(currentQuery)?items.filter(i=>!i._accessory&&i._tier===0):[];
  const exactItems=tier0.length?tier0:items.filter(i=>!i._accessory&&i._tier<=1);
  const mainItems=exactItems.length?exactItems:items.filter(i=>!i._accessory);
  const prices=(mainItems.length?mainItems:items).map(i=>i.price).sort((a,b)=>a-b);
  const summary=$('#summary');summary.replaceChildren();
  if(prices.length){
    const median=prices[Math.floor(prices.length/2)];
    [['ارزون‌ترین',faNum(prices[0])+' تومان',true],['قیمت میانی',faNum(median)+' تومان',false],
     ['گرون‌ترین',faNum(prices[prices.length-1])+' تومان',false],['تعداد نتیجه',faNum(items.length),false]
    ].forEach(([labelText,value,best])=>{
      const d=document.createElement('div');d.className='sum-card'+(best?' best':'');
      const s=document.createElement('small');s.textContent=labelText;
      const b=document.createElement('b');b.textContent=value;
      d.append(s,b);summary.appendChild(d);
    });
  }
  currentCheapest=prices.length?prices[0]:null;
  $('#cards').replaceChildren();appendBatch(0,Math.min(shownCount,items.length));updateLoadMore();
  $('#emptyFiltered').hidden=items.length>0;
  if(scroll)$('#resultsSection').scrollIntoView({behavior:'smooth',block:'start'});
}
['sourceFilter','hideAccessories','newOnly'].forEach(id=>$('#'+id).addEventListener('change',()=>renderResults(false,true)));
$('#sortBtn').addEventListener('click',()=>{
  sortAsc=!sortAsc;
  $('#sortBtn').textContent=sortAsc?'ارزون‌ترین اول ↓':'گرون‌ترین اول ↑';
  $('#sortBtn').setAttribute('aria-pressed',String(!sortAsc));
  renderResults(false,true);
});
function rebuildSourceFilter(){
  const sel=$('#sourceFilter');const current=sel.value;
  const seen=new Map();allItems.forEach(i=>{if(i.shop)seen.set(i.shop,i.shop);});
  sel.replaceChildren();
  const all=document.createElement('option');all.value='all';all.textContent='همه فروشگاها';sel.appendChild(all);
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
  /* نمایش فوری آخرین نتیجه سالم همان جستجو، بعد به‌روزرسانی زنده */
  const stale=store.get('pingyou-lastgood:'+norm(q),null);
  if(stale?.items?.length){allItems=stale.items;rebuildSourceFilter();renderResults(false);p.textContent='داریم قیمتا رو تازه می‌کنیم...';}
  status.scrollIntoView({behavior:'smooth',block:'center'});
  try{
    allItems=API_BASE?await searchViaApi(q):await searchDirect(q);
  }catch(e){allItems=[];}
  const seen=new Set();
  allItems=allItems.filter(it=>{const k=it.source+'|'+norm(it.title)+'|'+it.price;if(seen.has(k))return false;seen.add(k);return true;});
  status.hidden=true;
  if(allItems.length){
    p.textContent='داریم فروشنده و لینک خریدا رو کامل می‌کنیم...';status.hidden=false;
    await enrichUnknown(allItems,q).catch(()=>{});status.hidden=true;
    rebuildSourceFilter();
    recordHistory(q,Math.min(...allItems.filter(i=>!relevance(i.title,q).accessory).map(i=>i.price).concat(allItems.map(i=>i.price))));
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
const EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
async function postJSON(path,body){
  const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),15000);
  try{
    const res=await fetch(API_BASE.replace(/\/$/,'')+path,{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(body),signal:ctrl.signal});
    const data=await res.json().catch(()=>({}));
    if(!res.ok||data.ok===false)throw new Error(data.error||('http '+res.status));
    return data;
  }finally{clearTimeout(timer);}
}
$('#alertForm').addEventListener('submit',async e=>{
  e.preventDefault();
  if(e.target.querySelector('[name="website"]')?.value)return; /* تله اسپم */
  const product=$('#alertProduct').value.trim().slice(0,100);
  const price=num($('#alertPrice').value.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
  const email=$('#alertContact').value.trim().slice(0,120);
  if(!product||!price){toast('نام محصول و قیمت هدف رو درست بنویس');return;}
  if(!EMAIL_RE.test(email)){toast('یه ایمیل درست بنویس تا هشدار رو بفرستیم');return;}
  const btn=e.target.querySelector('button[type="submit"]');
  if(btn){btn.disabled=true;btn.textContent='در حال ثبت...';}
  let synced=false,emailSent=false;
  try{
    const data=await postJSON('/alert',{product,price,email});
    synced=true;emailSent=data.emailSent===true;
  }catch(err){synced=false;}
  store.set(ALERT_KEY,[{product,price,contact:email,synced,at:Date.now()},...store.get(ALERT_KEY,[])].slice(0,30));
  e.target.reset();renderAlerts();
  if(btn){btn.disabled=false;btn.textContent='ثبت هشدار';}
  if(synced&&emailSent)toast('هشدار قیمتت ثبت شد 🔔 ایمیل تایید رو چک کن');
  else if(synced)toast('هشدار قیمتت ثبت شد، ولی ایمیل تایید فعلا ارسال نشد');
  else toast('ثبت هشدار روی سرور نشد. اینجا نگهش داشتیم، یه کم بعد دوباره بزن');
});
$('#newsletterForm').addEventListener('submit',async e=>{
  e.preventDefault();
  if(e.target.querySelector('[name="website"]')?.value)return;
  const email=$('#newsletterEmail').value.trim().slice(0,120);
  if(!EMAIL_RE.test(email)){toast('یه ایمیل درست بنویس');return;}
  const btn=e.target.querySelector('button[type="submit"]');
  if(btn){btn.disabled=true;btn.textContent='در حال ثبت...';}
  store.set('pingyou-newsletter',email);
  try{
    const data=await postJSON('/subscribe',{email});
    e.target.reset();
    if(data.emailSent===true)toast('عضویتت ثبت شد 🎉 ایمیل تایید رو چک کن');
    else toast('عضویتت ثبت شد، ولی ایمیل تایید فعلا ارسال نشد');
  }catch(err){
    toast('عضویت روی سرور ثبت نشد. ایمیلت رو اینجا نگه داشتیم، یه کم بعد دوباره بزن');
  }finally{
    if(btn){btn.disabled=false;btn.textContent='عضویت';}
  }
});

/* ===== نصب اپ، سرویس‌ورکر، حریم خصوصی، آمار ===== */
let installPrompt=null;
const installBtns=[$('#installBtn'),$('#installBtnHero')].filter(Boolean);
const isStandalone=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function showInstallBtns(show){installBtns.forEach(b=>{b.hidden=!show;});}
if(!isStandalone)showInstallBtns(true);
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();installPrompt=e;
  if(!isStandalone)showInstallBtns(true);
});
async function promptInstall(){
  if(!installPrompt){
    toast(isIOS?'دکمه اشتراک‌گذاری سافاری رو بزن و Add to Home Screen رو انتخاب کن':'از منوی سه‌نقطه کروم گزینه Install app یا افزودن به صفحه اصلی رو بزن');
    return;
  }
  installPrompt.prompt();
  const choice=await installPrompt.userChoice;
  installPrompt=null;
  if(choice&&choice.outcome==='accepted')showInstallBtns(false);
}
installBtns.forEach(b=>b.addEventListener('click',promptInstall));
window.addEventListener('appinstalled',()=>{installPrompt=null;showInstallBtns(false);const h=$('#iosInstallHint');if(h)h.hidden=true;});
if(isIOS&&!isStandalone){const h=$('#iosInstallHint');if(h)h.hidden=false;}
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('/sw.js',{scope:'/'}).then(r=>r.update()).catch(()=>{});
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

/* دکمه مگامنو */
(function(){
  const btn=$('#megaBtn'),wrap=$('#megaWrap');
  if(btn&&wrap){
    btn.addEventListener('click',()=>{wrap.hidden?openMega():closeMega();});
    wrap.querySelectorAll('[data-mega-close]').forEach(el=>el.addEventListener('click',closeMega));
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMega();});
  }
  const allBtn=$('#allCatsBtn');
  if(allBtn)allBtn.addEventListener('click',openMega);
})();

/* لینک موقت محصول: اگه آدرس هش محصول داشت، همون صفحه جزئیات باز میشه */
openProductFromHash();
