/* First-party localized market explorer, functional with or without WebGL. */
(() => {
'use strict';
const strings = {
 en: ['MARKET FOOTPRINT','Our geography, at a glance.','Regional focus','MIDDLE EAST · EURASIA','Confirmed market examples','Drag to explore','Overview','Iran','Türkiye','Russia','Illustrative market presence, not verified shipment routes, volumes or exclusive territories.','Explore markets','Zoom out','Zoom in','Reset globe view','Middle East & Eurasia','Our trading focus spans the Middle East and Eurasia, connecting food sourcing with cross-border commercial opportunities.','Iran · Registered base','Registered in Iran in 1999, with the company office in Karaj, Alborz.','Türkiye · Example market','Türkiye is among the company’s confirmed markets in the region.','Russia · Example market','Russia is among the company’s confirmed markets in Eurasia.'],
 fa: ['گسترهٔ بازار','جغرافیای فعالیت ما در یک نگاه','تمرکز منطقه‌ای','خاورمیانه · اوراسیا','نمونه بازارهای تأییدشده','برای کاوش بکشید','نمای کلی','ایران','ترکیه','روسیه','این نما محدودهٔ فعالیت را نشان می‌دهد، نه مسیر حمل، حجم مبادلات یا قلمرو انحصاری.','کاوش بازارها','کوچک‌نمایی','بزرگ‌نمایی','بازنشانی نما','خاورمیانه و اوراسیا','تمرکز تجاری شرکت بر خاورمیانه و اوراسیاست؛ جایی که تأمین مواد غذایی با فرصت‌های تجارت فرامرزی پیوند می‌خورد.','ایران · مبدأ ثبت','ثبت رسمی شرکت در ایران در سال ۱۹۹۹؛ دفتر شرکت در کرج، استان البرز قرار دارد.','ترکیه · نمونه بازار','ترکیه از بازارهای تأییدشدهٔ شرکت در این منطقه است.','روسیه · نمونه بازار','روسیه از بازارهای تأییدشدهٔ شرکت در اوراسیاست.'],
 ar: ['النطاق التجاري','جغرافيا أعمالنا في لمحة','تركيز إقليمي','الشرق الأوسط · أوراسيا','أمثلة على الأسواق المؤكدة','اسحب للاستكشاف','نظرة عامة','إيران','تركيا','روسيا','عرض توضيحي للأسواق، وليس مسارات شحن مؤكدة أو أحجام تجارة أو مناطق حصرية.','استكشف الأسواق','تصغير','تكبير','إعادة ضبط العرض','الشرق الأوسط وأوراسيا','يمتد تركيزنا التجاري عبر الشرق الأوسط وأوراسيا، رابطاً توريد الأغذية بالفرص التجارية العابرة للحدود.','إيران · بلد التسجيل','سُجّلت الشركة في إيران عام 1999، ويقع مكتبها في كرج بمحافظة ألبرز.','تركيا · مثال على السوق','تركيا من الأسواق المؤكدة للشركة في المنطقة.','روسيا · مثال على السوق','روسيا من الأسواق المؤكدة للشركة في أوراسيا.'],
 de: ['MARKTPRÄSENZ','Unsere Wirtschaftsregionen im Überblick.','Regionaler Fokus','NAHER OSTEN · EURASIEN','Bestätigte Beispielmärkte','Zum Erkunden ziehen','Übersicht','Iran','Türkei','Russland','Veranschaulichung der Marktpräsenz, keine bestätigten Transportwege, Handelsmengen oder Exklusivgebiete.','Märkte erkunden','Verkleinern','Vergrößern','Ansicht zurücksetzen','Naher Osten & Eurasien','Unser Handelsfokus verbindet die Lebensmittelbeschaffung mit grenzüberschreitenden Geschäftsmöglichkeiten im Nahen Osten und in Eurasien.','Iran · Registrierungsland','1999 im Iran registriert; Unternehmensbüro in Karadsch, Provinz Alborz.','Türkei · Beispielmarkt','Die Türkei zählt zu den bestätigten Märkten des Unternehmens in der Region.','Russland · Beispielmarkt','Russland zählt zu den bestätigten Märkten des Unternehmens in Eurasien.'],
 ru: ['ГЕОГРАФИЯ РЫНКОВ','Наши рынки: общий обзор','Региональный фокус','БЛИЖНИЙ ВОСТОК · ЕВРАЗИЯ','Подтверждённые примеры рынков','Перетащите для просмотра','Обзор','Иран','Турция','Россия','Иллюстрация присутствия на рынках, а не подтверждённые маршруты, объёмы поставок или эксклюзивные территории.','Изучить рынки','Уменьшить','Увеличить','Сбросить вид','Ближний Восток и Евразия','Наш торговый фокус охватывает Ближний Восток и Евразию, объединяя поставки продовольствия с возможностями международной торговли.','Иран · Страна регистрации','Компания зарегистрирована в Иране в 1999 году; офис находится в Кередже, провинция Альборз.','Турция · Пример рынка','Турция входит в число подтверждённых рынков компании в регионе.','Россия · Пример рынка','Россия входит в число подтверждённых рынков компании в Евразии.'],
 zh: ['市场布局','一览我们的业务区域','区域重点','中东 · 欧亚地区','已确认的市场示例','拖动以探索','概览','伊朗','土耳其','俄罗斯','示意市场覆盖范围，不代表已确认的运输路线、贸易量或独家经营区域。','探索市场','缩小','放大','重置视图','中东与欧亚地区','业务重点覆盖中东及欧亚地区，将食品采购与跨境商业机会相连接。','伊朗 · 注册地','公司于1999年在伊朗注册，办公室位于厄尔布尔士省卡拉季。','土耳其 · 市场示例','土耳其是公司在该区域已确认的市场之一。','俄罗斯 · 市场示例','俄罗斯是公司在欧亚地区已确认的市场之一。'],
 tr: [
  "PAZAR COĞRAFYASI",
  "Faaliyet coğrafyamıza genel bakış",
  "Bölgesel odak",
  "ORTA DOĞU · AVRASYA",
  "Teyit edilmiş pazar örnekleri",
  "Keşfetmek için sürükleyin",
  "Genel bakış",
  "İran",
  "Türkiye",
  "Rusya",
  "Bu harita pazar varlığını temsil eder; teyit edilmiş sevkiyat güzergâhlarını, ticaret hacimlerini veya münhasır bölgeleri göstermez.",
  "Pazarları keşfedin",
  "Uzaklaştır",
  "Yakınlaştır",
  "Küre görünümünü sıfırla",
  "Orta Doğu ve Avrasya",
  "Ticari faaliyetlerimizin odağı Orta Doğu ve Avrasya; gıda tedarikini sınır ötesi ticari fırsatlarla buluşturuyoruz.",
  "İran · Tescil ülkesi",
  "Şirket 1999 yılında İran’da tescil edilmiştir. Ofisi Elburz eyaletinin Kerec (Karaj) kentindedir.",
  "Türkiye · Pazar örneği",
  "Türkiye, şirketin bölgede faaliyet gösterdiği teyit edilmiş pazarlardan biridir.",
  "Rusya · Pazar örneği",
  "Rusya, şirketin Avrasya’da faaliyet gösterdiği teyit edilmiş pazarlardan biridir."
]
};
const keys=['overline','title','status','stageLabel','legend','drag','overview','iran','turkiye','russia','disclaimer'];
const markets=['overview','iran','turkiye','russia'];
const figure=document.querySelector('#trade-figure');
const buttons=[...figure.querySelectorAll('[data-market]')];
const stage=figure.querySelector('.trade-stage');
let selected='overview';
const locale=()=>document.documentElement.dataset.locale || 'en';
function render() {
 const t=strings[locale()]||strings.en, i=markets.indexOf(selected);
 figure.querySelectorAll('[data-trade]').forEach(node=>{node.textContent=t[keys.indexOf(node.dataset.trade)]});
 figure.querySelector('.trade-markets').setAttribute('aria-label',t[11]);
 for (const [j,key] of ['out','in','reset'].entries()) figure.querySelector('[data-map-action="'+key+'"]').setAttribute('aria-label',t[12+j]);
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.market===selected)));
 figure.querySelector('.trade-detail-index').textContent=String(i+1).padStart(2,'0')+' / 04';
 figure.querySelector('#trade-market-title').textContent=t[15+i*2];
 figure.querySelector('#trade-market-description').textContent=t[16+i*2];
 const fallback=stage.querySelector('.trade-fallback');
 const next='./assets/maps/globe-'+selected+'.webp';
 if(fallback.getAttribute('src')!==next) fallback.src=next;
}
function select(key) {
 if(!markets.includes(key)) return;
 selected=key;render();
 figure.dispatchEvent(new CustomEvent('hf:market',{detail:{key}}));
}
buttons.forEach(b=>b.addEventListener('click',()=>select(b.dataset.market)));
window.addEventListener('hf:languagechange',render);
window.HF_TRADE=Object.freeze({select,selected:()=>selected});
render();
})();
