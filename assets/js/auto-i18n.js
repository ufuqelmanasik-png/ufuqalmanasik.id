/* ================= AUTO 3-LANGUAGE ENGINE & BRAND SANITIZER (ID / EN / AR) ================= */
(function(){
  const STORE_KEY='ufuq_auto_tr_v3';
  const LEGACY_KEYS=['ufuq_auto_tr_v1','ufuq_auto_tr_v2'];
  const LANG_KEY='ufuk_lang';
  const RE_LEGACY_LATIN=/\b(?:\x68ermes|ai[\s-]+ag\x65ntic|multi[\s-]+ag\x65nt)\b/gi;
  const RE_LEGACY_AR=/\u0647\u064a\u0631\u0645\u064a\u0633/g;
  const RE_LEGACY_MULTI_AR=/متعدد\s+الوكلاء/g;

  function currentLang(){
    if(typeof lang!=='undefined'&&(lang==='id'||lang==='en'||lang==='ar'))return lang;
    try{
      const s=localStorage.getItem(LANG_KEY);
      if(s==='id'||s==='en'||s==='ar')return s;
    }catch(e){}
    const dl=document.documentElement.lang;
    return (dl==='en'||dl==='ar')?dl:'id';
  }

  function sanitizeBrandText(str,target){
    if(typeof str!=='string'||!str)return str;
    const isAr=target==='ar';
    const brand=isAr?'فريق أفق المناسك':'PIC Al Ufuq';
    let out=str;
    if(RE_LEGACY_LATIN.test(out)){
      RE_LEGACY_LATIN.lastIndex=0;
      out=out.replace(RE_LEGACY_LATIN,brand);
    }
    if(RE_LEGACY_AR.test(out)){
      RE_LEGACY_AR.lastIndex=0;
      out=out.replace(RE_LEGACY_AR,'فريق أفق المناسك');
    }
    if(RE_LEGACY_MULTI_AR.test(out)){
      RE_LEGACY_MULTI_AR.lastIndex=0;
      out=out.replace(RE_LEGACY_MULTI_AR,'');
    }
    out=out
      .replace(/PIC Al Ufuq\s+PIC Al Ufuq/gi,'PIC Al Ufuq')
      .replace(/فريق أفق المناسك\s+فريق أفق المناسك/g,'فريق أفق المناسك')
      .replace(/\s{2,}/g,' ');
    return out;
  }

  const BUILTIN={
    en:{
      /* Navigation, Header, Topbar & Footer */
      'Beranda':'Home','Layanan':'Services','Paket':'Packages','Transport':'Transport','Hitung':'Calculator','Edukasi':'Education','Investasi':'Investment',
      'Tentang':'About','Tentang Kami':'About Us','Kontak':'Contact','Kalkulator':'Calculator','Portal Investor':'Investor Portal','Portal Agen/PIC':'Agent/PIC Portal',
      'Masuk Portal':'Portal Sign In','Login':'Sign In','Akun':'Account','Masuk':'Sign In','Keluar':'Sign Out','Lacak':'Track','Lacak Pesanan':'Track Order',
      'Investasi & Kemitraan':'Investment & Partnership','Makkah · Madinah':'Makkah · Madinah','Haji & Umroh':'Hajj & Umrah',
      'Syarat & Ketentuan':'Terms & Conditions','Syarat dan Ketentuan':'Terms & Conditions','Kebijakan Privasi':'Privacy Policy',
      'PIC Al Ufuq':'PIC Al Ufuq','PIC Al Ufuq Siaga':'PIC Al Ufuq Active',
      'Operasional':'Operations','Operasional Bidang':'Division Operations','Kelola Konten':'Manage Content','Pengguna & PIC':'Users & PIC',
      '© 2026 Ufuq Almanasik — Connecting People, Delivering Excellence.':'© 2026 Ufuq Almanasik — Connecting People, Delivering Excellence.',
      '© 2026 Ufuq Almanasik — Portal Operasional Internal.':'© 2026 Ufuq Almanasik — Internal Operations Portal.',

      /* Status & Filters */
      'Dibuka':'Open','Terbatas':'Limited','Segera Hadir':'Coming Soon','Ditutup':'Closed','Dalam Kurasi':'In Curation','Terpenuhi':'Filled','Semua':'All',
      'Jangka Pendek':'Short-Term','Jangka Menengah':'Medium-Term','Jangka Panjang':'Long-Term',
      'Jangka Pendek · 3–12 Bulan':'Short-Term · 3–12 Months',
      'Jangka Menengah · 1–3 Tahun':'Medium-Term · 1–3 Years',
      'Jangka Panjang · 3–5+ Tahun':'Long-Term · 3–5+ Years',
      'Jangka Pendek (3–12 Bulan)':'Short-Term (3–12 Months)',
      'Jangka Menengah (1–3 Tahun)':'Medium-Term (1–3 Years)',
      'Jangka Panjang (3–5+ Tahun)':'Long-Term (3–5+ Years)',

      /* Home Investment CTA & Investment Hero */
      'Ekspansi usaha berjenjang':'Phased business expansion',
      'Investasi & kemitraan di Arab Saudi':'Investment & partnerships in Saudi Arabia',
      '38 kode aktivitas CR, 5 bidang, data resmi lintas kementerian, dan halaman investor per bidang.':'38 CR activity codes, 5 strategic sectors, official cross-ministry data, and dedicated investor pages per sector.',
      'Buka halaman investor':'Open investor page',
      'Investasi · Kemitraan · Ekspansi Indonesia–Arab Saudi':'Investment · Partnership · Indonesia–Saudi Expansion',
      'Investasi · Kemitraan · Ekspansi':'Investment · Partnership · Expansion',
      'Peluang Investasi & Kerja Sama Ekosistem Haji, Umroh, dan Bisnis Arab Saudi':'Investment & Business Partnership Opportunities in Hajj, Umrah & Saudi Arabia',
      'Pilih skema partisipasi jangka pendek, menengah, atau panjang yang terstruktur, transparan, dan dikawal langsung oleh PIC Investasi & Ekspansi Usaha bersama jaringan mitra resmi Indonesia–Arab Saudi.':'Choose a structured, transparent short-, medium-, or long-term participation scheme guided directly by our Investment & Business Expansion PIC alongside official Indonesia–Saudi partners.',
      'Ajukan Minat Investor':'Submit Investor Interest','Lihat Proyek Dibuka':'View Open Projects',
      'Peta 38 Kode CR':'38 CR Codes Map','Sesuaikan Halaman (CMS)':'Customize Page (CMS)',
      'Unduh Pitch Deck':'Download Pitch Deck','Jadwalkan Diskusi':'Schedule Discussion',
      'Buka Simulator & Peta 38 Kode CR':'Open Simulator & 38 CR Codes Map','Hubungi PIC Investasi':'Contact Investment PIC',
      'wisatawan 2024; target 150 jt 2030':'tourists in 2024; 150M target by 2030',
      'jamaah luar negeri 2025':'international pilgrims in 2025',
      'penumpang bandara 2025':'airport passengers in 2025',
      'pusat logistik direncanakan':'planned logistics centers',
      'Bukan nasihat investasi.':'Not investment advice.','Catatan penting.':'Important note.','Catatan Penting:':'Important Note:',
      'Data resmi dikutip dari SPA/Kementerian Pariwisata, Pilgrim Experience Program, GASTAT, dan Kementerian Transportasi & Layanan Logistik. Kurun data 2024–2026; klik nama instansi untuk sumber.':'Official data cited from SPA/Ministry of Tourism, Pilgrim Experience Program, GASTAT, and Ministry of Transport & Logistic Services (2024–2026). Click any agency name to view the source.',

      /* 5 Pillars Clue Band */
      'Brief Eksklusif 2026–2027 · Akses Terbatas':'Exclusive Brief 2026–2027 · Limited Access',
      '5 Pilar Peluang Bisnis Arab Saudi dengan Pasar Captive Jemaah & PMI':'5 Pillars of Saudi Business Opportunities with Captive Pilgrim & Diaspora Demand',
      '5 Pilar Peluang Bisnis Arab Saudi (Pasar Captive Jemaah & PMI)':'5 Pillars of Saudi Business Opportunities (Captive Pilgrim & Diaspora Market)',
      'Kajian model bisnis 1 musim (Apr 2026 – Mar 2027) pada 5 sektor berkebutuhan tinggi di Arab Saudi. Rincian proyeksi arus kas & laba-rugi 12 bulan tersedia khusus bagi calon investor melalui PIC Investasi.':'A 1-season business model study (Apr 2026 – Mar 2027) across 5 high-demand sectors in Saudi Arabia. Detailed 12-month cash flow & P&L projections are available exclusively to prospective investors via our Investment PIC.',
      '5 Pilar Usaha':'5 Business Pillars','Penukaran Uang, Visa, Hotel, Restoran/Dapur, Seat Pesawat':'Money Exchange, Visa, Hotels, Restaurant/Kitchen, Flight Seats',
      'Hingga 60%':'Up to 60%','Indikasi porsi bagi hasil investor per musim (non-garansi)':'Indicative investor profit-share per season (non-guaranteed)',
      'Mulai SAR 500 Rb':'From SAR 500K','Bisa masuk per pilar maupun kolaborasi konsorsium':'Available per individual pillar or consortium collaboration',
      '01. Penukaran Uang':'01. Money Exchange','Jemaah Umroh & Haji, Travel, PMI':'Umrah & Hajj Pilgrims, Travel Agencies, Indonesian Workers (PMI)',
      '02. Provider Visa Umroh':'02. Umrah Visa Provider','Jemaah Umroh & Biro Travel':'Umrah Pilgrims & Travel Agencies',
      '03. Sewa Hotel':'03. Hotel Leasing','Jemaah Umroh & Haji, Travel':'Umrah & Hajj Pilgrims, Travel Agencies',
      '04. Restoran & Dapur':'04. Restaurant & Kitchen','05. Booking Seat Pesawat':'05. Flight Seat Block Booking',
      '🔒 Detail proyeksi 12 bln via PIC':'🔒 12-month projection details via PIC',
      'Minta Proposal Lengkap ke PIC':'Request Full Proposal from PIC',
      'Minta Proposal Lengkap ke PIC Investasi':'Request Full Proposal from Investment PIC',

      /* Horizons, Deals & Simulator */
      'Penawaran Investasi: Jangka Pendek, Menengah & Panjang':'Investment Horizons: Short, Medium & Long Term',
      'Pilih horizon kerja sama yang sesuai dengan kesiapan modal dan target ekspansi Anda di ekosistem Indonesia–Arab Saudi.':'Select the partnership horizon that aligns with your capital readiness and expansion goals in the Indonesia–Saudi ecosystem.',
      'Investasi Operasional & Musiman':'Operational & Seasonal Investment',
      'Ekspansi Aset & Kemitraan Jaringan':'Asset Expansion & Network Partnership',
      'Ekspansi Entitas & Ekosistem Vision 2030':'Entity Expansion & Vision 2030 Ecosystem',
      'Dukungan modal kerja untuk puncak musim Umroh/Ramadhan, blok kamar hotel, charter transportasi, dan handling jemaah.':'Working capital support for peak Umrah/Ramadan seasons, hotel room blocks, transport charters, and pilgrim handling.',
      'Penguatan kapasitas armada, kontrak allotment hotel Makkah–Madinah, serta kemitraan agen Indonesia–Saudi.':'Fleet capacity expansion, Makkah–Madinah hotel allotment contracts, and Indonesia–Saudi agency partnerships.',
      'Pembangunan entitas usaha permanen (CR Arab Saudi) dan kolaborasi bisnis lintas negara Indonesia–Arab Saudi.':'Establishing permanent Saudi CR entities and cross-border Indonesia–Saudi business collaborations.',
      'Skema partisipasi operasional cepat untuk siklus keberangkatan Umroh, musim Ramadhan, dan layanan darat Tanah Suci.':'Fast operational participation for Umrah departure cycles, Ramadan peak season, and Holy Land ground services.',
      'Penguatan kapasitas layanan tetap di Arab Saudi dan perluasan jaringan agen/mitra resmi di Indonesia.':'Strengthening permanent service capacity in Saudi Arabia and expanding official partner networks in Indonesia.',
      'Pembiayaan batch paket umroh reguler & rombongan grup':'Financing regular & group Umrah departure batches',
      'Charter & operasional armada transportasi Jeddah–Makkah–Madinah':'Jeddah–Makkah–Madinah transport fleet charter & operations',
      'Layanan handling, perlengkapan, dan ziarah musiman':'Seasonal pilgrim handling, supplies, and ziyarah services',
      'Kontrak allotment kamar hotel strategis Makkah & Madinah':'Strategic Makkah & Madinah hotel room allotment contracts',
      'Pengadaan & pengelolaan armada kendaraan operasional sendiri':'Acquisition & management of dedicated operational fleet',
      'Kemitraan agen daerah, masjid, dan korporasi Indonesia–Saudi':'Regional agency, mosque, and corporate Indonesia–Saudi partnerships',
      'Pengembangan entitas lokal & perizinan sektoral multi-kota Saudi':'Local entity formation & multi-city Saudi sectoral licensing',
      'Investasi hospitality, akomodasi, F&B, dan logistik pendukung jemaah':'Hospitality, accommodation, F&B, and pilgrim-support logistics investments',
      'Kemitraan strategis jangka panjang selaras Saudi Vision 2030':'Long-term strategic partnerships aligned with Saudi Vision 2030',
      'Partisipasi minimal':'Minimum participation','Tenor indikatif':'Indicative tenor',
      'Skema hasil':'Return structure','Minimal partisipasi':'Minimum participation',
      'Target proyek':'Project target','Model kerja sama':'Partnership model',
      'Ajukan Minat':'Express Interest','Ajukan Minat Pendek':'Apply Short-Term','Ajukan Minat Menengah':'Apply Medium-Term','Ajukan Minat Panjang':'Apply Long-Term',
      'Ajukan Minat Jangka Pendek':'Apply for Short-Term','Ajukan Minat Jangka Menengah':'Apply for Medium-Term','Ajukan Minat Jangka Panjang':'Apply for Long-Term',
      'Pilih Jangka Pendek':'Select Short-Term','Pilih Jangka Menengah':'Select Medium-Term','Pilih Jangka Panjang':'Select Long-Term',
      'Ajukan Minat Proyek Ini':'Express Interest in This Project','Lihat Teaser PDF':'View Teaser PDF','Teaser PDF':'Teaser PDF',
      'Katalog Proyek & Kerja Sama Indonesia–Arab Saudi':'Indonesia–Saudi Projects & Partnerships Catalog',
      'Daftar peluang yang sedang dibuka atau dalam tahap kurasi. Seluruh proyek dapat disesuaikan langsung dari panel Kelola Konten.':'Current open or curated partnership opportunities. All projects can be updated directly from Manage Content.',
      'Operasional Batch Umroh & Ramadhan':'Umrah & Ramadan Batch Operations',
      'Kemitraan Armada Transportasi VIP & Rombongan':'VIP & Group Transport Fleet Partnership',
      'Joint Venture Hospitality & Perdagangan Indonesia–Saudi':'Indonesia–Saudi Hospitality & Trade Joint Venture',
      'Bagi Hasil Musiman (Mudharabah / Musyarakah)':'Seasonal Profit-Sharing (Mudharabah / Musyarakah)',
      'Bagi Hasil Operasional Armada / Kemitraan Aset':'Fleet Operational Profit-Sharing / Asset Partnership',
      'Joint Venture (JV) / Entitas CR Arab Saudi':'Joint Venture (JV) / Saudi CR Entity',
      '3–12 Bulan':'3–12 Months','1–3 Tahun':'1–3 Years','3–5+ Tahun':'3–5+ Years',
      'Mulai Rp 150 Juta / USD 10.000':'From IDR 150M / USD 10,000','Mulai Rp 500 Juta / USD 35.000':'From IDR 500M / USD 35,000','Mulai USD 100.000+':'From USD 100,000+',
      'Rp 150 Juta / USD 10.000':'IDR 150M / USD 10,000','Rp 500 Juta / USD 35.000':'IDR 500M / USD 35,000','Rp 1,5 Miliar':'IDR 1.5 Billion','Rp 3 Miliar':'IDR 3 Billion',
      'Skema bagi hasil per siklus (indikatif, non-garansi)':'Per-cycle profit sharing (indicative, non-guaranteed)',
      'Bagi hasil berkala / kontrak aset (indikatif, non-garansi)':'Periodic profit sharing / asset contract (indicative, non-guaranteed)',
      'Penyertaan ekuitas / Joint Venture (sesuai kesepakatan)':'Equity participation / Joint Venture (by agreement)',
      'Dukungan modal kerja untuk pengamanan blok kamar hotel, katering, dan handling rombongan pada puncak musim Umroh & Ramadhan.':'Working capital support to secure hotel room blocks, catering, and group handling during peak Umrah & Ramadan seasons.',
      'Penguatan unit transportasi darat ber-AC (GMC, Hiace, dan Bus) untuk layanan antar-jemput bandara, hotel, serta ziarah jemaah Indonesia.':'Expanding air-conditioned ground transport units (GMC, Hiace, and Coach Buses) for airport, hotel, and ziyarah transfers.',
      'Kolaborasi strategis pendirian/pengembangan layanan akomodasi, katering jemaah, atau distribusi produk Indonesia di ekosistem Saudi Vision 2030.':'Strategic collaboration to establish or expand accommodation, pilgrim catering, or Indonesian product distribution within Saudi Vision 2030.',
      'Bagaimana alur awal jika saya berminat berinvestasi atau bermitra?':'What is the first step if I am interested in investing or partnering?',
      'Apakah skema kerja sama yang ditawarkan menjamin imbal hasil tetap?':'Do the offered partnership schemes guarantee a fixed return?',
      'Apakah investor dari Indonesia dapat berpartisipasi secara legal di Arab Saudi?':'Can Indonesian investors participate legally in Saudi Arabia?',
      'Bagaimana sistem pelaporan dan transparansi operasional untuk mitra/investor?':'How do operational reporting and transparency work for partners/investors?',
      'Seluruh data pasar bersumber dari publikasi resmi. Informasi dan simulasi bersifat ilustratif, bukan penawaran efek ataupun jaminan imbal hasil. Seluruh kerja sama mengikuti uji tuntas hukum, pajak, dan kesepakatan tertulis.':'All market data comes from official publications. Information and simulations are illustrative, not a securities offering or guaranteed return. All partnerships follow legal/tax due diligence and written agreements.',
      'Angka pasar bersumber dari publikasi resmi yang ditautkan. Simulasi bersifat ilustratif dan bukan janji atau jaminan imbal hasil. Seluruh kerja sama dan persyaratan perizinan mengikuti uji tuntas hukum, pajak, dan kesepakatan tertulis.':'Market figures come from official linked publications. Simulations are illustrative and do not guarantee returns. All partnerships and licensing follow legal/tax due diligence and written agreements.',
      'Simulator Proyeksi Indikatif':'Indicative Projection Simulator',
      'Alat bantu hitung cepat untuk memperkirakan skenario partisipasi sebelum berdiskusi dengan PIC Investasi.':'Quick estimation tool to model participation scenarios before consulting with our Investment PIC.',
      'Mata uang':'Currency','Rupiah (IDR)':'Indonesian Rupiah (IDR)','Dolar AS (USD)':'US Dollar (USD)','Riyal Saudi (SAR)':'Saudi Riyal (SAR)',
      'Estimasi modal partisipasi':'Estimated participation capital','Horizon skema':'Scheme horizon','Durasi simulasi (bulan)':'Simulation duration (months)',
      'Asumsi proyeksi margin tahunan indikatif:':'Indicative annual margin assumption:','Modal awal':'Initial capital',
      'Catatan:':'Note:','Perhitungan ini hanya simulasi ilustratif untuk bahan diskusi awal, bukan penawaran efek ataupun jaminan imbal hasil.':'This calculation is an illustrative simulation for initial discussion only, not a securities offering or guaranteed return.',
      'Kirim Hasil Simulasi ke PIC Investasi':'Send Simulation to Investment PIC',

      /* Sectors, Tiers, PIC & Investor Form */
      '5 Bidang Usaha Strategis (Berbasis CR Arab Saudi)':'5 Strategic Business Sectors (Saudi CR-Based)',
      'Pilih bidang untuk membuka analisis lengkap, peluang masuk, regulasi, dan formulir minat investor.':'Select a sector to view detailed analysis, entry models, regulations, and the investor interest form.',
      'Hospitality & Layanan Haji/Umrah':'Hospitality & Hajj/Umrah Services',
      'Hospitality':'Hospitality','Transportasi':'Transportation','Logistik':'Logistics',
      'Ritel & suvenir':'Retail & Souvenirs','Manufaktur & konstruksi':'Manufacturing & Construction',
      'Transportasi & Mobilitas':'Transportation & Mobility',
      'Logistik & Rantai Pasok':'Logistics & Supply Chain',
      'Ritel, Suvenir & Perlengkapan Hospitality':'Retail, Souvenirs & Hospitality Supplies',
      'Manufaktur & Konstruksi':'Manufacturing & Construction',
      'data resmi 2024–2026':'official data 2024–2026',
      'Ekspansi Usaha Berjenjang':'Phased Business Expansion',
      'Semua bidang memakai alur yang sama: dari validasi awal sampai entitas lokal dan multi-kota. PIC khusus mengawal tiap tahap.':'All sectors follow the same disciplined path: from initial discovery to local entity and multi-city expansion, guided by a dedicated PIC.',
      'Discovery & pra-kelayakan':'Discovery & pre-feasibility','Kemitraan lokal & perizinan':'Local partnership & licensing',
      'Pilot komersial':'Commercial pilot','JV / entitas lokal':'JV / local entity','Multi-kota & ekspansi':'Multi-city & expansion',
      'PIC khusus · ekspansi berjenjang':'Dedicated PIC · phased expansion','PIC Investasi & Ekspansi Usaha':'Investment & Business Expansion PIC',
      'PIC khusus investasi, kemitraan, dan ekspansi usaha':'Dedicated PIC for investment, partnerships, and expansion',
      'WhatsApp PIC Investasi':'WhatsApp Investment PIC','Login PIC':'PIC Sign In',
      'FAQ Investasi & Kemitraan':'Investment & Partnership FAQ',
      'Jawaban singkat atas pertanyaan yang paling sering diajukan calon investor dan mitra.':'Concise answers to the most common questions from prospective investors and partners.',
      'Peta 38 kode aktivitas CR':'38 CR Activity Codes Map',
      'Kode':'Code','Aktivitas (CR)':'Activity (CR)',
      'Sumber Lintas Kementerian & Otoritas':'Official Ministry & Authority Sources',
      'Pembaruan Kerja Sama & Materi Resmi PIC':'Partnership Updates & Official PIC Briefs',
      'Update Kerja Sama Indonesia–Arab Saudi & Materi PIC':'Indonesia–Saudi Partnership Updates & PIC Briefs',
      '← Kembali ke Halaman Investasi':'← Back to Investment Page',
      'Langsung ke Formulir Minat':'Jump to Interest Form',
      'Pilih bidang investor:':'Select investor sector:','Isi halaman mengikuti bidang yang dipilih.':'Page content adapts to the selected sector.',
      'Potensi & tesis investasi':'Potential & investment thesis','Potensi:':'Potential:',
      'Peluang yang sesuai':'Relevant opportunities','Model masuk yang lazim':'Common entry models',
      'Izin, mitra & catatan sektoral':'Licensing, partners & sectoral notes','Risiko yang perlu diuji':'Key risks to evaluate',
      'Pilihan Horizon Investasi':'Investment Horizon Options',
      'Alur ekspansi berjenjang untuk bidang ini':'Phased expansion roadmap for this sector',
      'Nama lengkap *':'Full name *','Perusahaan / lembaga':'Company / institution','Email *':'Email *','WhatsApp *':'WhatsApp *',
      'Negara / kota':'Country / city','Horizon investasi *':'Investment horizon *','Kesiapan modal (indikatif)':'Indicative capital readiness',
      'Belum ditentukan':'Not yet determined','Peluang yang diminati / model kemitraan *':'Preferred opportunity / partnership model *',
      'Kirim minat ke PIC Investasi':'Submit Interest to Investment PIC',
      'Data Anda disimpan di database server Ufuq Almanasik.':'Your submission is securely stored on Ufuq Almanasik servers.',
      'Disclaimer investasi.':'Investment disclaimer.',

      /* Login, Tracking & Standalone Paket/Portal */
      'Portal Agen/PIC & Konsumen':'Agent/PIC & Customer Portal',
      'Agen / PIC':'Agent / PIC','Konsumen':'Customer',
      'Staf, agen bidang, PIC, dan Super Admin. Login dengan email dan password.':'Staff, division PICs, and Super Admin. Sign in with email and password.',
      'Cek pengajuan, invoice, dan update dengan nomor pengajuan dan nomor WhatsApp.':'Check your request, invoice, and updates using your request number and WhatsApp number.',
      'Masuk sebagai Agen / PIC':'Sign In as Agent / PIC','Buka Pesanan Saya':'View My Order',
      'Nomor pengajuan':'Request number','Nomor WhatsApp':'WhatsApp number',
      'Butuh bantuan?':'Need help?','Cetak / simpan invoice':'Print / save invoice','Lacak nomor lain':'Track another order',
      'Detail pesanan':'Order details','Update pesanan':'Order updates','Invoice':'Invoice',
      'Layanan Haji & Umroh':'Hajj & Umrah Services',
      'Paket Ibadah & Kalkulator Estimasi Biaya':'Worship Packages & Cost Estimation Calculator',
      'Ufuq Almanasik menyediakan paket Umroh individu, keluarga, dan rombongan (B2B/komunitas) serta layanan satuan berupa transportasi darat Jeddah–Makkah–Madinah, hotel, pengurusan visa, dan pendampingan ziarah. Seluruh harga final dan ketersediaan kuota dikonfirmasi resmi oleh tim operasional kami.':'Ufuq Almanasik provides individual, family, and group (B2B/community) Umrah packages alongside standalone Jeddah–Makkah–Madinah ground transport, hotels, visa processing, and ziyarah guidance. Final pricing and quota availability are officially confirmed by our operations team.',
      'Umroh Individu & Keluarga':'Individual & Family Umrah','Paket Umroh Fleksibel':'Flexible Umrah Packages',
      'Lihat Detail Paket':'View Package Details','Rombongan & Komunitas':'Groups & Communities','Paket Grup & B2B':'Group & B2B Packages',
      'Ajukan Penawaran Grup':'Request Group Quote','Layanan Satuan':'Standalone Services','Transportasi, Hotel & Visa':'Transport, Hotels & Visa',
      'Cek Layanan Transport':'Check Transport Services','Hitung Estimasi Biaya Secara Mandiri':'Estimate Your Trip Cost Independently',
      'Buka Katalog Paket Interaktif':'Open Interactive Package Catalog','Buka Kalkulator Biaya':'Open Cost Calculator',
      'Semua Layanan':'All Services','Konsultasi Langsung':'Direct Consultation','Lihat & Pesan':'View & Book',
      'Hubungi untuk harga terbaru':'Contact us for latest pricing',
      'Akses Internal & Konsumen':'Internal & Customer Access','Portal Operasional Ufuq Almanasik':'Ufuq Almanasik Operations Portal',
      'Halaman pintasan resmi untuk login Super Admin, 9 Bidang PIC, Antrean Review PIC, Koordinasi Konten antar-PIC, serta pelacakan pesanan & invoice konsumen.':'Official gateway for Super Admin login, 9 PIC Divisions, PIC Review Queue, cross-PIC content coordination, and customer order & invoice tracking.',
      'Masuk Admin / PIC':'Admin / PIC Sign In','Buka Dashboard Operasional':'Open Operations Dashboard','Lacak Pesanan Konsumen':'Track Customer Order',
      '9 Bidang PIC Terintegrasi':'9 Integrated PIC Divisions',
      '1. Transportasi':'1. Transportation','Armada, jadwal jemput & sewa kendaraan':'Fleet, pickup schedules & vehicle rental',
      '2. Hotel & Akomodasi':'2. Hotels & Accommodation','Reservasi hotel Makkah–Madinah & handling':'Makkah–Madinah hotel booking & handling',
      '3. Visa & Dokumen':'3. Visa & Documents','Paspor, persyaratan & status visa umroh':'Passports, requirements & Umrah visa status',
      '4. Paket & Harga':'4. Packages & Pricing','Katalog paket individu, grup & kalkulator':'Individual & group catalog & calculator',
      '5. City Tour & Ziarah':'5. City Tour & Ziyarah','Itinerary ziarah & pendampingan muthawwif':'Ziyarah itineraries & mutawwif guidance',
      '6. Konten & Edukasi':'6. Content & Education','Kurasi & publikasi artikel, promo & info PIC':'Curating & publishing articles, promos & PIC updates',
      '7. Invoice & Pembayaran':'7. Invoices & Payments','Tagihan, termin pembayaran & verifikasi':'Billing, payment terms & verification',
      '8. Layanan Pelanggan':'8. Customer Service','Respon jemaah, eskalasi & koordinasi CS':'Pilgrim support, escalation & CS coordination',
      '9. Investasi & Ekspansi':'9. Investment & Expansion','Skema investasi & kemitraan Indonesia–Saudi':'Indonesia–Saudi investment & partnership schemes'
    },
    ar:{
      /* Navigation, Header, Topbar & Footer */
      'Beranda':'الرئيسية','Layanan':'الخدمات','Paket':'الباقات','Transport':'النقل','Hitung':'الحاسبة','Edukasi':'التوعية','Investasi':'الاستثمار',
      'Tentang':'من نحن','Tentang Kami':'من نحن','Kontak':'تواصل معنا','Kalkulator':'الحاسبة','Portal Investor':'بوابة المستثمرين','Portal Agen/PIC':'بوابة الوكلاء والفريق',
      'Masuk Portal':'دخول البوابة','Login':'دخول','Akun':'حسابي','Masuk':'دخول','Keluar':'خروج','Lacak':'تتبع','Lacak Pesanan':'تتبع الطلب',
      'Investasi & Kemitraan':'الاستثمار والشراكة','Makkah · Madinah':'مكة · المدينة','Haji & Umroh':'الحج والعمرة',
      'Syarat & Ketentuan':'الشروط والأحكام','Syarat dan Ketentuan':'الشروط والأحكام','Kebijakan Privasi':'سياسة الخصوصية',
      'PIC Al Ufuq':'فريق أفق المناسك','PIC Al Ufuq Siaga':'فريق أفق المناسك متاح',
      'Operasional':'العمليات','Operasional Bidang':'عمليات القسم','Kelola Konten':'إدارة المحتوى','Pengguna & PIC':'المستخدمون والمسؤولون',
      '© 2026 Ufuq Almanasik — Connecting People, Delivering Excellence.':'© 2026 أفق المناسك — تواصل بين الناس وتميّز في الخدمة.',
      '© 2026 Ufuq Almanasik — Portal Operasional Internal.':'© 2026 أفق المناسك — بوابة العمليات الداخلية.',

      /* Status & Filters */
      'Dibuka':'مفتوح','Terbatas':'محدود','Segera Hadir':'قريباً','Ditutup':'مغلق','Dalam Kurasi':'قيد الدراسة','Terpenuhi':'مكتمل','Semua':'الكل',
      'Jangka Pendek':'قصير الأجل','Jangka Menengah':'متوسط الأجل','Jangka Panjang':'طويل الأجل',
      'Jangka Pendek · 3–12 Bulan':'قصير الأجل · 3–12 شهراً',
      'Jangka Menengah · 1–3 Tahun':'متوسط الأجل · 1–3 سنوات',
      'Jangka Panjang · 3–5+ Tahun':'طويل الأجل · 3–5+ سنوات',
      'Jangka Pendek (3–12 Bulan)':'قصير الأجل (3–12 شهراً)',
      'Jangka Menengah (1–3 Tahun)':'متوسط الأجل (1–3 سنوات)',
      'Jangka Panjang (3–5+ Tahun)':'طويل الأجل (3–5+ سنوات)',

      /* Home Investment CTA & Investment Hero */
      'Ekspansi usaha berjenjang':'التوسع التجاري المتدرج',
      'Investasi & kemitraan di Arab Saudi':'الاستثمار والشراكة في المملكة العربية السعودية',
      '38 kode aktivitas CR, 5 bidang, data resmi lintas kementerian, dan halaman investor per bidang.':'38 رمز نشاط سجل تجاري، 5 قطاعات استراتيجية، بيانات رسمية من الوزارات، وصفحات مخصصة للمستثمرين لكل قطاع.',
      'Buka halaman investor':'افتح صفحة المستثمرين',
      'Investasi · Kemitraan · Ekspansi Indonesia–Arab Saudi':'الاستثمار · الشراكة · التوسع الإندونيسي السعودي',
      'Investasi · Kemitraan · Ekspansi':'الاستثمار · الشراكة · التوسع',
      'Peluang Investasi & Kerja Sama Ekosistem Haji, Umroh, dan Bisnis Arab Saudi':'فرص الاستثمار والشراكة في منظومة الحج والعمرة والأعمال بالسعودية',
      'Pilih skema partisipasi jangka pendek, menengah, atau panjang yang terstruktur, transparan, dan dikawal langsung oleh PIC Investasi & Ekspansi Usaha bersama jaringan mitra resmi Indonesia–Arab Saudi.':'اختر نموذج الشراكة قصير أو متوسط أو طويل الأجل بإشراف مباشر من فريق أفق المناسك للاستثمار والتوسع بالتعاون مع شركائنا الرسميين بين إندونيسيا والمملكة العربية السعودية.',
      'Ajukan Minat Investor':'تقديم اهتمام مستثمر','Lihat Proyek Dibuka':'عرض المشاريع المفتوحة',
      'Peta 38 Kode CR':'خريطة 38 رمز سجل تجاري','Sesuaikan Halaman (CMS)':'تخصيص الصفحة',
      'Unduh Pitch Deck':'تحميل العرض الاستثماري','Jadwalkan Diskusi':'حجز موعد نقاش',
      'Buka Simulator & Peta 38 Kode CR':'افتح المحاكي وخريطة 38 رمز سجل تجاري','Hubungi PIC Investasi':'تواصل مع فريق الاستثمار',
      'wisatawan 2024; target 150 jt 2030':'سائح في 2024؛ والهدف 150 مليون بحلول 2030',
      'jamaah luar negeri 2025':'معتمر وحاج دولي في 2025',
      'penumpang bandara 2025':'مسافر عبر المطارات في 2025',
      'pusat logistik direncanakan':'مركزاً لوجستياً مخططاً',
      'Bukan nasihat investasi.':'ليست نصيحة استثمارية.','Catatan penting.':'ملاحظة مهمة.','Catatan Penting:':'ملاحظة مهمة:',
      'Data resmi dikutip dari SPA/Kementerian Pariwisata, Pilgrim Experience Program, GASTAT, dan Kementerian Transportasi & Layanan Logistik. Kurun data 2024–2026; klik nama instansi untuk sumber.':'بيانات رسمية من وكالة الأنباء السعودية/وزارة السياحة وبرنامج خدمة ضيوف الرحمن والهيئة العامة للإحصاء ووزارة النقل والخدمات اللوجستية (2024–2026). انقر على اسم الجهة للمصدر.',

      /* 5 Pillars Clue Band */
      'Brief Eksklusif 2026–2027 · Akses Terbatas':'ملف حصري 2026–2027 · وصول محدود',
      '5 Pilar Peluang Bisnis Arab Saudi dengan Pasar Captive Jemaah & PMI':'5 ركائز لفرص الأعمال في السعودية بسوق مباشر للمعتمرين والجالية',
      '5 Pilar Peluang Bisnis Arab Saudi (Pasar Captive Jemaah & PMI)':'5 ركائز لفرص الأعمال في السعودية (سوق المعتمرين والجالية)',
      'Kajian model bisnis 1 musim (Apr 2026 – Mar 2027) pada 5 sektor berkebutuhan tinggi di Arab Saudi. Rincian proyeksi arus kas & laba-rugi 12 bulan tersedia khusus bagi calon investor melalui PIC Investasi.':'دراسة نموذج أعمال لموسم واحد (أبريل 2026 – مارس 2027) في 5 قطاعات عالية الطلب بالسعودية. تتوفر تفاصيل التدفقات النقدية والأرباح والخسائر لـ 12 شهراً للمستثمرين المهتمين عبر فريق الاستثمار.',
      '5 Pilar Usaha':'5 ركائز أعمال','Penukaran Uang, Visa, Hotel, Restoran/Dapur, Seat Pesawat':'الصرافة، التأشيرات، الفنادق، المطاعم/المطابخ، مقاعد الطيران',
      'Hingga 60%':'حتى 60%','Indikasi porsi bagi hasil investor per musim (non-garansi)':'نسبة استرشادية لتقاسم الأرباح للمستثمر في الموسم (غير مضمونة)',
      'Mulai SAR 500 Rb':'بدءاً من 500 ألف ريال','Bisa masuk per pilar maupun kolaborasi konsorsium':'متاح للمشاركة في ركيزة واحدة أو تحالف متعدد الركائز',
      '01. Penukaran Uang':'01. الصرافة وتبديل العملات','Jemaah Umroh & Haji, Travel, PMI':'معتمرون وحجاج، مكاتب السفر، الجالية الإندونيسية',
      '02. Provider Visa Umroh':'02. مزوّد تأشيرات العمرة','Jemaah Umroh & Biro Travel':'معتمرون ومكاتب السفر والسياحة',
      '03. Sewa Hotel':'03. استئجار وإدارة الفنادق','Jemaah Umroh & Haji, Travel':'حجاج ومعتمرون ومكاتب السفر',
      '04. Restoran & Dapur':'04. المطاعم والمطابخ المركزية','05. Booking Seat Pesawat':'05. حجز مقاعد الطيران المجمّع',
      '🔒 Detail proyeksi 12 bln via PIC':'🔒 تفاصيل التوقعات لـ 12 شهراً عبر فريق الاستثمار',
      'Minta Proposal Lengkap ke PIC':'طلب المقترح الكامل من فريق أفق المناسك',
      'Minta Proposal Lengkap ke PIC Investasi':'طلب المقترح الكامل من فريق الاستثمار',

      /* Horizons, Deals & Simulator */
      'Penawaran Investasi: Jangka Pendek, Menengah & Panjang':'عروض الاستثمار: قصيرة ومتوسطة وطويلة الأجل',
      'Pilih horizon kerja sama yang sesuai dengan kesiapan modal dan target ekspansi Anda di ekosistem Indonesia–Arab Saudi.':'اختر الأفق الاستثماري المناسب لجاهزية رأس المال وأهداف التوسع في المنظومة الإندونيسية السعودية.',
      'Investasi Operasional & Musiman':'الاستثمار التشغيلي والموسمي',
      'Ekspansi Aset & Kemitraan Jaringan':'توسيع الأصول وشراكات الشبكة',
      'Ekspansi Entitas & Ekosistem Vision 2030':'تأسيس الكيانات ومنظومة رؤية 2030',
      'Dukungan modal kerja untuk puncak musim Umroh/Ramadhan, blok kamar hotel, charter transportasi, dan handling jemaah.':'دعم رأس المال التشغيلي لمواسم العمرة ورمضان وحجز غرف الفنادق والنقل الميداني وخدمة الضيوف.',
      'Penguatan kapasitas armada, kontrak allotment hotel Makkah–Madinah, serta kemitraan agen Indonesia–Saudi.':'تعزيز قدرات أسطول النقل وعقود حجز فنادق مكة والمدينة وشراكات الوكلاء بين إندونيسيا والسعودية.',
      'Pembangunan entitas usaha permanen (CR Arab Saudi) dan kolaborasi bisnis lintas negara Indonesia–Arab Saudi.':'تأسيس كيانات تجارية دائمة بسجل تجاري سعودي وتعاون استثماري عابر للحدود بين إندونيسيا والسعودية.',
      'Skema partisipasi operasional cepat untuk siklus keberangkatan Umroh, musim Ramadhan, dan layanan darat Tanah Suci.':'نموذج مشاركة تشغيلية سريعة لدورات رحلات العمرة وموسم رمضان والخدمات الميدانية في الحرمين.',
      'Penguatan kapasitas layanan tetap di Arab Saudi dan perluasan jaringan agen/mitra resmi di Indonesia.':'تعزيز قدرات الخدمة الدائمة في السعودية وتوسيع شبكة الوكلاء والشركاء الرسميين في إندونيسيا.',
      'Pembiayaan batch paket umroh reguler & rombongan grup':'تمويل دفعات باقات العمرة المنتظمة والمجموعات',
      'Charter & operasional armada transportasi Jeddah–Makkah–Madinah':'تأجير وتشغيل أسطول النقل جدة–مكة–المدينة',
      'Layanan handling, perlengkapan, dan ziarah musiman':'خدمات الاستقبال والمستلزمات والزيارات الموسمية',
      'Kontrak allotment kamar hotel strategis Makkah & Madinah':'عقود حصص غرف الفنادق الاستراتيجية في مكة والمدينة',
      'Pengadaan & pengelolaan armada kendaraan operasional sendiri':'توفير وإدارة أسطول مركبات تشغيلية خاصة',
      'Kemitraan agen daerah, masjid, dan korporasi Indonesia–Saudi':'شراكات الوكلاء الإقليميين والمساجد والشركات بين إندونيسيا والسعودية',
      'Pengembangan entitas lokal & perizinan sektoral multi-kota Saudi':'تأسيس الكيانات المحلية والتراخيص القطاعية في عدة مدن سعودية',
      'Investasi hospitality, akomodasi, F&B, dan logistik pendukung jemaah':'استثمارات الضيافة والإيواء والمطاعم والخدمات اللوجستية للحجاج',
      'Kemitraan strategis jangka panjang selaras Saudi Vision 2030':'شراكات استراتيجية طويلة الأجل متوافقة مع رؤية السعودية 2030',
      'Partisipasi minimal':'الحد الأدنى للمشاركة','Tenor indikatif':'المدة الاسترشادية',
      'Skema hasil':'آلية العائد','Minimal partisipasi':'الحد الأدنى للمشاركة',
      'Target proyek':'الهدف التمويلي','Model kerja sama':'نموذج الشراكة',
      'Ajukan Minat':'تقديم اهتمام','Ajukan Minat Pendek':'تقديم اهتمام قصير الأجل','Ajukan Minat Menengah':'تقديم اهتمام متوسط الأجل','Ajukan Minat Panjang':'تقديم اهتمام طويل الأجل',
      'Ajukan Minat Jangka Pendek':'تقديم اهتمام قصير الأجل','Ajukan Minat Jangka Menengah':'تقديم اهتمام متوسط الأجل','Ajukan Minat Jangka Panjang':'تقديم اهتمام طويل الأجل',
      'Pilih Jangka Pendek':'اختر قصير الأجل','Pilih Jangka Menengah':'اختر متوسط الأجل','Pilih Jangka Panjang':'اختر طويل الأجل',
      'Ajukan Minat Proyek Ini':'تقديم اهتمام بهذا المشروع','Lihat Teaser PDF':'عرض الملخص PDF','Teaser PDF':'ملخص PDF',
      'Katalog Proyek & Kerja Sama Indonesia–Arab Saudi':'دليل المشاريع والشراكات الإندونيسية السعودية',
      'Daftar peluang yang sedang dibuka atau dalam tahap kurasi. Seluruh proyek dapat disesuaikan langsung dari panel Kelola Konten.':'قائمة الفرص المفتوحة أو قيد الدراسة حالياً. يمكن تحديث كافة المشاريع مباشرة من لوحة إدارة المحتوى.',
      'Operasional Batch Umroh & Ramadhan':'تشغيل دفعات العمرة ورمضان',
      'Kemitraan Armada Transportasi VIP & Rombongan':'شراكة أسطول النقل الفاخر والمجموعات',
      'Joint Venture Hospitality & Perdagangan Indonesia–Saudi':'مشروع مشترك للضيافة والتجارة بين إندونيسيا والسعودية',
      'Bagi Hasil Musiman (Mudharabah / Musyarakah)':'تقاسم أرباح موسمي (مضاربة / مشاركة)',
      'Bagi Hasil Operasional Armada / Kemitraan Aset':'تقاسم أرباح تشغيل الأسطول / شراكة أصول',
      'Joint Venture (JV) / Entitas CR Arab Saudi':'شركة مشتركة (JV) / كيان سجل تجاري سعودي',
      '3–12 Bulan':'3–12 شهراً','1–3 Tahun':'1–3 سنوات','3–5+ Tahun':'3–5+ سنوات',
      'Mulai Rp 150 Juta / USD 10.000':'بدءاً من 150 مليون روبية / 10,000 دولار','Mulai Rp 500 Juta / USD 35.000':'بدءاً من 500 مليون روبية / 35,000 دولار','Mulai USD 100.000+':'بدءاً من 100,000+ دولار',
      'Rp 150 Juta / USD 10.000':'150 مليون روبية / 10,000 دولار','Rp 500 Juta / USD 35.000':'500 مليون روبية / 35,000 دولار','Rp 1,5 Miliar':'1.5 مليار روبية','Rp 3 Miliar':'3 مليارات روبية',
      'Skema bagi hasil per siklus (indikatif, non-garansi)':'تقاسم أرباح لكل دورة تشغيلية (استرشادي، غير مضمون)',
      'Bagi hasil berkala / kontrak aset (indikatif, non-garansi)':'تقاسم أرباح دوري / عقد أصول (استرشادي، غير مضمون)',
      'Penyertaan ekuitas / Joint Venture (sesuai kesepakatan)':'مساهمة رأسمالية / شركة مشتركة (وفق الاتفاق)',
      'Dukungan modal kerja untuk pengamanan blok kamar hotel, katering, dan handling rombongan pada puncak musim Umroh & Ramadhan.':'دعم رأس المال التشغيلي لتأمين غرف الفنادق والتموين وخدمة المجموعات خلال ذروة مواسم العمرة ورمضان.',
      'Penguatan unit transportasi darat ber-AC (GMC, Hiace, dan Bus) untuk layanan antar-jemput bandara, hotel, serta ziarah jemaah Indonesia.':'تعزيز وحدات النقل البري المكيفة (GMC وهايس وحافلات) لخدمات نقل المطار والفنادق والزيارات.',
      'Kolaborasi strategis pendirian/pengembangan layanan akomodasi, katering jemaah, atau distribusi produk Indonesia di ekosistem Saudi Vision 2030.':'تعاون استراتيجي لتأسيس وتطوير خدمات الإيواء وتموين الحجاج أو توزيع المنتجات الإندونيسية ضمن رؤية السعودية 2030.',
      'Bagaimana alur awal jika saya berminat berinvestasi atau bermitra?':'ما الخطوة الأولى إذا كنت مهتماً بالاستثمار أو الشراكة؟',
      'Apakah skema kerja sama yang ditawarkan menjamin imbal hasil tetap?':'هل تضمن نماذج الشراكة المعروضة عائداً ثابتاً؟',
      'Apakah investor dari Indonesia dapat berpartisipasi secara legal di Arab Saudi?':'هل يمكن للمستثمرين من إندونيسيا المشاركة بشكل نظامي في السعودية؟',
      'Bagaimana sistem pelaporan dan transparansi operasional untuk mitra/investor?':'كيف تعمل التقارير التشغيلية والشفافية للشركاء والمستثمرين؟',
      'Seluruh data pasar bersumber dari publikasi resmi. Informasi dan simulasi bersifat ilustratif, bukan penawaran efek ataupun jaminan imbal hasil. Seluruh kerja sama mengikuti uji tuntas hukum, pajak, dan kesepakatan tertulis.':'تستند جميع بيانات السوق إلى المنشورات الرسمية. المعلومات والمحاكاة استرشادية فقط وليست طرحاً مالياً أو ضماناً للعوائد. تخضع كافة الشراكات للفحص القانوني والضريبي والاتفاقيات المكتوبة.',
      'Angka pasar bersumber dari publikasi resmi yang ditautkan. Simulasi bersifat ilustratif dan bukan janji atau jaminan imbal hasil. Seluruh kerja sama dan persyaratan perizinan mengikuti uji tuntas hukum, pajak, dan kesepakatan tertulis.':'تستند أرقام السوق إلى المنشورات الرسمية المرتبطة. المحاكاة استرشادية فقط وليست وعداً أو ضماناً للعوائد. تخضع كافة الشراكات والتراخيص للفحص القانوني والضريبي والاتفاقيات المكتوبة.',
      'Simulator Proyeksi Indikatif':'محاكي التوقعات الاسترشادي',
      'Alat bantu hitung cepat untuk memperkirakan skenario partisipasi sebelum berdiskusi dengan PIC Investasi.':'أداة حساب سريعة لتقدير سيناريوهات المشاركة قبل النقاش مع فريق الاستثمار.',
      'Mata uang':'العملة','Rupiah (IDR)':'الروبية الإندونيسية (IDR)','Dolar AS (USD)':'الدولار الأمريكي (USD)','Riyal Saudi (SAR)':'الريال السعودي (SAR)',
      'Estimasi modal partisipasi':'رأس المال التقديري للمشاركة','Horizon skema':'أفق النموذج','Durasi simulasi (bulan)':'مدة المحاكاة (بالأشهر)',
      'Asumsi proyeksi margin tahunan indikatif:':'افتراض هامش العائد السنوي الاسترشادي:','Modal awal':'رأس المال الأولي',
      'Catatan:':'ملاحظة:','Perhitungan ini hanya simulasi ilustratif untuk bahan diskusi awal, bukan penawaran efek ataupun jaminan imbal hasil.':'هذه الحسابات محاكاة استرشادية للنقاش الأولي فقط، وليست طرحاً مالياً ولا ضماناً للعوائد.',
      'Kirim Hasil Simulasi ke PIC Investasi':'إرسال نتائج المحاكاة لفريق الاستثمار',

      /* Sectors, Tiers, PIC & Investor Form */
      '5 Bidang Usaha Strategis (Berbasis CR Arab Saudi)':'5 قطاعات أعمال استراتيجية (وفق السجل التجاري السعودي)',
      'Pilih bidang untuk membuka analisis lengkap, peluang masuk, regulasi, dan formulir minat investor.':'اختر القطاع لاستعراض التحليل الكامل ونماذج الدخول واللوائح ونموذج اهتمام المستثمر.',
      'Hospitality & Layanan Haji/Umrah':'الضيافة وخدمات الحج والعمرة',
      'Hospitality':'الضيافة','Transportasi':'النقل','Logistik':'اللوجستيات',
      'Ritel & suvenir':'التجزئة والهدايا','Manufaktur & konstruksi':'التصنيع والإنشاءات',
      'Transportasi & Mobilitas':'النقل والتنقل',
      'Logistik & Rantai Pasok':'اللوجستيات وسلاسل الإمداد',
      'Ritel, Suvenir & Perlengkapan Hospitality':'التجزئة والهدايا ومستلزمات الضيافة',
      'Manufaktur & Konstruksi':'التصنيع والإنشاءات',
      'data resmi 2024–2026':'بيانات رسمية 2024–2026',
      'Ekspansi Usaha Berjenjang':'مسار التوسع التدريجي للأعمال',
      'Semua bidang memakai alur yang sama: dari validasi awal sampai entitas lokal dan multi-kota. PIC khusus mengawal tiap tahap.':'تتبع جميع القطاعات نفس المسار المنظم: من الدراسة الأولية حتى الكيان المحلي والتوسع في عدة مدن بإشراف فريق متخصص.',
      'Discovery & pra-kelayakan':'الاستكشاف ودراسة الجدوى الأولية','Kemitraan lokal & perizinan':'الشراكة المحلية والتراخيص',
      'Pilot komersial':'التشغيل التجريبي التجاري','JV / entitas lokal':'شركة مشتركة / كيان محلي','Multi-kota & ekspansi':'التوسع متعدد المدن',
      'PIC khusus · ekspansi berjenjang':'فريق متخصص · توسع متدرج','PIC Investasi & Ekspansi Usaha':'فريق الاستثمار وتوسيع الأعمال',
      'PIC khusus investasi, kemitraan, dan ekspansi usaha':'فريق متخصص في الاستثمار والشراكات وتوسيع الأعمال',
      'WhatsApp PIC Investasi':'واتساب فريق الاستثمار','Login PIC':'دخول الفريق',
      'FAQ Investasi & Kemitraan':'الأسئلة الشائعة حول الاستثمار والشراكة',
      'Jawaban singkat atas pertanyaan yang paling sering diajukan calon investor dan mitra.':'إجابات مختصرة عن أكثر الأسئلة شيوعاً من المستثمرين والشركاء المحتملين.',
      'Peta 38 kode aktivitas CR':'خريطة 38 رمز نشاط سجل تجاري',
      'Kode':'الرمز','Aktivitas (CR)':'النشاط (السجل التجاري)',
      'Sumber Lintas Kementerian & Otoritas':'المصادر الرسمية للوزارات والهيئات',
      'Pembaruan Kerja Sama & Materi Resmi PIC':'تحديثات الشراكة والملفات الرسمية للفريق',
      'Update Kerja Sama Indonesia–Arab Saudi & Materi PIC':'تحديثات الشراكة الإندونيسية السعودية وملفات الفريق',
      '← Kembali ke Halaman Investasi':'← العودة إلى صفحة الاستثمار',
      'Langsung ke Formulir Minat':'الانتقال إلى نموذج الاهتمام',
      'Pilih bidang investor:':'اختر قطاع الاستثمار:','Isi halaman mengikuti bidang yang dipilih.':'يتكيف محتوى الصفحة حسب القطاع المختار.',
      'Potensi & tesis investasi':'الإمكانات وأطروحة الاستثمار','Potensi:':'الإمكانات:',
      'Peluang yang sesuai':'الفرص المناسبة','Model masuk yang lazim':'نماذج الدخول الشائعة',
      'Izin, mitra & catatan sektoral':'التراخيص والشركاء والملاحظات القطاعية','Risiko yang perlu diuji':'المخاطر الواجب تقييمها',
      'Pilihan Horizon Investasi':'خيارات الأفق الاستثماري',
      'Alur ekspansi berjenjang untuk bidang ini':'خارطة التوسع المتدرج لهذا القطاع',
      'Nama lengkap *':'الاسم الكامل *','Perusahaan / lembaga':'الشركة / المؤسسة','Email *':'البريد الإلكتروني *','WhatsApp *':'رقم واتساب *',
      'Negara / kota':'الدولة / المدينة','Horizon investasi *':'أفق الاستثمار *','Kesiapan modal (indikatif)':'جاهزية رأس المال (استرشادية)',
      'Belum ditentukan':'لم يُحدد بعد','Peluang yang diminati / model kemitraan *':'الفرصة المطلوبة / نموذج الشراكة *',
      'Kirim minat ke PIC Investasi':'إرسال الاهتمام لفريق الاستثمار',
      'Data Anda disimpan di database server Ufuq Almanasik.':'بياناتك محفوظة بأمان في خادم أفق المناسك.',
      'Disclaimer investasi.':'إخلاء مسؤولية استثماري.',

      /* Login, Tracking & Standalone Paket/Portal */
      'Portal Agen/PIC & Konsumen':'بوابة الوكلاء والفريق والعملاء',
      'Agen / PIC':'الوكلاء / الفريق','Konsumen':'العملاء',
      'Staf, agen bidang, PIC, dan Super Admin. Login dengan email dan password.':'الموظفون ومسؤولو الأقسام والمشرف العام. الدخول بالبريد الإلكتروني وكلمة المرور.',
      'Cek pengajuan, invoice, dan update dengan nomor pengajuan dan nomor WhatsApp.':'تحقق من الطلب والفاتورة والتحديثات باستخدام رقم الطلب ورقم واتساب.',
      'Masuk sebagai Agen / PIC':'الدخول كوكيل / عضو فريق','Buka Pesanan Saya':'عرض طلبي',
      'Nomor pengajuan':'رقم الطلب','Nomor WhatsApp':'رقم واتساب',
      'Butuh bantuan?':'هل تحتاج مساعدة؟','Cetak / simpan invoice':'طباعة / حفظ الفاتورة','Lacak nomor lain':'تتبع طلب آخر',
      'Detail pesanan':'تفاصيل الطلب','Update pesanan':'تحديثات الطلب','Invoice':'الفاتورة',
      'Layanan Haji & Umroh':'خدمات الحج والعمرة',
      'Paket Ibadah & Kalkulator Estimasi Biaya':'باقات العبادة وحاسبة تقدير التكلفة',
      'Ufuq Almanasik menyediakan paket Umroh individu, keluarga, dan rombongan (B2B/komunitas) serta layanan satuan berupa transportasi darat Jeddah–Makkah–Madinah, hotel, pengurusan visa, dan pendampingan ziarah. Seluruh harga final dan ketersediaan kuota dikonfirmasi resmi oleh tim operasional kami.':'تقدم أفق المناسك باقات عمرة للأفراد والعائلات والمجموعات، بالإضافة إلى خدمات منفردة تشمل النقل البري جدة–مكة–المدينة والفنادق وإصدار التأشيرات ومرافقة الزيارات. يتم تأكيد الأسعار النهائية والسعة رسمياً من فريق العمليات.',
      'Umroh Individu & Keluarga':'عمرة الأفراد والعائلات','Paket Umroh Fleksibel':'باقات عمرة مرنة',
      'Lihat Detail Paket':'عرض تفاصيل الباقة','Rombongan & Komunitas':'المجموعات والمجتمعات','Paket Grup & B2B':'باقات المجموعات والشركات',
      'Ajukan Penawaran Grup':'طلب عرض للمجموعة','Layanan Satuan':'خدمات منفردة','Transportasi, Hotel & Visa':'النقل والفنادق والتأشيرة',
      'Cek Layanan Transport':'استعراض خدمات النقل','Hitung Estimasi Biaya Secara Mandiri':'احسب تقدير التكلفة بنفسك',
      'Buka Katalog Paket Interaktif':'افتح دليل الباقات التفاعلي','Buka Kalkulator Biaya':'افتح حاسبة التكلفة',
      'Semua Layanan':'جميع الخدمات','Konsultasi Langsung':'استشارة مباشرة','Lihat & Pesan':'عرض وحجز',
      'Hubungi untuk harga terbaru':'تواصل معنا لأحدث الأسعار',
      'Akses Internal & Konsumen':'الوصول الداخلي والعملاء','Portal Operasional Ufuq Almanasik':'بوابة عمليات أفق المناسك',
      'Halaman pintasan resmi untuk login Super Admin, 9 Bidang PIC, Antrean Review PIC, Koordinasi Konten antar-PIC, serta pelacakan pesanan & invoice konsumen.':'البوابة الرسمية لتسجيل دخول المشرف العام وأقسام الفريق التسعة وقائمة مراجعة فريق أفق وتنسيق المحتوى وتتبع طلبات وفواتير العملاء.',
      'Masuk Admin / PIC':'دخول المشرف / الفريق','Buka Dashboard Operasional':'افتح لوحة العمليات','Lacak Pesanan Konsumen':'تتبع طلب العميل',
      '9 Bidang PIC Terintegrasi':'9 أقسام متكاملة لفريق أفق المناسك',
      '1. Transportasi':'1. النقل والمواصلات','Armada, jadwal jemput & sewa kendaraan':'الأسطول وجداول الاستقبال وتأجير المركبات',
      '2. Hotel & Akomodasi':'2. الفنادق والإقامة','Reservasi hotel Makkah–Madinah & handling':'حجوزات فنادق مكة والمدينة والاستقبال',
      '3. Visa & Dokumen':'3. التأشيرة والمستندات','Paspor, persyaratan & status visa umroh':'الجوازات والمتطلبات وحالة تأشيرة العمرة',
      '4. Paket & Harga':'4. الباقات والأسعار','Katalog paket individu, grup & kalkulator':'دليل باقات الأفراد والمجموعات والحاسبة',
      '5. City Tour & Ziarah':'5. الجولات والزيارات','Itinerary ziarah & pendampingan muthawwif':'برامج الزيارات ومرافقة المطوف',
      '6. Konten & Edukasi':'6. المحتوى والتوعية','Kurasi & publikasi artikel, promo & info PIC':'إعداد ونشر المقالات والعروض وتحديثات الفريق',
      '7. Invoice & Pembayaran':'7. الفواتير والمدفوعات','Tagihan, termin pembayaran & verifikasi':'الفواتير ودفعات السداد والتحقق المالي',
      '8. Layanan Pelanggan':'8. خدمة العملاء','Respon jemaah, eskalasi & koordinasi CS':'دعم الحجاج والتصعيد وتنسيق الخدمة',
      '9. Investasi & Ekspansi':'9. الاستثمار والتوسع','Skema investasi & kemitraan Indonesia–Saudi':'برامج الاستثمار والشراكة بين إندونيسيا والسعودية'
    }
  };

  /* Pattern-based instant translation for dynamic labels composed at runtime */
  function translateDynamicPattern(s,target){
    const sub=v=>translateDynamicPattern(v,target)||(BUILTIN[target]&&BUILTIN[target][v])||v;
    let m;
    if((m=s.match(/^Minimal:\s*(.+)$/))){
      return (target==='ar'?'الحد الأدنى: ':'Minimum: ')+sub(m[1].trim());
    }
    if((m=s.match(/^Tenor:\s*(.+)$/))){
      return (target==='ar'?'المدة: ':'Tenor: ')+sub(m[1].trim());
    }
    if((m=s.match(/^Skema:\s*(.+)$/))){
      return (target==='ar'?'النموذج: ':'Structure: ')+sub(m[1].trim());
    }
    if((m=s.match(/^Lokasi:\s*(.+)$/))){
      return (target==='ar'?'الموقع: ':'Location: ')+sub(m[1].trim());
    }
    if((m=s.match(/^Model:\s*(.+)$/))){
      return (target==='ar'?'نموذج الشراكة: ':'Model: ')+sub(m[1].trim());
    }
    if((m=s.match(/^Durasi (\d+) bulan$/))){
      return target==='ar'?`المدة ${m[1]} شهراً`:`Duration ${m[1]} months`;
    }
    if((m=s.match(/^Estimasi hasil \+(.+)$/))){
      return target==='ar'?`العائد التقديري +${m[1]}`:`Estimated return +${m[1]}`;
    }
    if((m=s.match(/^Skenario konservatif \((\d+)%\/thn\)$/))){
      return target==='ar'?`السيناريو المتحفظ (${m[1]}% سنوياً)`:`Conservative scenario (${m[1]}%/yr)`;
    }
    if((m=s.match(/^Skenario moderat \((\d+)%\/thn\)$/))){
      return target==='ar'?`السيناريو المعتدل (${m[1]}% سنوياً)`:`Moderate scenario (${m[1]}%/yr)`;
    }
    if((m=s.match(/^(\d+)% \/ tahun$/))){
      return target==='ar'?`${m[1]}% سنوياً`:`${m[1]}% / year`;
    }
    if((m=s.match(/^(\d+) kode CR$/))){
      return target==='ar'?`${m[1]} رمز سجل تجاري`:`${m[1]} CR codes`;
    }
    if((m=s.match(/^Lihat (\d+) kode aktivitas \(per bidang\)$/))){
      return target==='ar'?`عرض ${m[1]} رمز نشاط (حسب القطاع)`:`View ${m[1]} activity codes (by sector)`;
    }
    if((m=s.match(/^Buka halaman investor (.+)$/))){
      return target==='ar'?`افتح صفحة مستثمر ${BUILTIN.ar[m[1]]||m[1]}`:`Open ${BUILTIN.en[m[1]]||m[1]} investor page`;
    }
    if((m=s.match(/^Halaman khusus investor · (.+)$/))){
      return target==='ar'?`صفحة مخصصة للمستثمرين · ${BUILTIN.ar[m[1]]||m[1]}`:`Dedicated investor page · ${BUILTIN.en[m[1]]||m[1]}`;
    }
    if((m=s.match(/^Kirim minat investasi & kerja sama — (.+)$/))){
      return target==='ar'?`تقديم اهتمام بالاستثمار والشراكة — ${BUILTIN.ar[m[1]]||m[1]}`:`Submit investment & partnership interest — ${BUILTIN.en[m[1]]||m[1]}`;
    }
    if((m=s.match(/^Sumber data bidang (.+)$/))){
      return target==='ar'?`مصادر بيانات قطاع ${BUILTIN.ar[m[1]]||m[1]}`:`Data sources for ${BUILTIN.en[m[1]]||m[1]}`;
    }
    if((m=s.match(/^Mulai (.+)$/))){
      return target==='ar'?`بدءاً من ${m[1]}`:`Starting from ${m[1]}`;
    }
    return '';
  }

  let cache={en:{},ar:{}};
  try{
    LEGACY_KEYS.forEach(k=>{try{localStorage.removeItem(k);}catch(_e){}});
    const saved=JSON.parse(localStorage.getItem(STORE_KEY)||'null');
    ['en','ar'].forEach(L=>{
      const merged=Object.assign({},(saved&&saved[L])||{},BUILTIN[L]);
      const clean={};
      Object.keys(merged).forEach(k=>{
        clean[k]=sanitizeBrandText(String(merged[k]||''),L);
      });
      cache[L]=clean;
    });
  }catch(e){
    cache.en=Object.assign({},BUILTIN.en);
    cache.ar=Object.assign({},BUILTIN.ar);
  }

  function saveCache(){
    try{
      ['en','ar'].forEach(L=>{
        const keys=Object.keys(cache[L]);
        if(keys.length>1200){
          const keep={};
          keys.slice(keys.length-900).forEach(k=>keep[k]=cache[L][k]);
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

  const SKIP_TAGS=new Set(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','INPUT','CODE','PRE','SVG','PATH']);
  function isInsideSkipped(el,forSanitizeOnly){
    let cur=el;
    while(cur&&cur.nodeType===1){
      if(SKIP_TAGS.has(cur.tagName))return true;
      if(!forSanitizeOnly){
        if(cur.classList&&(cur.classList.contains('no-auto-i18n')||cur.classList.contains('lang-switch')))return true;
        if(cur.hasAttribute&&(cur.hasAttribute('data-i18n')||cur.hasAttribute('data-i18n-html')))return true;
        if(cur.tagName==='SELECT'&&cur.closest('[data-view="kalkulator"],#bookingModal'))return true;
      }
      if(cur.dataset&&cur.dataset.view==='kelola')return true;
      cur=cur.parentElement;
    }
    return false;
  }

  function getActiveRoots(){
    const roots=[
      document.querySelector('.topbar'),
      document.querySelector('.view.active'),
      document.querySelector('#bookingModal.open'),
      document.querySelector('.chat-panel.open'),
      document.querySelector('.footer'),
      document.querySelector('.agent-trust-links'),
      document.querySelector('.tabbar'),
      document.querySelector('.site-header'),
      document.querySelector('main.page-wrap'),
      document.querySelector('.site-footer')
    ].filter(Boolean);
    return Array.from(new Set(roots));
  }

  /* Always strip any legacy branding from live DB / CMS / DOM in all languages */
  function sanitizeBrandDom(curLang){
    const roots=getActiveRoots();
    roots.forEach(root=>{
      const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      let n;
      while((n=walker.nextNode())){
        const parent=n.parentElement;
        if(!parent||isInsideSkipped(parent,true))continue;
        const val=n.nodeValue;
        if(!val)continue;
        const cleaned=sanitizeBrandText(val,curLang);
        if(cleaned!==val){
          n.nodeValue=cleaned;
          if(typeof n.__ufuqOrig==='string'){
            n.__ufuqOrig=sanitizeBrandText(n.__ufuqOrig,'id');
          }
        }
      }
    });
  }

  async function translateBatchApi(target,texts){
    const out={};
    const need=[];
    texts.forEach(t=>{
      const s=sanitizeBrandText(String(t||'').trim(),'id');
      if(!s)return;
      if(cache[target]&&cache[target][s]){out[s]=sanitizeBrandText(cache[target][s],target);}
      else if(!need.includes(s)){need.push(s);}
    });
    if(!need.length)return out;

    for(let i=0;i<need.length;i+=40){
      const chunk=need.slice(i,i+40);
      let ok=false;
      try{
        const r=await fetch('/api/ai.php',{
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
                const cleanV=sanitizeBrandText(v.trim(),target);
                cache[target][k]=cleanV;
                out[k]=cleanV;
              }
            });
            ok=Object.keys(d.translations).length>0;
          }
        }
      }catch(e){}

      const stillMissing=chunk.filter(s=>!out[s]);
      if(!ok&&stillMissing.length&&typeof myMemoryText==='function'){
        for(const s of stillMissing.slice(0,35)){
          try{
            const tr=await myMemoryText(s,target);
            if(tr&&tr!==s){
              const cleanTr=sanitizeBrandText(tr,target);
              cache[target][s]=cleanTr;
              out[s]=cleanTr;
            }
          }catch(e){}
        }
      }
    }
    saveCache();
    return out;
  }

  window.ufuqTranslateBatch=translateBatchApi;
  window.ufuqSanitizeBrand=sanitizeBrandText;

  let running=false, pendingRun=false, moTimer=null;
  function setBusy(on){
    document.querySelectorAll('.lang-btn.active').forEach(b=>b.classList.toggle('lang-translating',!!on));
  }

  function restoreIndonesian(){
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let n;
    while((n=walker.nextNode())){
      if(typeof n.__ufuqOrig==='string'){
        const cleanOrig=sanitizeBrandText(n.__ufuqOrig,'id');
        n.__ufuqOrig=cleanOrig;
        if(n.nodeValue!==cleanOrig)n.nodeValue=cleanOrig;
      }
    }
    document.querySelectorAll('[data-ufuq-orig-ph]').forEach(el=>{
      el.setAttribute('placeholder',sanitizeBrandText(el.dataset.ufuqOrigPh,'id'));
    });
    sanitizeBrandDom('id');
  }

  function lookupLocalTranslation(trimmed,curLang){
    if(cache[curLang]&&cache[curLang][trimmed])return sanitizeBrandText(cache[curLang][trimmed],curLang);
    const dyn=translateDynamicPattern(trimmed,curLang);
    if(dyn)return sanitizeBrandText(dyn,curLang);
    return '';
  }

  async function translateVisibleDom(){
    const curLang=currentLang();
    if(curLang==='id'){restoreIndonesian();return;}
    const hv=(location.hash||'').replace('#/','').split('?')[0];
    if(hv==='kelola'){sanitizeBrandDom('id');return;}
    if(running){pendingRun=true;return;}
    running=true;

    try{
      sanitizeBrandDom(curLang);
      const roots=getActiveRoots();
      const nodes=[];
      const phEls=[];
      const toFetch=new Set();

      roots.forEach(root=>{
        const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
        let n;
        while((n=walker.nextNode())){
          const parent=n.parentElement;
          if(!parent||isInsideSkipped(parent,false))continue;
          const orig=(typeof n.__ufuqOrig==='string')?n.__ufuqOrig:sanitizeBrandText(n.nodeValue,'id');
          const trimmed=String(orig||'').trim();
          if(shouldSkipText(trimmed,curLang))continue;
          if(typeof n.__ufuqOrig!=='string')n.__ufuqOrig=orig;
          const lead=(orig.match(/^\s*/)||[''])[0];
          const trail=(orig.match(/\s*$/)||[''])[0];
          const hit=lookupLocalTranslation(trimmed,curLang);
          if(hit){
            const nextVal=lead+hit+trail;
            if(n.nodeValue!==nextVal)n.nodeValue=nextVal;
          }else{
            nodes.push({n,trimmed,lead,trail});
            toFetch.add(trimmed);
          }
        }
        root.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(el=>{
          if(el.hasAttribute('data-i18n-ph')||isInsideSkipped(el.parentElement,false))return;
          const orig=('ufuqOrigPh' in el.dataset)?el.dataset.ufuqOrigPh:sanitizeBrandText(el.getAttribute('placeholder')||'','id');
          const trimmed=orig.trim();
          if(shouldSkipText(trimmed,curLang))return;
          if(!('ufuqOrigPh' in el.dataset))el.dataset.ufuqOrigPh=orig;
          const hit=lookupLocalTranslation(trimmed,curLang);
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
        if(currentLang()===curLang){
          nodes.forEach(({n,trimmed,lead,trail})=>{
            if(map[trimmed]&&n.isConnected){
              n.nodeValue=lead+sanitizeBrandText(map[trimmed],curLang)+trail;
            }
          });
          phEls.forEach(({el,trimmed})=>{
            if(map[trimmed]&&el.isConnected){
              el.setAttribute('placeholder',sanitizeBrandText(map[trimmed],curLang));
            }
          });
        }
      }
      sanitizeBrandDom(curLang);
    }finally{
      setBusy(false);
      running=false;
      if(pendingRun){pendingRun=false;setTimeout(translateVisibleDom,120);}
    }
  }

  /* Standalone pages (paket.html, investasi.html, portal.html) language switcher wiring */
  function initStandaloneLangSwitcher(){
    if(typeof applyLang==='function')return;
    const syncButtons=L=>{
      document.documentElement.lang=L;
      document.documentElement.dir=L==='ar'?'rtl':'ltr';
      document.querySelectorAll('.lang-btn').forEach(b=>{
        const on=b.dataset.lang===L;
        b.classList.toggle('active',on);
        b.setAttribute('aria-pressed',on?'true':'false');
      });
    };
    const initL=currentLang();
    syncButtons(initL);
    document.querySelectorAll('.lang-btn').forEach(b=>{
      b.addEventListener('click',()=>{
        const next=b.dataset.lang;
        if(next!=='id'&&next!=='en'&&next!=='ar')return;
        try{localStorage.setItem(LANG_KEY,next);}catch(e){}
        syncButtons(next);
        translateVisibleDom();
      });
    });
  }

  window.ufuqAutoTranslatePage=translateVisibleDom;
  window.addEventListener('hashchange',()=>{
    setTimeout(translateVisibleDom,140);
  });

  const obs=new MutationObserver(()=>{
    if(running)return;
    clearTimeout(moTimer);
    moTimer=setTimeout(translateVisibleDom,180);
  });
  function startObs(){
    initStandaloneLangSwitcher();
    if(document.body)obs.observe(document.body,{childList:true,subtree:true});
    setTimeout(translateVisibleDom,160);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',startObs,{once:true});
  else startObs();
})();
