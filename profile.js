/* Public company profile: confirmed company information and business-oriented copy. */
(() => {
const copy = {
 en: [
  'Company profile', 'Food supply across international markets',
  'Registered in Iran in 1999, Hambazan Farhikhteh operates within the international food supply chain, specializing in sourcing, importing and exporting food products to meet cross-border commercial needs.',
  'Our commercial activities span the Middle East and Eurasia, including Türkiye and Russia. As we look ahead, we aim to broaden this regional presence by developing new trading relationships and entering additional markets.',
  'Founder and CEO', 'Zh.Khaleghi', 'Iran', 'Middle East', 'Eurasia',
  'Illustration of the company’s geographic focus. Connections do not represent shipping routes.',
  'Pause rotation', 'Resume rotation', 'Office telephone', 'Shabnam Complex, Shabnam Cul-de-sac, South Pasdaran Street, Karaj, Alborz Province, Iran', 'Direct line to the CEO', 'General enquiries', 'CEO’s office'
 ],
 fa: [
  'معرفی شرکت', 'تأمین مواد غذایی در بازارهای بین‌المللی',
  'شرکت همبازان فرهیخته که در سال ۱۹۹۹ میلادی در ایران به ثبت رسیده است، در زنجیره تأمین بین‌المللی مواد غذایی فعالیت دارد. حوزه تخصصی شرکت، تأمین، واردات و صادرات محصولات غذایی با هدف پاسخ‌گویی به نیازهای تجاری فرامرزی است.',
  'فعالیت‌های تجاری همبازان فرهیخته بازارهای خاورمیانه و اوراسیا، از جمله ترکیه و روسیه، را در بر می‌گیرد. چشم‌انداز شرکت، گسترش حضور منطقه‌ای از طریق توسعه روابط تجاری و ورود به بازارهای جدید است.',
  'بنیان‌گذار و مدیرعامل', 'ژیان خالقی', 'ایران', 'خاورمیانه', 'اوراسیا',
  'نمایی از محدوده جغرافیایی فعالیت شرکت؛ خطوط ارتباطی نشان‌دهنده مسیرهای واقعی حمل‌ونقل نیستند.',
  'توقف چرخش', 'ادامه چرخش', 'تلفن دفتر', 'ایران، استان البرز، کرج، خیابان پاسداران جنوبی، بن‌بست شبنم، مجتمع شبنم', 'ارتباط مستقیم با مدیرعامل', 'مکاتبات عمومی', 'دفتر مدیرعامل'
 ],
 ar: [
  'نبذة عن الشركة', 'توريد الأغذية للأسواق الدولية',
  'سُجّلت شركة همبازان فرهيخته في إيران عام 1999، وتعمل ضمن سلسلة الإمداد الغذائي الدولية، متخصصة في توريد المنتجات الغذائية واستيرادها وتصديرها لتلبية المتطلبات التجارية عبر الحدود.',
  'يمتد النشاط التجاري للشركة إلى أسواق الشرق الأوسط وأوراسيا، بما فيها تركيا وروسيا. وتتطلع الشركة إلى تعزيز حضورها الإقليمي عبر تطوير علاقات تجارية جديدة ودخول أسواق إضافية.',
  'المؤسس والرئيس التنفيذي', 'Zh.Khaleghi', 'إيران', 'الشرق الأوسط', 'أوراسيا',
  'تصوّر للمناطق الجغرافية التي تركز عليها الشركة؛ الخطوط لا تمثّل مسارات الشحن الفعلية.',
  'إيقاف الدوران', 'استئناف الدوران', 'هاتف المكتب', 'إيران، محافظة ألبرز، كرج، شارع باسداران الجنوبي، زقاق شبنم المغلق، مجمع شبنم', 'الخط المباشر للرئيس التنفيذي', 'الاستفسارات العامة', 'مكتب الرئيس التنفيذي'
 ],
 de: [
  'Unternehmensprofil', 'Lebensmittel für internationale Märkte',
  'Hambazan Farhikhteh wurde 1999 im Iran registriert. Das Unternehmen ist in der internationalen Lebensmittel-Lieferkette tätig und auf die Beschaffung sowie den Import und Export von Lebensmitteln ausgerichtet, um grenzüberschreitende Handelsbedürfnisse zu bedienen.',
  'Unsere Geschäftstätigkeit erstreckt sich über den Nahen Osten und Eurasien, einschließlich der Türkei und Russlands. Künftig möchten wir unsere regionale Präsenz durch neue Handelsbeziehungen und die Erschließung weiterer Märkte ausbauen.',
  'Gründer und Geschäftsführer', 'Zh.Khaleghi', 'Iran', 'Naher Osten', 'Eurasien',
  'Darstellung des geografischen Geschäftsschwerpunkts; die Verbindungen sind keine tatsächlichen Transportrouten.',
  'Drehung pausieren', 'Drehung fortsetzen', 'Bürotelefon', 'Shabnam-Komplex, Sackgasse Shabnam, Pasdaran-Straße Süd, Karadsch, Provinz Alborz, Iran', 'Direkt zur Geschäftsführung', 'Allgemeine Anfragen', 'Büro der Geschäftsführung'
 ],
 ru: [
  'Профиль компании', 'Поставки продуктов питания на международные рынки',
  'Компания Hambazan Farhikhteh зарегистрирована в Иране в 1999 году. Она работает в международной цепочке поставок продовольствия, специализируясь на поставках, импорте и экспорте продуктов питания для удовлетворения потребностей трансграничной торговли.',
  'Коммерческая деятельность охватывает рынки Ближнего Востока и Евразии, включая Турцию и Россию. Компания стремится расширять своё региональное присутствие, развивая новые торговые связи и выходя на дополнительные рынки.',
  'Основатель и генеральный директор', 'Zh.Khaleghi', 'Иран', 'Ближний Восток', 'Евразия',
  'Иллюстрация географических направлений деятельности компании; линии не обозначают реальные маршруты перевозок.',
  'Приостановить вращение', 'Возобновить вращение', 'Телефон офиса', 'Иран, провинция Альборз, Кередж, улица Южная Пасдаран, тупик Шабнам, комплекс Шабнам', 'Прямая линия генерального директора', 'Общие вопросы', 'Офис генерального директора'
 ],
 zh: [
  '企业概况', '服务国际市场的食品供应业务',
  'Hambazan Farhikhteh 于1999年在伊朗注册成立，立足国际食品供应链，专注于食品采购、进口及出口业务，以满足跨境贸易的商业需求。',
  '公司业务覆盖中东及欧亚地区，包括土耳其和俄罗斯。展望未来，我们致力于发展新的贸易伙伴关系、开拓更多市场，进一步拓展区域业务布局。',
  '创始人兼首席执行官', 'Zh.Khaleghi', '伊朗', '中东', '欧亚地区',
  '公司业务重点区域示意。图中连线不代表实际运输路线。',
  '暂停旋转', '继续旋转', '办公电话', '伊朗厄尔布尔士省卡拉季市，帕斯达兰南街，沙布纳姆尽头巷，沙布纳姆综合楼', '首席执行官直线', '一般咨询', '首席执行官办公室'
 ],
 tr: [
  "Şirket profili",
  "Uluslararası pazarlara gıda tedariki",
  "1999 yılında İran’da tescil edilen Hambazan Farhikhteh, uluslararası gıda tedarik zincirinde faaliyet göstermektedir. Şirket, sınır ötesi ticari ihtiyaçlara yönelik gıda ürünlerinin tedariki, ithalatı ve ihracatında uzmanlaşmıştır.",
  "Ticari faaliyetlerimiz, Türkiye ve Rusya dâhil olmak üzere Orta Doğu ve Avrasya pazarlarını kapsamaktadır. Yeni ticari ilişkiler geliştirerek ve farklı pazarlara açılarak bölgesel varlığımızı genişletmeyi hedefliyoruz.",
  "Kurucu ve Genel Müdür",
  "Zh.Khaleghi",
  "İran",
  "Orta Doğu",
  "Avrasya",
  "Şirketin coğrafi faaliyet alanının temsili görünümü; gerçek sevkiyat güzergâhlarını göstermez.",
  "Dönüşü duraklat",
  "Dönüşü sürdür",
  "Ofis telefonu",
  "Shabnam Sitesi, Shabnam Çıkmazı, Güney Pasdaran Caddesi, Kerec (Karaj), Elburz Eyaleti, İran",
  "Genel Müdür doğrudan hattı",
  "Genel talepler",
  "Genel Müdürlük"
]
};
window.HF_PROFILE = Object.freeze(copy);
})();
