/* ================= AUTO 3-LANGUAGE ENGINE (ID / EN / AR) ================= */
(function(){
  const STORE_KEY='ufuq_auto_tr_v2';
  const BUILTIN={
    en:{
      'Akun':'Account','Masuk':'Sign In','Keluar':'Sign Out','Lacak':'Track','Lacak Pesanan':'Track Order','Investasi & Kemitraan':'Investment & Partnership','Makkah · Madinah':'Makkah · Madinah',
      'Operasional':'Operations','Operasional Bidang':'Division Operations','Kelola Konten':'Manage Content',
      'Pengguna & PIC':'Users & PIC','Dibuka':'Open','Terbatas':'Limited','Segera Hadir':'Coming Soon',
      'Ditutup':'Closed','Dalam Kurasi':'In Curation','Terpenuhi':'Filled','Semua':'All',
      'Jangka Pendek':'Short-Term','Jangka Menengah':'Medium-Term','Jangka Panjang':'Long-Term',
      'Jangka Pendek · 3–12 Bulan':'Short-Term · 3–12 Months',
      'Jangka Menengah · 1–3 Tahun':'Medium-Term · 1–3 Years',
      'Jangka Panjang · 3–5+ Tahun':'Long-Term · 3–5+ Years',
      'Investasi · Kemitraan · Ekspansi Indonesia–Arab Saudi':'Investment · Partnership · Indonesia–Saudi Expansion',
      'Peluang Investasi & Kerja Sama Ekosistem Haji, Umroh, dan Bisnis Arab Saudi':'Investment & Business Partnership Opportunities in Hajj, Umrah & Saudi Arabia',
      'Pilih skema partisipasi jangka pendek, menengah, atau panjang yang terstruktur, transparan, dan dikawal langsung oleh PIC Investasi & Ekspansi Usaha bersama jaringan mitra resmi Indonesia–Arab Saudi.':'Choose a structured, transparent short-, medium-, or long-term participation scheme guided directly by PIC Al Ufuq (Investment & Expansion) with our official Indonesia–Saudi partner network.',
      'Ajukan Minat Investor':'Submit Investor Interest','Lihat Proyek Dibuka':'View Open Projects',
      'Peta 38 Kode CR':'38 CR Codes Map','Sesuaikan Halaman (CMS)':'Customize Page (CMS)',
      'Unduh Pitch Deck':'Download Pitch Deck','Jadwalkan Diskusi':'Schedule Discussion',
      'wisatawan 2024; target 150 jt 2030':'tourists in 2024; 150M target by 2030',
      'jamaah luar negeri 2025':'international pilgrims in 2025',
      'penumpang bandara 2025':'airport passengers in 2025',
      'pusat logistik direncanakan':'planned logistics centers',
      'Bukan nasihat investasi.':'Not investment advice.','Catatan penting.':'Important note.',
      'Penawaran Investasi: Jangka Pendek, Menengah & Panjang':'Investment Horizons: Short, Medium & Long Term',
      'Pilih horizon kerja sama yang sesuai dengan kesiapan modal dan target ekspansi Anda di ekosistem Indonesia–Arab Saudi.':'Select the partnership horizon that aligns with your capital readiness and expansion goals in the Indonesia–Saudi ecosystem.',
      'Investasi Operasional & Musiman':'Operational & Seasonal Investment',
      'Ekspansi Aset & Kemitraan Jaringan':'Asset Expansion & Network Partnership',
      'Ekspansi Entitas & Ekosistem Vision 2030':'Entity Expansion & Vision 2030 Ecosystem',
      'Partisipasi minimal':'Minimum participation','Tenor indikatif':'Indicative tenor',
      'Skema hasil':'Return structure','Minimal partisipasi':'Minimum participation',
      'Target proyek':'Project target','Model kerja sama':'Partnership model',
      'Ajukan Minat Jangka Pendek':'Apply for Short-Term','Ajukan Minat Jangka Menengah':'Apply for Medium-Term','Ajukan Minat Jangka Panjang':'Apply for Long-Term',
      'Ajukan Minat Proyek Ini':'Express Interest in This Project','Lihat Teaser PDF':'View Teaser PDF',
      'Brief Eksklusif 2026–2027 · Akses Terbatas':'Exclusive Brief 2026–2027 · Limited Access',
      '5 Pilar Peluang Bisnis Arab Saudi dengan Pasar Captive Jemaah & PMI':'5 Pillars of Saudi Business Opportunities with Captive Pilgrim & Diaspora Demand',
      'Minta Proposal Lengkap ke PIC':'Request Full Proposal from PIC Al Ufuq',
      'Katalog Proyek & Kerja Sama Indonesia–Arab Saudi':'Indonesia–Saudi Projects & Partnerships Catalog',
      'Simulator Proyeksi Indikatif':'Indicative Projection Simulator',
      'Kirim Hasil Simulasi ke PIC Investasi':'Send Simulation to Investment PIC',
      '5 Bidang Usaha Strategis (Berbasis CR Arab Saudi)':'5 Strategic Business Sectors (Saudi CR-Based)',
      'Ekspansi Usaha Berjenjang':'Phased Business Expansion',
      'FAQ Investasi & Kemitraan':'Investment & Partnership FAQ',
      'Sumber Lintas Kementerian & Otoritas':'Official Ministry & Authority Sources',
      '← Kembali ke Halaman Investasi':'← Back to Investment Page',
      'Langsung ke Formulir Minat':'Jump to Interest Form'
    },
    ar:{
      'Akun':'حسابي','Masuk':'دخول','Keluar':'خروج','Lacak':'تتبع','Lacak Pesanan':'تتبع الطلب','Investasi & Kemitraan':'الاستثمار والشراكة','Makkah · Madinah':'مكة · المدينة',
      'Operasional':'العمليات','Operasional Bidang':'عمليات القسم','Kelola Konten':'إدارة المحتوى',
      'Pengguna & PIC':'المستخدمون والمسؤولون','Dibuka':'مفتوح','Terbatas':'محدود','Segera Hadir':'قريباً',
      'Ditutup':'مغلق','Dalam Kurasi':'قيد الدراسة','Terpenuhi':'مكتمل','Semua':'الكل',
      'Jangka Pendek':'قصير الأجل','Jangka Menengah':'متوسط الأجل','Jangka Panjang':'طويل الأجل',
      'Jangka Pendek · 3–12 Bulan':'قصير الأجل · 3–12 شهراً',
      'Jangka Menengah · 1–3 Tahun':'متوسط الأجل · 1–3 سنوات',
      'Jangka Panjang · 3–5+ Tahun':'طويل الأجل · 3–5+ سنوات',
      'Investasi · Kemitraan · Ekspansi Indonesia–Arab Saudi':'الاستثمار · الشراكة · التوسع الإندونيسي السعودي',
      'Peluang Investasi & Kerja Sama Ekosistem Haji, Umroh, dan Bisnis Arab Saudi':'فرص الاستثمار والشراكة في منظومة الحج والعمرة والأعمال بالسعودية',
      'Pilih skema partisipasi jangka pendek, menengah, atau panjang yang terstruktur, transparan, dan dikawal langsung oleh PIC Investasi & Ekspansi Usaha bersama jaringan mitra resmi Indonesia–Arab Saudi.':'اختر نموذج الشراكة قصير أو متوسط أو طويل الأجل بإشراف مباشر من فريق أفق المناسك للاستثمار والتوسع بالتعاون مع شركائنا الرسميين بين إندونيسيا والمملكة العربية السعودية.',
      'Ajukan Minat Investor':'تقديم اهتمام مستثمر','Lihat Proyek Dibuka':'عرض المشاريع المفتوحة',
      'Peta 38 Kode CR':'خريطة 38 رمز سجل تجاري','Sesuaikan Halaman (CMS)':'تخصيص الصفحة',
      'Unduh Pitch Deck':'تحميل العرض الاستثماري','Jadwalkan Diskusi':'حجز موعد نقاش',
      'wisatawan 2024; target 150 jt 2030':'سائح في 2024؛ والهدف 150 مليون بحلول 2030',
      'jamaah luar negeri 2025':'معتمر وحاج دولي في 2025',
      'penumpang bandara 2025':'مسافر عبر المطارات في 2025',
      'pusat logistik direncanakan':'مركزاً لوجستياً مخططاً',
      'Bukan nasihat investasi.':'ليست نصيحة استثمارية.','Catatan penting.':'ملاحظة مهمة.',
      'Penawaran Investasi: Jangka Pendek, Menengah & Panjang':'عروض الاستثمار: قصيرة ومتوسطة وطويلة الأجل',
      'Pilih horizon kerja sama yang sesuai dengan kesiapan modal dan target ekspansi Anda di ekosistem Indonesia–Arab Saudi.':'اختر الأفق الاستثماري المناسب لجاهزية رأس المال وأهداف التوسع في المنظومة الإندونيسية السعودية.',
      'Investasi Operasional & Musiman':'الاستثمار التشغيلي والموسمي',
      'Ekspansi Aset & Kemitraan Jaringan':'توسيع الأصول وشراكات الشبكة',
      'Ekspansi Entitas & Ekosistem Vision 2030':'تأسيس الكيانات ومنظومة رؤية 2030',
      'Partisipasi minimal':'الحد الأدنى للمشاركة','Tenor indikatif':'المدة الاسترشادية',
      'Skema hasil':'آلية العائد','Minimal partisipasi':'الحد الأدنى للمشاركة',
      'Target proyek':'الهدف التمويلي','Model kerja sama':'نموذج الشراكة',
      'Ajukan Minat Jangka Pendek':'تقديم اهتمام قصير الأجل','Ajukan Minat Jangka Menengah':'تقديم اهتمام متوسط الأجل','Ajukan Minat Jangka Panjang':'تقديم اهتمام طويل الأجل',
      'Ajukan Minat Proyek Ini':'تقديم اهتمام بهذا المشروع','Lihat Teaser PDF':'عرض الملخص PDF',
      'Brief Eksklusif 2026–2027 · Akses Terbatas':'ملف حصري 2026–2027 · وصول محدود',
      '5 Pilar Peluang Bisnis Arab Saudi dengan Pasar Captive Jemaah & PMI':'5 ركائز لفرص الأعمال في السعودية بسوق مباشر للمعتمرين والجالية',
      'Minta Proposal Lengkap ke PIC':'طلب المقترح الكامل من فريق أفق',
      'Katalog Proyek & Kerja Sama Indonesia–Arab Saudi':'دليل المشاريع والشراكات الإندونيسية السعودية',
      'Simulator Proyeksi Indikatif':'محاكي التوقعات الاسترشادي',
      'Kirim Hasil Simulasi ke PIC Investasi':'إرسال نتائج المحاكاة لفريق الاستثمار',
      '5 Bidang Usaha Strategis (Berbasis CR Arab Saudi)':'5 قطاعات أعمال استراتيجية (وفق السجل التجاري السعودي)',
      'Ekspansi Usaha Berjenjang':'مسار التوسع التدريجي للأعمال',
      'FAQ Investasi & Kemitraan':'الأسئلة الشائعة حول الاستثمار والشراكة',
      'Sumber Lintas Kementerian & Otoritas':'المصادر الرسمية للوزارات والهيئات',
      '← Kembali ke Halaman Investasi':'← العودة إلى صفحة الاستثمار',
      'Langsung ke Formulir Minat':'الانتقال إلى نموذج الاهتمام'
    }
  };

  let cache={en:{},ar:{}};
  try{
    const saved=JSON.parse(localStorage.getItem(STORE_KEY)||'null');
    cache.en=Object.assign({},BUILTIN.en,(saved&&saved.en)||{});
    cache.ar=Object.assign({},BUILTIN.ar,(saved&&saved.ar)||{});
  }catch(e){
    cache.en=Object.assign({},BUILTIN.en);
    cache.ar=Object.assign({},BUILTIN.ar);
  }

  function saveCache(){
    try{
      ['en','ar'].forEach(L=>{
        const keys=Object.keys(cache[L]);
        if(keys.length>1000){
          const keep={};
          keys.slice(keys.length-800).forEach(k=>keep[k]=cache[L][k]);
          cache[L]=keep;
        }
      });
      localStorage.setItem(STORE_KEY,JSON.stringify(cache));
    }catch(e){}
  }

  function shouldSkipText(str,target){
    const s=String(str||'').trim();
    if(!s||s.length<2||s.length>1100)return true;
    if(/^[\d\s.,:%+\-–—\/()·|•$€£]+$/.test(s))return true;
    if(/^(UAL|INV|REF)-[A-Z0-9-]+$/i.test(s))return true;
    if(/^(https?:\/\/|mailto:|wa\.me|\+?\d[\d\s-]{6,})/i.test(s))return true;
    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s))return true;
    if(/^(UFUQ ALMANASIK|ID|EN|ع|SAR|USD|IDR|MYR|GASTAT|MISA|SPA|PEP|PDF|WA|CR|KPI|SOP|AI|HTML|CSS|JS)$/i.test(s))return true;
    if(target==='ar'){
      const arChars=(s.match(/[\u0600-\u06FF]/g)||[]).length;
      if(arChars>=2&&arChars>=s.replace(/[\s\d.,:%\-–—·()]/g,'').length*0.5)return true;
    }
    return false;
  }

  const SKIP_TAGS=new Set(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','INPUT','SELECT','OPTION','CODE','PRE','SVG','PATH']);
  function isInsideSkipped(el){
    let cur=el;
    while(cur&&cur.nodeType===1){
      if(SKIP_TAGS.has(cur.tagName))return true;
      if(cur.classList&&(cur.classList.contains('no-auto-i18n')||cur.classList.contains('lang-switch')))return true;
      if(cur.hasAttribute&&(cur.hasAttribute('data-i18n')||cur.hasAttribute('data-i18n-html')))return true;
      if(cur.dataset&&cur.dataset.view==='kelola')return true;
      cur=cur.parentElement;
    }
    return false;
  }

  async function translateBatchApi(target,texts){
    const out={};
    const need=[];
    texts.forEach(t=>{
      const s=String(t||'').trim();
      if(!s)return;
      if(cache[target]&&cache[target][s]){out[s]=cache[target][s];}
      else if(!need.includes(s)){need.push(s);}
    });
    if(!need.length)return out;

    for(let i=0;i<need.length;i+=40){
      const chunk=need.slice(i,i+40);
      let ok=false;
      try{
        const r=await fetch('api/ai.php',{
          method:'POST',
          headers:{'Content-Type':'application/json'},
          credentials:'same-origin',
          body:JSON.stringify({action:'translate_batch',target,texts:chunk})
        });
        if(r.ok){
          const d=await r.json();
          if(d&&d.ok&&d.translations&&typeof d.translations==='object'){
            Object.entries(d.translations).forEach(([k,v])=>{
              if(v&&typeof v==='string'&&v.trim()){
                cache[target][k]=v.trim();
                out[k]=v.trim();
              }
            });
            ok=Object.keys(d.translations).length>0;
          }
        }
      }catch(e){}

      const stillMissing=chunk.filter(s=>!out[s]);
      if(!ok&&stillMissing.length&&typeof myMemoryText==='function'){
        for(const s of stillMissing.slice(0,12)){
          try{
            const tr=await myMemoryText(s,target);
            if(tr&&tr!==s){cache[target][s]=tr;out[s]=tr;}
          }catch(e){}
        }
      }
    }
    saveCache();
    return out;
  }

  window.ufuqTranslateBatch=translateBatchApi;

  let running=false, pendingRun=false, moTimer=null;
  function setBusy(on){
    document.querySelectorAll('.lang-btn.active').forEach(b=>b.classList.toggle('lang-translating',!!on));
  }

  function restoreIndonesian(){
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let n;
    while((n=walker.nextNode())){
      if(typeof n.__ufuqOrig==='string'&&n.nodeValue!==n.__ufuqOrig){
        n.nodeValue=n.__ufuqOrig;
      }
    }
    document.querySelectorAll('[data-ufuq-orig-ph]').forEach(el=>{
      el.setAttribute('placeholder',el.dataset.ufuqOrigPh);
    });
  }

  async function translateVisibleDom(){
    const curLang=(typeof lang!=='undefined')?lang:'id';
    if(curLang==='id'){restoreIndonesian();return;}
    const hv=(location.hash||'').replace('#/','').split('?')[0];
    if(hv==='kelola')return;
    if(running){pendingRun=true;return;}
    running=true;

    try{
      const roots=[document.querySelector('.topbar'),document.querySelector('.view.active'),document.querySelector('#modal.open'),document.querySelector('.footer')].filter(Boolean);
      const nodes=[];
      const phEls=[];
      const toFetch=new Set();

      roots.forEach(root=>{
        const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
        let n;
        while((n=walker.nextNode())){
          const parent=n.parentElement;
          if(!parent||isInsideSkipped(parent))continue;
          const orig=(typeof n.__ufuqOrig==='string')?n.__ufuqOrig:n.nodeValue;
          const trimmed=String(orig||'').trim();
          if(shouldSkipText(trimmed,curLang))continue;
          if(typeof n.__ufuqOrig!=='string')n.__ufuqOrig=orig;
          const lead=(orig.match(/^\s*/)||[''])[0];
          const trail=(orig.match(/\s*$/)||[''])[0];
          const hit=cache[curLang]&&cache[curLang][trimmed];
          if(hit){
            const nextVal=lead+hit+trail;
            if(n.nodeValue!==nextVal)n.nodeValue=nextVal;
          }else{
            nodes.push({n,trimmed,lead,trail});
            toFetch.add(trimmed);
          }
        }
        root.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(el=>{
          if(el.hasAttribute('data-i18n-ph')||isInsideSkipped(el.parentElement))return;
          const orig=('ufuqOrigPh' in el.dataset)?el.dataset.ufuqOrigPh:(el.getAttribute('placeholder')||'');
          const trimmed=orig.trim();
          if(shouldSkipText(trimmed,curLang))return;
          if(!('ufuqOrigPh' in el.dataset))el.dataset.ufuqOrigPh=orig;
          const hit=cache[curLang]&&cache[curLang][trimmed];
          if(hit){
            if(el.getAttribute('placeholder')!==hit)el.setAttribute('placeholder',hit);
          }else{
            phEls.push({el,trimmed});
            toFetch.add(trimmed);
          }
        });
      });

      if(toFetch.size){
        setBusy(true);
        const map=await translateBatchApi(curLang,Array.from(toFetch));
        if((typeof lang!=='undefined'?lang:'id')===curLang){
          nodes.forEach(({n,trimmed,lead,trail})=>{
            if(map[trimmed]&&n.isConnected){
              n.nodeValue=lead+map[trimmed]+trail;
            }
          });
          phEls.forEach(({el,trimmed})=>{
            if(map[trimmed]&&el.isConnected){
              el.setAttribute('placeholder',map[trimmed]);
            }
          });
        }
      }
    }finally{
      setBusy(false);
      running=false;
      if(pendingRun){pendingRun=false;setTimeout(translateVisibleDom,120);}
    }
  }

  window.ufuqAutoTranslatePage=translateVisibleDom;
  window.addEventListener('hashchange',()=>{
    if((typeof lang!=='undefined'?lang:'id')!=='id')setTimeout(translateVisibleDom,140);
  });

  const obs=new MutationObserver(()=>{
    const curLang=(typeof lang!=='undefined')?lang:'id';
    if(curLang==='id'||running)return;
    clearTimeout(moTimer);
    moTimer=setTimeout(translateVisibleDom,180);
  });
  function startObs(){
    if(document.body)obs.observe(document.body,{childList:true,subtree:true});
    if((typeof lang!=='undefined'?lang:'id')!=='id')setTimeout(translateVisibleDom,220);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',startObs,{once:true});
  else startObs();
})();
