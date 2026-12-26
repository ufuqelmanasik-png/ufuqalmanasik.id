/* ================= CMS KONTEN (lokal) ================= */
const CMS_KEY='ufuq_cms_v1';
const CMS_LANGS=['id','en','ar'];
const deepClone=o=>JSON.parse(JSON.stringify(o));
const uid=prefix=>prefix+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
let CMS=null, cmsTab='ringkasan', cmsEdit=null, cmsLang='id', cmsTPEdit=null;

function decodeHtml(html){const t=document.createElement('textarea');t.innerHTML=String(html??'');return t.value;}
function buildSiteTextDefaults(){
  const q=s=>document.querySelector(s);
  const stats=[...document.querySelectorAll('.stat')].map(el=>({
    v:el.querySelector('b').textContent,
    l:el.querySelector('span').textContent
  }));
  const base={
    heroTitle:decodeHtml(q('.hero-title').innerHTML),
    heroDesc:decodeHtml(q('.hero-desc').innerHTML),
    ctaPrimary:q('[data-i18n="hero.ctaPrimary"]').textContent,
    ctaGhost:q('[data-i18n="hero.ctaGhost"]').textContent,
    canvasTag:q('[data-i18n="hero.canvasTag"]').textContent,
    about:decodeHtml(q('[data-i18n-html="footer.about"]').innerHTML),
    stats
  };
  const mk=L=>({
    heroTitle:TR[L]['hero.titleHtml'],
    heroDesc:TR[L]['hero.descHtml'],
    ctaPrimary:TR[L]['hero.ctaPrimary'],
    ctaGhost:TR[L]['hero.ctaGhost'],
    canvasTag:TR[L]['hero.canvasTag'],
    about:TR[L]['footer.about'],
    stats:stats.map((x,i)=>({v:x.v,l:TR[L]['stat'+(i+1)]||x.l}))
  });
  return {id:base,en:mk('en'),ar:mk('ar')};
}
const SITE_TEXT_DEFAULT=buildSiteTextDefaults();

function sanitizeRich(html){
  const tpl=document.createElement('template');
  tpl.innerHTML=String(html??'');
  const allowed=new Set(['P','BR','STRONG','B','EM','I','OL','UL','LI','H3','H4','A','SPAN']);
  tpl.content.querySelectorAll('*').forEach(el=>{
    if(el.tagName==='IMG'){
      const src=el.getAttribute('src')||'';
      if(!/^(https?:|data:image\/(?:png|jpe?g|webp|gif);)/i.test(src)){el.remove();return;}
      el.setAttribute('src',src);
      el.setAttribute('alt',el.getAttribute('alt')||'');
      el.setAttribute('loading','lazy');
      el.setAttribute('decoding','async');
      el.setAttribute('style','max-width:100%;height:auto;border-radius:10px;margin:8px 0');
      return;
    }
    if(!allowed.has(el.tagName)){el.replaceWith(...el.childNodes);return;}
    [...el.attributes].forEach(a=>{
      if(el.tagName==='A'&&a.name==='href')return;
      el.removeAttribute(a.name);
    });
    if(el.tagName==='A'){
      const href=el.getAttribute('href')||'';
      if(!/^(https?:|mailto:|#|\/)/i.test(href))el.removeAttribute('href');
      el.setAttribute('rel','noopener');
    }
  });
  return tpl.innerHTML;
}


const INVEST_CONFIG_DEFAULT={
  eyebrow:'Investasi · Kemitraan · Ekspansi Indonesia–Arab Saudi',
  heroTitle:'Peluang Investasi & Kerja Sama Ekosistem Haji, Umroh, dan Bisnis Arab Saudi',
  heroDesc:'Pilih skema partisipasi jangka pendek, menengah, atau panjang yang terstruktur, transparan, dan dikawal langsung oleh PIC Investasi & Ekspansi Usaha bersama jaringan mitra resmi Indonesia–Arab Saudi.',
  picName:'PIC Investasi & Ekspansi Usaha',
  picRole:'PIC khusus investasi, kemitraan, dan ekspansi usaha',
  picScope:'Menerima minat investor, menyaring bidang, mengoordinasikan PIC teknis dan Finance, lalu meneruskan keputusan ke Super Admin.',
  picWhatsapp:'',
  picEmail:'',
  brochureUrl:'',
  meetingUrl:'',
  disclaimer:'Angka pasar bersumber dari publikasi resmi yang ditautkan. Simulasi bersifat ilustratif dan bukan janji atau jaminan imbal hasil. Seluruh kerja sama dan persyaratan perizinan mengikuti uji tuntas hukum, pajak, dan kesepakatan tertulis.',
  showSimulator:true,
  showCrMap:true
};
const INVEST_HORIZONS_DEFAULT=[
  {
    id:'pendek',cls:'short',tag:'Jangka Pendek · 3–12 Bulan',status:'Dibuka',
    title:'Investasi Operasional & Musiman',
    minTicket:'Mulai Rp 150 Juta / USD 10.000',tenor:'3–12 Bulan',
    estReturn:'Skema bagi hasil per siklus (indikatif, non-garansi)',
    desc:'Skema partisipasi operasional cepat untuk siklus keberangkatan Umroh, musim Ramadhan, dan layanan darat Tanah Suci.',
    points:[
      'Pembiayaan batch paket umroh reguler & rombongan grup',
      'Charter & operasional armada transportasi Jeddah–Makkah–Madinah',
      'Layanan handling, perlengkapan, dan ziarah musiman'
    ]
  },
  {
    id:'menengah',cls:'mid',tag:'Jangka Menengah · 1–3 Tahun',status:'Dibuka',
    title:'Ekspansi Aset & Kemitraan Jaringan',
    minTicket:'Mulai Rp 500 Juta / USD 35.000',tenor:'1–3 Tahun',
    estReturn:'Bagi hasil berkala / kontrak aset (indikatif, non-garansi)',
    desc:'Penguatan kapasitas layanan tetap di Arab Saudi dan perluasan jaringan agen/mitra resmi di Indonesia.',
    points:[
      'Kontrak allotment kamar hotel strategis Makkah & Madinah',
      'Pengadaan & pengelolaan armada kendaraan operasional sendiri',
      'Kemitraan agen daerah, masjid, dan korporasi Indonesia–Saudi'
    ]
  },
  {
    id:'panjang',cls:'long',tag:'Jangka Panjang · 3–5+ Tahun',status:'Terbatas',
    title:'Ekspansi Entitas & Ekosistem Vision 2030',
    minTicket:'Mulai USD 100.000+',tenor:'3–5+ Tahun',
    estReturn:'Penyertaan ekuitas / Joint Venture (sesuai kesepakatan)',
    desc:'Pembangunan entitas usaha permanen (CR Arab Saudi) dan kolaborasi bisnis lintas negara Indonesia–Arab Saudi.',
    points:[
      'Pengembangan entitas lokal & perizinan sektoral multi-kota Saudi',
      'Investasi hospitality, akomodasi, F&B, dan logistik pendukung jemaah',
      'Kemitraan strategis jangka panjang selaras Saudi Vision 2030'
    ]
  }
];
const INVEST_DEALS_DEFAULT=[
  {
    id:'deal_ramadhan',title:'Operasional Batch Umroh & Ramadhan',horizon:'Jangka Pendek',sector:'hospitality',
    status:'Dibuka',location:'Makkah & Madinah',minCapital:'Rp 150 Juta / USD 10.000',targetCapital:'Rp 1,5 Miliar',
    model:'Bagi Hasil Musiman (Mudharabah / Musyarakah)',
    summary:'Dukungan modal kerja untuk pengamanan blok kamar hotel, katering, dan handling rombongan pada puncak musim Umroh & Ramadhan.',
    highlights:['Siklus pelaporan transparan per keberangkatan','Permintaan berulang pada puncak musim ibadah','Dikelola bersama PIC Hotel, Paket & Finance'],
    docUrl:''
  },
  {
    id:'deal_armada',title:'Kemitraan Armada Transportasi VIP & Rombongan',horizon:'Jangka Menengah',sector:'transport',
    status:'Dibuka',location:'Jeddah – Makkah – Madinah',minCapital:'Rp 500 Juta / USD 35.000',targetCapital:'Rp 3 Miliar',
    model:'Bagi Hasil Operasional Armada / Kemitraan Aset',
    summary:'Penguatan unit transportasi darat ber-AC (GMC, Hiace, dan Bus) untuk layanan antar-jemput bandara, hotel, serta ziarah jemaah Indonesia.',
    highlights:['Terhubung langsung dengan kalender order PIC Transportasi','Pemeliharaan terstandar dan jadwal utilisasi terukur','Potensi kontrak jangka menengah dengan travel mitra'],
    docUrl:''
  },
  {
    id:'deal_jv_saudi',title:'Joint Venture Hospitality & Perdagangan Indonesia–Saudi',horizon:'Jangka Panjang',sector:'hospitality',
    status:'Dalam Kurasi',location:'Makkah, Madinah & Riyadh',minCapital:'USD 100.000+',targetCapital:'USD 1.000.000',
    model:'Joint Venture (JV) / Entitas CR Arab Saudi',
    summary:'Kolaborasi strategis pendirian/pengembangan layanan akomodasi, katering jemaah, atau distribusi produk Indonesia di ekosistem Saudi Vision 2030.',
    highlights:['Berbasis pemetaan 38 kode aktivitas CR Arab Saudi','Pendampingan perizinan MISA & struktur kemitraan lokal','Tata kelola bertahap melalui 5 tahap ekspansi Ufuq'],
    docUrl:''
  }
];
const INVEST_FAQ_DEFAULT=[
  {
    id:'invfaq_1',
    q:'Bagaimana alur awal jika saya berminat berinvestasi atau bermitra?',
    a:'Anda dapat memilih horizon atau proyek yang diminati lalu mengirim formulir minat di halaman Investor. PIC Investasi & Ekspansi Usaha akan melakukan screening awal, penjadwalan diskusi, dan penyampaian NDA serta data proyek sebelum masuk ke tahap uji tuntas.'
  },
  {
    id:'invfaq_2',
    q:'Apakah skema kerja sama yang ditawarkan menjamin imbal hasil tetap?',
    a:'Tidak. Seluruh materi dan simulasi di halaman ini bersifat informatif dan ilustratif. Skema bagi hasil atau penyertaan modal mengikuti kinerja riil proyek, struktur hukum yang disepakati, dan hasil due diligence bersama.'
  },
  {
    id:'invfaq_3',
    q:'Apakah investor dari Indonesia dapat berpartisipasi secara legal di Arab Saudi?',
    a:'Bisa, melalui struktur yang sesuai dengan aktivitas usahanya—mulai dari kerja sama operasional/allotment, kontrak layanan lintas negara, hingga pendirian entitas atau Joint Venture berizin MISA bersama mitra lokal sesuai ketentuan yang berlaku.'
  },
  {
    id:'invfaq_4',
    q:'Bagaimana sistem pelaporan dan transparansi operasional untuk mitra/investor?',
    a:'Setiap bidang operasional di Ufuq Almanasik memiliki PIC khusus (Transportasi, Hotel, Paket, Finance, hingga Investasi) dengan pencatatan order, invoice, dan laporan berkala yang diawasi langsung oleh Super Admin.'
  }
];

const TRANSPORT_META_DEFAULT={
  seasonLabel:'Tarif Reguler Musim Umroh',
  validUntil:'',
  inclusions:'Sudah termasuk unit kendaraan ber-AC, supir berpengalaman, BBM, parkir & tol rute standar Arab Saudi.',
  terms:'Tarif bersifat estimasi per unit kendaraan dan dapat menyesuaikan pada musim Ramadhan/Haji. Konfirmasi armada final dilakukan PIC Transportasi setelah verifikasi jadwal & nomor penerbangan.',
  picName:'PIC Transportasi Tanah Suci',
  picWhatsapp:''
};

function defaultCms(){
  const d=deepClone(SEED_CONTENT);
  d.site=deepClone(SITE_DEFAULT);
  d.siteText=deepClone(SITE_TEXT_DEFAULT);
  d.investConfig=deepClone(INVEST_CONFIG_DEFAULT);
  d.investHorizons=deepClone(INVEST_HORIZONS_DEFAULT);
  d.investDeals=deepClone(INVEST_DEALS_DEFAULT);
  d.investFaq=deepClone(INVEST_FAQ_DEFAULT);
  d.transportMeta=deepClone(TRANSPORT_META_DEFAULT);
  d.updatedAt=null;
  return d;
}

function sanitizeBrandStr(str,targetLang){
  if(typeof str!=='string'||!str)return str;
  const brand=targetLang==='ar'?'فريق أفق المناسك':'PIC Al Ufuq';
  return str
    .replace(/\b(?:\x68ermes|ai[\s-]+ag\x65ntic|multi[\s-]+ag\x65nt)\b/gi,brand)
    .replace(/\u0647\u064a\u0631\u0645\u064a\u0633/g,'فريق أفق المناسك')
    .replace(/متعدد\s+الوكلاء/g,'')
    .replace(/PIC Al Ufuq\s+PIC Al Ufuq/gi,'PIC Al Ufuq')
    .replace(/فريق أفق المناسك\s+فريق أفق المناسك/g,'فريق أفق المناسك')
    .replace(/\s{2,}/g,' ')
    .trim();
}
function sanitizeCmsDeep(val,targetLang){
  if(typeof val==='string')return sanitizeBrandStr(val,targetLang);
  if(Array.isArray(val))return val.map(x=>sanitizeCmsDeep(x,targetLang));
  if(val&&typeof val==='object'){
    const out={};
    Object.keys(val).forEach(k=>{out[k]=sanitizeCmsDeep(val[k],k==='ar'?'ar':(k==='en'?'en':targetLang));});
    return out;
  }
  return val;
}
function mergeSiteText(raw,def,targetLang){
  const s=(v,fb)=>typeof v==='string'&&v.trim()?sanitizeBrandStr(v,targetLang):fb;
  const stats=Array.isArray(raw&&raw.stats)&&raw.stats.length
    ? raw.stats.slice(0,4).map((x,i)=>({v:s(x&&x.v,def.stats[i]&&def.stats[i].v),l:s(x&&x.l,def.stats[i]&&def.stats[i].l)}))
    : deepClone(def.stats);
  while(stats.length<4)stats.push(deepClone(def.stats[stats.length]));
  return {
    heroTitle:s(raw&&raw.heroTitle,def.heroTitle),
    heroDesc:s(raw&&raw.heroDesc,def.heroDesc),
    ctaPrimary:s(raw&&raw.ctaPrimary,def.ctaPrimary),
    ctaGhost:s(raw&&raw.ctaGhost,def.ctaGhost),
    canvasTag:s(raw&&raw.canvasTag,def.canvasTag),
    about:s(raw&&raw.about,def.about),
    stats
  };
}

function normalizeCms(raw){
  if(!raw||typeof raw!=='object')return null;
  const d=defaultCms();
  const arr=(v,fb)=>Array.isArray(v)?v.filter(x=>x&&typeof x==='object').map(x=>({...x})):deepClone(fb);
  const withId=(list,prefix)=>list.map(x=>{if(!x.id)x.id=uid(prefix);return x;});
  const num=(v,fb=0)=>{const n=parseInt(String(v??'').replace(/[^\d]/g,''),10);return Number.isFinite(n)?n:fb;};
  const hotels=withId(arr(raw.hotels,d.hotels),'hotel').map(x=>({
    ...x,
    city:x.city==='madinah'?'madinah':'makkah',
    name:String(x.name||''),
    star:Math.min(5,Math.max(1,num(x.star,4))),
    distance:String(x.distance||''),
    note:String(x.note||''),
    double:num(x.double), triple:num(x.triple), quad:num(x.quad)
  }));
  const vehicles=withId(arr(raw.vehicles,d.vehicles),'veh').map(x=>({...x,pax:Math.max(1,num(x.pax,4)),name:String(x.name||'')}));
  const routes=withId(arr(raw.routes,d.routes),'route').map(x=>({...x,name:String(x.name||'')}));
  const tours=withId(arr(raw.tours,d.tours),'tour').map(x=>({...x,name:String(x.name||''),price:num(x.price)}));
  const tpSrc=(raw.transportPrices&&typeof raw.transportPrices==='object')?raw.transportPrices:d.transportPrices;
  const transportPrices={};
  Object.entries(tpSrc).forEach(([k,v])=>{const n=num(v);if(n>0)transportPrices[k]=n;});
  const out={
    services:withId(arr(raw.services,d.services),'svc'),
    individu:withId(arr(raw.individu,d.individu),'pkg').map(x=>({...x,kind:'individu'})),
    grup:withId(arr(raw.grup,d.grup),'pkg').map(x=>({...x,kind:'grup'})),
    promos:withId(arr(raw.promos,d.promos),'promo'),
    articles:withId(arr(raw.articles,d.articles),'art'),
    faqs:withId(arr(raw.faqs,d.faqs),'faq'),
    testis:withId(arr(raw.testis,d.testis),'testi'),
    schedule:withId(arr(raw.schedule,d.schedule),'sched'),
    hotels,
    vehicles,
    routes,
    tours,
    transportPrices,
    transportMeta:sanitizeCmsDeep(Object.assign({},deepClone(d.transportMeta),(raw.transportMeta&&typeof raw.transportMeta==='object')?raw.transportMeta:{}),'id'),
    site:Object.assign({},deepClone(d.site),(raw.site&&typeof raw.site==='object')?raw.site:{}),
    siteText:{
      id:mergeSiteText(raw.siteText&&raw.siteText.id,d.siteText.id,'id'),
      en:mergeSiteText(raw.siteText&&raw.siteText.en,d.siteText.en,'en'),
      ar:mergeSiteText(raw.siteText&&raw.siteText.ar,d.siteText.ar,'ar')
    },
    investConfig:sanitizeCmsDeep(Object.assign({},deepClone(d.investConfig),(raw.investConfig&&typeof raw.investConfig==='object')?raw.investConfig:{}),'id'),
    investHorizons:sanitizeCmsDeep(withId(arr(raw.investHorizons,d.investHorizons),'invh').map(x=>({
      ...x,
      cls:['short','mid','long'].includes(x.cls)?x.cls:'mid',
      points:Array.isArray(x.points)?x.points:String(x.points||'').split('\n').map(s=>s.trim()).filter(Boolean)
    })),'id'),
    investDeals:sanitizeCmsDeep(withId(arr(raw.investDeals,d.investDeals),'deal').map(x=>({
      ...x,
      highlights:Array.isArray(x.highlights)?x.highlights:String(x.highlights||'').split('\n').map(s=>s.trim()).filter(Boolean)
    })),'id'),
    investFaq:sanitizeCmsDeep(withId(arr(raw.investFaq,d.investFaq),'invfaq'),'id'),
    updatedAt:raw.updatedAt||null
  };
  out.testis=sanitizeCmsDeep(out.testis,'id');
  out.articles=sanitizeCmsDeep(out.articles,'id');
  out.faqs=sanitizeCmsDeep(out.faqs,'id');
  out.promos=sanitizeCmsDeep(out.promos,'id');
  out.services=sanitizeCmsDeep(out.services,'id');
  return out;
}

function loadCms(){
  if(!CMS)CMS=defaultCms();
  applyCmsToLive();
}

function applyCmsToLive(){
  if(!CMS)return;
  SERVICES=CMS.services;
  PACKAGES={individu:CMS.individu,grup:CMS.grup};
  PROMOS=CMS.promos;
  ARTICLES=CMS.articles;
  FAQS=CMS.faqs;
  TESTIS=CMS.testis;
  SCHEDULE=CMS.schedule;
  HOTELS=CMS.hotels;
  VEHICLES=CMS.vehicles;
  ROUTES=CMS.routes;
  TP=CMS.transportPrices;
  TOURS_CALC=CMS.tours;
  refreshAllPkg();
  applySite();
  try{
    window.__ufuqPublicSnapshot={
      services:SERVICES||[],
      individu:(PACKAGES&&PACKAGES.individu)||[],
      grup:(PACKAGES&&PACKAGES.grup)||[],
      promos:PROMOS||[],
      articles:ARTICLES||[],
      faqs:FAQS||[],
      schedule:SCHEDULE||[],
      hotels:HOTELS||[],
      vehicles:VEHICLES||[],
      routes:ROUTES||[],
      tours:TOURS_CALC||[],
      site:(CMS&&CMS.site)||SITE_DEFAULT
    };
  }catch(_e){}
  if(typeof renderInvestasi==='function'&&$('#investWrap'))renderInvestasi();
}


function applySite(){
  const s=(CMS&&CMS.site)||SITE_DEFAULT;
  const wa=$('#siteWa'), em=$('#siteEmail'), hr=$('#siteHours');
  if(wa){
    wa.textContent=s.whatsapp||'';
    const digits=String(s.whatsapp||'').replace(/\D/g,'');
    wa.href=digits?'https://wa.me/'+digits:'#';
  }
  if(em){em.textContent=s.email||'';em.href='mailto:'+(s.email||'');}
  if(hr)hr.textContent=s.hours||'';
  const rate=Number(s.rateSarIdr);
  if(Number.isFinite(rate)&&rate>0)KURS_SAR=rate;
  renderRateInfo();
}

function applySiteText(){
  if(!CMS||!CMS.siteText)return;
  const st=CMS.siteText[lang]||CMS.siteText.id;
  if(!st)return;
  const setHtml=(sel,v)=>{const el=$(sel);if(el&&typeof v==='string'&&v)el.innerHTML=sanitizeRich(sanitizeBrandStr(v,lang));};
  const setText=(sel,v)=>{const el=$(sel);if(el&&typeof v==='string')el.textContent=sanitizeBrandStr(v,lang);};
  setHtml('.hero-title',st.heroTitle);
  setHtml('.hero-desc',st.heroDesc);
  setHtml('[data-i18n-html="footer.about"]',st.about);
  setText('[data-i18n="hero.ctaPrimary"]',st.ctaPrimary);
  setText('[data-i18n="hero.ctaGhost"]',st.ctaGhost);
  setText('[data-i18n="hero.canvasTag"]',st.canvasTag);
  $$('.stat').forEach((el,i)=>{
    const row=(st.stats||[])[i]; if(!row)return;
    const b=el.querySelector('b'), sp=el.querySelector('span');
    if(b&&row.v!==undefined)b.textContent=row.v;
    if(sp&&row.l!==undefined)sp.textContent=sanitizeBrandStr(row.l,lang);
  });
}

function updateCmsStatus(){
  const el=$('#cmsStatus'); if(!el)return;
  if(CMS&&CMS.updatedAt){
    el.textContent='Tersimpan '+new Date(CMS.updatedAt).toLocaleString('id-ID');
  }else{
    el.textContent='Belum ada perubahan';
  }
}

function saveCms(opts={}){
  if(!CMS)return Promise.resolve(false);
  CMS.updatedAt=new Date().toISOString();
  const pending=saveServerState('cms',CMS);
  applyCmsToLive();
  applyLang();
  if(location.hash.includes('kelola'))renderCms();
  updateCmsStatus();
  if(!opts.silent)toast('Menyimpan konten ke database...');
  return pending;
}

const CMS_TABS=[
  {id:'ringkasan', label:'Ringkasan'},
  {id:'beranda', label:'Beranda & Statistik'},
  {id:'layanan', label:'Layanan'},
  {id:'individu', label:'Paket Individu'},
  {id:'grup', label:'Paket Grup'},
  {id:'hotel', label:'Hotel & Kamar'},
  {id:'transport', label:'Transport & Tarif'},
  {id:'tour', label:'City Tour (Add-on)'},
  {id:'promo', label:'Promo'},
  {id:'artikel', label:'Artikel Edukasi'},
  {id:'faq', label:'FAQ'},
  {id:'testi', label:'Testimoni'},
  {id:'jadwal', label:'Jadwal Keberangkatan'},
  {id:'kontak', label:'Kontak & Footer'},
  {id:'inv_config', label:'Pengaturan Investasi'},
  {id:'inv_horizon', label:'Horizon Investasi'},
  {id:'inv_deal', label:'Proyek & Kemitraan'},
  {id:'inv_faq', label:'FAQ Investasi'}
];

const ICON_OPTS=[
  ['bus','Bus / transportasi'],['guide','Pendamping'],['hotel','Hotel'],
  ['visa','Visa / dokumen'],['mosque','Masjid / ziarah'],['grid','Layanan lain']
];

const PACKAGE_FIELDS=[
  {k:'name', l:'Nama paket', t:'text', req:true},
  {k:'days', l:'Durasi / keterangan', t:'text'},
  {k:'price', l:'Harga mulai (Rp) — kosongkan bila belum ada', t:'price'},
  {k:'badge', l:'Teks badge', t:'text'},
  {k:'badgeCls', l:'Warna badge', t:'select', opts:[['','Netral'],['teal','Hijau'],['red','Merah']]},
  {k:'pax', l:'Keterangan kuota', t:'text'},
  {k:'includes', l:'Fasilitas (satu per baris)', t:'lines', rows:6, wide:true}
];

const CMS_DEFS={
  layanan:{
    label:'Layanan', singular:'layanan', add:'Tambah layanan',
    help:'Tampil di Beranda (4 pertama) dan halaman Layanan.',
    empty:'Belum ada layanan. Tambahkan layanan pertama.',
    title:x=>x.name||'(tanpa nama)',
    sub:x=>[x.tag,(x.items||[]).length+' poin'].filter(Boolean).join(' · '),
    blank:()=>({id:uid('svc'),icon:'bus',name:'',tag:'',desc:'',items:[]}),
    fields:[
      {k:'name',l:'Nama layanan',t:'text',req:true},
      {k:'icon',l:'Ikon',t:'select',opts:ICON_OPTS},
      {k:'tag',l:'Label kecil',t:'text'},
      {k:'desc',l:'Deskripsi singkat',t:'textarea',rows:3,wide:true},
      {k:'items',l:'Poin layanan (satu per baris)',t:'lines',rows:5,wide:true}
    ]
  },
  individu:{
    label:'Paket Individu', singular:'paket individu', add:'Tambah paket',
    help:'Tampil di halaman Paket dan Beranda (2 pertama).',
    empty:'Belum ada paket individu.',
    title:x=>x.name||'(tanpa nama)',
    sub:x=>[x.days,x.price?fmtRp(x.price):'Harga menunggu Admin'].filter(Boolean).join(' · '),
    blank:()=>({id:uid('pkg'),kind:'individu',name:'',days:'',price:null,badge:'',badgeCls:'',pax:'',includes:[]}),
    fields:PACKAGE_FIELDS
  },
  grup:{
    label:'Paket Grup', singular:'paket grup', add:'Tambah paket',
    help:'Tampil di segmen Rombongan Grup dan Beranda.',
    empty:'Belum ada paket grup.',
    title:x=>x.name||'(tanpa nama)',
    sub:x=>[x.days,x.price?fmtRp(x.price):'Harga menunggu Admin'].filter(Boolean).join(' · '),
    blank:()=>({id:uid('pkg'),kind:'grup',name:'',days:'',price:null,badge:'',badgeCls:'',pax:'',includes:[]}),
    fields:PACKAGE_FIELDS
  },
  hotel:{
    label:'Hotel & Kamar', singular:'hotel', add:'Tambah hotel',
    help:'Daftar hotel dan tarif per tipe kamar (Rp per kamar/malam). Muncul di Kalkulator Biaya.',
    empty:'Belum ada hotel. Tambahkan hotel Makkah atau Madinah.',
    title:x=>x.name||'(tanpa nama)',
    sub:x=>`${x.city==='madinah'?'Madinah':'Makkah'} · ${x.star}★ · Double ${fmtRp(x.double)} · Triple ${fmtRp(x.triple)} · Quad ${fmtRp(x.quad)}`,
    blank:()=>({id:uid('hotel'),city:'makkah',name:'',star:'4',distance:'',note:'Termasuk sarapan',double:0,triple:0,quad:0}),
    fields:[
      {k:'city',l:'Kota',t:'select',opts:[['makkah','Makkah'],['madinah','Madinah']]},
      {k:'name',l:'Nama hotel',t:'text',req:true},
      {k:'star',l:'Bintang',t:'select',opts:[['3','3★'],['4','4★'],['5','5★']]},
      {k:'distance',l:'Jarak ke masjid',t:'text'},
      {k:'note',l:'Keterangan',t:'text'},
      {k:'double',l:'Harga Double / kamar / malam (Rp)',t:'number'},
      {k:'triple',l:'Harga Triple / kamar / malam (Rp)',t:'number'},
      {k:'quad',l:'Harga Quad / kamar / malam (Rp)',t:'number'}
    ]
  },
  tour:{
    label:'City Tour (Add-on)', singular:'city tour', add:'Tambah city tour',
    help:'Daftar add-on city tour dan harga grup. Muncul di bagian Tambahan City Tour pada Kalkulator.',
    empty:'Belum ada add-on city tour.',
    title:x=>x.name||'(tanpa nama)',
    sub:x=>fmtRp(x.price)+' / grup',
    blank:()=>({id:uid('tour'),name:'',price:0}),
    fields:[
      {k:'name',l:'Nama city tour',t:'text',req:true},
      {k:'price',l:'Harga per grup (Rp)',t:'number'}
    ]
  },
  promo:{
    label:'Promo', singular:'promo', add:'Tambah promo',
    help:'Tampil di Beranda (2 pertama) dan halaman Promosi.',
    empty:'Belum ada promo.',
    title:x=>x.title||'(tanpa judul)',
    sub:x=>[x.code,x.period].filter(Boolean).join(' · '),
    blank:()=>({id:uid('promo'),title:'',disc:'',code:'',period:'',note:''}),
    fields:[
      {k:'title',l:'Judul promo',t:'text',req:true},
      {k:'disc',l:'Besar diskon / penawaran',t:'text'},
      {k:'code',l:'Kode promo',t:'text'},
      {k:'period',l:'Masa berlaku',t:'text'},
      {k:'note',l:'Keterangan',t:'textarea',rows:3,wide:true}
    ]
  },
  artikel:{
    label:'Artikel Edukasi', singular:'artikel', add:'Tambah artikel',
    help:'Tampil di halaman Edukasi. HTML sederhana diizinkan: <p>, <b>, <i>, <ol>, <li>, <a href>.',
    empty:'Belum ada artikel edukasi.',
    title:x=>x.title||'(tanpa judul)',
    sub:x=>x.tag||'Tanpa kategori',
    blank:()=>({id:uid('art'),tag:'',title:'',body:''}),
    fields:[
      {k:'tag',l:'Kategori',t:'text'},
      {k:'title',l:'Judul artikel',t:'text',req:true},
      {k:'body',l:'Isi artikel (HTML sederhana)',t:'html',rows:10,wide:true}
    ]
  },
  faq:{
    label:'FAQ', singular:'FAQ', add:'Tambah FAQ',
    help:'Tampil di halaman Edukasi bagian Tanya Jawab.',
    empty:'Belum ada FAQ.',
    title:x=>x.q||'(tanpa pertanyaan)',
    sub:x=>x.a?String(x.a).slice(0,90)+'…':'',
    blank:()=>({id:uid('faq'),q:'',a:''}),
    fields:[
      {k:'q',l:'Pertanyaan',t:'text',req:true},
      {k:'a',l:'Jawaban',t:'textarea',rows:4,wide:true}
    ]
  },
  testi:{
    label:'Testimoni', singular:'testimoni', add:'Tambah testimoni',
    help:'Tampil di Beranda bagian Kata Jemaah.',
    empty:'Belum ada testimoni.',
    title:x=>x.name||'(tanpa nama)',
    sub:x=>x.city||'',
    blank:()=>({id:uid('testi'),name:'',city:'',text:'',initials:''}),
    fields:[
      {k:'name',l:'Nama jemaah',t:'text',req:true},
      {k:'initials',l:'Inisial (maks. 2–3 huruf)',t:'text'},
      {k:'city',l:'Kota / rombongan',t:'text'},
      {k:'text',l:'Isi testimoni',t:'textarea',rows:4,wide:true}
    ]
  },
  jadwal:{
    label:'Jadwal Keberangkatan', singular:'jadwal', add:'Tambah jadwal',
    help:'Tampil di halaman Paket sebagai tabel/kartu jadwal.',
    empty:'Belum ada jadwal.',
    title:x=>x.pkg||'(tanpa paket)',
    sub:x=>[x.date,x.quota].filter(Boolean).join(' · '),
    blank:()=>({id:uid('sched'),pkg:'',date:'',quota:'',quad:0,triple:0,double:0,seat:'Tersedia'}),
    fields:[
      {k:'pkg',l:'Nama paket',t:'text',req:true},
      {k:'date',l:'Tanggal (teks)',t:'text'},
      {k:'quota',l:'Kuota (mis. 18 / 40)',t:'text'},
      {k:'quad',l:'Harga Quad (Rp)',t:'number'},
      {k:'triple',l:'Harga Triple (Rp)',t:'number'},
      {k:'double',l:'Harga Double (Rp)',t:'number'},
      {k:'seat',l:'Status kursi',t:'select',opts:[['Tersedia','Tersedia'],['Terbatas','Terbatas']]}
    ]
  },
  inv_horizon:{
    label:'Horizon Investasi', singular:'Horizon Investasi', add:'Tambah horizon',
    help:'Atur penawaran investasi jangka pendek, menengah, dan panjang yang tampil di halaman Investasi & Investor.',
    empty:'Belum ada horizon investasi.',
    blank:()=>({id:uid('invh'),cls:'mid',tag:'Jangka Menengah · 1–3 Tahun',status:'Dibuka',title:'',minTicket:'',tenor:'',estReturn:'',desc:'',points:[]}),
    title:x=>x.title||'Horizon Investasi',
    sub:x=>[x.tag,x.status,x.minTicket].filter(Boolean).join(' · '),
    fields:[
      {k:'title', l:'Judul skema horizon', t:'text', req:true},
      {k:'tag', l:'Label jangka waktu (mis. Jangka Pendek · 3–12 Bulan)', t:'text', req:true},
      {k:'cls', l:'Warna aksen kartu', t:'select', opts:[['short','Hijau (Pendek)'],['mid','Emas (Menengah)'],['long','Biru/Tua (Panjang)']]},
      {k:'status', l:'Status penawaran', t:'select', opts:[['Dibuka','Dibuka'],['Terbatas','Terbatas'],['Segera Hadir','Segera Hadir'],['Ditutup','Ditutup']]},
      {k:'minTicket', l:'Estimasi partisipasi minimal (mis. Mulai Rp 150 Juta)', t:'text'},
      {k:'tenor', l:'Durasi / tenor (mis. 3–12 Bulan)', t:'text'},
      {k:'estReturn', l:'Keterangan skema hasil (non-garansi)', t:'text', wide:true},
      {k:'desc', l:'Deskripsi singkat', t:'textarea', rows:3, wide:true, req:true},
      {k:'points', l:'Poin cakupan (satu poin per baris)', t:'lines', rows:5, wide:true}
    ]
  },
  inv_deal:{
    label:'Proyek & Kemitraan', singular:'Proyek & Kemitraan', add:'Tambah proyek',
    help:'Kelola daftar proyek investasi dan peluang kerja sama Indonesia–Arab Saudi yang tampil pada katalog Investasi.',
    empty:'Belum ada proyek investasi.',
    blank:()=>({id:uid('deal'),title:'',horizon:'Jangka Pendek',sector:'hospitality',status:'Dibuka',location:'Makkah & Madinah',minCapital:'',targetCapital:'',model:'',summary:'',highlights:[],docUrl:''}),
    title:x=>x.title||'Proyek Baru',
    sub:x=>[x.horizon,x.status,x.location,x.minCapital].filter(Boolean).join(' · '),
    fields:[
      {k:'title', l:'Nama proyek / peluang kerja sama', t:'text', req:true, wide:true},
      {k:'horizon', l:'Kategori horizon', t:'select', opts:[['Jangka Pendek','Jangka Pendek'],['Jangka Menengah','Jangka Menengah'],['Jangka Panjang','Jangka Panjang']]},
      {k:'sector', l:'Bidang usaha (CR)', t:'select', opts:[['hospitality','Hospitality & Haji/Umroh'],['transport','Transportasi & Mobilitas'],['logistics','Logistik & Pergudangan'],['retail','Ritel, F&B & Perdagangan'],['manufacturing','Manufaktur & Konstruksi']]},
      {k:'status', l:'Status proyek', t:'select', opts:[['Dibuka','Dibuka'],['Dalam Kurasi','Dalam Kurasi'],['Terpenuhi','Terpenuhi'],['Ditutup','Ditutup']]},
      {k:'location', l:'Lokasi proyek (mis. Makkah & Madinah)', t:'text'},
      {k:'minCapital', l:'Minimal partisipasi (mis. Rp 150 Juta / USD 10.000)', t:'text'},
      {k:'targetCapital', l:'Target total kebutuhan (opsional)', t:'text'},
      {k:'model', l:'Model kerja sama (mis. Bagi Hasil / Joint Venture)', t:'text', wide:true},
      {k:'summary', l:'Ringkasan peluang & tujuan proyek', t:'textarea', rows:3, wide:true, req:true},
      {k:'highlights', l:'Keunggulan & mitigasi risiko (satu per baris)', t:'lines', rows:4, wide:true},
      {k:'docUrl', l:'Tautan teaser / proposal PDF (opsional, https://...)', t:'text', wide:true}
    ]
  },
  inv_faq:{
    label:'FAQ Investasi', singular:'FAQ Investasi', add:'Tambah FAQ',
    help:'Pertanyaan dan jawaban seputar legalitas, skema kerja sama, dan alur investasi yang tampil di halaman Investasi.',
    empty:'Belum ada FAQ investasi.',
    blank:()=>({id:uid('invfaq'),q:'',a:''}),
    title:x=>x.q||'Pertanyaan Baru',
    sub:x=>x.a?String(x.a).slice(0,90)+(String(x.a).length>90?'…':''):'',
    fields:[
      {k:'q', l:'Pertanyaan calon investor', t:'text', req:true, wide:true},
      {k:'a', l:'Jawaban resmi', t:'textarea', rows:4, req:true, wide:true}
    ]
  }
};

/* ===== Translit/terjemahan otomatis konten CMS ke EN & AR (MyMemory, tanpa token LLM) ===== */
const CMS_I18N_FIELDS={
  layanan:['name','tag','desc','items'],
  individu:['name','days','badge','pax','includes'],
  grup:['name','days','badge','pax','includes'],
  hotel:['name','distance','note'],
  tour:['name'],
  promo:['title','disc','period','note'],
  artikel:['tag','title','body'],
  faq:['q','a'],
  testi:['name','city','text'],
  jadwal:['pkg','date','quota'],
  inv_horizon:['tag','status','title','minTicket','tenor','estReturn','desc','points'],
  inv_deal:['title','horizon','status','location','minCapital','targetCapital','model','summary','highlights'],
  inv_faq:['q','a']
};
const _i18nCache=new Map();
function i18nHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
function splitTranslateChunks(text,limit=450){
  const parts=String(text).split(/(?<=[.!?؟۔])\s+|\n+/).filter(x=>x.trim());
  const chunks=[];let cur='';
  for(const part of parts){
    if(part.length>limit){
      if(cur){chunks.push(cur);cur='';}
      for(let i=0;i<part.length;i+=limit)chunks.push(part.slice(i,i+limit));
    }else if((cur+'\n'+part).trim().length>limit){
      chunks.push(cur);cur=part;
    }else cur=cur?cur+'\n'+part:part;
  }
  if(cur)chunks.push(cur);
  return chunks.length?chunks:[String(text)];
}
async function myMemoryText(text,target){
  const clean=String(text||'').trim();
  if(!clean)return '';
  if(typeof window.ufuqTranslateBatch==='function'){
    try{
      const map=await window.ufuqTranslateBatch(target,[clean]);
      if(map&&map[clean])return map[clean];
    }catch(e){}
  }
  const src=String(text??'');if(!src.trim())return src;
  const key=target+'|'+src;if(_i18nCache.has(key))return _i18nCache.get(key);
  const chunks=splitTranslateChunks(src);
  const out=[];
  for(const chunk of chunks){
    const url='https://api.mymemory.translated.net/get?q='+encodeURIComponent(chunk)+'&langpair=id%7C'+target;
    const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),15000);
    let data;
    try{const r=await fetch(url,{cache:'no-store',signal:ctl.signal});if(!r.ok)throw new Error('HTTP '+r.status);data=await r.json();}
    finally{clearTimeout(timer);}
    const t=data&&data.responseData&&data.responseData.translatedText;
    if(!t||typeof t!=='string'||data.quotaFinished)throw new Error('Layanan terjemahan tidak mengembalikan hasil');
    out.push(t);
  }
  const res=out.join('\n').trim();
  _i18nCache.set(key,res);
  return res;
}
async function translateItemFields(item,fields){
  if(!fields||!fields.length)return false;
  const src=JSON.stringify(fields.map(f=>item[f]??null));
  const fp=i18nHash(src);
  if(item._i18n&&item._i18nHash===fp)return true;
  const result={en:{},ar:{}};
  try{
    for(const target of ['en','ar']){
      for(const f of fields){
        const v=item[f];
        if(Array.isArray(v)){
          const arr=[];
          for(const part of v)arr.push(await myMemoryText(String(part??''),target));
          result[target][f]=arr;
        }else if(typeof v==='string'&&v.trim()){
          result[target][f]=await myMemoryText(v,target);
        }else if(v!==undefined&&v!==null){
          result[target][f]=v;
        }
      }
    }
    item._i18n=result;item._i18nHash=fp;item._i18nAt=nowISO();item._i18nSource='MyMemory';delete item._i18nError;
    return true;
  }catch(err){
    item._i18n=null;item._i18nHash='';item._i18nError=String(err.message||'Terjemahan otomatis gagal');item._i18nAt=nowISO();
    return false;
  }
}
async function cmsAutoTranslateItem(tab,item){return translateItemFields(item,CMS_I18N_FIELDS[tab]);}
function cmsCustomItems(){
  const out=[];
  Object.keys(CMS_I18N_FIELDS).forEach(tab=>{
    (cmsCollection(tab)||[]).forEach(it=>{if(it&&it._custom)out.push([tab,it]);});
  });
  (CMS.vehicles||[]).forEach(v=>{if(v&&v._custom)out.push(['transport-vehicle',v]);});
  (CMS.routes||[]).forEach(r=>{if(r&&r._custom)out.push(['transport-route',r]);});
  return out;
}
async function cmsTranslateAllCustom(){
  const list=cmsCustomItems();
  if(!list.length){toast('Belum ada konten kustom yang perlu diterjemahkan');return;}
  if(!confirm('Terjemahkan '+list.length+' konten kustom ke EN dan AR via MyMemory? Proses bisa beberapa saat.'))return;
  let ok=0,fail=0;
  for(const [tab,item] of list){
    const fields=CMS_I18N_FIELDS[tab]||(tab.startsWith('transport-')?['name']:null);
    const good=await translateItemFields(item,fields||[]);
    if(good)ok++;else fail++;
  }
  saveCms();
  toast('Terjemahan selesai: '+ok+' berhasil'+(fail?', '+fail+' gagal':'; periksa konten'));
}
function cmsCollection(tab){
  if(!CMS)return [];
  return ({layanan:CMS.services,individu:CMS.individu,grup:CMS.grup,hotel:CMS.hotels,promo:CMS.promos,artikel:CMS.articles,faq:CMS.faqs,testi:CMS.testis,jadwal:CMS.schedule,tour:CMS.tours,inv_horizon:CMS.investHorizons,inv_deal:CMS.investDeals,inv_faq:CMS.investFaq})[tab]||[];
}
function cmsCount(tab){
  if(tab==='layanan')return CMS?CMS.services.length:0;
  if(tab==='individu')return CMS?CMS.individu.length:0;
  if(tab==='grup')return CMS?CMS.grup.length:0;
  if(tab==='hotel')return CMS?CMS.hotels.length:0;
  if(tab==='transport')return CMS?CMS.routes.length:0;
  if(tab==='promo')return CMS?CMS.promos.length:0;
  if(tab==='artikel')return CMS?CMS.articles.length:0;
  if(tab==='faq')return CMS?CMS.faqs.length:0;
  if(tab==='testi')return CMS?CMS.testis.length:0;
  if(tab==='jadwal')return CMS?CMS.schedule.length:0;
  if(tab==='tour')return CMS?CMS.tours.length:0;
  if(tab==='inv_horizon')return CMS&&CMS.investHorizons?CMS.investHorizons.length:0;
  if(tab==='inv_deal')return CMS&&CMS.investDeals?CMS.investDeals.length:0;
  if(tab==='inv_faq')return CMS&&CMS.investFaq?CMS.investFaq.length:0;
  return null;
}
function cmsDashboard(){
  const totalPkg=CMS.individu.length+CMS.grup.length;
  const metrics=[
    ['Layanan',CMS.services.length],['Paket',totalPkg],['Promo',CMS.promos.length],
    ['Artikel',CMS.articles.length],['FAQ',CMS.faqs.length],['Jadwal',CMS.schedule.length],
    ['Hotel',CMS.hotels.length],['Rute',CMS.routes.length],['City Tour',CMS.tours.length],['Proyek Investasi',(CMS.investDeals||[]).length]
  ];
  const updated=CMS.updatedAt?new Date(CMS.updatedAt).toLocaleString('id-ID'):'Belum pernah disimpan';
  return `<div class="cms-head"><div><h2>Ringkasan Konten</h2><p>Semua isi utama situs dapat diubah dari panel ini. Perubahan langsung diterapkan ke halaman publik.</p></div></div>
    <div class="cms-metrics">${metrics.map(x=>`<div class="cms-metric"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>
    <div class="cms-tips"><h3>Langkah cepat</h3><ol><li>Pilih jenis konten di menu kiri (di HP: gulir menu horizontal).</li><li>Klik <b>Tambah</b> untuk konten baru, atau <b>Edit</b> pada item yang ada.</li><li>Klik <b>Simpan & Terapkan</b>; perubahan langsung tampil di situs.</li><li>Konten kustom baru diterjemahkan otomatis ke EN/AR lewat MyMemory (bukan token LLM). Teks dikirim ke layanan MyMemory; periksa kembali hasilnya.</li><li>Gunakan <b>Ekspor JSON</b> secara berkala sebagai cadangan.</li></ol>
    <p><b>Terakhir disimpan:</b> ${esc(updated)}</p></div>
    <div class="cms-quick">${CMS_TABS.filter(x=>x.id!=='ringkasan').map(x=>`<button type="button" class="btn btn-ghost btn-sm" data-cms-tab="${x.id}">${x.label}</button>`).join('')}<button type="button" class="btn btn-primary btn-sm" data-cms-translate-all>Terjemahkan konten kustom EN/AR</button></div>`;
}
function cmsList(){
  const def=CMS_DEFS[cmsTab], arr=cmsCollection(cmsTab);
  if(!def)return '<div class="cms-empty">Tab CMS tidak ditemukan.</div>';
  const getSub=item=>typeof def.sub==='function'?def.sub(item):(typeof def.meta==='function'?def.meta(item):'');
  const label=def.label||def.singular||cmsTab;
  const help=def.help||def.desc||'';
  const addLbl=def.add||('Tambah '+(def.singular||'item'));
  const emptyLbl=def.empty||'Belum ada data.';
  const items=arr.map((item,i)=>`<div class="cms-item">
    <div class="cms-item-main">
      <div class="cms-item-title">${esc(def.title(item))}${item._custom?' <span class="cms-badge">Kustom</span>':''}</div>
      <div class="cms-item-sub">${esc(getSub(item))}</div>
    </div>
    <div class="cms-item-actions">
      <button type="button" class="cms-icon-btn" data-cms-up="${i}" aria-label="Naikkan" ${i===0?'disabled':''}>↑</button>
      <button type="button" class="cms-icon-btn" data-cms-down="${i}" aria-label="Turunkan" ${i===arr.length-1?'disabled':''}>↓</button>
      <button type="button" class="btn btn-ghost btn-sm" data-cms-edit="${i}">Edit</button>
      <button type="button" class="btn btn-ghost btn-sm cms-danger" data-cms-del="${i}">Hapus</button>
    </div>
  </div>`).join('');
  const isInvTab=['inv_horizon','inv_deal','inv_faq'].includes(cmsTab);
  const invPreviewBtn=isInvTab?'<a class="btn btn-ghost btn-sm" href="#/investasi">Pratinjau Halaman Investasi</a>':'';
  const invSyncHint=isInvTab?'<p class="cms-help" style="margin:-4px 0 12px">Perubahan langsung tersimpan ke database dan diterjemahkan otomatis ke EN &amp; AR.</p>':'';
  return `<div class="cms-head"><div><h2>${esc(label)}</h2><p>${esc(help)}</p></div><div class="auth-actions" style="margin:0">${invPreviewBtn}<button type="button" class="btn btn-primary btn-sm" data-cms-add>+ ${esc(addLbl)}</button></div></div>${invSyncHint}
    <div class="cms-list">${items||`<div class="cms-empty">${esc(emptyLbl)}</div>`}</div>`;
}
function cmsField(f,val){
  const id='cms-'+f.k, req=f.req?' required':'';
  let control='';
  if(f.t==='select'){
    control=`<select id="${id}" name="${f.k}"${req}>`+(f.opts||[]).map(([v,l])=>`<option value="${esc(v)}"${String(val)===String(v)?' selected':''}>${esc(l)}</option>`).join('')+'</select>';
  }else if(f.t==='textarea'||f.t==='lines'||f.t==='html'){
    const v=f.t==='lines'?(Array.isArray(val)?val.join('\n'):''):(f.t==='html'?decodeHtml(val??''):(val??''));
    control=`<textarea id="${id}" name="${f.k}" rows="${f.rows||4}"${req}>${esc(v)}</textarea>`;
  }else if(f.t==='price'){
    control=`<input id="${id}" name="${f.k}" type="text" inputmode="numeric" value="${val==null?'':esc(val)}" placeholder="Kosongkan jika belum ada">`;
  }else if(f.t==='number'){
    control=`<input id="${id}" name="${f.k}" type="number" min="0" step="1000" value="${val==null?0:esc(val)}">`;
  }else{
    control=`<input id="${id}" name="${f.k}" type="text" value="${esc(val??'')}"${req}>`;
  }
  return `<div class="field ${f.wide?'cms-wide':''}"><label for="${id}">${esc(f.l)}</label>${control}${f.help?`<small class="cms-help">${esc(f.help)}</small>`:''}</div>`;
}
function cmsForm(){
  const def=CMS_DEFS[cmsTab], draft=cmsEdit.draft;
  return `<div class="cms-head"><div><h2>${cmsEdit.mode==='new'?'Tambah':'Edit'} ${esc(def.singular||def.label||cmsTab)}</h2><p>${esc(def.help||def.desc||'')}</p></div></div>
    <form id="cmsForm" class="cms-form" novalidate>
      <div class="form-grid">${def.fields.map(f=>cmsField(f,draft[f.k])).join('')}</div>
      <div class="cms-form-actions"><button type="submit" class="btn btn-primary">Simpan &amp; Terapkan</button><button type="button" class="btn btn-ghost" data-cms-cancel>Batal</button></div>
    </form>`;
}
function cmsHomeForm(){
  const st=CMS.siteText[cmsLang]||CMS.siteText.id;
  const tabs=CMS_LANGS.map(L=>`<button type="button" class="cms-lang${L===cmsLang?' active':''}" data-cms-lang="${L}" aria-pressed="${L===cmsLang}">${L.toUpperCase()}</button>`).join('');
  const stats=[0,1,2,3].map(i=>{
    const s=(st.stats||[])[i]||{v:'',l:''};
    return `<div class="cms-stat-row">
      <div class="field"><label for="statV${i}">Statistik ${i+1} — nilai</label><input id="statV${i}" name="statV${i}" value="${esc(s.v)}"></div>
      <div class="field"><label for="statL${i}">Statistik ${i+1} — label</label><input id="statL${i}" name="statL${i}" value="${esc(s.l)}"></div>
    </div>`;
  }).join('');
  return `<div class="cms-head"><div><h2>Beranda & Statistik</h2><p>Atur judul hero, deskripsi, tombol, tagline, statistik, dan paragraf footer untuk setiap bahasa.</p></div></div>
    <div class="cms-lang-tabs">${tabs}</div>
    <form id="cmsHomeForm" class="cms-form" novalidate>
      <div class="form-grid">
        <div class="field cms-wide"><label for="cmsHeroTitle">Judul hero (HTML sederhana)</label><textarea id="cmsHeroTitle" name="heroTitle" rows="3" required>${esc(decodeHtml(st.heroTitle))}</textarea><small class="cms-help">Boleh memakai &lt;em&gt; untuk warna emas.</small></div>
        <div class="field cms-wide"><label for="cmsHeroDesc">Deskripsi hero (HTML sederhana)</label><textarea id="cmsHeroDesc" name="heroDesc" rows="4" required>${esc(decodeHtml(st.heroDesc))}</textarea></div>
        <div class="field"><label for="cmsCtaPrimary">Teks tombol utama</label><input id="cmsCtaPrimary" name="ctaPrimary" value="${esc(st.ctaPrimary)}"></div>
        <div class="field"><label for="cmsCtaGhost">Teks tombol sekunder</label><input id="cmsCtaGhost" name="ctaGhost" value="${esc(st.ctaGhost)}"></div>
        <div class="field cms-wide"><label for="cmsCanvasTag">Tagline banner (Haji · Umroh · …)</label><input id="cmsCanvasTag" name="canvasTag" value="${esc(st.canvasTag)}"></div>
        <div class="cms-wide"><h3 class="cms-subhead">Statistik</h3></div>
        ${stats}
        <div class="field cms-wide"><label for="cmsAbout">Paragraf footer / tentang (HTML sederhana)</label><textarea id="cmsAbout" name="about" rows="4">${esc(decodeHtml(st.about))}</textarea></div>
      </div>
      <div class="cms-form-actions"><button type="submit" class="btn btn-primary">Simpan Teks ${cmsLang.toUpperCase()}</button></div>
    </form>`;
}
function cmsContactForm(){
  const s=CMS.site||{};
  return `<div class="cms-head"><div><h2>Kontak, Footer & Kurs</h2><p>Nomor WhatsApp, email, jam operasional, serta kurs acuan SAR yang tampil di kalkulator.</p></div></div>
    <form id="cmsContactForm" class="cms-form" novalidate>
      <div class="form-grid">
        <div class="field"><label for="cmsWa">Nomor WhatsApp</label><input id="cmsWa" name="whatsapp" value="${esc(s.whatsapp||'')}" placeholder="+62 812-..."></div>
        <div class="field"><label for="cmsEmail">Email</label><input id="cmsEmail" name="email" type="email" value="${esc(s.email||'')}" placeholder="admin@..."></div>
        <div class="field cms-wide"><label for="cmsHours">Jam operasional</label><input id="cmsHours" name="hours" value="${esc(s.hours||'')}" placeholder="08.00–20.00 WIB"></div>
        <div class="field"><label for="cmsRate">Kurs acuan: 1 SAR = Rp</label><input id="cmsRate" name="rateSarIdr" type="number" min="1" step="0.01" value="${esc(s.rateSarIdr||KURS_SAR)}"></div>
        <div class="field"><label for="cmsRateSource">Sumber acuan kurs</label><select id="cmsRateSource" name="rateSource"><option value="xe"${String(s.rateSource||'').toLowerCase().includes('xe')?' selected':''}>XE.com</option><option value="bank_dunia"${String(s.rateSource||'').toLowerCase().includes('bank')?' selected':''}>Bank Dunia</option><option value="kesepakatan"${!(String(s.rateSource||'').toLowerCase().includes('xe')||String(s.rateSource||'').toLowerCase().includes('bank'))?' selected':''}>Kesepakatan bersama</option></select></div>
        <div class="field"><label for="cmsRateUpdated">Tanggal pembaruan kurs</label><input id="cmsRateUpdated" name="rateUpdated" type="date" value="${esc(String(s.rateUpdated||'').slice(0,10))}"></div>
      </div>
      <p class="cms-help">Format WhatsApp bebas; tautan wa.me dibentuk otomatis dari angka. Kurs dipakai kalkulator SAR dan konversi Rupiah. Pilih sumber XE.com (atau Bank Dunia) dan isi kurs sesuai rujukan terbaru; XE.com hanya tautan rujukan, kurs tidak diambil otomatis. Teks label footer mengikuti bahasa situs.</p>
      <div class="cms-form-actions"><button type="submit" class="btn btn-primary">Simpan Kontak</button></div>
    </form>`;
}

function cmsInvestConfigForm(){
  const c=Object.assign({},INVEST_CONFIG_DEFAULT,(CMS&&CMS.investConfig)||{});
  return `<div class="cms-head"><div><h2>Pengaturan Halaman Investasi</h2><p>Sesuaikan judul hero, profil &amp; kontak PIC Investasi, tautan Pitch Deck/Proposal, penjadwalan diskusi, disclaimer, serta modul yang tampil di halaman Investasi.</p></div></div>
    <form id="cmsInvestConfigForm" class="cms-form" novalidate>
      <div class="form-grid">
        <div class="field cms-wide"><label for="invCfgEyebrow">Label atas (eyebrow)</label><input id="invCfgEyebrow" name="eyebrow" value="${esc(c.eyebrow||'')}"></div>
        <div class="field cms-wide"><label for="invCfgTitle">Judul utama halaman Investasi *</label><input id="invCfgTitle" name="heroTitle" value="${esc(c.heroTitle||'')}" required></div>
        <div class="field cms-wide"><label for="invCfgDesc">Deskripsi hero halaman Investasi *</label><textarea id="invCfgDesc" name="heroDesc" rows="3" required>${esc(c.heroDesc||'')}</textarea></div>
        <div class="field"><label for="invCfgPicName">Nama unit / PIC Investasi</label><input id="invCfgPicName" name="picName" value="${esc(c.picName||'')}"></div>
        <div class="field"><label for="invCfgPicRole">Peran PIC Investasi</label><input id="invCfgPicRole" name="picRole" value="${esc(c.picRole||'')}"></div>
        <div class="field cms-wide"><label for="invCfgPicScope">Deskripsi tugas PIC Investasi</label><textarea id="invCfgPicScope" name="picScope" rows="2">${esc(c.picScope||'')}</textarea></div>
        <div class="field"><label for="invCfgWa">WhatsApp khusus PIC Investasi (opsional)</label><input id="invCfgWa" name="picWhatsapp" value="${esc(c.picWhatsapp||'')}" placeholder="Kosongkan untuk pakai WA situs"></div>
        <div class="field"><label for="invCfgEmail">Email khusus PIC Investasi (opsional)</label><input id="invCfgEmail" name="picEmail" type="email" value="${esc(c.picEmail||'')}" placeholder="Kosongkan untuk pakai email situs"></div>
        <div class="field"><label for="invCfgBrochure">Tautan Pitch Deck / Profil PDF (opsional)</label><input id="invCfgBrochure" name="brochureUrl" type="url" value="${esc(c.brochureUrl||'')}" placeholder="https://drive.google.com/..."></div>
        <div class="field"><label for="invCfgMeeting">Tautan Jadwalkan Pertemuan (opsional)</label><input id="invCfgMeeting" name="meetingUrl" type="url" value="${esc(c.meetingUrl||'')}" placeholder="https://cal.com/... atau https://wa.me/..."></div>
        <div class="field"><label for="invCfgSim">Tampilkan Simulator Proyeksi Indikatif?</label><select id="invCfgSim" name="showSimulator"><option value="1"${c.showSimulator!==false?' selected':''}>Ya, tampilkan</option><option value="0"${c.showSimulator===false?' selected':''}>Sembunyikan</option></select></div>
        <div class="field"><label for="invCfgCr">Tampilkan Peta 38 Kode CR Arab Saudi?</label><select id="invCfgCr" name="showCrMap"><option value="1"${c.showCrMap!==false?' selected':''}>Ya, tampilkan</option><option value="0"${c.showCrMap===false?' selected':''}>Sembunyikan</option></select></div>
        <div class="field cms-wide"><label for="invCfgDisc">Catatan Hukum / Disclaimer Investasi</label><textarea id="invCfgDisc" name="disclaimer" rows="3">${esc(c.disclaimer||'')}</textarea></div>
      </div>
      <div class="cms-form-actions"><button type="submit" class="btn btn-primary">Simpan Pengaturan Investasi</button><a class="btn btn-ghost" href="#/investasi">Pratinjau Halaman Investasi</a></div>
    </form>`;
}
function cmsHandleInvestConfig(e){
  e.preventDefault();
  const fd=new FormData(e.target);
  const val=k=>String(fd.get(k)||'').trim();
  const heroTitle=val('heroTitle'), heroDesc=val('heroDesc');
  if(!heroTitle||!heroDesc){toast('Judul dan deskripsi utama Investasi wajib diisi');return;}
  CMS.investConfig={
    eyebrow:val('eyebrow')||INVEST_CONFIG_DEFAULT.eyebrow,
    heroTitle,heroDesc,
    picName:val('picName')||INVEST_CONFIG_DEFAULT.picName,
    picRole:val('picRole')||INVEST_CONFIG_DEFAULT.picRole,
    picScope:val('picScope')||INVEST_CONFIG_DEFAULT.picScope,
    picWhatsapp:val('picWhatsapp'),
    picEmail:val('picEmail'),
    brochureUrl:val('brochureUrl'),
    meetingUrl:val('meetingUrl'),
    disclaimer:val('disclaimer')||INVEST_CONFIG_DEFAULT.disclaimer,
    showSimulator:val('showSimulator')!=='0',
    showCrMap:val('showCrMap')!=='0'
  };
  saveCms();
  if(typeof window.ufuqTranslateBatch==='function'){
    const bag=[CMS.investConfig.eyebrow,CMS.investConfig.heroTitle,CMS.investConfig.heroDesc,CMS.investConfig.picName,CMS.investConfig.picRole,CMS.investConfig.picScope,CMS.investConfig.disclaimer].filter(Boolean);
    Promise.all([window.ufuqTranslateBatch('en',bag),window.ufuqTranslateBatch('ar',bag)]).catch(()=>{});
  }
  toast('Pengaturan halaman Investasi disimpan & disiapkan untuk 3 bahasa');
}

function nextTpId(prefix,list){
  let n=1;
  const ids=new Set((list||[]).map(x=>x.id));
  while(ids.has(prefix+String(n).padStart(2,'0')))n++;
  return prefix+String(n).padStart(2,'0');
}
function cmsTransport(){
  const vs=CMS.vehicles||[], rs=CMS.routes||[], tp=CMS.transportPrices||{};
  const edit=cmsTPEdit?cmsTpFormHtml():'';
  const vehList=vs.map((v,i)=>`<li><div><b>${esc(v.name)}</b><span>${v.pax} kursi · ${esc(v.id)}</span></div><div class="cms-mini-actions"><button type="button" data-tp-edit="vehicle" data-tp-i="${i}">Edit</button><button type="button" class="del" data-tp-del="vehicle" data-tp-i="${i}">Hapus</button></div></li>`).join('');
  const routeList=rs.map((r,i)=>`<li><div><b>${esc(r.name)}</b><span>${esc(r.id)}</span></div><div class="cms-mini-actions"><button type="button" data-tp-edit="route" data-tp-i="${i}">Edit</button><button type="button" class="del" data-tp-del="route" data-tp-i="${i}">Hapus</button></div></li>`).join('');
  const head=vs.map(v=>`<th><span>${esc(v.name)}</span><small>${v.pax} kursi</small></th>`).join('');
  const rows=rs.map(r=>`<tr><th>${esc(r.name)}<small>${esc(r.id)}</small></th>${vs.map(v=>{
    const key=v.id+'-'+r.id;
    return `<td><input type="number" min="0" step="25" inputmode="numeric" data-tp-route="${esc(r.id)}" data-tp-veh="${esc(v.id)}" value="${tp[key]??''}" placeholder="SAR" aria-label="${esc(v.name)} — ${esc(r.name)}"></td>`;
  }).join('')}</tr>`).join('');
  return `<div class="cms-head"><div><h2>Transport & Tarif</h2><p>Kelola kendaraan, rute, dan tarif SAR per unit kendaraan. Kosongkan sel jika kombinasi kendaraan–rute tidak tersedia.</p></div><button type="submit" form="cmsTransportForm" class="btn btn-primary btn-sm">Simpan Tarif</button></div>
    ${edit}
    <div class="cms-two-col">
      <div class="cms-tips"><div class="cms-list-head"><h3>Kendaraan (${vs.length})</h3><button type="button" class="btn btn-ghost btn-sm" data-tp-add="vehicle">+ Tambah</button></div><ul class="cms-data-list">${vehList||'<li>Belum ada kendaraan.</li>'}</ul></div>
      <div class="cms-tips"><div class="cms-list-head"><h3>Rute (${rs.length})</h3><button type="button" class="btn btn-ghost btn-sm" data-tp-add="route">+ Tambah</button></div><ul class="cms-data-list">${routeList||'<li>Belum ada rute.</li>'}</ul></div>
    </div>
    <form id="cmsTransportForm" class="cms-form" novalidate>
      <div class="table-wrap"><table class="cms-matrix">
        <thead><tr><th>Rute \\ Kendaraan</th>${head}</tr></thead>
        <tbody>${rows||'<tr><td colspan="99"><div class="cms-empty">Belum ada rute/kendaraan.</div></td></tr>'}</tbody>
      </table></div>
      <p class="cms-help">Geser tabel ke samping pada layar sempit. Tarif kosong atau 0 tidak ditampilkan di halaman Transport.</p>
      <div class="cms-form-actions"><button type="submit" class="btn btn-primary">Simpan Tarif</button></div>
    </form>`;
}
function cmsTpFormHtml(){
  const e=cmsTPEdit, d=e.draft, veh=e.kind==='vehicle';
  return `<div class="cms-tp-edit card">
    <div class="cms-head"><div><h2>${e.mode==='new'?'Tambah':'Edit'} ${veh?'kendaraan':'rute'}</h2><p>${veh?'ID dipakai sebagai kunci tarif. Kapasitas menentukan kendaraan yang muncul untuk jumlah jemaah.':'ID dipakai sebagai kunci tarif rute.'}</p></div></div>
    <form id="cmsTpEditForm" class="cms-form" novalidate>
      <div class="form-grid">
        <div class="field"><label for="tpId">ID</label><input id="tpId" name="tpId" value="${esc(d.id)}" ${e.mode==='edit'?'readonly':''} required pattern="[A-Za-z0-9-]+"></div>
        <div class="field"><label for="tpName">Nama ${veh?'kendaraan':'rute'}</label><input id="tpName" name="name" value="${esc(d.name||'')}" required></div>
        ${veh?`<div class="field"><label for="tpPax">Kapasitas (kursi)</label><input id="tpPax" name="pax" type="number" min="1" max="100" value="${d.pax||4}" required></div>`:''}
      </div>
      <div class="cms-form-actions"><button type="submit" class="btn btn-primary">Simpan</button><button type="button" class="btn btn-ghost" data-tp-cancel>Batal</button></div>
    </form>
  </div>`;
}
function cmsTpStart(kind,mode,index){
  const list=kind==='vehicle'?CMS.vehicles:CMS.routes;
  let draft;
  if(mode==='edit'){
    if(!list[index])return;
    draft=deepClone(list[index]);
  }else{
    draft=kind==='vehicle'
      ?{id:nextTpId('V',CMS.vehicles),name:'',pax:4}
      :{id:nextTpId('R',CMS.routes),name:''};
  }
  cmsTPEdit={kind,mode,index:mode==='edit'?index:null,draft};
  renderCms();
  cmsScrollToMain();
}
async function cmsTpSave(e){
  e.preventDefault();
  if(!cmsTPEdit)return;
  const fd=new FormData(e.target);
  const kind=cmsTPEdit.kind, veh=kind==='vehicle';
  const list=veh?CMS.vehicles:CMS.routes;
  const id=String(fd.get('tpId')||'').trim().toUpperCase();
  const name=String(fd.get('name')||'').trim();
  if(!id||!/^[A-Z0-9-]+$/.test(id)){toast('ID hanya boleh huruf, angka, dan tanda hubung');return;}
  if(!name){toast('Nama wajib diisi');return;}
  if(list.some((x,i)=>x.id===id&&i!==cmsTPEdit.index)){toast('ID sudah dipakai');return;}
  const next=Object.assign({},cmsTPEdit.draft,{id,name});
  if(veh){
    const pax=parseInt(fd.get('pax'),10);
    if(!Number.isFinite(pax)||pax<1||pax>100){toast('Kapasitas harus 1–100 kursi');return;}
    next.pax=pax;
  }
  next._custom=true;
  const translated=await translateItemFields(next,['name']);
  if(cmsTPEdit.mode==='new')list.push(next);
  else list[cmsTPEdit.index]=next;
  cmsTPEdit=null;
  saveCms();
  toast((veh?'Kendaraan':'Rute')+' disimpan'+(translated?' · EN/AR otomatis':' · terjemahan otomatis gagal'));
}
function cmsTpDelete(kind,index){
  const list=kind==='vehicle'?CMS.vehicles:CMS.routes;
  const item=list[index];
  if(!item)return;
  if(!confirm(`Hapus ${kind==='vehicle'?'kendaraan':'rute'} "${item.name}"? Tarif terkait juga dihapus.`))return;
  list.splice(index,1);
  const tp=CMS.transportPrices||{};
  Object.keys(tp).forEach(k=>{
    if(kind==='vehicle'?k.startsWith(item.id+'-'):k.endsWith('-'+item.id))delete tp[k];
  });
  CMS.transportPrices=tp;
  cmsTPEdit=null;
  saveCms();
  toast((kind==='vehicle'?'Kendaraan':'Rute')+' dihapus');
}
function cmsHandleTransport(e){
  e.preventDefault();
  const next={};
  e.target.querySelectorAll('[data-tp-route][data-tp-veh]').forEach(inp=>{
    const n=parseInt(String(inp.value||'').replace(/[^\d]/g,''),10);
    if(n>0)next[inp.dataset.tpVeh+'-'+inp.dataset.tpRoute]=n;
  });
  CMS.transportPrices=next;
  saveCms();
  toast('Tarif transportasi disimpan');
}

function renderCmsNav(){
  const nav=$('#cmsNav'); if(!nav)return;
  const sel=$('#cmsSelect');
  if(sel){
    sel.innerHTML=CMS_TABS.map(t=>{
      const n=cmsCount(t.id);
      return `<option value="${t.id}">${t.label}${n!=null?' ('+n+')':''}</option>`;
    }).join('');
    sel.value=cmsTab;
  }
  nav.innerHTML=CMS_TABS.map(t=>{
    const n=cmsCount(t.id);
    return `<button type="button" data-cms-tab="${t.id}" class="${t.id===cmsTab?'active':''}"${t.id===cmsTab?' aria-current="page"':''}>${t.label}${n!=null?`<span>${n}</span>`:''}</button>`;
  }).join('');
}
function renderCms(){
  if(!CMS)return;
  renderCmsNav();
  const main=$('#cmsMain'); if(!main)return;
  let html;
  if(cmsTab==='ringkasan')html=cmsDashboard();
  else if(cmsTab==='beranda')html=cmsHomeForm();
  else if(cmsTab==='kontak')html=cmsContactForm();
  else if(cmsTab==='inv_config')html=cmsInvestConfigForm();
  else if(cmsTab==='transport')html=cmsTransport();
  else if(cmsEdit)html=cmsForm();
  else html=cmsList();
  main.innerHTML=html;
  updateCmsStatus();
}

function cmsStartAdd(){
  const def=CMS_DEFS[cmsTab]; if(!def)return;
  cmsEdit={mode:'new',index:null,draft:def.blank()};
  renderCms();
  cmsScrollToMain();
}
function cmsStartEdit(i){
  const arr=cmsCollection(cmsTab); if(!arr[i])return;
  cmsEdit={mode:'edit',index:i,draft:deepClone(arr[i])};
  renderCms();
  cmsScrollToMain();
}
function cmsScrollToMain(){
  const m=$('#cmsMain'); if(!m)return;
  const y=m.getBoundingClientRect().top+window.scrollY-76;
  window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
}
function cmsMove(i,dir){
  const arr=cmsCollection(cmsTab), j=i+dir;
  if(j<0||j>=arr.length)return;
  [arr[i],arr[j]]=[arr[j],arr[i]];
  saveCms({silent:true});
  toast('Urutan konten diperbarui');
}
function cmsDelete(i){
  const arr=cmsCollection(cmsTab);
  if(!arr[i])return;
  if(!confirm('Hapus item ini dari situs?'))return;
  arr.splice(i,1);
  saveCms();
  toast('Item dihapus');
}
async function cmsHandleForm(e){
  e.preventDefault();
  const def=CMS_DEFS[cmsTab];
  if(!def||!cmsEdit)return;
  const editMode=cmsEdit.mode, editIndex=cmsEdit.index, tabId=cmsTab, btn=e.target.querySelector('button[type=submit]');
  const fd=new FormData(e.target);
  const base=cmsEdit.mode==='edit'?deepClone(cmsCollection(cmsTab)[cmsEdit.index]):def.blank();
  const next=Object.assign({},base);
  let invalid='';
  def.fields.forEach(f=>{
    const raw=fd.get(f.k);
    if(f.t==='lines'){
      next[f.k]=String(raw||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
    }else if(f.t==='price'){
      const digits=String(raw||'').replace(/[^\d]/g,'');
      next[f.k]=digits?parseInt(digits,10):null;
    }else if(f.t==='number'){
      next[f.k]=Math.max(0,parseInt(String(raw||'0').replace(/[^\d]/g,''),10)||0);
    }else{
      next[f.k]=String(raw??'').trim();
      if(f.req&&!next[f.k])invalid=f.l;
    }
  });
  if(cmsTab==='individu'||cmsTab==='grup')next.kind=cmsTab;
  if(cmsTab==='tour'&&next.name!==base.name)next._customName=true;
  if(invalid){toast('Lengkapi kolom: '+invalid);return;}
  if(editMode==='new')next._custom=true;
  else if(!base._custom&&JSON.stringify(next)!==JSON.stringify(base))next._custom=true;
  if(btn){btn.disabled=true;btn.textContent='Menerjemahkan EN/AR…';}
  const translated=await cmsAutoTranslateItem(tabId,next);
  if(!cmsEdit)return;
  if(editMode==='new'){
    cmsCollection(tabId).push(next);
  }else{
    cmsCollection(tabId)[editIndex]=next;
  }
  cmsEdit=null;
  saveCms();
  toast('Konten "'+ (def.title(next)||'item') +'" disimpan'+(translated?' · EN/AR otomatis':' · terjemahan otomatis gagal'));
}
function cmsHandleHome(e){
  e.preventDefault();
  const fd=new FormData(e.target);
  const val=k=>String(fd.get(k)||'').trim();
  const st=Object.assign({},CMS.siteText[cmsLang]||SITE_TEXT_DEFAULT[cmsLang]);
  st.heroTitle=val('heroTitle');
  st.heroDesc=val('heroDesc');
  st.ctaPrimary=val('ctaPrimary')||SITE_TEXT_DEFAULT[cmsLang].ctaPrimary;
  st.ctaGhost=val('ctaGhost')||SITE_TEXT_DEFAULT[cmsLang].ctaGhost;
  st.canvasTag=val('canvasTag')||SITE_TEXT_DEFAULT[cmsLang].canvasTag;
  st.about=val('about')||SITE_TEXT_DEFAULT[cmsLang].about;
  if(!st.heroTitle||!st.heroDesc){toast('Judul dan deskripsi hero wajib diisi');return;}
  st.stats=[0,1,2,3].map(i=>({v:val('statV'+i),l:val('statL'+i)}));
  CMS.siteText[cmsLang]=st;
  saveCms();
  toast('Teks beranda '+cmsLang.toUpperCase()+' disimpan');
}
function cmsHandleContact(e){
  e.preventDefault();
  const fd=new FormData(e.target);
  const whatsapp=String(fd.get('whatsapp')||'').trim();
  const email=String(fd.get('email')||'').trim();
  const hours=String(fd.get('hours')||'').trim();
  const rateSarIdr=parseFloat(String(fd.get('rateSarIdr')||'').replace(/[^\d.]/g,''));
  const rateSource=['xe','bank_dunia','kesepakatan'].includes(String(fd.get('rateSource')||''))?String(fd.get('rateSource')):'xe';
  const rateUpdated=String(fd.get('rateUpdated')||'').trim()||new Date().toISOString().slice(0,10);
  if(!whatsapp||!email){toast('WhatsApp dan email wajib diisi');return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){toast('Format email tidak valid');return;}
  if(!Number.isFinite(rateSarIdr)||rateSarIdr<1){toast('Kurs SAR ke Rupiah harus lebih dari 0');return;}
  CMS.site=Object.assign({},CMS.site,{whatsapp,email,hours,rateSarIdr,rateSource,rateUpdated});
  saveCms();
  toast('Kontak & kurs disimpan');
}
function cmsExportJson(){
  try{
    const blob=new Blob([JSON.stringify(CMS,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;
    a.download='ufuq-konten-'+new Date().toISOString().slice(0,10)+'.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1200);
    const dataBox=document.querySelector('.cms-data'); if(dataBox)dataBox.open=false;
    toast('File JSON konten diunduh');
  }catch(e){toast('Gagal mengekspor konten');}
}
async function cmsImportJson(file){
  try{
    const raw=JSON.parse(await file.text());
    const next=normalizeCms(raw);
    if(!next){toast('Struktur JSON tidak dikenali');return;}
    if(!confirm('Impor konten ini? Konten saat ini akan diganti.'))return;
    CMS=next; cmsEdit=null; cmsTPEdit=null; cmsTab='ringkasan';
    saveCms();
    const dataBox=document.querySelector('.cms-data'); if(dataBox)dataBox.open=false;
    toast('Konten berhasil diimpor');
  }catch(e){toast('File JSON tidak valid');}
}
function cmsResetAll(){
  if(!confirm('Kembalikan seluruh konten ke data awal? Semua perubahan akan hilang.'))return;
  CMS=defaultCms(); cmsEdit=null; cmsTPEdit=null; cmsTab='ringkasan';
  saveCms();
  const dataBox=document.querySelector('.cms-data'); if(dataBox)dataBox.open=false;
  toast('Konten dikembalikan ke data awal');
}
function initCms(){
  const nav=$('#cmsNav'), main=$('#cmsMain');
  if(!nav||!main)return;
  const sel=$('#cmsSelect');
  if(sel)sel.addEventListener('change',()=>{
    if(cmsEdit&&!confirm('Batalkan perubahan yang belum disimpan?')){sel.value=cmsTab;return;}
    cmsTab=sel.value; cmsEdit=null; cmsTPEdit=null; renderCms(); cmsScrollToMain();
  });
  nav.addEventListener('click',e=>{
    const b=e.target.closest('[data-cms-tab]'); if(!b)return;
    if(cmsEdit&&!confirm('Batalkan perubahan yang belum disimpan?'))return;
    cmsTab=b.dataset.cmsTab; cmsEdit=null; cmsTPEdit=null; renderCms(); cmsScrollToMain();
  });
  main.addEventListener('click',e=>{
    const tab=e.target.closest('[data-cms-tab]');
    if(tab){cmsTab=tab.dataset.cmsTab;cmsEdit=null;cmsTPEdit=null;renderCms();cmsScrollToMain();return;}
    if(e.target.closest('[data-cms-translate-all]')){cmsTranslateAllCustom();return;}
    const tpAdd=e.target.closest('[data-tp-add]');
    if(tpAdd){cmsTpStart(tpAdd.dataset.tpAdd,'new');return;}
    const tpEd=e.target.closest('[data-tp-edit]');
    if(tpEd){cmsTpStart(tpEd.dataset.tpEdit,'edit',Number(tpEd.dataset.tpI));return;}
    const tpDel=e.target.closest('[data-tp-del]');
    if(tpDel){cmsTpDelete(tpDel.dataset.tpDel,Number(tpDel.dataset.tpI));return;}
    if(e.target.closest('[data-tp-cancel]')){cmsTPEdit=null;renderCms();return;}
    if(e.target.closest('[data-cms-add]')){cmsStartAdd();return;}
    const ed=e.target.closest('[data-cms-edit]');
    if(ed){cmsStartEdit(Number(ed.dataset.cmsEdit));return;}
    const del=e.target.closest('[data-cms-del]');
    if(del){cmsDelete(Number(del.dataset.cmsDel));return;}
    const up=e.target.closest('[data-cms-up]');
    if(up){cmsMove(Number(up.dataset.cmsUp),-1);return;}
    const dn=e.target.closest('[data-cms-down]');
    if(dn){cmsMove(Number(dn.dataset.cmsDown),1);return;}
    if(e.target.closest('[data-cms-cancel]')){cmsEdit=null;renderCms();cmsScrollToMain();return;}
    const langBtn=e.target.closest('[data-cms-lang]');
    if(langBtn){
      const next=langBtn.dataset.cmsLang;
      if(next!==cmsLang&&!confirm('Ganti bahasa? Isian yang belum disimpan akan hilang.'))return;
      cmsLang=next; renderCms(); return;
    }
  });
  main.addEventListener('submit',e=>{
    const fid=e.target.getAttribute('id');
    if(fid==='cmsForm')cmsHandleForm(e);
    else if(fid==='cmsHomeForm')cmsHandleHome(e);
    else if(fid==='cmsContactForm')cmsHandleContact(e);
    else if(fid==='cmsInvestConfigForm')cmsHandleInvestConfig(e);
    else if(fid==='cmsTransportForm')cmsHandleTransport(e);
    else if(fid==='cmsTpEditForm')cmsTpSave(e);
  });
  const saveAll=$('#cmsSaveAll');
  if(saveAll)saveAll.addEventListener('click',()=>{
    const form=$('#cmsForm')||$('#cmsHomeForm')||$('#cmsContactForm')||$('#cmsInvestConfigForm')||$('#cmsTpEditForm')||$('#cmsTransportForm');
    if(form){form.requestSubmit();return;}
    saveCms();
  });
  const exp=$('#cmsExport'); if(exp)exp.addEventListener('click',cmsExportJson);
  const impBtn=$('#cmsImportBtn'), imp=$('#cmsImport');
  if(impBtn&&imp){impBtn.addEventListener('click',()=>imp.click());imp.addEventListener('change',()=>{const f=imp.files&&imp.files[0];if(f)cmsImportJson(f);imp.value='';});}
  const reset=$('#cmsReset'); if(reset)reset.addEventListener('click',cmsResetAll);
  document.addEventListener('click',e=>{
    const box=document.querySelector('.cms-data');
    if(box&&box.open&&!e.target.closest('.cms-data'))box.open=false;
  });
}
function fillStaticSelects(){
  const opts=(sel,arr)=>{
    if(!sel)return;
    [...sel.options].forEach((o,i)=>{
      if(!('i18nOrig' in o.dataset))o.dataset.i18nOrig=o.textContent;
      const v=lang==='id'?o.dataset.i18nOrig:(arr[i]||o.dataset.i18nOrig);
      if(v)o.textContent=v;
    });
  };
  opts($('#kPkg'),[t('calc.pkg0'),t('calc.pkg1'),t('calc.pkg2'),t('calc.pkg3')]);
  opts($('#kRoom'),[t('room.double'),t('room.triple'),t('room.quad')]);
  opts($('#kHandling'),[t('hand.none'),t('hand.basic'),t('hand.premium'),t('hand.vip')]);
  opts($('#fKind'),[t('modal.individu'),t('modal.grup')]);
}
/* Simpan teks Indonesia asli agar tombol ID bisa mengembalikan bahasa awal. */
function captureI18nOriginals(){
  $$('[data-i18n]').forEach(el=>{if(!('i18nOrig' in el.dataset))el.dataset.i18nOrig=el.textContent;});
  $$('[data-i18n-html]').forEach(el=>{if(!('i18nHtmlOrig' in el.dataset))el.dataset.i18nHtmlOrig=el.innerHTML;});
  $$('[data-i18n-ph]').forEach(el=>{if(!('i18nPhOrig' in el.dataset))el.dataset.i18nPhOrig=el.getAttribute('placeholder')||'';});
}
function applyLang(){
  document.documentElement.lang=lang;
  document.documentElement.dir=LANGS[lang].dir;
  document.title=lang==='id'?ORIG_TITLE:(t('meta.title')||ORIG_TITLE);
  const md=document.querySelector('meta[name="description"]');
  if(md)md.setAttribute('content',lang==='id'?ORIG_DESC:(t('meta.desc')||ORIG_DESC));
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const orig='i18nOrig' in el.dataset?el.dataset.i18nOrig:el.textContent;
    const v=lang==='id'?orig:(t(el.dataset.i18n)||orig);
    if(v)el.textContent=v;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{
    const orig='i18nHtmlOrig' in el.dataset?el.dataset.i18nHtmlOrig:el.innerHTML;
    const v=lang==='id'?orig:(t(el.dataset.i18nHtml)||orig);
    if(v)el.innerHTML=v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{
    const orig='i18nPhOrig' in el.dataset?el.dataset.i18nPhOrig:(el.getAttribute('placeholder')||'');
    const v=lang==='id'?orig:(t(el.dataset.i18nPh)||orig);
    el.setAttribute('placeholder',v);
  });
  fillStaticSelects();
  fillHotels();
  renderAgents(); if(typeof renderAiLiveStatus==='function')renderAiLiveStatus();renderServices();renderPackages();renderPromos();renderTesti();renderEdukasi();
  renderCalcTours();fillRoutes();renderSchedule();calcTotals();
  if(location.hash.includes('admin'))renderAdmin();
  if(modal&&modal.classList.contains('open')){
    const sv=$('#fService').value, pk=$('#fPkg').value, kind=$('#fKind').value;
    fillSelects();
    $('#fService').value=sv; $('#fPkg').value=pk; $('#fKind').value=kind;
  }
  $$('.lang-btn').forEach(b=>{
    const on=b.dataset.lang===lang;
    b.classList.toggle('active',on);
    b.setAttribute('aria-pressed',on?'true':'false');
  });
  if(chatPanel&&chatPanel.classList.contains('open'))setChatAgent(currentAgent);
  if(typeof updateAuthUI==='function')updateAuthUI();
  applySiteText();
  applySite();
  const hv=(location.hash||'').replace('#/','').split('?')[0];
  if(['admin','kelola','pengguna'].includes(hv)&&!authUser())return;
  if(['kelola','pengguna'].includes(hv)&&!isSuper())return;
  if(hv==='admin')renderAdmin();
  else if(hv==='kelola')renderCms();
  else if(hv==='masuk')renderLogin();
  else if(hv==='lacak')renderTracking();
  else if(hv==='pengguna')renderUsers();
  else if(hv==='investasi')renderInvestasi();
  else if(hv==='investor'){
    const iqs=new URLSearchParams((location.hash||'').split('?')[1]||'');
    renderInvestor(iqs.get('sector'),iqs);
  }
  if(typeof tReviewDraft!=='undefined'&&tReviewDraft&&!$('#tReview').hidden)$('#tReview').innerHTML=renderTransportReview(tReviewDraft);
  if(typeof window.ufuqAutoTranslatePage==='function')window.ufuqAutoTranslatePage();
}
$$('.lang-btn').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang;store.setItem('ufuk_lang',lang);applyLang();}));


