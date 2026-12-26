/* ================= INVESTASI & KEMITRAAN (data kurasi) ================= */
const INVEST_SOURCES={
  spaTourism:{agency:'SPA / Kementerian Pariwisata',title:'Tourism Minister: 100 juta wisatawan 2024; target 150 juta 2030',url:'https://www.spa.gov.sa/en/N2736257'},
  pep:{agency:'Pilgrim Experience Program',title:'PEP 2025: 19,5 juta jamaah luar negeri; 18,03 juta umrah; 1,5 juta haji',url:'https://pep.gov.sa/index.php/en/news/1011'},
  gastatAir:{agency:'GASTAT',title:'Statistik Transportasi Udara 2025: 140,9 juta penumpang bandara',url:'https://www.stats.gov.sa/en/w/news/191'},
  gastatServices:{agency:'GASTAT',title:'Services Statistics 2024: 2.163 hotel, 398.574 kamar, 2.734 travel agency, 29 bandara',url:'https://www.stats.gov.sa/documents/20117/2435281/__Services%2BStatistics%2B2024%2BEn.pdf/6046dff8-3898-d85d-83c1-51f0c748c09d?t=1761111547986'},
  gastatTourismQ4:{agency:'GASTAT',title:'Tourism Establishments Statistics Q4 2024: 966.531 tenaga kerja; 56% okupansi kamar',url:'https://www.stats.gov.sa/documents/20117/2435281/Tourism%2BEstablishments%2BStatistics%2BQ4%2Bof%2B2024EN.pdf/dc72eff1-38ed-895c-e9fc-e1548ea6460e?t=1745469570209'},
  gastatFDI:{agency:'GASTAT',title:'Foreign Direct Investment 2024: saham FDI manufaktur 28% dari total',url:'https://www.stats.gov.sa/documents/20117/2435267/Foreign%2BDirect%2BInvestment%2B2024%2B-%2BEN.pdf/5f750ade-e6ae-ea90-75f0-5c761c433fd0?t=1756919457213'},
  gastatGDP:{agency:'GASTAT',title:'Annual National Accounts 2024: perdagangan 9,2% dan konstruksi 7,7% PDB',url:'https://www.stats.gov.sa/documents/20117/2435267/Annual%2BNational%2BAccounts%2BPublication%2B2024%2BEN.pdf/770f9e7b-444a-5d5e-5b75-f6825f2668d0?t=1761806939052'},
  mot:{agency:'Kementerian Transportasi & Layanan Logistik',title:'Master Plan Pusat Logistik: 59 pusat, >100 juta m², selesai 2030',url:'https://mot.gov.sa/en/about-motls'},
  datasaudiHome:{agency:'DataSaudi',title:'DataSaudi — ikhtisar ekonomi dan ketenagakerjaan',url:'https://datasaudi.sa/en'},
  datasaudiManufacturing:{agency:'DataSaudi',title:'Manufaktur: saham FDI 285,4 miliar SAR akhir 2025',url:'https://datasaudi.sa/en/sector/manufacturing'},
  datasaudiConstruction:{agency:'DataSaudi',title:'Konstruksi: saham FDI 91,4 miliar SAR 2024 (+14,5%)',url:'https://datasaudi.sa/en/sector/construction'},
  datasaudiWholesale:{agency:'DataSaudi',title:'Grosir & eceran: POS SAR 9,6 miliar Sep 2026; 1,63 juta pekerja; 326.585 usaha',url:'https://datasaudi.sa/en/sector/wholesale-and-retail-trade-repair-of-motor-vehicles'},
  datasaudiTransport:{agency:'DataSaudi',title:'Transportasi & penyimpanan',url:'https://datasaudi.sa/en/sector/transportation-and-storage'},
  datasaudiAccommodation:{agency:'DataSaudi',title:'Akomodasi & layanan makanan: 103.997 usaha; saham FDI 13,9 miliar SAR 2024',url:'https://datasaudi.sa/en/sector/accommodation-and-food-service-activities'},
  misa:{agency:'Kementerian Investasi (MISA)',title:'Ministry of Investment — layanan investor dan perizinan',url:'https://misa.gov.sa/'},
  misaManual:{agency:'Kementerian Investasi (MISA)',title:'MISA Service Manual: service activity license; perdagangan asing butuh pemegang saham Saudi ≥25%',url:'https://misa.gov.sa/app/uploads/2024/03/misa-service-manual-v2-8th-edition-en-v6.pdf'},
  sbc:{agency:'Saudi Business Center',title:'CR Activities — kode aktivitas commercial registration',url:'https://qr.saudibusiness.gov.sa/'},
  mt:{agency:'Kementerian Pariwisata',title:'Ministry of Tourism — portal resmi',url:'https://mt.gov.sa/'},
  haj:{agency:'Kementerian Haji & Umrah',title:'Ministry of Hajj and Umrah',url:'https://haj.gov.sa/en'},
  mc:{agency:'Kementerian Perdagangan',title:'Ministry of Commerce',url:'https://mc.gov.sa/en'},
  mim:{agency:'Kementerian Industri & Sumber Daya Mineral',title:'Ministry of Industry and Mineral Resources',url:'https://www.mim.gov.sa/en'},
  hrsd:{agency:'Kementerian Sumber Daya Manusia & Pembangunan Sosial',title:'Ministry of Human Resources and Social Development',url:'https://hrsd.gov.sa/en'},
  sfda:{agency:'Saudi Food and Drug Authority',title:'SFDA — perizinan pangan, restoran, katering',url:'https://www.sfda.gov.sa/en'},
  sca:{agency:'Saudi Contractors Authority',title:'Saudi Contractors Authority',url:'https://www.sca.sa/en'},
  gaca:{agency:'General Authority of Civil Aviation',title:'GACA — penerbangan sipil',url:'https://gaca.gov.sa/en'},
  mawani:{agency:'Saudi Ports Authority',title:'Mawani — pelabuhan',url:'https://mawani.gov.sa/'},
  vision2030:{agency:'Saudi Vision 2030',title:'Vision 2030 — transformasi ekonomi',url:'https://www.vision2030.gov.sa/'}
};
const INVEST_TIERS=[
  {n:1,name:'Discovery & pra-kelayakan',time:'2–6 minggu',desc:'Konsultasi, telaah kode CR, validasi permintaan, NDA ringkas, dan pemetaan bidang.',pic:'PIC Investasi & Ekspansi',out:'Ringkasan peluang + daftar data yang perlu divalidasi'},
  {n:2,name:'Kemitraan lokal & perizinan',time:'1–3 bulan',desc:'Pemilihan mitra Saudi, struktur usaha, CR, izin MISA, dan izin sektoral.',pic:'PIC Investasi + mitra legal',out:'MOA / struktur entitas / checklist perizinan'},
  {n:3,name:'Pilot komersial',time:'3–9 bulan',desc:'Uji operasi terbatas: satu unit, satu rute, satu segmen, atau satu kanal penjualan.',pic:'PIC bidang teknis + Finance',out:'Unit economics dan bukti permintaan'},
  {n:4,name:'JV / entitas lokal',time:'6–18 bulan',desc:'Skalakan pilot menjadi perusahaan patungan atau entitas lokal dengan tata kelola.',pic:'Super Admin + PIC Investasi',out:'Perjanjian JV, anggaran, rencana operasi'},
  {n:5,name:'Multi-kota & ekspansi',time:'12–24 bulan+',desc:'Replikasi ke kota lain, kemitraan regional, atau lini layanan baru.',pic:'Super Admin + seluruh PIC bidang',out:'Roadmap multi-kota dan laporan kinerja'}
];
const INVEST_PIC={
  name:'PIC Investasi & Ekspansi Usaha',initials:'IE',role:'PIC khusus investasi, kemitraan, dan ekspansi usaha',
  scope:'Menerima minat investor, menyaring bidang, mengoordinasikan PIC teknis dan Finance, lalu meneruskan keputusan ke Super Admin.',
  tiers:[
    {n:1,name:'PIC Investasi & Ekspansi Usaha',desc:'Single point of contact: screening, NDA, jadwal, dan kelengkapan data.'},
    {n:2,name:'PIC Bidang teknis',desc:'Due diligence transportasi, hotel, visa, paket, city tour, konten, atau layanan pelanggan.'},
    {n:3,name:'PIC Finance',desc:'Asumsi biaya, model pembayaran, invoice, dan kebutuhan modal kerja.'},
    {n:4,name:'Super Admin',desc:'Persetujuan akhir kemitraan, penandatanganan, dan keputusan investasi.'}
  ]
};
const INVEST_SECTORS=[
  {
    id:'hospitality',name:'Hospitality & Layanan Haji/Umrah',short:'Hospitality',icon:'bed',
    potential:'Tinggi — kunjungan internasional + pasar domestik',
    summary:'Hotel, guest unit, katering haji/umrah, restoran, travel agency, airline agency, tour, dan pemandu wisata. Ini adalah bidang dengan arus pengunjung paling langsung.',
    codes:[['551011','Hotels'],['551081','Management of tourist accommodation facilities'],['799014','Reservation of guest units'],['562112','Catering of Hajj and Umrah'],['561010','Restaurants with service'],['561021','Cafeterias'],['791101','Activities of travel and tourism agencies'],['791102','Activities of airline agencies'],['791223','Organize international tours'],['799032','Activities of tourist guides']],
    metrics:[['2.163','hotel berlisensi','gastatServices'],['398.574','kamar hotel','gastatServices'],['19,5 jt','jamaah luar negeri 2025','pep'],['56%','okupansi kamar Q4 2024','gastatTourismQ4'],['966.531','tenaga kerja pariwisata Q4 2024','gastatTourismQ4'],['100 jt','wisatawan 2024; target 150 jt 2030','spaTourism']],
    thesis:['2.163 hotel dan 398.574 kamar menunjukkan pasar yang sudah terbentuk; peluang bergeser ke kualitas, lokasi, dan segmen khusus.','19,5 juta jamaah luar negeri pada 2025 (18,03 juta umrah dan 1,5 juta haji) menciptakan permintaan berulang untuk akomodasi, katering, dan layanan tamu.','2.734 travel agency dan 29 bandara memperluas kanal distribusi, tetapi izin dan mutu layanan tetap menjadi pembeda.'],
    opportunities:[
      {title:'Boutique hotel & guest unit terkelola',desc:'Ambil segmen keluarga, lansia, atau kamar dekat Haram dengan standar layanan yang konsisten; kolaborasi dengan operator hotel atau travel agency.','codes':['551011','551081','799014']},
      {title:'Katering haji/umrah & restoran',desc:'Sajian aman, halal, bergizi, dan dapat dikirim ke hotel/guest unit; permintaan meningkat saat musim haji dan umrah.','codes':['562112','561010','561021']},
      {title:'Travel agency, airline desk, tour & guide',desc:'Paket ziarah bertema, pemandu multibahasa, dan layanan tiket korporat untuk jamaah Indonesia dan pasar internasional.','codes':['791101','791102','791223','799032']}
    ],
    entryModels:['Kemitraan operasi hotel / management contract','Pilot 1–3 guest unit atau 1 layanan katering','JV dengan travel agency/operator lokal'],
    requirements:['Izin aktivitas pariwisata dan izin sektoral dari Kementerian Pariwisata/tourism.sa.','MISA service activity license bagi entitas asing; periksa persyaratan saham lokal.','SFDA untuk keamanan pangan katering/restoran; perizinan haji/umrah mengikuti ketentuan Kementerian Haji & Umrah.'],
    risks:['Musim kunjungan berfluktuasi; jadwal haji dan umrah mengikuti kalender pemerintah.','Persaingan lokal kuat di lokasi utama; biaya sewa dan SDM dapat menekan margin.','Kepatuhan izin dan perlindungan konsumen harus diverifikasi sebelum operasi.'],
    sources:['spaTourism','pep','gastatServices','gastatTourismQ4','mt','haj','sfda','misaManual']
  },
  {
    id:'transport',name:'Transportasi & Mobilitas',short:'Transportasi',icon:'bus',
    potential:'Tinggi — puncak musiman dan konektivitas bandara',
    summary:'Transportasi penumpang khusus, bus dengan sopir, antar-kota, bus wisata, bus perkotaan, transportasi jamaah, dan angkutan barang ringan/berat.',
    codes:[['492243','Specialized transport'],['492244','Renting buses with driver'],['492282','Interurban passengers transport by buses'],['492283','Private passenger transport by buses'],['492112','Urban Public Bus Transport'],['492241','Pilgrims transport'],['492300','Heavy Goods Transport'],['492303','Furniture removal'],['492311','Light Goods Transport']],
    metrics:[['140,9 jt','penumpang bandara 2025','gastatAir'],['19,5 jt','jamaah luar negeri 2025','pep'],['29','bandara di Saudi','gastatServices'],['59','pusat logistik direncanakan','mot'],['2.163','hotel sebagai partner tujuan','gastatServices']],
    thesis:['Lalu lintas bandara 140,9 juta penumpang pada 2025 (+9,6% YoY) menunjukkan kebutuhan transfer dan handling yang andal.','Puncak haji/umrah membutuhkan armada yang bersih, tepat waktu, ber-AC, ramah lansia, dan berlisensi.','59 pusat logistik dan jaringan bandara memperluas permintaan angkutan barang maupun penumpang.'],
    opportunities:[
      {title:'Armada jamaah & bus dengan sopir',desc:'Kontrak B2B dengan hotel, travel agency, dan katering: antar-jemput bandara, ziarah, dan antar-kota dengan jadwal musiman.','codes':['492241','492244','492282','492283']},
      {title:'Layanan bandara & transportasi khusus',desc:'Passenger handling, kendaraan khusus untuk lansia/keluarga, dan layanan charter dengan standar keselamatan.','codes':['492243','492112']},
      {title:'Angkutan barang ringan & proyek',desc:'Memenuhi kebutuhan hotel, restoran, pameran, furnitur, dan proyek perbaikan di kota utama.','codes':['492300','492303','492311']}
    ],
    entryModels:['Kontrak armada dengan operator/hotel lokal','Pilot 1–3 kendaraan + sopir terlatih','JV operator bus dengan izin yang sudah ada'],
    requirements:['Izin angkutan darat dan standar armada dari Kementerian Transportasi; GACA untuk kegiatan terkait penerbangan.','MISA service license untuk aktivitas yang terbuka bagi investor asing dan persyaratan Saudiization/tenaga kerja.','Asuransi, keselamatan penumpang, dan perizinan rute khusus haji/umrah.'],
    risks:['Utilisasi menurun di luar musim; model kontrak sewa dan B2B membantu stabilisasi.','Harga bahan bakar, perawatan, dan sopir memengaruhi margin.','Regulasi transportasi publik/penumpang dapat berbeda per segmen.'],
    sources:['gastatAir','pep','gastatServices','mot','misaManual','hrsd','gaca','mawani']
  },
  {
    id:'logistics',name:'Logistik & Rantai Pasok',short:'Logistik',icon:'box',
    potential:'Tinggi — pusat logistik dan e-commerce',
    summary:'Penyimpanan non-pangan, bongkar-muat, passenger handling, freight laut/udara, konsolidasi kargo, layanan logistik, pengiriman paket, dan gift wrapping.',
    codes:[['521011','Operation of storage facilities for all types of goods except food'],['521012','Loading and unloading of goods'],['522321','Passengers handling activities at airports'],['522912','Activities of sea freight agencies'],['522928','License of consolidation air cargo agency'],['522931','Logistics Services'],['532012','Parcel shipping (domestic and international)'],['512002','Non-scheduled transport of freight by air'],['829203','Parcel-packing and gift-wrapping']],
    metrics:[['59','pusat logistik direncanakan','mot'],['>100 jt m²','total area pusat logistik','mot'],['140,9 jt','penumpang bandara 2025','gastatAir'],['103.997','usaha akomodasi & makanan','datasaudiAccommodation'],['19,5 jt','jamaah luar negeri 2025','pep']],
    thesis:['Master Plan Pusat Logistik mencakup 59 pusat dengan lahan >100 juta m² dan target selesai 2030.','Arus jamaah dan 103.997 usaha akomodasi/makanan membutuhkan pasokan non-pangan, perlengkapan hotel, dan layanan distribusi yang andal.','Kode 521011 secara eksplisit mengecualikan pangan; pangan memerlukan izin dan rantai dingin tersendiri.'],
    opportunities:[
      {title:'Gudang & layanan bongkar-muat non-pangan',desc:'Fasilitas terkelola untuk perlengkapan hotel, ritel, furnitur, dan suplai proyek; cocok di dekat koridor logistik utama.','codes':['521011','521012']},
      {title:'Freight forwarder laut & udara',desc:'Konsolidasi kargo, penanganan penumpang bandara, serta layanan pengiriman global untuk pelaku UMKM dan hotel.','codes':['522321','522912','522928','512002']},
      {title:'E-commerce fulfillment & parcel',desc:'Layanan logistik terpadu, pengiriman paket domestik/internasional, packing, dan gift-wrapping untuk kerajinan dan oleh-oleh.','codes':['522931','532012','829203']}
    ],
    entryModels:['Kemitraan gudang / revenue sharing','Pilot layanan fulfillment untuk 10–20 merchant','JV dengan freight forwarder/3PL lokal'],
    requirements:['Izin aktivitas logistik dan pelabuhan/bandara sesuai cakupan dari MOT, Mawani, GACA, dan otoritas terkait.','Untuk pergudangan: kepatuhan sipil, keselamatan, dan (untuk pangan) izin SFDA — 521011 bukan gudang pangan.','MISA service license untuk layanan logistik asing dan persyaratan mitra lokal bila ada.'],
    risks:['Proyek pusat logistik bertahap sampai 2030; ketersediaan lahan dan tenaga kerja berbeda per kota.','Persaingan global 3PL dan tekanan tarif; butuh kontrak jangka menengah.','Kesalahan kargo, asuransi, dan kepatuhan bea cukai.'],
    sources:['mot','gastatAir','gastatServices','pep','datasaudiAccommodation','gastatServices','misaManual','mawani','gaca']
  },
  {
    id:'retail',name:'Ritel, Suvenir & Perlengkapan Hospitality',short:'Ritel & suvenir',icon:'gift',
    potential:'Tinggi — belanja jamaah dan pasokan hotel',
    summary:'Ritel fesyen/aksesori, perlengkapan katering, suvenir, peralatan hotel/restoran/laundry, grosir suvenir, dan bahan dekorasi/insulasi.',
    codes:[['477130','Retail sale of luxuries and clothing accessories (gloves, ties, braces, prayer beads, umbrellas, etc.)'],['477322','Retail sale of catering services tools and equipment including hotels/hospitals'],['477361','Retail Gifts'],['477387','Retail and installation of equipment for hotels, restaurants, kitchens and automatic laundries'],['469040','Wholesale of gifts and luxuries'],['475260','Retail sale of decor products, artificial roofs, insulation and building materials'],['461030','Export Houses Activities']],
    metrics:[['SAR 9,6 miliar','transaksi POS September 2026','datasaudiWholesale'],['+7,2%','pertumbuhan POS YoY','datasaudiWholesale'],['1.626.050','tenaga kerja grosir/eceran','datasaudiWholesale'],['326.585','usaha grosir/eceran','datasaudiWholesale'],['25%','saham Saudi minimum untuk grosir/eceran asing (pedoman MISA)','misaManual'],['103.997','usaha akomodasi & makanan','datasaudiAccommodation']],
    thesis:['Sektor grosir/eceran menyerap 1,63 juta pekerja dan 326.585 usaha; permintaan bersifat luas dan berulang.','19,5 juta jamaah dan target 150 juta wisatawan 2030 mendukung belanja suvenir, busana, aksesori, dan oleh-oleh.','Hotel, restoran, dan akomodasi membutuhkan perlengkapan, perlengkapan katering, dan jasa instalasi peralatan.'],
    opportunities:[
      {title:'Suvenir & aksesori jamaah',desc:'Kurasi produk bernilai tinggi: tasbih, payung, aksesori busana, suvenir kota, dan hampers dengan mitra produksi lokal.','codes':['477130','477361','469040']},
      {title:'Perlengkapan katering & hotel',desc:'Pasokan alat katering, perlengkapan restoran, mesin laundry, dan jasa instalasinya untuk 103.997 usaha akomodasi/makanan.','codes':['477322','477387']},
      {title:'Dekorasi, insulasi & bahan bangunan ritel',desc:'Katalog dekorasi, produk insulasi, dan material untuk renovasi hotel/rumah; peluang bermitra dengan kontraktor.','codes':['475260','461030']}
    ],
    entryModels:['Distribusi dengan mitra/importir Saudi','Pilot gerai atau kanal online untuk satu kategori','JV perdagangan dengan pemegang saham Saudi (≥25% sesuai pedoman MISA)'],
    requirements:['Untuk perdagangan grosir/eceran oleh entitas asing, panduan MISA menyebutkan pemegang saham Saudi minimal 25% dan izin komersial terkait.','CR melalui Saudi Business Center; izin sektoral untuk produk tertentu (SFDA untuk pangan/kosmetik/alat medis jika applicable).','Kepatuhan label, standar produk, dan perlindungan konsumen.'],
    risks:['Persyaratan saham Saudi ≥25% harus diperhitungkan dalam struktur modal.','Persediaan, kurs, dan tren fesyen; perputaran stok suvenir musiman.','Persaingan harga dari produk impor dan kanal online.'],
    sources:['datasaudiWholesale','datasaudiAccommodation','pep','spaTourism','misaManual','sbc','mc','sfda']
  },
  {
    id:'manufacturing',name:'Manufaktur & Konstruksi',short:'Manufaktur & konstruksi',icon:'factory',
    potential:'Menengah–tinggi — substitusi impor & fit-out hospitality',
    summary:'Busana pria siap pakai, konstruksi residensial, dekorasi/instalasi, dan pasokan material bangunan untuk gelombang hotel/akomodasi.',
    codes:[['141011',"Manufacture of ready-made men's clothes, including suits, coats and trousers"],['410010','Construction of all types of residential buildings'],['433061','Works and installation of various decorations']],
    metrics:[['SAR 285,4 miliar','saham FDI manufaktur akhir 2025','datasaudiManufacturing'],['28%','kontribusi manufaktur terhadap saham FDI 2024','gastatFDI'],['SAR 91,4 miliar','saham FDI konstruksi 2024 (+14,5%)','datasaudiConstruction'],['2.460.230','pekerja konstruksi','datasaudiHome'],['273.874','usaha konstruksi','datasaudiHome']],
    thesis:['Manufaktur adalah penerima saham FDI terbesar (28% dari total 2024) dan memiliki pendapatan operasional tertinggi, mencerminkan skala pasok yang besar.','Saham FDI konstruksi naik 14,5% pada 2024; 2,46 juta pekerja dan 273.874 usaha menunjukkan industri yang dalam.','2.163 hotel dan 103.997 usaha akomodasi/makanan membutuhkan pakaian, dekorasi, material, dan jasa instalasi — bukan hanya konstruksi baru.'],
    opportunities:[
      {title:"Busana siap pakai pria & seragam",desc:'Produksi kemeja, ihram, pakaian pria, dan seragam hospitality untuk hotel/katering; kode 141011 tersedia.', 'codes':['141011']},
      {title:'Konstruksi residensial & modular',desc:'Bangun/renovasi hunian, guest house, dan akomodasi modular; model kemitraan dengan kontraktor berlisensi.','codes':['410010','433061']},
      {title:'Dekorasi, fit-out & pasokan material',desc:'Instalasi dekorasi, partisi, insulasi, dan material bangunan untuk renovasi hotel, restoran, serta hunian.','codes':['433061','475260']}
    ],
    entryModels:['Kontrak pasokan/manufaktur untuk operator lokal','Pilot 1 lini produksi / 1 proyek renovasi','JV dengan kontraktor atau pemilik merek lokal'],
    requirements:['Izin industri (industrial license) dari Kementerian Industri & Sumber Daya Mineral; izin lingkungan bila applicable.','Kontrak konstruksi memerlukan kualifikasi/Saudi Contractors Authority; CR melalui SBC.','MISA service license untuk aktivitas yang sesuai; kepatuhan tenaga kerja, standar produk, dan perlindungan pekerja.'],
    risks:['Siklus konstruksi dan ketersediaan proyek; pembayaran dan margin kontrak.','Harga baja/semen/energi, rantai pasok global, dan tenaga kerja terampil.','Kepatuhan lingkungan, keselamatan konstruksi, dan standar produk.'],
    sources:['datasaudiManufacturing','datasaudiConstruction','datasaudiHome','gastatFDI','gastatGDP','gastatServices','mim','sca','hrsd','misaManual']
  }
];

/* ================= LOGIN, USERS & CUSTOMER TRACKING ================= */
let loginMode='staff', userEdit=null, trackingState=null, trackingOrder=null, trackingPrefill=null, trackingForm={id:'',phone:''}, trackingError='';
function hasSuperAdminAccount(){return serverHasAdmin||users.some(u=>u.role==='super_admin');}
function showBoxError(id,msg){const el=document.getElementById(id);if(!el)return;el.textContent=msg;el.classList.toggle('show',!!msg);}
function renderLogin(){
  const wrap=$('#loginWrap'); if(!wrap)return;
  if(!apiReady){
    wrap.innerHTML=`<div class="auth-hero"><h1>Database belum terhubung</h1><p>Website membutuhkan backend PHP dan database MySQL untuk login, pengguna, order, invoice, serta CMS.</p></div>
      <div class="auth-card"><h2>Langkah perbaikan</h2><ol style="line-height:1.8;padding-left:20px;font-size:13px"><li>Buat database MySQL di hPanel Hostinger.</li><li>Upload folder <code>api</code> dan <code>index.html</code> terbaru ke <code>public_html</code>.</li><li>Buka installer database untuk menghubungkan backend.</li></ol><p class="auth-note">${esc(apiError||'API database belum dapat dihubungi.')}</p><div class="auth-actions"><a class="btn btn-primary btn-sm" href="api/install.php">Buka installer database</a></div></div>`;
    return;
  }
  const u=authUser();
  if(u){
    const links=u.role==='super_admin'
      ?`<a class="btn btn-primary btn-sm" href="#/admin">Operasional</a><a class="btn btn-ghost btn-sm" href="#/kelola">Kelola Konten</a><a class="btn btn-ghost btn-sm" href="#/pengguna">Pengguna &amp; PIC</a><a class="btn btn-ghost btn-sm" href="#/lacak">Lacak Pesanan</a>`
      :`<a class="btn btn-primary btn-sm" href="#/admin">Operasional Bidang</a><a class="btn btn-ghost btn-sm" href="#/lacak">Lacak Pesanan</a>`;
    wrap.innerHTML=`<div class="auth-hero"><h1>Halo, ${esc(u.name)}</h1><p>Anda masuk sebagai <b>${esc(roleLabel(u.role))}</b>${u.division?' · '+esc(divisionLabel(u.division)):''}. ${u.role==='super_admin'?'Anda dapat mengontrol seluruh konten, pengguna, order, dan invoice.':'Anda hanya dapat mengelola order pada bidang yang ditugaskan.'}</p></div>
      <div class="auth-card"><h2>Akun Anda</h2><p>${esc(u.email)}</p><div class="auth-actions">${links}<button type="button" class="btn btn-ghost btn-sm" data-logout>Keluar</button></div><p class="auth-note" style="margin-top:12px">Sesi login disimpan aman melalui cookie HttpOnly dari server database.</p></div>`;
    return;
  }
  if(!hasSuperAdminAccount()){
    const mig=legacyLocal?`<div class="auth-card"><h2>Data lokal ditemukan</h2><p>Di browser ini masih ada data lama: <b>${legacyLocal.users.length} akun</b>, <b>${Array.isArray(legacyLocal.orders)?legacyLocal.orders.length:0} pesanan</b>, dan CMS. Pindahkan ke database agar bisa dipakai di semua perangkat.</p><button type="button" class="btn btn-primary" data-migrate-local>Pindahkan data lokal ke database</button><p class="auth-note" style="margin-top:8px">Gunakan tombol ini pada browser yang menyimpan data. Setelah berhasil, data lokal akan dibersihkan.</p></div>`:'';
    wrap.innerHTML=`<div class="auth-hero"><h1>Buat Super Admin Pertama</h1><p>Belum ada akun Super Admin di database. Buat satu akun Super Admin untuk mengelola konten, pengguna PIC, order, dan invoice. Halaman ini tidak tampil bila akun Super Admin sudah ada.</p></div>
      <div class="auth-card"><div class="setup-box"><b>Setup awal.</b> Akun ini disimpan di database server. Jangan gunakan password yang sama dengan akun hosting/email.</div>
      <form id="setupForm" class="auth-form" novalidate>
        <div class="field"><label for="setupName">Nama lengkap</label><input id="setupName" name="name" autocomplete="name" required></div>
        <div class="field"><label for="setupEmail">Email</label><input id="setupEmail" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="setupPassword">Password (min. 8 karakter)</label><input id="setupPassword" name="password" type="password" autocomplete="new-password" minlength="8" required></div>
        <div class="field"><label for="setupConfirm">Ulangi password</label><input id="setupConfirm" name="confirm" type="password" autocomplete="new-password" minlength="8" required></div>
        <div class="auth-error" id="setupError"></div>
        <button type="submit" class="btn btn-primary">Buat Super Admin</button>
      </form><div class="auth-links"><a href="#/lacak">Lacak pesanan tanpa login</a></div></div>
      ${mig}`;
    return;
  }
  const staff=loginMode!=='consumer';
  wrap.innerHTML=`<div class="auth-hero"><h1>Portal Agen/PIC &amp; Konsumen</h1><p>Pilih salah satu: <b>Agen/PIC</b> untuk mengelola layanan dan pesanan, atau <b>Konsumen</b> untuk memeriksa pengajuan, invoice, dan update pesanan.</p></div>
    <div class="auth-card">
      <div class="role-grid">
        <button type="button" class="role-card${staff?' active':''}" data-login-mode="staff" aria-pressed="${staff}"><b>Agen / PIC</b><span>Staf, agen bidang, PIC, dan Super Admin. Login dengan email dan password.</span></button>
        <button type="button" class="role-card${staff?'':' active'}" data-login-mode="consumer" aria-pressed="${!staff}"><b>Konsumen</b><span>Cek pengajuan, invoice, dan update dengan nomor pengajuan dan nomor WhatsApp.</span></button>
      </div>
      ${staff?`<form id="loginForm" class="auth-form" novalidate>
        <div class="field"><label for="loginEmail">Email</label><input id="loginEmail" name="email" type="email" autocomplete="username" required></div>
        <div class="field"><label for="loginPassword">Password</label><input id="loginPassword" name="password" type="password" autocomplete="current-password" required></div>
        <p class="auth-note">Hak akses mengikuti peran akun: agen/PIC bidang atau Super Admin.</p>
        <div class="auth-error" id="loginError"></div>
        <button type="submit" class="btn btn-primary" id="loginSubmit">Masuk sebagai Agen / PIC</button>
      </form>`:`<form id="consumerLoginForm" class="auth-form" novalidate>
        <div class="field"><label for="consumerOrderId">Nomor pengajuan</label><input id="consumerOrderId" name="orderId" placeholder="UAL-XXXXX" value="${esc(trackingForm.id||'')}" autocomplete="off" required></div>
        <div class="field"><label for="consumerPhone">Nomor WhatsApp</label><input id="consumerPhone" name="phone" inputmode="tel" placeholder="0812…" value="${esc(trackingForm.phone||'')}" autocomplete="tel" required></div>
        <p class="auth-note">Masukkan nomor pengajuan dan nomor WhatsApp yang dipakai saat memesan.</p>
        <div class="auth-error" id="consumerLoginError"></div>
        <button type="submit" class="btn btn-primary">Buka Pesanan Saya</button>
      </form>`}
      <p class="auth-note" style="margin-top:10px">Akun agen/PIC dikelola Super Admin. Data akun, order, invoice, dan konten tersimpan di database server sehingga dapat diakses lintas perangkat.</p>
    </div>`;
}
function renderUsers(){
  const wrap=$('#userWrap'); if(!wrap)return;
  if(!isSuper()){wrap.innerHTML='<div class="empty">Akses hanya untuk Super Admin.</div>';return;}
  const e=userEdit&&userEdit!=='new'?users.find(u=>u.id===userEdit):null;
  const editing=!!e;
  const form=userEdit?`<div class="auth-card"><h2>${editing?'Edit pengguna':'Tambah pengguna'}</h2><p>Akun PIC hanya dapat melihat order sesuai bidangnya. Akun Super Admin dapat mengontrol seluruh sistem.</p>
    <form id="userForm" class="auth-form" novalidate>
      <input type="hidden" name="userId" value="${esc(e?e.id:'')}">
      <div class="form-grid">
        <div class="field"><label for="userName">Nama</label><input id="userName" name="name" value="${esc(e?e.name:'')}" required></div>
        <div class="field"><label for="userEmail">Email</label><input id="userEmail" name="email" type="email" value="${esc(e?e.email:'')}" ${editing?'readonly':''} required></div>
        <div class="field"><label for="userPassword">${editing?'Password baru (kosongkan jika tidak diubah)':'Password (min. 8 karakter)'}</label><input id="userPassword" name="password" type="password" autocomplete="new-password" minlength="8" ${editing?'':'required'}></div>
        <div class="field"><label for="userRole">Tingkat akses</label><select id="userRole" name="role"><option value="pic"${e&&e.role==='pic'?' selected':''}>PIC Bidang</option><option value="super_admin"${e&&e.role==='super_admin'?' selected':''}>Super Admin</option></select></div>
        <div class="field"><label for="userDivision">Bidang PIC</label><select id="userDivision" name="division"><option value="">— Pilih bidang PIC —</option>${DIVISIONS.map(d=>`<option value="${d.id}"${e&&e.division===d.id?' selected':''}>${esc(d.label)}</option>`).join('')}</select></div>
        <div class="field"><label for="userActive">Status</label><select id="userActive" name="active"><option value="1"${!e||e.active?' selected':''}>Aktif</option><option value="0"${e&&!e.active?' selected':''}>Nonaktif</option></select></div>
      </div>
      <p class="cms-help">Pilih <b>Super Admin</b> untuk akun super admin; bidang PIC tidak diperlukan. Untuk <b>PIC Bidang</b>, pilih bidangnya terlebih dahulu.</p>
      <div class="auth-error" id="userFormError"></div>
      <div class="auth-actions"><button type="submit" class="btn btn-primary">${editing?'Simpan perubahan':'Tambah pengguna'}</button><button type="button" class="btn btn-ghost" data-user-cancel>Batal</button></div>
    </form></div>`:'';
  const superUsers=users.filter(u=>u.role==='super_admin');
  const groups=DIVISIONS.map(d=>({...d,members:users.filter(u=>u.role==='pic'&&u.division===d.id)})).filter(g=>g.members.length);
  const card=u=>`<div class="user-card"><div class="user-main"><b>${esc(u.name)}${u.id===(authUser()||{}).id?' · Anda':''}</b><span>${esc(u.email)}</span><span><span class="role-badge ${u.role==='super_admin'?'super':'pic'}">${esc(roleLabel(u.role))}</span>${u.division?' · '+esc(divisionLabel(u.division)):''}${u.active?'':' · Nonaktif'}</span></div><div class="mini-actions"><button type="button" class="btn btn-ghost btn-sm" data-user-edit="${esc(u.id)}">Edit</button><button type="button" class="btn btn-ghost btn-sm" data-user-toggle="${esc(u.id)}">${u.active?'Nonaktifkan':'Aktifkan'}</button><button type="button" class="btn btn-ghost btn-sm" data-user-del="${esc(u.id)}" style="color:var(--red)">Hapus</button></div></div>`;
  wrap.innerHTML=`<div class="section-head"><h1>Pengguna &amp; PIC</h1><a class="more" href="#/admin">Operasional</a></div>
    <p class="section-sub">Kelompokkan akses sesuai bidang. Super Admin mengontrol semua; PIC hanya menangani order pada bidangnya.</p>
    <div class="auth-actions" style="margin:0 0 12px"><button type="button" class="btn btn-primary btn-sm" data-user-add>+ Tambah pengguna</button><button type="button" class="btn btn-ghost btn-sm" data-logout>Keluar</button></div>
    ${form}
    <div class="user-groups">
      <div class="user-group"><h2><span class="role-badge super">Super Admin</span> ${superUsers.length}</h2>${superUsers.map(card).join('')||'<p class="auth-note">Belum ada Super Admin.</p>'}</div>
      ${groups.map(g=>`<div class="user-group"><h2><span class="role-badge pic">PIC</span> ${esc(g.label)} <span class="auth-note">${esc(g.desc)}</span></h2>${g.members.map(card).join('')}</div>`).join('')}
    </div>`;
  syncUserDivisionField();
}
function syncUserDivisionField(){
  const role=$('#userRole'),div=$('#userDivision');
  if(!role||!div)return;
  const isSuper=role.value==='super_admin';
  div.disabled=isSuper;div.required=!isSuper;
  if(isSuper)div.value='';
  if(div.options[0])div.options[0].textContent=isSuper?'— Tidak perlu untuk Super Admin —':'— Pilih bidang PIC —';
}
function renderTracking(){
  const wrap=$('#trackWrap'); if(!wrap)return;
  if(trackingPrefill){const p=trackingPrefill;trackingPrefill=null;lookupTracking(p.id,p.phone);return;}
  if(trackingOrder){wrap.innerHTML=trackingResultHtml(trackingOrder);return;}
  wrap.innerHTML=`<form id="trackForm" class="track-form" novalidate>
      <div class="field"><label for="trackId">Nomor pengajuan</label><input id="trackId" name="orderId" placeholder="UAL-XXXXX" value="${esc(trackingForm.id||'')}" autocomplete="off" required></div>
      <div class="field"><label for="trackPhone">Nomor WhatsApp</label><input id="trackPhone" name="phone" inputmode="tel" placeholder="0812…" value="${esc(trackingForm.phone||'')}" autocomplete="tel" required></div>
      <button type="submit" class="btn btn-primary">Lacak</button>
    </form>
    <div class="auth-error" id="trackError"></div>
    <div class="auth-card" style="margin-top:14px"><h2>Butuh bantuan?</h2><p>Gunakan nomor pengajuan yang tampil setelah Anda mengirim permintaan, lalu masukkan nomor WhatsApp yang sama. Untuk perubahan data, hubungi Admin melalui WhatsApp di halaman kontak.</p></div>`;
  showBoxError('trackError',trackingError);
}
async function lookupTracking(id,phone){
  id=String(id||'').trim().toUpperCase();
  trackingForm={id,phone};
  trackingError='';
  try{
    const r=await apiCall('track',{id,phone});
    const o=normalizeOrder(r.order);
    trackingOrder=o;trackingState=o.id;renderTracking();
  }catch(err){
    trackingOrder=null;trackingState=null;
    trackingError=err.message||'Pesanan tidak ditemukan. Periksa nomor pengajuan dan nomor WhatsApp.';
    renderTracking();
  }
}
function trackingResultHtml(o){
  const inv=normalizeInvoice(o);
  const events=(o.events||[]).filter(e=>e.visible!==false).slice().sort((a,b)=>new Date(a.at)-new Date(b.at));
  const paid=Math.max(0,Number(inv.paid)||0), total=Math.max(0,Number(inv.total)||0), remain=Math.max(0,total-paid);
  const wa=$('#siteWa')?$('#siteWa').textContent:'';
  const items=(inv.items||[]).map(i=>`<tr><td>${esc(i.label)}</td><td>${i.qty}</td><td>${fmtMoney(i.unitPrice,inv.currency)}</td><td>${fmtMoney(i.total,inv.currency)}</td></tr>`).join('');
  return `<div class="track-card" id="trackInvoice">
    <div class="print-only"><h2>Ufuq Almanasik</h2><p>Invoice &amp; status pesanan</p></div>
    <div class="track-head"><div><h2>${esc(o.id)}</h2><div class="ref">Dibuat ${esc(fmtDT(o.ts))} · ${esc(o.name)}</div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><span class="status ${o.status}">${esc(statusLabel(o.status))}</span><span class="division-badge">${esc(divisionLabel(o.division))}</span></div></div><div style="text-align:right"><div class="inv-status ${esc(inv.status)}">${esc(invoiceStatusLabel(inv.status))}</div><div class="ref" style="margin-top:5px">${esc(inv.no)}</div></div></div>
    <div class="track-grid">
      <div>
        <div class="track-panel"><h3>Detail pesanan</h3><div class="track-kv">
          <div><span>Layanan</span><b>${esc(o.service)}</b></div>
          <div><span>Paket</span><b>${esc(o.pkg||'—')}</b></div>
          <div><span>Jemaah</span><b>${o.pax} ${esc(paxUnit(o.pax))}</b></div>
          <div><span>Target / tanggal</span><b>${esc(o.date||'—')}</b></div>
          <div><span>Kota</span><b>${esc(o.city||'—')}</b></div>
          <div><span>Bidang PIC</span><b>${esc(divisionLabel(o.division))}</b></div>
        </div><p style="margin-top:10px;font-size:12px;color:var(--muted)"><b>Catatan:</b> ${esc(o.note||'—')}</p></div>
        <div class="track-panel" style="margin-top:12px"><h3>Update pesanan</h3>${events.length?`<div class="timeline">${events.map(e=>`<div class="timeline-item"><b>${esc(e.type==='invoice'?'Update invoice':e.type==='status'?'Perubahan status':e.type==='update'?'Update dari PIC':'Pengajuan dibuat')}</b><span>${esc(fmtDT(e.at))} · ${esc(e.by||'Sistem')}</span>${e.text?`<p>${esc(e.text)}</p>`:''}</div>`).join('')}</div>`:'<p class="auth-note">Belum ada update.</p>'}</div>
      </div>
      <div>
        <div class="invoice-box">
          <div class="inv-top"><div><h3>Invoice</h3><div class="inv-no">${esc(inv.no)} · ${esc(invoiceStatusLabel(inv.status))}</div></div><div style="text-align:right;font-size:11px;color:#CFE6DE">Jatuh tempo<br><b style="font-size:13px;color:#fff">${esc(inv.due?fmtDate(inv.due):'—')}</b></div></div>
          <table class="invoice-lines"><thead><tr><th>Item</th><th>Qty</th><th>Harga</th><th>Total</th></tr></thead><tbody>${items||'<tr><td colspan="4">Belum ada rincian.</td></tr>'}</tbody></table>
          <div class="invoice-totals"><div><span>Subtotal</span><span>${fmtMoney(inv.subtotal,inv.currency)}</span></div><div><span>Diskon</span><span>${fmtMoney(inv.discount,inv.currency)}</span></div><div class="grand"><span>Total</span><span>${fmtMoney(total,inv.currency)}</span></div><div><span>Dibayar</span><span>${fmtMoney(paid,inv.currency)}</span></div><div><span>Sisa</span><span>${fmtMoney(remain,inv.currency)}</span></div></div>
          ${inv.notes?`<p style="font-size:11.5px;color:#CFE6DE;margin-top:10px">${esc(inv.notes)}</p>`:''}
        </div>
        <p class="auth-note" style="margin-top:9px">Konfirmasi pembayaran ke Admin${wa?' via WhatsApp '+esc(wa):''}. Invoice ini adalah ringkasan estimasi; harga final mengikuti persetujuan Admin.</p>
        <div class="auth-actions track-actions no-print"><button type="button" class="btn btn-primary btn-sm" data-print-invoice>Cetak / simpan invoice</button><button type="button" class="btn btn-ghost btn-sm" data-track-back>Lacak nomor lain</button></div>
      </div>
    </div>
  </div>`;
}
function printInvoice(){document.body.classList.add('print-invoice');window.print();setTimeout(()=>document.body.classList.remove('print-invoice'),500);}

/* ---- Auth / users / tracking handlers ---- */
async function handleLoginSubmit(e){
  e.preventDefault();
  const email=$('#loginEmail').value,pass=$('#loginPassword').value,btn=$('#loginSubmit');
  if(!email||!pass){showBoxError('loginError','Isi email dan password.');return;}
  btn.disabled=true;btn.textContent='Memeriksa…';
  try{
    const u=await verifyUser(email,pass);
    if(u.role!=='super_admin'&&u.role!=='pic')throw new Error('Akun ini bukan akun Agen/PIC.');
    loginAs(u);toast('Masuk sebagai '+u.name);location.hash='#/admin';
  }catch(err){showBoxError('loginError',err.message||'Gagal masuk.');}
  finally{btn.disabled=false;btn.textContent='Masuk sebagai Agen / PIC';}
}
async function handleConsumerLoginSubmit(e){
  e.preventDefault();
  const id=$('#consumerOrderId').value.trim(),phone=$('#consumerPhone').value.trim();
  if(!id||!phone){showBoxError('consumerLoginError','Isi nomor pengajuan dan nomor WhatsApp.');return;}
  try{
    const r=await apiCall('track',{id,phone});
    const o=normalizeOrder(r.order);
    trackingForm={id:o.id,phone:o.phone};
    trackingOrder=o;trackingState=o.id;trackingPrefill=null;
    showBoxError('consumerLoginError','');
    location.hash='#/lacak';
  }catch(err){showBoxError('consumerLoginError',err.message||'Pesanan tidak ditemukan. Periksa nomor pengajuan dan nomor WhatsApp.');}
}
async function handleSetupSubmit(e){
  e.preventDefault();
  const name=$('#setupName').value,email=$('#setupEmail').value,pass=$('#setupPassword').value,cf=$('#setupConfirm').value,btn=e.target.querySelector('button[type=submit]');
  if(pass!==cf){showBoxError('setupError','Konfirmasi password tidak sama.');return;}
  btn.disabled=true;btn.textContent='Membuat…';
  try{
    const boot=await apiCall('setup',{name,email,password:pass});
    applyServerBootstrap(boot);
    toast('Super Admin dibuat. Selamat datang.');location.hash='#/admin';
  }catch(err){showBoxError('setupError',err.message||'Gagal membuat akun.');}
  finally{btn.disabled=false;btn.textContent='Buat Super Admin';}
}
async function handleUserForm(e){
  e.preventDefault();
  const editing=userEdit&&userEdit!=='new'?users.find(u=>u.id===userEdit):null;
  const name=$('#userName').value.trim(),email=normalizeEmail($('#userEmail').value),pass=$('#userPassword').value,role=$('#userRole').value,division=$('#userDivision').value,active=$('#userActive').value==='1';
  const btn=e.target.querySelector('button[type=submit]');
  const fail=m=>{showBoxError('userFormError',m);toast(m);};
  if(!name){fail('Nama wajib diisi.');return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){fail('Email tidak valid.');return;}
  if(users.some(u=>normalizeEmail(u.email)===email&&(!editing||u.id!==editing.id))){fail('Email sudah dipakai.');return;}
  if(role!=='super_admin'&&!DIVISIONS.some(d=>d.id===division)){fail('Pilih bidang untuk PIC.');return;}
  if(editing&&editing.role==='super_admin'&&(role!=='super_admin'||!active)&&users.filter(u=>u.role==='super_admin'&&u.active).length<=1){fail('Tidak dapat menonaktifkan/menurunkan Super Admin terakhir.');return;}
  if(editing&&editing.id===(authUser()||{}).id&&(role!=='super_admin'||!active)){fail('Anda tidak dapat menurunkan atau menonaktifkan akun sendiri.');return;}
  if((!editing||pass)&&pass.length<8){fail('Password minimal 8 karakter.');return;}
  btn.disabled=true;btn.textContent='Menyimpan…';
  try{
    let r;
    if(editing){
      r=await apiCall('user_update',{id:editing.id,name,email,role,division:role==='super_admin'?'':division,active,password:pass||undefined});
    }else{
      r=await apiCall('user_create',{name,email,password:pass,role,division:role==='super_admin'?'':division,active});
    }
    users=Array.isArray(r.users)?r.users:users;
    userEdit=null;renderUsers();updateAuthUI();
    toast(editing?'Pengguna diperbarui.':'Pengguna ditambahkan.');
  }catch(err){fail(err.message||'Gagal menyimpan pengguna.');}
  finally{btn.disabled=false;btn.textContent=editing?'Simpan perubahan':'Tambah pengguna';}
}
document.addEventListener('change',e=>{if(e.target.id==='userRole')syncUserDivisionField();});
document.addEventListener('submit',e=>{
  if(e.target.id==='loginForm'){handleLoginSubmit(e);return;}
  if(e.target.id==='consumerLoginForm'){handleConsumerLoginSubmit(e);return;}
  if(e.target.id==='setupForm'){handleSetupSubmit(e);return;}
  if(e.target.id==='userForm'){handleUserForm(e);return;}
  if(e.target.id==='trackForm'){
    e.preventDefault();
    const id=$('#trackId').value.trim(),phone=$('#trackPhone').value.trim();
    if(!id||!phone){trackingError='Isi nomor pengajuan dan nomor WhatsApp.';showBoxError('trackError',trackingError);return;}
    lookupTracking(id,phone);return;
  }
});
document.addEventListener('click',e=>{
  const migBtn=e.target.closest('[data-migrate-local]');
  if(migBtn){migrateLegacyLocal(migBtn);return;}
  const modeBtn=e.target.closest('[data-login-mode]');
  if(modeBtn){loginMode=modeBtn.dataset.loginMode==='consumer'?'consumer':'staff';renderLogin();return;}
  if(e.target.closest('[data-logout]')){logout();toast('Anda telah keluar.');return;}
  if(e.target.closest('[data-user-add]')){userEdit='new';renderUsers();window.scrollTo({top:0,behavior:'smooth'});return;}
  if(e.target.closest('[data-user-cancel]')){userEdit=null;renderUsers();return;}
  const ue=e.target.closest('[data-user-edit]');
  if(ue){userEdit=ue.dataset.userEdit;renderUsers();window.scrollTo({top:0,behavior:'smooth'});return;}
  const ut=e.target.closest('[data-user-toggle]');
  if(ut){
    const u=users.find(x=>x.id===ut.dataset.userToggle);if(!u)return;
    if(u.id===(authUser()||{}).id){toast('Tidak dapat menonaktifkan akun sendiri.');return;}
    if(u.role==='super_admin'&&u.active&&users.filter(x=>x.role==='super_admin'&&x.active).length<=1){toast('Minimal satu Super Admin aktif.');return;}
    apiCall('user_update',{id:u.id,name:u.name,email:u.email,role:u.role,division:u.division,active:!u.active})
      .then(r=>{users=Array.isArray(r.users)?r.users:users;renderUsers();toast(!u.active?'Pengguna diaktifkan':'Pengguna dinonaktifkan');})
      .catch(err=>toast(err.message||'Gagal mengubah status pengguna.'));
    return;
  }
  const ud=e.target.closest('[data-user-del]');
  if(ud){
    const u=users.find(x=>x.id===ud.dataset.userDel);if(!u)return;
    if(u.id===(authUser()||{}).id){toast('Tidak dapat menghapus akun sendiri.');return;}
    if(u.role==='super_admin'&&users.filter(x=>x.role==='super_admin').length<=1){toast('Minimal satu Super Admin harus ada.');return;}
    if(!confirm('Hapus pengguna '+u.name+'?'))return;
    apiCall('user_delete',{id:u.id}).then(r=>{users=Array.isArray(r.users)?r.users:users;renderUsers();toast('Pengguna dihapus');}).catch(err=>toast(err.message||'Gagal menghapus pengguna.'));
    return;
  }
  const trackBtn=e.target.closest('[data-track-order]');
  if(trackBtn){
    closeBooking();trackingPrefill={id:trackBtn.dataset.trackOrder,phone:trackBtn.dataset.trackPhone};
    if(location.hash==='#/lacak'){renderTracking();}else{location.hash='#/lacak';}
    return;
  }
  if(e.target.closest('[data-print-invoice]')){printInvoice();return;}
  if(e.target.closest('[data-track-back]')){trackingState=null;trackingOrder=null;trackingError='';renderTracking();return;}
});

/* ================= INVESTMENT & INVESTOR VIEWS ================= */
/* ================= INVESTMENT NATIVE 3-LANGUAGE HELPERS (ID / EN / AR) ================= */
function invLang(){return (typeof lang!=='undefined'&&(lang==='en'||lang==='ar'))?lang:'id';}
function invL(idStr,enStr,arStr){const L=invLang();return L==='ar'?arStr:(L==='en'?enStr:idStr);}
function invPick(map,key,field,fb){const L=invLang();if(L==='id')return fb;const m=map&&map[key]&&map[key][L];return (m&&m[field]!==undefined)?m[field]:fb;}

const INVEST_SOURCES_I18N={
  spaTourism:{en:{agency:'SPA / Ministry of Tourism',title:'Tourism Minister: 100M tourists in 2024; 150M target by 2030'},ar:{agency:'وكالة الأنباء السعودية / وزارة السياحة',title:'وزير السياحة: 100 مليون سائح في 2024؛ والهدف 150 مليون بحلول 2030'}},
  pep:{en:{agency:'Pilgrim Experience Program',title:'PEP 2025: 19.5M international pilgrims; 18.03M Umrah; 1.5M Hajj'},ar:{agency:'برنامج خدمة ضيوف الرحمن',title:'تقرير 2025: 19.5 مليون حاج ومعتمر دولي؛ 18.03 مليون عمرة و1.5 مليون حج'}},
  gastatAir:{en:{agency:'GASTAT',title:'Air Transport Statistics 2025: 140.9M airport passengers'},ar:{agency:'الهيئة العامة للإحصاء (GASTAT)',title:'إحصاءات النقل الجوي 2025: 140.9 مليون مسافر عبر المطارات'}},
  gastatServices:{en:{agency:'GASTAT',title:'Services Statistics 2024: 2,163 hotels, 398,574 rooms, 2,734 travel agencies, 29 airports'},ar:{agency:'الهيئة العامة للإحصاء (GASTAT)',title:'إحصاءات الخدمات 2024: 2,163 فندقاً و398,574 غرفة و2,734 وكالة سفر و29 مطاراً'}},
  gastatTourismQ4:{en:{agency:'GASTAT',title:'Tourism Establishments Q4 2024: 966,531 workforce; 56% room occupancy'},ar:{agency:'الهيئة العامة للإحصاء (GASTAT)',title:'منشآت السياحة الربع الرابع 2024: 966,531 عاملاً ونسبة إشغال 56%'}},
  gastatFDI:{en:{agency:'GASTAT',title:'Foreign Direct Investment 2024: manufacturing accounts for 28% of FDI stock'},ar:{agency:'الهيئة العامة للإحصاء (GASTAT)',title:'الاستثمار الأجنبي المباشر 2024: يمثّل التصنيع 28% من إجمالي الرصيد'}},
  gastatGDP:{en:{agency:'GASTAT',title:'Annual National Accounts 2024: trade 9.2% and construction 7.7% of GDP'},ar:{agency:'الهيئة العامة للإحصاء (GASTAT)',title:'الحسابات القومية السنوية 2024: التجارة 9.2% والإنشاءات 7.7% من الناتج المحلي'}},
  mot:{en:{agency:'Ministry of Transport & Logistic Services',title:'Logistics Centers Master Plan: 59 centers, >100M m², completion by 2030'},ar:{agency:'وزارة النقل والخدمات اللوجستية',title:'المخطط العام للمراكز اللوجستية: 59 مركزاً بمساحة تفوق 100 مليون م² حتى 2030'}},
  datasaudiHome:{en:{agency:'DataSaudi',title:'DataSaudi — economic and employment overview'},ar:{agency:'منصة DataSaudi',title:'نظرة عامة على الاقتصاد والتوظيف في المملكة'}},
  datasaudiManufacturing:{en:{agency:'DataSaudi',title:'Manufacturing: SAR 285.4B FDI stock at end of 2025'},ar:{agency:'منصة DataSaudi',title:'التصنيع: رصيد استثمار أجنبي مباشر 285.4 مليار ريال بنهاية 2025'}},
  datasaudiConstruction:{en:{agency:'DataSaudi',title:'Construction: SAR 91.4B FDI stock in 2024 (+14.5%)'},ar:{agency:'منصة DataSaudi',title:'الإنشاءات: رصيد استثمار أجنبي مباشر 91.4 مليار ريال في 2024 (+14.5%)'}},
  datasaudiWholesale:{en:{agency:'DataSaudi',title:'Wholesale & retail: SAR 9.6B POS Sep 2026; 1.63M workers; 326,585 businesses'},ar:{agency:'منصة DataSaudi',title:'تجارة الجملة والتجزئة: مبيعات نقاط البيع 9.6 مليار ريال؛ 1.63 مليون عامل؛ 326,585 منشأة'}},
  datasaudiTransport:{en:{agency:'DataSaudi',title:'Transportation & storage'},ar:{agency:'منصة DataSaudi',title:'النقل والتخزين'}},
  datasaudiAccommodation:{en:{agency:'DataSaudi',title:'Accommodation & food service: 103,997 businesses; SAR 13.9B FDI stock 2024'},ar:{agency:'منصة DataSaudi',title:'الإقامة وخدمات الطعام: 103,997 منشأة ورصيد استثمار أجنبي 13.9 مليار ريال في 2024'}},
  misa:{en:{agency:'Ministry of Investment (MISA)',title:'Ministry of Investment — investor services and licensing'},ar:{agency:'وزارة الاستثمار (MISA)',title:'وزارة الاستثمار — خدمات المستثمرين والتراخيص'}},
  misaManual:{en:{agency:'Ministry of Investment (MISA)',title:'MISA Service Manual: service activity license; foreign trading requires ≥25% Saudi shareholding'},ar:{agency:'وزارة الاستثمار (MISA)',title:'دليل خدمات وزارة الاستثمار: ترخيص الأنشطة الخدمية؛ وتتطلب التجارة الأجنبية شراكة سعودية ≥25%'}},
  sbc:{en:{agency:'Saudi Business Center',title:'CR Activities — commercial registration activity codes'},ar:{agency:'المركز السعودي للأعمال',title:'أنشطة السجل التجاري — رموز الأنشطة التجارية المعتمدة'}},
  mt:{en:{agency:'Ministry of Tourism',title:'Ministry of Tourism — official portal'},ar:{agency:'وزارة السياحة',title:'وزارة السياحة — البوابة الرسمية'}},
  haj:{en:{agency:'Ministry of Hajj and Umrah',title:'Ministry of Hajj and Umrah'},ar:{agency:'وزارة الحج والعمرة',title:'وزارة الحج والعمرة'}},
  mc:{en:{agency:'Ministry of Commerce',title:'Ministry of Commerce'},ar:{agency:'وزارة التجارة',title:'وزارة التجارة'}},
  mim:{en:{agency:'Ministry of Industry & Mineral Resources',title:'Ministry of Industry and Mineral Resources'},ar:{agency:'وزارة الصناعة والثروة المعدنية',title:'وزارة الصناعة والثروة المعدنية'}},
  hrsd:{en:{agency:'Ministry of Human Resources & Social Development',title:'Ministry of Human Resources and Social Development'},ar:{agency:'وزارة الموارد البشرية والتنمية الاجتماعية',title:'وزارة الموارد البشرية والتنمية الاجتماعية'}},
  sfda:{en:{agency:'Saudi Food & Drug Authority (SFDA)',title:'SFDA — food, restaurant, and catering licensing'},ar:{agency:'الهيئة العامة للغذاء والدواء (SFDA)',title:'تراخيص الأغذية والمطاعم والتموين'}},
  sca:{en:{agency:'Saudi Contractors Authority',title:'Saudi Contractors Authority'},ar:{agency:'الهيئة السعودية للمقاولين',title:'الهيئة السعودية للمقاولين'}},
  gaca:{en:{agency:'General Authority of Civil Aviation (GACA)',title:'GACA — civil aviation'},ar:{agency:'الهيئة العامة للطيران المدني (GACA)',title:'الطيران المدني'}},
  mawani:{en:{agency:'Saudi Ports Authority (Mawani)',title:'Mawani — ports authority'},ar:{agency:'الهيئة العامة للموانئ (موانئ)',title:'الهيئة العامة للموانئ'}},
  vision2030:{en:{agency:'Saudi Vision 2030',title:'Vision 2030 — economic transformation'},ar:{agency:'رؤية السعودية 2030',title:'رؤية السعودية 2030 — التحول الاقتصادي'}}
};

const INVEST_TIERS_I18N={
  1:{en:{name:'Discovery & Pre-Feasibility',time:'2–6 weeks',pic:'Investment & Expansion PIC',desc:'Consultation, CR code review, demand validation, concise NDA, and sector mapping.',out:'Opportunity brief + list of data to validate'},ar:{name:'الاستكشاف ودراسة الجدوى الأولية',time:'2–6 أسابيع',pic:'فريق الاستثمار والتوسع',desc:'استشارة أولية، مراجعة رموز السجل التجاري، التحقق من الطلب، اتفاقية عدم إفصاح مختصرة، وتحديد القطاع.',out:'ملخص الفرصة + قائمة البيانات المطلوب التحقق منها'}},
  2:{en:{name:'Local Partnership & Licensing',time:'1–3 months',pic:'Investment PIC + legal partners',desc:'Saudi partner selection, entity structuring, CR registration, MISA license, and sectoral permits.',out:'MOA / entity structure / licensing checklist'},ar:{name:'الشراكة المحلية والتراخيص',time:'1–3 أشهر',pic:'فريق الاستثمار + الشركاء القانونيون',desc:'اختيار الشريك السعودي، هيكلة الكيان، السجل التجاري، ترخيص وزارة الاستثمار، والتراخيص القطاعية.',out:'مذكرة تفاهم / هيكل الكيان / قائمة التراخيص'}},
  3:{en:{name:'Commercial Pilot',time:'3–9 months',pic:'Technical Division PIC + Finance',desc:'Controlled operational pilot: one unit, one route, one segment, or one sales channel.',out:'Unit economics and validated demand proof'},ar:{name:'التشغيل التجريبي التجاري',time:'3–9 أشهر',pic:'مسؤول القسم الفني + المالية',desc:'اختبار تشغيلي محدود: وحدة واحدة أو مسار واحد أو شريحة واحدة أو قناة مبيعات واحدة.',out:'اقتصاديات الوحدة وإثبات الطلب الفعلي'}},
  4:{en:{name:'JV / Local Entity',time:'6–18 months',pic:'Super Admin + Investment PIC',desc:'Scale the pilot into a joint venture or local entity with structured governance.',out:'JV agreement, budget, and operations plan'},ar:{name:'شركة مشتركة / كيان محلي',time:'6–18 شهراً',pic:'المشرف العام + فريق الاستثمار',desc:'توسيع المشروع التجريبي إلى شركة مشتركة أو كيان محلي بحوكمة واضحة.',out:'اتفاقية الشراكة والميزانية وخطة التشغيل'}},
  5:{en:{name:'Multi-City & Expansion',time:'12–24+ months',pic:'Super Admin + all Division PICs',desc:'Replicate across additional cities, regional partnerships, or new service lines.',out:'Multi-city roadmap and performance reports'},ar:{name:'التوسع متعدد المدن',time:'12–24 شهراً فأكثر',pic:'المشرف العام + جميع الأقسام',desc:'التوسع إلى مدن أخرى وشراكات إقليمية أو خطوط خدمات جديدة.',out:'خارطة طريق متعددة المدن وتقارير الأداء'}}
};

const INVEST_PIC_I18N={
  en:{
    name:'Investment & Business Expansion PIC',
    role:'Dedicated PIC for investment, partnerships, and business expansion',
    scope:'Receives investor interest, screens sectors, coordinates technical PICs and Finance, and escalates final decisions to Super Admin.',
    tiers:[
      {n:1,name:'Investment & Business Expansion PIC',desc:'Single point of contact: screening, NDA, scheduling, and data completeness.'},
      {n:2,name:'Technical Division PICs',desc:'Operational due diligence across transport, hotels, visa, packages, tours, content, or customer care.'},
      {n:3,name:'Finance PIC',desc:'Cost assumptions, payment models, invoicing, and working capital needs.'},
      {n:4,name:'Super Admin',desc:'Final partnership approval, agreement signing, and investment sign-off.'}
    ]
  },
  ar:{
    name:'فريق الاستثمار وتوسيع الأعمال',
    role:'فريق متخصص للاستثمار والشراكات وتوسيع الأعمال',
    scope:'يستقبل طلبات المستثمرين، ويفرز القطاعات، وينسق مع الأقسام الفنية والمالية، ثم يرفع القرار النهائي للمشرف العام.',
    tiers:[
      {n:1,name:'فريق الاستثمار وتوسيع الأعمال',desc:'نقطة التواصل الموحدة: التقييم الأولي، اتفاقية عدم الإفصاح، الجدولة، واكتمال البيانات.'},
      {n:2,name:'الأقسام الفنية المختصة',desc:'الدراسة الميدانية للنقل والفنادق والتأشيرات والباقات والجولات والمحتوى وخدمة العملاء.'},
      {n:3,name:'القسم المالي',desc:'افتراضات التكاليف ونماذج السداد والفواتير واحتياجات رأس المال التشغيلي.'},
      {n:4,name:'المشرف العام',desc:'الاعتماد النهائي للشراكة وتوقيع العقود وقرارات الاستثمار.'}
    ]
  }
};

const INVEST_SECTORS_I18N={
  hospitality:{
    en:{
      name:'Hospitality & Hajj/Umrah Services',short:'Hospitality',
      potential:'High — international visits + domestic market',
      summary:'Hotels, guest units, Hajj/Umrah catering, restaurants, travel agencies, airline desks, tours, and licensed tourist guides — capturing the most direct visitor flow.',
      metrics:[['2,163','licensed hotels','gastatServices'],['398,574','hotel rooms','gastatServices'],['19.5M','international pilgrims 2025','pep'],['56%','room occupancy Q4 2024','gastatTourismQ4']],
      thesis:['2,163 hotels and 398,574 rooms show an established market where opportunity shifts toward service quality, location, and specialized segments.','19.5M international pilgrims in 2025 (18.03M Umrah, 1.5M Hajj) create recurring demand for accommodation, catering, and guest services.','2,734 travel agencies and 29 airports expand distribution channels, while licensing and service quality remain key differentiators.'],
      opportunities:[
        {title:'Boutique hotels & managed guest units',desc:'Target families, elderly pilgrims, or proximity to Al-Haram with consistent service standards in collaboration with hotel operators or travel agencies.',codes:['551011','551081','799014']},
        {title:'Hajj/Umrah catering & restaurants',desc:'Safe, halal, nutritious meals deliverable to hotels and guest units with strong peak demand during Hajj and Umrah seasons.',codes:['562112','561010','561021']},
        {title:'Travel agency, airline desk, tours & guides',desc:'Themed ziyarah packages, multilingual guides, and corporate ticketing for Indonesian pilgrims and international visitors.',codes:['791101','791102','791223','799032']}
      ],
      entryModels:['Hotel operating partnership / management contract','Pilot of 1–3 guest units or 1 catering line','JV with a local travel agency or operator'],
      requirements:['Tourism activity & sectoral permits from the Ministry of Tourism.','MISA service activity license for foreign entities; verify local shareholding rules.','SFDA compliance for catering/restaurant food safety; Hajj/Umrah permits per Ministry of Hajj & Umrah regulations.'],
      risks:['Seasonal visitor fluctuations tied to the official Hajj and Umrah calendar.','Strong local competition in prime areas; rent and staffing costs can compress margins.','Licensing compliance and consumer protection must be verified prior to launch.']
    },
    ar:{
      name:'الضيافة وخدمات الحج والعمرة',short:'الضيافة',
      potential:'مرتفع — الزيارات الدولية + السوق المحلي',
      summary:'الفنادق، الوحدات السكنية، تموين الحج والعمرة، المطاعم، وكالات السفر، مكاتب الطيران، الجولات، والإرشاد السياحي — وهو القطاع الأكثر ارتباطاً بحركة الزوار.',
      metrics:[['2,163','فندقاً مرخصاً','gastatServices'],['398,574','غرفة فندقية','gastatServices'],['19.5 مليون','حاج ومعتمر دولي 2025','pep'],['56%','نسبة إشغال الغرف 2024','gastatTourismQ4']],
      thesis:['وجود 2,163 فندقاً و398,574 غرفة يعكس سوقاً ناضجاً تتركز فيه الفرص في الجودة والموقع والشرائح المتخصصة.','19.5 مليون حاج ومعتمر دولي في 2025 (18.03 مليون عمرة و1.5 مليون حج) يخلقون طلباً متكرراً على الإيواء والتموين وخدمات الضيوف.','2,734 وكالة سفر و29 مطاراً توسّع قنوات التوزيع مع بقاء التراخيص وجودة الخدمة عامل التميّز الرئيسي.'],
      opportunities:[
        {title:'فنادق بوتيك ووحدات ضيافة مُدارة',desc:'استهداف العائلات وكبار السن والغرف القريبة من الحرم بمعايير خدمة ثابتة بالتعاون مع مشغّلي الفنادق أو وكالات السفر.',codes:['551011','551081','799014']},
        {title:'تموين الحج والعمرة والمطاعم',desc:'وجبات حلال وآمنة ومغذية قابلة للتوصيل للفنادق مع ارتفاع الطلب خلال مواسم الحج والعمرة.',codes:['562112','561010','561021']},
        {title:'وكالة سفر ومكتب طيران وجولات وإرشاد',desc:'برامج زيارة متخصصة ومرشدون متعددو اللغات وخدمات تذاكر للحجاج الإندونيسيين والزوار الدوليين.',codes:['791101','791102','791223','799032']}
      ],
      entryModels:['شراكة تشغيل فندقي / عقد إدارة','مشروع تجريبي لـ 1–3 وحدات ضيافة أو خط تموين واحد','شركة مشتركة (JV) مع وكالة سفر أو مشغّل محلي'],
      requirements:['تراخيص الأنشطة السياحية والقطاعية من وزارة السياحة.','ترخيص الأنشطة الخدمية من وزارة الاستثمار (MISA) للكيانات الأجنبية ومراجعة نسب الشراكة المحلية.','امتثال الهيئة العامة للغذاء والدواء (SFDA) لسلامة الغذاء، وتصاريح وزارة الحج والعمرة.'],
      risks:['تقلب المواسم وفق تقويم الحج والعمرة الرسمي.','المنافسة المحلية القوية في المواقع الرئيسية وتأثير الإيجارات والعمالة على الهوامش.','ضرورة التحقق من الامتثال النظامي وحماية المستهلك قبل التشغيل.']
    }
  },
  transport:{
    en:{
      name:'Transportation & Mobility',short:'Transportation',
      potential:'High — seasonal peaks & airport connectivity',
      summary:'Specialized passenger transport, buses with driver, interurban & tourist coaches, urban buses, pilgrim transport, and light/heavy freight.',
      metrics:[['140.9M','airport passengers 2025','gastatAir'],['19.5M','international pilgrims 2025','pep'],['29','airports in Saudi Arabia','gastatServices'],['59','planned logistics centers','mot']],
      thesis:['140.9M airport passengers in 2025 (+9.6% YoY) demonstrate sustained need for reliable transfers and passenger handling.','Hajj/Umrah peaks require clean, punctual, air-conditioned, elderly-friendly, licensed fleets.','59 planned logistics centers and the airport network expand both passenger and freight transport demand.'],
      opportunities:[
        {title:'Pilgrim fleets & chauffeured buses',desc:'B2B contracts with hotels, travel agencies, and caterers covering airport transfers, ziyarah, and intercity schedules.',codes:['492241','492244','492282','492283']},
        {title:'Airport transfers & specialized mobility',desc:'Passenger handling, dedicated vehicles for elderly/families, and safety-certified charter services.',codes:['492243','492112']},
        {title:'Light & project freight transport',desc:'Serving hotels, restaurants, exhibitions, furniture moves, and urban renovation projects.',codes:['492300','492303','492311']}
      ],
      entryModels:['Fleet contract with local operator/hotel','Pilot of 1–3 vehicles with trained drivers','JV with a licensed local bus operator'],
      requirements:['Land transport permits and fleet standards from the Ministry of Transport; GACA for aviation-linked operations.','MISA service license for eligible foreign activities plus Saudization/labor compliance.','Insurance, passenger safety compliance, and special Hajj/Umrah route permits.'],
      risks:['Lower off-season utilization; B2B and lease contracts help stabilize revenue.','Fuel, maintenance, and driver costs affect operating margins.','Public/passenger transport regulations vary by segment.']
    },
    ar:{
      name:'النقل والتنقل',short:'النقل',
      potential:'مرتفع — ذروة المواسم والربط بالمطارات',
      summary:'النقل المتخصص للركاب، تأجير الحافلات بسائق، النقل بين المدن، حافلات الحجاج والمعتمرين، والنقل الخفيف والثقيل للبضائع.',
      metrics:[['140.9 مليون','مسافر عبر المطارات 2025','gastatAir'],['19.5 مليون','حاج ومعتمر دولي 2025','pep'],['29','مطاراً في السعودية','gastatServices'],['59','مركزاً لوجستياً مخططاً','mot']],
      thesis:['140.9 مليون مسافر عبر المطارات في 2025 (+9.6% سنوياً) يعكس طلباً متنامياً على خدمات النقل والاستقبال الموثوقة.','تتطلب مواسم الحج والعمرة أسطولاً نظيفاً ومكيفاً ومرخصاً ومراعياً لكبار السن.','59 مركزاً لوجستياً وشبكة المطارات تعزز الطلب على نقل الركاب والبضائع معاً.'],
      opportunities:[
        {title:'أسطول الحجاج والحافلات بسائق',desc:'عقود B2B مع الفنادق ووكالات السفر وشركات التموين لنقل المطار والزيارات والنقل بين المدن.',codes:['492241','492244','492282','492283']},
        {title:'خدمات المطارات والنقل المتخصص',desc:'استقبال الركاب ومركبات مخصصة لكبار السن والعائلات وخدمات تأجير بمعايير سلامة عالية.',codes:['492243','492112']},
        {title:'نقل البضائع الخفيف والمشاريع',desc:'تلبية احتياجات الفنادق والمطاعم والمعارض ونقل الأثاث ومشاريع الصيانة بالمدن الرئيسية.',codes:['492300','492303','492311']}
      ],
      entryModels:['عقود أسطول مع مشغّل أو فندق محلي','مشروع تجريبي بـ 1–3 مركبات مع سائقين مدرّبين','شركة مشتركة مع مشغّل حافلات مرخص محلياً'],
      requirements:['تراخيص النقل البري ومعايير الأسطول من وزارة النقل؛ والهيئة العامة للطيران المدني للأنشطة المرتبطة بالمطارات.','ترخيص MISA للأنشطة المتاحة للمستثمر الأجنبي والالتزام بمتطلبات التوطين والعمل.','التأمين ومعايير سلامة الركاب وتصاريح مسارات الحج والعمرة.'],
      risks:['انخفاض التشغيل خارج المواسم؛ وتساعد عقود B2B والتأجير في استقرار الإيرادات.','تكاليف الوقود والصيانة والسائقين تؤثر على الهامش.','اختلاف لوائح نقل الركاب والنقل العام حسب الفئة.']
    }
  },
  logistics:{
    en:{
      name:'Logistics & Supply Chain',short:'Logistics',
      potential:'High — logistics centers & e-commerce',
      summary:'Non-food warehousing, loading/unloading, airport passenger handling, sea/air freight, cargo consolidation, 3PL logistics, parcel shipping, and gift-wrapping.',
      metrics:[['59','planned logistics centers','mot'],['>100M m²','total logistics area','mot'],['140.9M','airport passengers 2025','gastatAir'],['103,997','accommodation & F&B businesses','datasaudiAccommodation']],
      thesis:['The National Logistics Centers Master Plan spans 59 centers over >100M m² targeting completion by 2030.','Pilgrim flows and 103,997 hospitality/F&B businesses require reliable non-food supplies, hotel gear, and distribution.','CR code 521011 explicitly excludes food; food storage requires separate SFDA permits and cold-chain compliance.'],
      opportunities:[
        {title:'Non-food warehousing & cargo handling',desc:'Managed storage for hotel supplies, retail inventory, furniture, and project materials near major logistics corridors.',codes:['521011','521012']},
        {title:'Sea & air freight forwarding',desc:'Cargo consolidation, airport handling, and global shipping for SMEs and hospitality operators.',codes:['522321','522912','522928','512002']},
        {title:'E-commerce fulfillment & parcels',desc:'Integrated logistics, domestic/international parcel shipping, packing, and gift-wrapping for souvenirs and crafts.',codes:['522931','532012','829203']}
      ],
      entryModels:['Warehouse partnership / revenue sharing','Fulfillment pilot for 10–20 merchants','JV with a local freight forwarder or 3PL'],
      requirements:['Logistics, port, and aviation permits per scope from MOT, Mawani, GACA, and relevant authorities.','Civil defense and safety compliance for warehousing (note: 521011 excludes food storage).','MISA service license for foreign logistics providers and any applicable local partner rules.'],
      risks:['Logistics center rollout runs through 2030; land and labor availability vary by city.','Global 3PL competition and rate pressure require medium-term contracts.','Cargo liability, insurance, and customs compliance.']
    },
    ar:{
      name:'اللوجستيات وسلاسل الإمداد',short:'اللوجستيات',
      potential:'مرتفع — المراكز اللوجستية والتجارة الإلكترونية',
      summary:'التخزين غير الغذائي، التحميل والتنزيل، مناولة المسافرين بالمطارات، الشحن البحري والجوي، تجميع الشحنات، الخدمات اللوجستية، شحن الطرود، والتغليف.',
      metrics:[['59','مركزاً لوجستياً مخططاً','mot'],['أكثر من 100 مليون م²','إجمالي المساحة اللوجستية','mot'],['140.9 مليون','مسافر عبر المطارات 2025','gastatAir'],['103,997','منشأة إيواء وأغذية','datasaudiAccommodation']],
      thesis:['يشمل المخطط العام للمراكز اللوجستية 59 مركزاً بمساحة تفوق 100 مليون م² حتى عام 2030.','تحتاج حركة الزوار و103,997 منشأة ضيافة ومطاعم إلى إمدادات غير غذائية ومستلزمات فندقية وتوزيع موثوق.','الرمز 521011 يستثني الأغذية صراحةً؛ إذ يتطلب تخزين الأغذية تراخيص وسلسلة تبريد مستقلة.'],
      opportunities:[
        {title:'المستودعات غير الغذائية والتحميل والتنزيل',desc:'تخزين مُدار لمستلزمات الفنادق والتجزئة والأثاث ومواد المشاريع قرب الممرات اللوجستية.',codes:['521011','521012']},
        {title:'وكالات الشحن البحري والجوي',desc:'تجميع الشحنات ومناولة المطارات والشحن الدولي للشركات الصغيرة والفنادق.',codes:['522321','522912','522928','512002']},
        {title:'تجهيز طلبات التجارة الإلكترونية والطرود',desc:'خدمات لوجستية متكاملة وشحن طرود محلي ودولي وتغليف الهدايا والتذكارات.',codes:['522931','532012','829203']}
      ],
      entryModels:['شراكة مستودعات / تقاسم إيرادات','مشروع تجريبي لتجهيز طلبات 10–20 تاجراً','شركة مشتركة مع وكيل شحن أو مشغّل 3PL محلي'],
      requirements:['تراخيص اللوجستيات والموانئ والمطارات من وزارة النقل وموانئ وGACA والجهات المعنية.','اشتراطات الدفاع المدني والسلامة للمستودعات (الرمز 521011 ليس لتخزين الأغذية).','ترخيص MISA للخدمات اللوجستية الأجنبية ومراجعة متطلبات الشريك المحلي.'],
      risks:['تنفيذ المراكز اللوجستية تدريجي حتى 2030 وتختلف الأراضي والعمالة بين المدن.','المنافسة العالمية لشركات 3PL وضغط الأسعار يتطلبان عقوداً متوسطة الأجل.','مخاطر الشحن والتأمين والامتثال الجمركي.']
    }
  },
  retail:{
    en:{
      name:'Retail, Souvenirs & Hospitality Supplies',short:'Retail & Souvenirs',
      potential:'High — pilgrim spending & hotel supplies',
      summary:'Fashion/accessories retail, catering equipment, souvenirs, hotel/restaurant/laundry equipment, gift wholesale, and decor/building supplies.',
      metrics:[['SAR 9.6B','POS transactions Sep 2026','datasaudiWholesale'],['+7.2%','YoY POS growth','datasaudiWholesale'],['1,626,050','wholesale/retail workforce','datasaudiWholesale'],['326,585','wholesale/retail businesses','datasaudiWholesale']],
      thesis:['Wholesale and retail employ 1.63M workers across 326,585 businesses with broad recurring demand.','19.5M pilgrims and the 150M tourist target by 2030 fuel spending on souvenirs, modest wear, accessories, and gifts.','Hotels, restaurants, and hospitality venues require ongoing catering tools, laundry equipment, and installation services.'],
      opportunities:[
        {title:'Pilgrim souvenirs & accessories',desc:'Curated high-value items — prayer beads, umbrellas, modest accessories, city souvenirs, and gift hampers with local makers.',codes:['477130','477361','469040']},
        {title:'Catering & hotel equipment supplies',desc:'Supplying catering tools, kitchen/laundry machinery, and installation services for 103,997 hospitality businesses.',codes:['477322','477387']},
        {title:'Decor, insulation & retail building supplies',desc:'Catalog of decor, insulation, and renovation materials for hotels and residences in partnership with contractors.',codes:['475260','461030']}
      ],
      entryModels:['Distribution with a Saudi partner/importer','Pilot retail store or online channel for one category','Trading JV with ≥25% Saudi shareholding (per MISA manual)'],
      requirements:['Foreign wholesale/retail trading requires at least 25% Saudi shareholding and relevant commercial permits per MISA guidance.','CR via Saudi Business Center plus sectoral approvals (e.g. SFDA for food/cosmetics/medical items if applicable).','Labeling, product standards, and consumer protection compliance.'],
      risks:['The ≥25% Saudi shareholding requirement must be factored into capital structuring.','Inventory, FX movements, and seasonal souvenir turnover.','Price competition from imported goods and online marketplaces.']
    },
    ar:{
      name:'التجزئة والهدايا ومستلزمات الضيافة',short:'التجزئة والهدايا',
      potential:'مرتفع — إنفاق الزوار وإمدادات الفنادق',
      summary:'تجزئة الإكسسوارات والهدايا، أدوات التموين، معدات الفنادق والمطاعم والمغاسل، جملة الهدايا، ومواد الديكور والتجهيز.',
      metrics:[['9.6 مليار ريال','مبيعات نقاط البيع سبتمبر 2026','datasaudiWholesale'],['+7.2%','نمو نقاط البيع سنوياً','datasaudiWholesale'],['1,626,050','عاملاً في الجملة والتجزئة','datasaudiWholesale'],['326,585','منشأة جملة وتجزئة','datasaudiWholesale']],
      thesis:['يستوعب قطاع الجملة والتجزئة 1.63 مليون عامل و326,585 منشأة بطلب واسع ومتكرر.','19.5 مليون حاج ومعتمر وهدف 150 مليون سائح بحلول 2030 يدعمان مبيعات الهدايا والملابس والتذكارات.','تحتاج الفنادق والمطاعم إلى أدوات تموين ومعدات مطابخ ومغاسل وخدمات تركيب مستمرة.'],
      opportunities:[
        {title:'هدايا وإكسسوارات الحجاج والمعتمرين',desc:'منتجات مختارة عالية القيمة: مسابح، مظلات، إكسسوارات، وتذكارات بالتعاون مع منتجين محليين.',codes:['477130','477361','469040']},
        {title:'مستلزمات التموين ومعدات الفنادق',desc:'توريد وتركيب معدات الفنادق والمطاعم والمطابخ والمغاسل لـ 103,997 منشأة ضيافة.',codes:['477322','477387']},
        {title:'الديكور والعزل ومواد البناء بالتجزئة',desc:'توريد مواد الديكور والعزل وتجديد الفنادق والمساكن بالشراكة مع المقاولين.',codes:['475260','461030']}
      ],
      entryModels:['التوزيع مع شريك أو مستورد سعودي','متجر تجريبي أو قناة إلكترونية لفئة منتجات واحدة','شركة تجارية مشتركة بنسبة شريك سعودي ≥25% وفق دليل MISA'],
      requirements:['يشترط دليل MISA لتجارة الجملة والتجزئة الأجنبية شريكاً سعودياً بنسبة لا تقل عن 25% مع التراخيص التجارية.','السجل التجاري عبر المركز السعودي للأعمال والتراخيص القطاعية (مثل SFDA للأغذية ومستحضرات التجميل).','الالتزام بالبيانات الإيضاحية ومواصفات المنتجات وحماية المستهلك.'],
      risks:['مراعاة شرط الشراكة السعودية ≥25% في هيكلة رأس المال.','إدارة المخزون وتغيرات الصرف وموسمية مبيعات الهدايا.','المنافسة السعرية من الواردات والمنصات الإلكترونية.']
    }
  },
  manufacturing:{
    en:{
      name:'Manufacturing & Construction',short:'Manufacturing & Construction',
      potential:'Medium–high — import substitution & hospitality fit-out',
      summary:'Ready-made men’s apparel, residential construction, decor fit-out/installation, and building material supply for the hospitality wave.',
      metrics:[['SAR 285.4B','manufacturing FDI stock end-2025','datasaudiManufacturing'],['28%','manufacturing share of 2024 FDI','gastatFDI'],['SAR 91.4B','construction FDI stock 2024 (+14.5%)','datasaudiConstruction'],['2,460,230','construction workforce','datasaudiHome']],
      thesis:['Manufacturing is the largest recipient of FDI stock (28% in 2024) with the highest operating revenue, reflecting large supply scale.','Construction FDI stock rose 14.5% in 2024; 2.46M workers and 273,874 businesses reflect a deep industrial base.','2,163 hotels and 103,997 hospitality businesses drive ongoing demand for uniforms, fit-out, decor, and materials.'],
      opportunities:[
        {title:'Men’s ready-made apparel & uniforms',desc:'Production of shirts, ihram garments, men’s wear, and hospitality uniforms for hotels and caterers under CR code 141011.',codes:['141011']},
        {title:'Residential & modular construction',desc:'Building or renovating residential units, guest houses, and modular accommodations with licensed contractors.',codes:['410010','433061']},
        {title:'Decor, fit-out & material supply',desc:'Interior decor installation, partitions, insulation, and building materials for hotel and restaurant renovations.',codes:['433061','475260']}
      ],
      entryModels:['Supply/manufacturing contract for local operators','Pilot 1 production line or 1 renovation project','JV with a local contractor or brand owner'],
      requirements:['Industrial license from the Ministry of Industry & Mineral Resources plus environmental permits where applicable.','Construction contracts require Saudi Contractors Authority qualification and CR via SBC.','MISA service license where eligible plus labor, safety, and product compliance.'],
      risks:['Construction cycles, project pipeline, and contract payment terms.','Steel/cement/energy prices, global supply chains, and skilled labor availability.','Environmental, construction safety, and product standard compliance.']
    },
    ar:{
      name:'التصنيع والإنشاءات',short:'التصنيع والإنشاءات',
      potential:'متوسط إلى مرتفع — إحلال الواردات وتجهيز الضيافة',
      summary:'الملابس الرجالية الجاهزة، الإنشاءات السكنية، أعمال وتركيب الديكور، وتوريد مواد البناء لموجة الفنادق والإيواء.',
      metrics:[['285.4 مليار ريال','رصيد الاستثمار الأجنبي للتصنيع 2025','datasaudiManufacturing'],['28%','حصة التصنيع من الاستثمار الأجنبي 2024','gastatFDI'],['91.4 مليار ريال','رصيد الاستثمار الأجنبي للإنشاءات 2024','datasaudiConstruction'],['2,460,230','عاملاً في قطاع الإنشاءات','datasaudiHome']],
      thesis:['يُعد التصنيع أكبر مستقطب لرصيد الاستثمار الأجنبي المباشر (28% في 2024) بأعلى إيرادات تشغيلية.','ارتفع رصيد الاستثمار الأجنبي للإنشاءات بنسبة 14.5% في 2024 مع 2.46 مليون عامل و273,874 منشأة.','تحتاج 2,163 منشأة فندقية و103,997 منشأة ضيافة إلى أزياء موحدة وديكورات ومواد تجديد باستمرار.'],
      opportunities:[
        {title:'الملابس الرجالية الجاهزة والأزياء الموحدة',desc:'إنتاج ملابس الإحرام والملابس الرجالية والأزياء الموحدة للفنادق وشركات التموين وفق الرمز 141011.',codes:['141011']},
        {title:'الإنشاءات السكنية والوحدات المعيارية',desc:'بناء وتجديد الوحدات السكنية ودور الضيافة بالشراكة مع مقاولين مرخصين.',codes:['410010','433061']},
        {title:'الديكور والتشطيب وتوريد المواد',desc:'تركيب الديكورات والقواطع والعزل ومواد البناء لتجديد الفنادق والمطاعم والمساكن.',codes:['433061','475260']}
      ],
      entryModels:['عقد توريد أو تصنيع لمشغّلين محليين','خط إنتاج تجريبي واحد أو مشروع تجديد واحد','شركة مشتركة مع مقاول أو مالك علامة محلية'],
      requirements:['الترخيص الصناعي من وزارة الصناعة والثروة المعدنية والتصاريح البيئية عند الاقتضاء.','تتطلب عقود الإنشاءات تصنيف الهيئة السعودية للمقاولين والسجل التجاري عبر SBC.','ترخيص MISA للأنشطة المتاحة والالتزام بلوائح العمل والسلامة وجودة المنتجات.'],
      risks:['دورات الإنشاءات وتوفر المشاريع ومواعيد التحصيل.','أسعار الحديد والإسمنت والطاقة وسلاسل الإمداد والعمالة الماهرة.','الالتزام البيئي وسلامة الإنشاءات ومواصفات المنتجات.']
    }
  }
};

const INVEST_HORIZONS_I18N={
  pendek:{
    en:{tag:'Short-Term · 3–12 Months',short:'Short-Term',status:'Open',title:'Operational & Seasonal Investment',minTicket:'From IDR 150M / USD 10,000',tenor:'3–12 Months',estReturn:'Per-cycle profit sharing (indicative, non-guaranteed)',desc:'Fast operational participation for Umrah departure cycles, Ramadan peak season, and Holy Land ground services.',points:['Financing regular & group Umrah departure batches','Jeddah–Makkah–Madinah transport fleet charter & operations','Seasonal pilgrim handling, supplies, and ziyarah services']},
    ar:{tag:'قصير الأجل · 3–12 شهراً',short:'قصير الأجل',status:'مفتوح',title:'الاستثمار التشغيلي والموسمي',minTicket:'بدءاً من 150 مليون روبية / 10,000 دولار',tenor:'3–12 شهراً',estReturn:'تقاسم أرباح لكل دورة تشغيلية (استرشادي، غير مضمون)',desc:'نموذج مشاركة تشغيلية سريعة لدورات رحلات العمرة وموسم رمضان والخدمات الميدانية في الحرمين.',points:['تمويل دفعات باقات العمرة المنتظمة والمجموعات','تأجير وتشغيل أسطول النقل جدة–مكة–المدينة','خدمات الاستقبال والمستلزمات والزيارات الموسمية']}
  },
  menengah:{
    en:{tag:'Medium-Term · 1–3 Years',short:'Medium-Term',status:'Open',title:'Asset Expansion & Network Partnership',minTicket:'From IDR 500M / USD 35,000',tenor:'1–3 Years',estReturn:'Periodic profit sharing / asset contract (indicative, non-guaranteed)',desc:'Strengthening permanent service capacity in Saudi Arabia and expanding official partner networks in Indonesia.',points:['Strategic Makkah & Madinah hotel room allotment contracts','Acquisition & management of dedicated operational fleet','Regional agency, mosque, and corporate Indonesia–Saudi partnerships']},
    ar:{tag:'متوسط الأجل · 1–3 سنوات',short:'متوسط الأجل',status:'مفتوح',title:'توسيع الأصول وشراكات الشبكة',minTicket:'بدءاً من 500 مليون روبية / 35,000 دولار',tenor:'1–3 سنوات',estReturn:'تقاسم أرباح دوري / عقد أصول (استرشادي، غير مضمون)',desc:'تعزيز قدرات الخدمة الدائمة في السعودية وتوسيع شبكة الوكلاء والشركاء الرسميين في إندونيسيا.',points:['عقود حصص غرف الفنادق الاستراتيجية في مكة والمدينة','توفير وإدارة أسطول مركبات تشغيلية خاصة','شراكات الوكلاء الإقليميين والمساجد والشركات بين إندونيسيا والسعودية']}
  },
  panjang:{
    en:{tag:'Long-Term · 3–5+ Years',short:'Long-Term',status:'Limited',title:'Entity Expansion & Vision 2030 Ecosystem',minTicket:'From USD 100,000+',tenor:'3–5+ Years',estReturn:'Equity participation / Joint Venture (by agreement)',desc:'Establishing permanent Saudi CR entities and cross-border Indonesia–Saudi business collaborations.',points:['Local entity formation & multi-city Saudi sectoral licensing','Hospitality, accommodation, F&B, and pilgrim-support logistics investments','Long-term strategic partnerships aligned with Saudi Vision 2030']},
    ar:{tag:'طويل الأجل · 3–5+ سنوات',short:'طويل الأجل',status:'محدود',title:'تأسيس الكيانات ومنظومة رؤية 2030',minTicket:'بدءاً من 100,000+ دولار',tenor:'3–5+ سنوات',estReturn:'مساهمة رأسمالية / شركة مشتركة (وفق الاتفاق)',desc:'تأسيس كيانات تجارية دائمة بسجل تجاري سعودي وتعاون استثماري عابر للحدود بين إندونيسيا والسعودية.',points:['تأسيس الكيانات المحلية والتراخيص القطاعية في عدة مدن سعودية','استثمارات الضيافة والإيواء والمطاعم والخدمات اللوجستية للحجاج','شراكات استراتيجية طويلة الأجل متوافقة مع رؤية السعودية 2030']}
  }
};

const INVEST_DEALS_I18N={
  deal_ramadhan:{
    en:{title:'Umrah & Ramadan Batch Operations',horizon:'Short-Term',status:'Open',location:'Makkah & Madinah',minCapital:'IDR 150M / USD 10,000',targetCapital:'IDR 1.5 Billion',model:'Seasonal Profit-Sharing (Mudharabah / Musyarakah)',summary:'Working capital support to secure hotel room blocks, catering, and group handling during peak Umrah & Ramadan seasons.',highlights:['Transparent reporting per departure cycle','Recurring demand during peak worship seasons','Managed jointly with Hotel, Packages & Finance PICs']},
    ar:{title:'تشغيل دفعات العمرة ورمضان',horizon:'قصير الأجل',status:'مفتوح',location:'مكة والمدينة',minCapital:'150 مليون روبية / 10,000 دولار',targetCapital:'1.5 مليار روبية',model:'تقاسم أرباح موسمي (مضاربة / مشاركة)',summary:'دعم رأس المال التشغيلي لتأمين غرف الفنادق والتموين وخدمة المجموعات خلال ذروة مواسم العمرة ورمضان.',highlights:['تقارير شفافة لكل دورة رحلات','طلب متكرر خلال مواسم الذروة','بإدارة مشتركة مع أقسام الفنادق والباقات والمالية']}
  },
  deal_armada:{
    en:{title:'VIP & Group Transport Fleet Partnership',horizon:'Medium-Term',status:'Open',location:'Jeddah – Makkah – Madinah',minCapital:'IDR 500M / USD 35,000',targetCapital:'IDR 3 Billion',model:'Fleet Operational Profit-Sharing / Asset Partnership',summary:'Expanding air-conditioned ground transport units (GMC, Hiace, and Coach Buses) for airport, hotel, and ziyarah transfers.',highlights:['Directly integrated with Transport PIC order calendar','Standardized maintenance and measurable utilization','Medium-term contract potential with partner travel agencies']},
    ar:{title:'شراكة أسطول النقل الفاخر والمجموعات',horizon:'متوسط الأجل',status:'مفتوح',location:'جدة – مكة – المدينة',minCapital:'500 مليون روبية / 35,000 دولار',targetCapital:'3 مليارات روبية',model:'تقاسم أرباح تشغيل الأسطول / شراكة أصول',summary:'تعزيز وحدات النقل البري المكيفة (GMC وهايس وحافلات) لخدمات نقل المطار والفنادق والزيارات.',highlights:['مرتبط مباشرة بجدول طلبات قسم النقل','صيانة قياسية ومعدلات تشغيل قابلة للقياس','فرص عقود متوسطة الأجل مع وكالات السفر الشريكة']}
  },
  deal_jv_saudi:{
    en:{title:'Indonesia–Saudi Hospitality & Trade Joint Venture',horizon:'Long-Term',status:'In Curation',location:'Makkah, Madinah & Riyadh',minCapital:'USD 100,000+',targetCapital:'USD 1,000,000',model:'Joint Venture (JV) / Saudi CR Entity',summary:'Strategic collaboration to establish or expand accommodation, pilgrim catering, or Indonesian product distribution within Saudi Vision 2030.',highlights:['Mapped across 38 Saudi CR activity codes','MISA licensing & local partnership structuring support','Phased governance through Ufuq’s 5-stage expansion path']},
    ar:{title:'مشروع مشترك للضيافة والتجارة بين إندونيسيا والسعودية',horizon:'طويل الأجل',status:'قيد الدراسة',location:'مكة والمدينة والرياض',minCapital:'100,000+ دولار',targetCapital:'1,000,000 دولار',model:'شركة مشتركة (JV) / كيان سجل تجاري سعودي',summary:'تعاون استراتيجي لتأسيس وتطوير خدمات الإيواء وتموين الحجاج أو توزيع المنتجات الإندونيسية ضمن رؤية السعودية 2030.',highlights:['مبني على خريطة 38 رمز نشاط سجل تجاري سعودي','دعم تراخيص MISA وهيكلة الشراكة المحلية','حوكمة متدرجة عبر مسار أفق للتوسع من 5 مراحل']}
  }
};

const INVEST_FAQ_I18N={
  invfaq_1:{
    en:{q:'What is the first step if I am interested in investing or partnering?',a:'Select your preferred horizon or project and submit the interest form on the Investor page. Our Investment & Business Expansion PIC will conduct initial screening, schedule a discussion, and share the NDA and project brief before due diligence.'},
    ar:{q:'ما الخطوة الأولى إذا كنت مهتماً بالاستثمار أو الشراكة؟',a:'اختر الأفق الاستثماري أو المشروع المناسب ثم أرسل نموذج الاهتمام في صفحة المستثمرين. سيقوم فريق الاستثمار والتوسع بالتقييم الأولي وجدولة جلسة نقاش ومشاركة اتفاقية عدم الإفصاح وملف المشروع قبل الدراسة النافية للجهالة.'}
  },
  invfaq_2:{
    en:{q:'Do the offered partnership schemes guarantee a fixed return?',a:'No. All materials and simulations on this page are informational and illustrative. Profit-sharing or equity terms depend on actual project performance, agreed legal structure, and joint due diligence.'},
    ar:{q:'هل تضمن نماذج الشراكة المعروضة عائداً ثابتاً؟',a:'لا. جميع المواد والمحاكاة في هذه الصفحة لأغراض معلوماتية واسترشادية فقط. تخضع آليات تقاسم الأرباح أو المساهمة للأداء الفعلي للمشروع والهيكل القانوني المتفق عليه ونتائج الدراسة المشتركة.'}
  },
  invfaq_3:{
    en:{q:'Can Indonesian investors participate legally in Saudi Arabia?',a:'Yes, through structures matched to the business activity — ranging from operational/allotment cooperation and cross-border service contracts to establishing a MISA-licensed entity or Joint Venture with local partners per regulations.'},
    ar:{q:'هل يمكن للمستثمرين من إندونيسيا المشاركة بشكل نظامي في السعودية؟',a:'نعم، عبر هياكل متوافقة مع نوع النشاط — بدءاً من التعاون التشغيلي وحصص الغرف وعقود الخدمات العابرة للحدود وصولاً إلى تأسيس كيان أو شركة مشتركة مرخصة من وزارة الاستثمار (MISA) مع شركاء محليين وفق الأنظمة.'}
  },
  invfaq_4:{
    en:{q:'How do operational reporting and transparency work for partners/investors?',a:'Each operational area at Ufuq Almanasik has a dedicated PIC (Transport, Hotels, Packages, Finance, and Investment) with order logs, invoicing, and periodic reports supervised directly by Super Admin.'},
    ar:{q:'كيف تعمل التقارير التشغيلية والشفافية للشركاء والمستثمرين؟',a:'لكل قطاع تشغيلي في أفق المناسك فريق مختص (النقل والفنادق والباقات والمالية والاستثمار) مع توثيق للطلبات والفواتير وتقارير دورية بإشراف مباشر من المشرف العام.'}
  }
};

function invStatusLabel(st){
  const s=String(st||'');
  if(invLang()==='id')return s;
  const low=s.toLowerCase();
  if(low.includes('buka'))return invL(s,'Open','مفتوح');
  if(low.includes('kurasi'))return invL(s,'In Curation','قيد الدراسة');
  if(low.includes('batas'))return invL(s,'Limited','محدود');
  if(low.includes('penuh'))return invL(s,'Filled','مكتمل');
  if(low.includes('tutup'))return invL(s,'Closed','مغلق');
  if(low.includes('segera'))return invL(s,'Coming Soon','قريباً');
  return s;
}
function invHorizonLabel(h){
  const s=String(h||'');
  if(invLang()==='id')return s;
  if(s==='Semua')return invL('Semua','All','الكل');
  if(s==='Jangka Pendek')return invL(s,'Short-Term','قصير الأجل');
  if(s==='Jangka Menengah')return invL(s,'Medium-Term','متوسط الأجل');
  if(s==='Jangka Panjang')return invL(s,'Long-Term','طويل الأجل');
  return s;
}
function invLocalizeCfg(cfg){
  const L=invLang();
  if(L==='id')return cfg;
  const def=(typeof INVEST_CONFIG_DEFAULT!=='undefined')?INVEST_CONFIG_DEFAULT:{};
  const out=Object.assign({},cfg);
  if(!cfg.eyebrow||cfg.eyebrow===def.eyebrow)out.eyebrow=invL(cfg.eyebrow,'Investment · Partnership · Indonesia–Saudi Expansion','الاستثمار · الشراكة · التوسع الإندونيسي السعودي');
  if(!cfg.heroTitle||cfg.heroTitle===def.heroTitle)out.heroTitle=invL(cfg.heroTitle,'Investment & Business Partnership Opportunities in Hajj, Umrah & Saudi Arabia','فرص الاستثمار والشراكة في منظومة الحج والعمرة والأعمال بالسعودية');
  if(!cfg.heroDesc||cfg.heroDesc===def.heroDesc)out.heroDesc=invL(cfg.heroDesc,'Choose a structured, transparent short-, medium-, or long-term participation scheme guided directly by our Investment & Business Expansion PIC alongside official Indonesia–Saudi partners.','اختر نموذج الشراكة قصير أو متوسط أو طويل الأجل بإشراف مباشر من فريق أفق المناسك للاستثمار والتوسع بالتعاون مع شركائنا الرسميين بين إندونيسيا والمملكة العربية السعودية.');
  if(!cfg.picName||cfg.picName===def.picName||cfg.picName===INVEST_PIC.name)out.picName=INVEST_PIC_I18N[L].name;
  if(!cfg.picRole||cfg.picRole===def.picRole||cfg.picRole===INVEST_PIC.role)out.picRole=INVEST_PIC_I18N[L].role;
  if(!cfg.picScope||cfg.picScope===def.picScope||cfg.picScope===INVEST_PIC.scope)out.picScope=INVEST_PIC_I18N[L].scope;
  if(!cfg.disclaimer||cfg.disclaimer===def.disclaimer)out.disclaimer=invL(cfg.disclaimer,'Market figures are cited from official linked publications. Simulations are illustrative and do not constitute a promise or guarantee of returns. All partnerships and licensing follow legal/tax due diligence and written agreements.','تستند أرقام السوق إلى المنشورات الرسمية المرتبطة. المحاكاة استرشادية فقط وليست وعداً أو ضماناً للعوائد. تخضع كافة الشراكات والتراخيص للفحص القانوني والضريبي والاتفاقيات المكتوبة.');
  return out;
}
function invLocalizeSector(s){
  const L=invLang();
  if(L==='id'||!INVEST_SECTORS_I18N[s.id]||!INVEST_SECTORS_I18N[s.id][L])return s;
  return Object.assign({},s,INVEST_SECTORS_I18N[s.id][L]);
}

function invSourceLink(key){const s=INVEST_SOURCES[key];if(!s)return '';const ag=invPick(INVEST_SOURCES_I18N,key,'agency',s.agency);return `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(ag)}</a>`;}
function invSourceList(keys){const seen=new Set();return (keys||[]).filter(k=>INVEST_SOURCES[k]&&!seen.has(k)&&seen.add(k)).map(k=>{const s=INVEST_SOURCES[k];const ag=invPick(INVEST_SOURCES_I18N,k,'agency',s.agency);const ti=invPick(INVEST_SOURCES_I18N,k,'title',s.title);return `<div class="invest-source"><b>${esc(ag)}</b><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(ti)}</a></div>`;}).join('');}
function invMetric(m){return `<div class="invest-stat"><b>${esc(m[0])}</b><span>${esc(m[1])}</span>${invSourceLink(m[2])}</div>`;}
function invIcon(id){const map={hospitality:'hotel',transport:'bus',logistics:'grid',retail:'star',manufacturing:'mosque'};return ICONS[map[id]]||ICONS.grid;}
function invSectorCard(raw){
  const s=invLocalizeSector(raw);
  return `<article class="invest-sector-card">
    <div class="invest-sector-top"><div><span class="potensi">${esc(s.potential)}</span><h3>${esc(s.name)}</h3></div><div class="invest-sector-icon">${invIcon(s.id)}</div></div>
    <p>${esc(s.summary)}</p>
    <div class="invest-codes">${s.codes.slice(0,7).map(c=>`<span class="invest-code-pill">${esc(c[0])}</span>`).join('')}${s.codes.length>7?`<span class="invest-code-pill">+${s.codes.length-7}</span>`:''}</div>
    <div class="invest-sector-meta"><span>${esc(invL(s.codes.length+' kode CR',s.codes.length+' CR codes',s.codes.length+' رمز سجل تجاري'))}</span><span>${esc(invL('data resmi 2024–2026','official data 2024–2026','بيانات رسمية 2024–2026'))}</span></div>
    <a class="btn btn-primary btn-sm" href="#/investor?sector=${encodeURIComponent(s.id)}">${esc(invL('Buka halaman investor '+s.short,'Open '+s.short+' investor page','افتح صفحة مستثمر '+s.short))}</a>
  </article>`;
}
function invTiersHtml(){
  const L=invLang();
  const outLbl=invL('Output: ','Output: ','المخرجات: ');
  return `<div class="invest-stage-list">${INVEST_TIERS.map(t=>{
    const tr=(L!=='id'&&INVEST_TIERS_I18N[t.n]&&INVEST_TIERS_I18N[t.n][L])||t;
    return `<div class="invest-stage"><div class="num">${t.n}</div><div><b>${esc(tr.name)}</b><small>${esc(tr.time)} · ${esc(tr.pic)}</small><p>${esc(tr.desc)}</p><div class="out">${esc(outLbl)}${esc(tr.out)}</div></div></div>`;
  }).join('')}</div>`;
}
function getInvestCfg(){
  const def=(typeof INVEST_CONFIG_DEFAULT!=='undefined')?INVEST_CONFIG_DEFAULT:{
    eyebrow:'Investasi · Kemitraan · Ekspansi',
    heroTitle:'Peluang Investasi & Kerja Sama Ekosistem Haji, Umroh, dan Bisnis Arab Saudi',
    heroDesc:'Pilih skema partisipasi jangka pendek, menengah, atau panjang yang terstruktur, transparan, dan dikawal langsung oleh PIC Investasi & Ekspansi Usaha.',
    picName:INVEST_PIC.name,picRole:INVEST_PIC.role,picScope:INVEST_PIC.scope,
    picWhatsapp:'',picEmail:'',brochureUrl:'',meetingUrl:'',
    disclaimer:'Angka pasar bersumber dari publikasi resmi. Simulasi bersifat ilustratif dan bukan jaminan imbal hasil.',
    showSimulator:true,showCrMap:true
  };
  return Object.assign({},def,(typeof CMS!=='undefined'&&CMS&&CMS.investConfig)?CMS.investConfig:{});
}
function getInvestHorizons(){
  if(typeof CMS!=='undefined'&&CMS&&Array.isArray(CMS.investHorizons)&&CMS.investHorizons.length)return CMS.investHorizons;
  return (typeof INVEST_HORIZONS_DEFAULT!=='undefined')?INVEST_HORIZONS_DEFAULT:[];
}
function getInvestDeals(){
  if(typeof CMS!=='undefined'&&CMS&&Array.isArray(CMS.investDeals))return CMS.investDeals;
  return (typeof INVEST_DEALS_DEFAULT!=='undefined')?INVEST_DEALS_DEFAULT:[];
}
function getInvestFaqs(){
  if(typeof CMS!=='undefined'&&CMS&&Array.isArray(CMS.investFaq))return CMS.investFaq;
  return (typeof INVEST_FAQ_DEFAULT!=='undefined')?INVEST_FAQ_DEFAULT:[];
}
function safeUrl(u){
  const s=String(u||'').trim();
  return /^https?:\/\//i.test(s)?s:'';
}
function invPicHtml(){
  const L=invLang();
  const site=(typeof CMS!=='undefined'&&CMS&&CMS.site)?CMS.site:{};
  const cfg=invLocalizeCfg(getInvestCfg());
  const wa=String(cfg.picWhatsapp||site.whatsapp||'').replace(/\D/g,'');
  const email=cfg.picEmail||site.email||'';
  const meet=safeUrl(cfg.meetingUrl);
  const broc=safeUrl(cfg.brochureUrl);
  const tiers=(L!=='id'&&INVEST_PIC_I18N[L])?INVEST_PIC_I18N[L].tiers:INVEST_PIC.tiers;
  const noteHtml=invL(
    'Semua permintaan investor otomatis masuk ke antrean bidang <b>Investasi &amp; Ekspansi Usaha</b>. Pengaturan teks, proyek, dan tautan Pitch Deck dapat diubah kapan saja lewat <a href="#/kelola">Kelola Konten</a>.',
    'All investor inquiries are routed automatically to the <b>Investment &amp; Business Expansion</b> queue. Page copy, projects, and Pitch Deck links can be updated anytime via <a href="#/kelola">Manage Content</a>.',
    'تُحال جميع طلبات المستثمرين تلقائياً إلى قسم <b>الاستثمار وتوسيع الأعمال</b>. يمكن تعديل النصوص والمشاريع ورابط العرض الاستثماري في أي وقت عبر <a href="#/kelola">إدارة المحتوى</a>.'
  );
  return `<div class="invest-pic"><span class="invest-eyebrow">${esc(invL('PIC khusus · ekspansi berjenjang','Dedicated PIC · phased expansion','فريق متخصص · توسع متدرج'))}</span><h3>${esc(cfg.picName||INVEST_PIC.name)}</h3><p>${esc(cfg.picScope||INVEST_PIC.scope)}</p><div class="who"><div class="avatar">${esc(INVEST_PIC.initials)}</div><div><b>${esc(cfg.picRole||INVEST_PIC.role)}</b><small>${esc(invL('Kontak awal: ','Initial contact: ','التواصل الأولي: '))}${email?`<a href="mailto:${esc(email)}">${esc(email)}</a>`:esc(invL('email situs','site email','بريد الموقع'))}</small></div></div><div class="auth-actions" style="margin:8px 0 10px">${wa?`<a class="btn btn-primary btn-sm" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">${esc(invL('WhatsApp PIC Investasi','WhatsApp Investment PIC','واتساب فريق الاستثمار'))}</a>`:''}${meet?`<a class="btn btn-ghost btn-sm" href="${esc(meet)}" target="_blank" rel="noopener">${esc(invL('Jadwalkan Diskusi','Schedule Discussion','حجز موعد نقاش'))}</a>`:''}${broc?`<a class="btn btn-ghost btn-sm" href="${esc(broc)}" target="_blank" rel="noopener">${esc(invL('Unduh Pitch Deck','Download Pitch Deck','تحميل العرض الاستثماري'))}</a>`:''}<a class="btn btn-ghost btn-sm" href="#/masuk">${esc(invL('Login PIC','PIC Sign In','دخول الفريق'))}</a></div><div class="invest-pic-tier">${tiers.map(t=>`<div><span>${t.n}</span><div><b>${esc(t.name)}</b> — ${esc(t.desc)}</div></div>`).join('')}</div><p class="auth-note" style="margin-top:8px">${noteHtml}</p></div>`;
}
function invStatusCls(st){
  const s=String(st||'').toLowerCase();
  if(s.includes('buka'))return 'open';
  if(s.includes('batas')||s.includes('kurasi'))return 'limited';
  return 'closed';
}

/* ================= BAHAN PROPOSAL & CLUE 5 PILAR BISNIS ARAB SAUDI (2026–2027) ================= */
const SAUDI_DECK_META={
  title:'Saudi Arabia Business Opportunity — 5 Pilar Ekosistem 2026–2027',
  period:'1 Musim Operasional (April 2026 – Maret 2027 · 12 Bulan)',
  fxSarIdr:4350,
  investorSharePct:60,
  totalModalSar:'SAR 7.100.000',
  totalModalIdr:'Rp 30.885.000.000',
  totalGrossSar:'SAR 457.535.450',
  totalGrossIdr:'Rp 1.990.279.205.500',
  totalNetSar:'SAR 12.183.849',
  totalNetIdr:'Rp 52.999.742.635',
  totalShareSar:'SAR 7.310.309',
  totalShareIdr:'Rp 31.799.845.581'
};
const SAUDI_DECK_PILLARS=[
  {
    id:'money_exchange',
    no:1,
    name:'Penukaran Uang (Money Exchange)',
    short:'Penukaran Uang',
    sector:'retail',
    horizon:'Jangka Pendek',
    segment:'Jamaah Umroh & Haji, Travel, Pekerja Migran Indonesia (PMI)',
    clue:'Perputaran transaksi ritel & korporat tinggi sepanjang 11 bulan aktif musim jemaah dan remitansi PMI.',
    modalSar:'SAR 1.000.000',modalIdr:'Rp 4.350.000.000',
    grossSar:'SAR 309.000.000',grossIdr:'Rp 1.344.150.000.000',
    netSar:'SAR 1.200.690',netIdr:'Rp 5.223.000.000',
    shareSar:'SAR 720.414',shareIdr:'Rp 3.133.800.000',
    highlights:[
      'Target volume transaksi bulanan SAR 26 jt – SAR 45 jt (total SAR 309 jt semusim).',
      'Asumsi margin Rp 20/transaksi (~0,005 SAR) dengan pendapatan kotor komisi SAR 1.420.690.',
      'Biaya operasional terukur SAR 20.000/bulan (tim 3 staf, transportasi, kantor & supervisi).'
    ]
  },
  {
    id:'visa_provider',
    no:2,
    name:'Provider Visa Umroh',
    short:'Provider Visa',
    sector:'hospitality',
    horizon:'Jangka Pendek',
    segment:'Jamaah Umroh & Biro Travel Indonesia',
    clue:'Kebutuhan wajib setiap jemaah umroh dengan skalabilitas volume B2B biro travel sepanjang musim.',
    modalSar:'SAR 1.000.000',modalIdr:'Rp 4.350.000.000',
    grossSar:'SAR 39.400.920 (USD 10.082.000)',grossIdr:'Rp 171.394.000.000',
    netSar:'SAR 1.721.609 (USD 440.529)',netIdr:'Rp 7.489.000.000',
    shareSar:'SAR 1.032.966',shareIdr:'Rp 4.493.400.000',
    highlights:[
      'Proyeksi 71.000 visa umroh semusim (2.000–10.000 visa/bulan, Jun 2026 – Mar 2027).',
      'Harga rata-rata USD 142/visa dengan margin indikatif USD 7/visa (pendapatan kotor USD 497.000).',
      'Biaya operasional ramping USD 4.706/bulan (6 staf operasional, kantor & supervisi).'
    ]
  },
  {
    id:'hotel_lease',
    no:3,
    name:'Sewa & Pengelolaan Hotel Jemaah',
    short:'Sewa Hotel',
    sector:'hospitality',
    horizon:'Jangka Menengah',
    segment:'Jamaah Umroh & Haji, Biro Travel',
    clue:'Aset kamar berkapasitas besar di pusat arus jemaah dengan proyeksi okupansi tinggi pada musim puncak.',
    modalSar:'SAR 2.000.000',modalIdr:'Rp 8.700.000.000',
    grossSar:'SAR 25.789.170',grossIdr:'Rp 112.182.889.500',
    netSar:'SAR 3.541.993',netIdr:'Rp 15.407.669.115',
    shareSar:'SAR 2.125.196',shareIdr:'Rp 9.244.601.469',
    highlights:[
      'Kapasitas 1.700 kasur (620.500 bed-nights/tahun) dengan proyeksi keterisian rata-rata 81% (376.040 bed-nights).',
      'Tarif indikatif SAR 40–100/kasur/hari (rata-rata SAR 61) + kontribusi F&B 10% (SAR 2,34 jt).',
      'Skema sewa hotel 3 termin @ SAR 2.000.000 (total SAR 6 jt) termasuk komponen pajak 15% & operasional 40%.'
    ]
  },
  {
    id:'restaurant_kitchen',
    no:4,
    name:'Restoran & Dapur Katering Jemaah',
    short:'Restoran & Dapur',
    sector:'retail',
    horizon:'Jangka Pendek',
    segment:'Jamaah Umroh & Haji, Travel, Mukimin & PMI',
    clue:'Modal awal paling terjangkau (mulai SAR 500 rb) dengan permintaan makan harian berulang dari jemaah & mukimin.',
    modalSar:'SAR 500.000',modalIdr:'Rp 2.175.000.000',
    grossSar:'SAR 6.345.360',grossIdr:'Rp 27.602.316.000',
    netSar:'SAR 1.144.557',netIdr:'Rp 4.978.823.520',
    shareSar:'SAR 686.734',shareIdr:'Rp 2.987.294.112',
    highlights:[
      'Target 75.760 pembeli jamaah umroh + 11.000 mukimin sepanjang musim.',
      'Rata-rata belanja restoran SAR 50/orang (SAR 4,338 jt) & paket full board dapur SAR 36 (SAR 2,007 jt).',
      'Sewa dapur & restoran SAR 500.000/musim dengan struktur biaya produksi 40% dan pajak 15%.'
    ]
  },
  {
    id:'flight_seat',
    no:5,
    name:'Booking Seat Pesawat (Block Seat Charter)',
    short:'Booking Seat Pesawat',
    sector:'transport',
    horizon:'Jangka Menengah',
    segment:'Jamaah Umroh & Biro Travel',
    clue:'Alokasi 20.000+ kursi penerbangan musim puncak untuk mengamankan pasokan seat biro travel Indonesia.',
    modalSar:'SAR 2.600.000',modalIdr:'Rp 11.310.000.000',
    grossSar:'SAR 77.000.000*',grossIdr:'Rp 334.950.000.000',
    netSar:'SAR 4.575.000*',netIdr:'Rp 19.901.250.000',
    shareSar:'SAR 2.745.000*',shareIdr:'Rp 11.940.750.000',
    highlights:[
      'Target distribusi 20.000 seat (1.440–3.600 seat/bulan, Jul 2026 – Mar 2027).',
      'Skema deposit awal + pelunasan bertahap dengan selisih margin indikatif 250/seat.',
      'Sinergi langsung dengan jaringan travel mitra & paket keberangkatan grup.'
    ]
  }
];

const SAUDI_PILLARS_I18N={
  money_exchange:{
    en:{name:'Money Exchange',horizon:'Short-Term',segment:'Umrah & Hajj Pilgrims, Travel Agencies, Indonesian Workers (PMI)',clue:'High retail & corporate transaction turnover throughout 11 active months of pilgrim seasons and PMI remittances.'},
    ar:{name:'الصرافة وتبديل العملات',horizon:'قصير الأجل',segment:'المعتمرون والحجاج ومكاتب السفر والجالية الإندونيسية',clue:'دوران مرتفع للمعاملات الفردية والشركاتية على مدار 11 شهراً نشطاً من مواسم الحجاج وحوالات الجالية.'}
  },
  visa_provider:{
    en:{name:'Umrah Visa Provider',horizon:'Short-Term',segment:'Umrah Pilgrims & Indonesian Travel Agencies',clue:'A mandatory requirement for every Umrah pilgrim with scalable B2B travel-agency volume throughout the season.'},
    ar:{name:'مزوّد تأشيرات العمرة',horizon:'قصير الأجل',segment:'المعتمرون ومكاتب السفر الإندونيسية',clue:'حاجة أساسية لكل معتمر مع قابلية توسع بحجم عمل مكاتب السفر طوال الموسم.'}
  },
  hotel_lease:{
    en:{name:'Pilgrim Hotel Leasing & Management',horizon:'Medium-Term',segment:'Umrah & Hajj Pilgrims, Travel Agencies',clue:'Large-capacity room assets at the heart of pilgrim flows with strong projected occupancy during peak seasons.'},
    ar:{name:'استئجار وإدارة فنادق الحجاج',horizon:'متوسط الأجل',segment:'المعتمرون والحجاج ومكاتب السفر',clue:'أصول غرف بسعة كبيرة في قلب حركة الحجاج مع إشغال مرتفع متوقع خلال مواسم الذروة.'}
  },
  restaurant_kitchen:{
    en:{name:'Pilgrim Restaurant & Catering Kitchen',horizon:'Short-Term',segment:'Umrah & Hajj Pilgrims, Travel Agencies, Residents & PMI',clue:'Accessible entry capital (from SAR 500K) backed by recurring daily meal demand from pilgrims and residents.'},
    ar:{name:'مطعم ومطبخ تموين الحجاج',horizon:'قصير الأجل',segment:'المعتمرون والحجاج ومكاتب السفر والمقيمون والجالية',clue:'رأس مال دخول ميسّر (بدءاً من 500 ألف ريال) مدعوم بطلب يومي متكرر على الوجبات من الحجاج والمقيمين.'}
  },
  flight_seat:{
    en:{name:'Flight Seat Booking (Block Seat Charter)',horizon:'Medium-Term',segment:'Umrah Pilgrims & Travel Agencies',clue:'Peak-season flight seat allocation (20,000+ seats) securing group seat supply for Indonesian travel agencies.'},
    ar:{name:'حجز مقاعد الطيران (الحجز المجمّع)',horizon:'متوسط الأجل',segment:'المعتمرون ومكاتب السفر',clue:'تخصيص مقاعد طيران لموسم الذروة (أكثر من 20,000 مقعد) لتأمين احتياجات مكاتب السفر الإندونيسية.'}
  }
};

/* Halaman publik hanya menampilkan teaser/clue — angka finansial internal PDF tidak pernah dirender di sini. */
function invPublicClueBandHtml(){
  const L=invLang();
  return `<section class="inv-clue-band" id="investClue">
    <div class="inv-clue-head">
      <span class="inv-clue-badge">${esc(invL('Brief Eksklusif 2026–2027 · Akses Terbatas','Exclusive Brief 2026–2027 · Limited Access','ملف حصري 2026–2027 · وصول محدود'))}</span>
      <h2>${esc(invL('5 Pilar Peluang Bisnis Arab Saudi dengan Pasar Captive Jemaah & PMI','5 Pillars of Saudi Business Opportunities with Captive Pilgrim & Diaspora Demand','5 ركائز لفرص الأعمال في السعودية بسوق مباشر للمعتمرين والجالية'))}</h2>
      <p>${esc(invL('Ufuq Almanasik telah menyusun kajian model bisnis 1 musim (April 2026 – Maret 2027) pada 5 sektor kebutuhan utama ekosistem Haji, Umroh, dan Pekerja Migran Indonesia di Arab Saudi. Rincian proyeksi keuangan lengkap tersedia khusus bagi calon investor yang mengajukan permintaan resmi melalui PIC Investasi.','Ufuq Almanasik has prepared a 1-season business model study (April 2026 – March 2027) across 5 core sectors of the Hajj, Umrah, and Indonesian diaspora ecosystem in Saudi Arabia. Detailed financial projections are available exclusively to prospective investors via our Investment PIC.','أعدّت أفق المناسك دراسة نموذج أعمال لموسم واحد (أبريل 2026 – مارس 2027) في 5 قطاعات رئيسية ضمن منظومة الحج والعمرة والجالية الإندونيسية في السعودية. تتوفر تفاصيل التوقعات المالية الكاملة حصرياً للمستثمرين المهتمين عبر فريق الاستثمار.'))}</p>
    </div>
    <div class="inv-clue-kpis">
      <div class="inv-clue-kpi"><b>${esc(invL('5 Pilar','5 Pillars','5 ركائز'))}</b><span>${esc(invL('Ekosistem saling terhubung (Penukaran Uang, Visa, Hotel, F&B, Seat Pesawat)','Interconnected ecosystem (Money Exchange, Visa, Hotels, F&B, Flight Seats)','منظومة مترابطة (الصرافة، التأشيرات، الفنادق، المطاعم، مقاعد الطيران)'))}</span></div>
      <div class="inv-clue-kpi"><b>${esc(invL('Hingga 60%','Up to 60%','حتى 60%'))}</b><span>${esc(invL('Indikasi porsi bagi hasil investor per musim (sesuai skema & uji tuntas)','Indicative investor profit-share per season (subject to scheme & due diligence)','نسبة استرشادية لتقاسم الأرباح للمستثمر في الموسم (وفق النموذج والفحص)'))}</span></div>
      <div class="inv-clue-kpi"><b>${esc(invL('Mulai SAR 500 Rb','From SAR 500K','بدءاً من 500 ألف ريال'))}</b><span>${esc(invL('Opsi masuk per pilar bisnis atau kolaborasi konsorsium multi-pilar','Entry available per single pillar or multi-pillar consortium collaboration','إمكانية الدخول في ركيزة واحدة أو تحالف متعدد الركائز'))}</span></div>
    </div>
    <div class="inv-clue-grid">
      ${SAUDI_DECK_PILLARS.map(p=>{
        const tr=(L!=='id'&&SAUDI_PILLARS_I18N[p.id]&&SAUDI_PILLARS_I18N[p.id][L])||{};
        const pName=tr.name||p.name, pHor=tr.horizon||p.horizon, pSeg=tr.segment||p.segment, pClue=tr.clue||p.clue;
        const href='#/investor?sector='+encodeURIComponent(p.sector)+'&horizon='+encodeURIComponent(p.horizon)+'&deal='+encodeURIComponent(p.name);
        return `<article class="inv-clue-card">
          <div>
            <div class="inv-clue-num">${esc(invL('Pilar 0'+p.no,'Pillar 0'+p.no,'الركيزة 0'+p.no))} · ${esc(pHor)}</div>
            <h3>${esc(pName)}</h3>
            <div class="inv-clue-seg">${esc(invL('Segmen: ','Segment: ','الشريحة: '))}${esc(pSeg)}</div>
            <p>${esc(pClue)}</p>
          </div>
          <div>
            <div class="inv-clue-lock"><span>🔒 ${esc(invL('Proyeksi arus kas & laba-rugi 12 bulan tersedia via PIC Investasi','12-month cash flow & P&L projections available via Investment PIC','توقعات التدفقات النقدية والأرباح لـ 12 شهراً متاحة عبر فريق الاستثمار'))}</span></div>
            <a class="btn btn-primary btn-sm btn-block" data-inv-apply="1" data-sector="${esc(p.sector)}" data-horizon="${esc(p.horizon)}" data-deal="${esc(p.name)}" href="${href}">${esc(invL('Ajukan Minat Investor','Submit Investor Interest','تقديم اهتمام مستثمر'))}</a>
          </div>
        </article>`;
      }).join('')}
    </div>
    <div class="inv-clue-cta">
      <div><b>${esc(invL('Tertarik mempelajari angka proyeksi, kebutuhan modal, dan skema bagi hasil tiap pilar?','Interested in reviewing detailed projections, capital needs, and profit-share schemes per pillar?','هل ترغب في الاطلاع على التوقعات التفصيلية ورأس المال ونموذج تقاسم الأرباح لكل ركيزة؟'))}</b><span>${esc(invL('Ajukan permintaan proposal resmi — PIC Investasi & Ekspansi Usaha akan mengirimkan dokumen pitching lengkap setelah verifikasi singkat.','Submit an official proposal request — our Investment & Business Expansion PIC will send the full pitch deck after brief verification.','قدّم طلب مقترح رسمي — وسيرسل فريق الاستثمار وتوسيع الأعمال ملف العرض الكامل بعد التحقق السريع.'))}</span></div>
      <a class="btn btn-primary" data-inv-apply="1" data-sector="hospitality" data-horizon="Jangka Menengah" data-deal="Proposal 5 Pilar Peluang Bisnis Arab Saudi 2026–2027" href="#/investor?sector=hospitality&horizon=Jangka%20Menengah&deal=${encodeURIComponent('Proposal 5 Pilar Peluang Bisnis Arab Saudi 2026–2027')}">${esc(invL('Ajukan Minat Investor','Submit Investor Interest','تقديم اهتمام مستثمر'))}</a>
    </div>
  </section>`;
}

/* ================= PROPOSAL SIAP KIRIM (PITCH KIT) — 3 BAHASA ID / EN / AR (khusus super_admin & PIC investment) ================= */
const PITCH_LANGS={id:{dir:'ltr',locale:'id-ID',label:'Bahasa Indonesia'},en:{dir:'ltr',locale:'en-GB',label:'English'},ar:{dir:'rtl',locale:'ar',label:'العربية (RTL)'}};
const PITCH_PERIOD={id:'1 Musim Operasional (April 2026 – Maret 2027 · 12 Bulan)',en:'1 Operating Season (April 2026 – March 2027 · 12 Months)',ar:'موسم تشغيلي واحد (أبريل 2026 – مارس 2027 · 12 شهراً)'};
const PITCH_HORIZON={id:{'Jangka Pendek':'Jangka Pendek','Jangka Menengah':'Jangka Menengah','Jangka Panjang':'Jangka Panjang'},en:{'Jangka Pendek':'Short-Term','Jangka Menengah':'Medium-Term','Jangka Panjang':'Long-Term'},ar:{'Jangka Pendek':'قصير الأجل','Jangka Menengah':'متوسط الأجل','Jangka Panjang':'طويل الأجل'}};

const PITCH_PILLARS_I18N={
  money_exchange:{
    en:{name:'Money Exchange',short:'Money Exchange',segment:'Umrah & Hajj Pilgrims, Travel Agencies, Indonesian Migrant Workers (PMI)',clue:'High retail & corporate transaction turnover throughout the 11 active months of pilgrim season and PMI remittances.',highlights:['Monthly transaction volume target of SAR 26M – SAR 45M (SAR 309M per season).','Margin assumption of IDR 20 per transaction (~0.005 SAR) with gross commission income of SAR 1,420,690.','Lean operating costs of SAR 20,000/month (3 staff, transport, office & supervision).']},
    ar:{name:'الصرافة وتبديل العملات',short:'الصرافة',segment:'المعتمرون والحجاج ومكاتب السفر والجالية الإندونيسية',clue:'دوران مرتفع للمعاملات الفردية والشركاتية على مدار 11 شهراً من موسم الحجاج وحوالات الجالية.',highlights:['هدف حجم المعاملات الشهري من 26 إلى 45 مليون ريال (309 ملايين ريال للموسم).','افتراض هامش 20 روبية للمعاملة (نحو 0.005 ريال) بإيراد عمولات إجمالي 1,420,690 ريال.','تكاليف تشغيل منضبطة 20,000 ريال شهرياً (3 موظفين ونقل ومكتب وإشراف).']}
  },
  visa_provider:{
    en:{name:'Umrah Visa Provider',short:'Visa Provider',segment:'Umrah Pilgrims & Indonesian Travel Agencies',clue:'A mandatory need for every Umrah pilgrim with scalable B2B travel-agency volume throughout the season.',highlights:['Projection of 71,000 Umrah visas per season (2,000–10,000 visas/month, Jun 2026 – Mar 2027).','Average price of USD 142/visa with indicative margin of USD 7/visa (gross revenue USD 497,000).','Lean operating costs of USD 4,706/month (6 operations staff, office & supervision).']},
    ar:{name:'مزوّد تأشيرات العمرة',short:'مزوّد التأشيرات',segment:'المعتمرون ومكاتب السفر الإندونيسية',clue:'حاجة إلزامية لكل معتمر مع قابلية توسع بحجم عمل مكاتب السفر طوال الموسم.',highlights:['توقع 71,000 تأشيرة عمرة في الموسم (2,000–10,000 تأشيرة شهرياً، يونيو 2026 – مارس 2027).','متوسط السعر 142 دولاراً للتأشيرة بهامش استرشادي 7 دولارات (إيراد إجمالي 497,000 دولار).','تكاليف تشغيل مرنة 4,706 دولارات شهرياً (6 موظفين تشغيل ومكتب وإشراف).']}
  },
  hotel_lease:{
    en:{name:'Pilgrim Hotel Leasing & Management',short:'Hotel Leasing',segment:'Umrah & Hajj Pilgrims, Travel Agencies',clue:'Large-capacity room assets at the heart of pilgrim flows with high projected occupancy in peak season.',highlights:['Capacity of 1,700 beds (620,500 bed-nights/year) with 81% average projected occupancy (376,040 bed-nights).','Indicative rate of SAR 40–100/bed/day (average SAR 61) plus 10% F&B contribution (SAR 2.34M).','Hotel lease in 3 instalments of SAR 2,000,000 (total SAR 6M) including 15% tax and 40% operating components.']},
    ar:{name:'استئجار وإدارة فنادق الحجاج',short:'استئجار الفنادق',segment:'المعتمرون والحجاج ومكاتب السفر',clue:'أصول غرف بسعة كبيرة في قلب حركة الحجاج مع إشغال مرتفع متوقع في ذروة الموسم.',highlights:['سعة 1,700 سرير (620,500 ليلة-سرير سنوياً) بإشغال متوسط متوقع 81% (376,040 ليلة-سرير).','سعر استرشادي 40–100 ريال للسرير يومياً (متوسط 61 ريالاً) مع مساهمة المأكولات 10% (2.34 مليون ريال).','إيجار الفندق على 3 دفعات بواقع 2,000,000 ريال (إجمالي 6 ملايين ريال) شاملة ضريبة 15% وتشغيل 40%.']}
  },
  restaurant_kitchen:{
    en:{name:'Pilgrim Restaurant & Catering Kitchen',short:'Restaurant & Kitchen',segment:'Umrah & Hajj Pilgrims, Travel Agencies, Residents & PMI',clue:'The most affordable entry capital (from SAR 500K) with recurring daily meal demand from pilgrims and residents.',highlights:['Target of 75,760 Umrah pilgrim buyers plus 11,000 residents across the season.','Average restaurant spend of SAR 50/person (SAR 4.338M) and full-board kitchen package at SAR 36 (SAR 2.007M).','Kitchen & restaurant lease of SAR 500,000/season with 40% production cost and 15% tax structure.']},
    ar:{name:'مطعم ومطبخ تموين الحجاج',short:'المطعم والمطبخ',segment:'المعتمرون والحجاج ومكاتب السفر والمقيمون والجالية',clue:'أقل رأس مال دخول (بدءاً من 500 ألف ريال) مع طلب يومي متكرر على الوجبات من الحجاج والمقيمين.',highlights:['هدف 75,760 مشترياً من المعتمرين و11,000 مقيم على مدار الموسم.','متوسط إنفاق المطعم 50 ريالاً للشخص (4.338 مليون ريال) وباقة الإعاشة الكاملة 36 ريالاً (2.007 مليون ريال).','إيجار المطبخ والمطعم 500,000 ريال للموسم بهيكل تكلفة إنتاج 40% وضريبة 15%.']}
  },
  flight_seat:{
    en:{name:'Flight Seat Booking (Block Seat Charter)',short:'Flight Seat Booking',segment:'Umrah Pilgrims & Travel Agencies',clue:'Allocation of 20,000+ peak-season flight seats to secure seat supply for Indonesian travel agencies.',highlights:['Distribution target of 20,000 seats (1,440–3,600 seats/month, Jul 2026 – Mar 2027).','Initial deposit with staged settlement and an indicative margin spread of 250/seat.','Direct synergy with partner travel networks and group departure packages.']},
    ar:{name:'حجز مقاعد الطيران (الحجز المجمّع)',short:'حجز مقاعد الطيران',segment:'المعتمرون ومكاتب السفر',clue:'تخصيص أكثر من 20,000 مقعد طيران في ذروة الموسم لتأمين مقاعد مكاتب السفر الإندونيسية.',highlights:['هدف توزيع 20,000 مقعد (1,440–3,600 مقعد شهرياً، يوليو 2026 – مارس 2027).','دفعة مقدمة مع سداد مرحلي وفارق هامش استرشادي 250 للمقعد.','تكامل مباشر مع شبكة مكاتب السفر الشريكة وباقات سفر المجموعات.']}
  }
};

const PITCH_UI={
  id:{
    greetDefault:'Yth. Bapak/Ibu Calon Investor & Mitra Strategis,',
    greet:(n,c)=>'Yth. Bapak/Ibu '+n+(c?' ('+c+')':'')+',',
    introAll:(pic,per)=>'Perkenalkan, kami dari *Ufuq Almanasik ('+pic+')* menyampaikan ringkasan proposal peluang kerja sama & investasi ekosistem bisnis di Arab Saudi untuk periode *'+per+'*.',
    introOne:(pic,nm,per)=>'Perkenalkan, kami dari *Ufuq Almanasik ('+pic+')* menyampaikan ringkasan proposal peluang investasi khusus untuk pilar *'+nm+'* di Arab Saudi periode *'+per+'*.',
    pillarsHead:'RINGKASAN 5 PILAR PELUANG BISNIS ARAB SAUDI:',segment:'Segmen',capital:'Kebutuhan Modal',net:'Proyeksi Laba Bersih/Musim',share:'Proyeksi Bagi Hasil Investor (60%)',
    totalHead:'TOTAL GABUNGAN 5 PILAR (1 MUSIM):',totalCapital:'Total Kebutuhan Modal',totalGross:'Proyeksi Pendapatan Kotor',totalNet:'Proyeksi Laba Bersih',totalShare:'Proyeksi Bagi Hasil Investor (60%)',
    modelHead:'MODEL PARTISIPASI:',modelBody:'Investor dapat memilih masuk pada *1 pilar spesifik* (mulai SAR 500.000 / ~Rp 2,175 M) maupun kolaborasi *lintas pilar / konsorsium* dengan tahapan transparan: Screening & NDA → Due Diligence → Struktur Akad/Legalitas → Operasional & Pelaporan Berkala.',
    profileHead:'PROFIL PELUANG:',pillarLbl:'Pilar Usaha',target:'Target Segmen Pasar',grossSeason:'Proyeksi Pendapatan Kotor Semusim',netSeason:'Proyeksi Laba Bersih Semusim',pointsHead:'POIN UTAMA & ASUMSI OPERASIONAL:',nextHead:'TAHAPAN LANJUTAN:',
    next:['Penjadwalan paparan detail arus kas 12 bulan & penandatanganan NDA.','Uji tuntas legalitas, struktur kemitraan, dan kesepakatan akad tertulis.','Eksekusi operasional & pelaporan kinerja berkala.'],
    noteHead:'Catatan Tambahan:',disclaimerLbl:'Disclaimer:',disclaimer:'Angka proyeksi di atas merupakan estimasi model bisnis untuk bahan diskusi awal, bukan penawaran efek ataupun jaminan imbal hasil tetap. Nilai akhir mengikuti hasil uji tuntas dan kesepakatan tertulis.',regards:'Hormat kami,',
    titleAll:'Proposal Peluang Investasi — 5 Pilar Bisnis Arab Saudi (2026–2027)',titleOne:n=>'Proposal Peluang Investasi — '+n,confidential:'CONFIDENTIAL PITCH',periodLbl:'Periode',
    preparedFor:n=>'Disiapkan Khusus Untuk: <b>'+n+'</b>',preparedDefault:'Dokumen Ringkasan Eksekutif Calon Investor & Mitra Strategis',
    heroP:'Materi ini merangkum proyeksi indikatif ekosistem layanan jemaah Haji, Umroh, Travel, dan PMI di Arab Saudi dengan skema bagi hasil investor indikatif 60%.',specialNote:'Catatan Khusus:',
    secSummary:'Ringkasan Proyeksi Keuangan Semusim (Asumsi Kurs Rp 4.350 / SAR)',cols:['Pilar Bisnis','Segmen Pasar','Kebutuhan Modal','Proyeksi Laba Bersih','Bagi Hasil Investor (60%)'],totalRow:'TOTAL 5 PILAR (1 MUSIM)',
    secDetail:'Rincian Asumsi & Keunggulan Operasional',grossLbl:'Pendapatan Kotor Semusim',segLbl:'Segmen',secFlow:'Alur Kemitraan Berjenjang (5 Tahap)',
    flow:['<b>Discovery &amp; NDA:</b> Presentasi rinci arus kas 12 bulan, validasi kode CR, dan penandatanganan NDA.','<b>Kemitraan &amp; Perizinan:</b> Penetapan struktur usaha, akad tertulis, serta kelengkapan legalitas/MISA.','<b>Pilot Komersial:</b> Eksekusi awal terukur bersama PIC bidang teknis &amp; PIC Finance.','<b>Skala &amp; Tata Kelola:</b> Operasional penuh dengan laporan kinerja berkala.','<b>Ekspansi Multi-Musim:</b> Replikasi lintas musim dan perluasan lini layanan di Arab Saudi.'],
    noteBox:'<b>Disclaimer Penting:</b> Dokumen ini merupakan bahan presentasi dan estimasi proyeksi untuk diskusi awal, bukan penawaran efek kepada publik maupun jaminan imbal hasil tetap. Seluruh angka, struktur bagi hasil, dan ketentuan hukum/pajak akan dikonfirmasi melalui proses due diligence dan perjanjian tertulis para pihak.',
    contact:'Kontak PIC',printed:'Dicetak',printBtn:'Cetak / Simpan sebagai PDF',emailSubject:t=>t+' — Ufuq Almanasik'
  },
  en:{
    greetDefault:'Dear Prospective Investor & Strategic Partner,',
    greet:(n,c)=>'Dear '+n+(c?' ('+c+')':'')+',',
    introAll:(pic,per)=>'We are writing on behalf of *Ufuq Almanasik ('+pic+')* to share a summary of our partnership and investment proposal across the Saudi Arabia business ecosystem for the period *'+per+'*.',
    introOne:(pic,nm,per)=>'We are writing on behalf of *Ufuq Almanasik ('+pic+')* to share a summary of our investment proposal for the *'+nm+'* pillar in Saudi Arabia for the period *'+per+'*.',
    pillarsHead:'SUMMARY OF THE 5 SAUDI BUSINESS PILLARS:',segment:'Segment',capital:'Capital Required',net:'Projected Net Profit/Season',share:'Projected Investor Profit Share (60%)',
    totalHead:'COMBINED TOTAL OF 5 PILLARS (1 SEASON):',totalCapital:'Total Capital Required',totalGross:'Projected Gross Revenue',totalNet:'Projected Net Profit',totalShare:'Projected Investor Profit Share (60%)',
    modelHead:'PARTICIPATION MODEL:',modelBody:'Investors may enter through *one specific pillar* (from SAR 500,000 / ~IDR 2.175B) or through a *cross-pillar / consortium* collaboration with transparent stages: Screening & NDA → Due Diligence → Agreement/Legal Structuring → Operations & Periodic Reporting.',
    profileHead:'OPPORTUNITY PROFILE:',pillarLbl:'Business Pillar',target:'Target Market Segment',grossSeason:'Projected Gross Revenue per Season',netSeason:'Projected Net Profit per Season',pointsHead:'KEY POINTS & OPERATING ASSUMPTIONS:',nextHead:'NEXT STEPS:',
    next:['Schedule a detailed 12-month cash flow presentation and sign the NDA.','Legal due diligence, partnership structuring, and written agreement.','Operational execution and periodic performance reporting.'],
    noteHead:'Additional Note:',disclaimerLbl:'Disclaimer:',disclaimer:'The projections above are business-model estimates for initial discussion only, not a securities offering or a guaranteed fixed return. Final values follow due diligence and written agreements.',regards:'Kind regards,',
    titleAll:'Investment Opportunity Proposal — 5 Saudi Arabia Business Pillars (2026–2027)',titleOne:n=>'Investment Opportunity Proposal — '+n,confidential:'CONFIDENTIAL PITCH',periodLbl:'Period',
    preparedFor:n=>'Prepared exclusively for: <b>'+n+'</b>',preparedDefault:'Executive Summary for Prospective Investors & Strategic Partners',
    heroP:'This material summarizes indicative projections for the Hajj, Umrah, Travel, and PMI service ecosystem in Saudi Arabia with an indicative 60% investor profit-share scheme.',specialNote:'Special Note:',
    secSummary:'Seasonal Financial Projection Summary (Assumed rate IDR 4,350 / SAR)',cols:['Business Pillar','Market Segment','Capital Required','Projected Net Profit','Investor Profit Share (60%)'],totalRow:'TOTAL 5 PILLARS (1 SEASON)',
    secDetail:'Assumptions & Operating Strengths',grossLbl:'Gross Revenue per Season',segLbl:'Segment',secFlow:'Phased Partnership Path (5 Stages)',
    flow:['<b>Discovery &amp; NDA:</b> Detailed 12-month cash flow presentation, CR code validation, and NDA signing.','<b>Partnership &amp; Licensing:</b> Business structure, written agreement, and legal/MISA completeness.','<b>Commercial Pilot:</b> Measured initial execution with technical division PICs &amp; Finance PIC.','<b>Scale &amp; Governance:</b> Full operations with periodic performance reports.','<b>Multi-Season Expansion:</b> Replication across seasons and new service lines in Saudi Arabia.'],
    noteBox:'<b>Important Disclaimer:</b> This document is presentation material with projection estimates for initial discussion only. It is not a public securities offering or a guarantee of fixed returns. All figures, profit-share structures, and legal/tax terms will be confirmed through due diligence and written agreements between the parties.',
    contact:'PIC Contact',printed:'Printed',printBtn:'Print / Save as PDF',emailSubject:t=>t+' — Ufuq Almanasik'
  },
  ar:{
    greetDefault:'السادة المستثمرون والشركاء الاستراتيجيون المحتملون المحترمون،',
    greet:(n,c)=>'السيد/السيدة '+n+(c?' ('+c+')':'')+' المحترم/ة،',
    introAll:(pic,per)=>'نتشرف بمشاركتكم من *أفق المناسك ('+pic+')* ملخص مقترح فرص الشراكة والاستثمار في منظومة الأعمال بالمملكة العربية السعودية للفترة *'+per+'*.',
    introOne:(pic,nm,per)=>'نتشرف بمشاركتكم من *أفق المناسك ('+pic+')* ملخص مقترح الاستثمار الخاص بركيزة *'+nm+'* في المملكة العربية السعودية للفترة *'+per+'*.',
    pillarsHead:'ملخص ركائز الأعمال الخمس في السعودية:',segment:'الشريحة',capital:'رأس المال المطلوب',net:'صافي الربح المتوقع للموسم',share:'حصة المستثمر المتوقعة من الأرباح (60%)',
    totalHead:'الإجمالي المجمّع للركائز الخمس (موسم واحد):',totalCapital:'إجمالي رأس المال المطلوب',totalGross:'الإيرادات الإجمالية المتوقعة',totalNet:'صافي الربح المتوقع',totalShare:'حصة المستثمر المتوقعة من الأرباح (60%)',
    modelHead:'نموذج المشاركة:',modelBody:'يمكن للمستثمر الدخول في *ركيزة واحدة محددة* (بدءاً من 500,000 ريال / نحو 2.175 مليار روبية) أو عبر *تعاون متعدد الركائز / تحالف* وفق مراحل شفافة: الفرز واتفاقية عدم الإفصاح ← الفحص النافي للجهالة ← هيكلة العقد والجوانب القانونية ← التشغيل والتقارير الدورية.',
    profileHead:'ملف الفرصة:',pillarLbl:'ركيزة العمل',target:'شريحة السوق المستهدفة',grossSeason:'الإيرادات الإجمالية المتوقعة للموسم',netSeason:'صافي الربح المتوقع للموسم',pointsHead:'النقاط الرئيسية والافتراضات التشغيلية:',nextHead:'الخطوات التالية:',
    next:['جدولة عرض تفصيلي للتدفقات النقدية لـ 12 شهراً وتوقيع اتفاقية عدم الإفصاح.','الفحص القانوني وهيكلة الشراكة والاتفاق المكتوب.','التنفيذ التشغيلي والتقارير الدورية للأداء.'],
    noteHead:'ملاحظة إضافية:',disclaimerLbl:'إخلاء مسؤولية:',disclaimer:'الأرقام أعلاه تقديرات لنموذج العمل لأغراض النقاش الأولي فقط، وليست طرحاً مالياً ولا ضماناً لعائد ثابت. تخضع القيم النهائية لنتائج الفحص النافي للجهالة والاتفاقيات المكتوبة.',regards:'مع خالص التحية،',
    titleAll:'مقترح فرص الاستثمار — ركائز الأعمال الخمس في السعودية (2026–2027)',titleOne:n=>'مقترح فرصة استثمارية — '+n,confidential:'عرض سري',periodLbl:'الفترة',
    preparedFor:n=>'أُعدّ خصيصاً لـ: <b>'+n+'</b>',preparedDefault:'ملخص تنفيذي للمستثمرين والشركاء الاستراتيجيين المحتملين',
    heroP:'تلخّص هذه المادة التوقعات الاسترشادية لمنظومة خدمات الحج والعمرة والسفر والجالية في السعودية بحصة مستثمر استرشادية 60% من الأرباح.',specialNote:'ملاحظة خاصة:',
    secSummary:'ملخص التوقعات المالية للموسم (بافتراض سعر صرف 4,350 روبية للريال)',cols:['ركيزة العمل','شريحة السوق','رأس المال المطلوب','صافي الربح المتوقع','حصة المستثمر (60%)'],totalRow:'إجمالي الركائز الخمس (موسم واحد)',
    secDetail:'الافتراضات ومزايا التشغيل',grossLbl:'الإيرادات الإجمالية للموسم',segLbl:'الشريحة',secFlow:'مسار الشراكة المتدرج (5 مراحل)',
    flow:['<b>الاستكشاف واتفاقية عدم الإفصاح:</b> عرض تفصيلي للتدفقات النقدية لـ 12 شهراً والتحقق من رموز السجل التجاري وتوقيع الاتفاقية.','<b>الشراكة والتراخيص:</b> تحديد هيكل العمل والعقد المكتوب واستكمال المتطلبات القانونية وترخيص الاستثمار.','<b>التشغيل التجريبي التجاري:</b> تنفيذ أولي مدروس مع الأقسام الفنية والقسم المالي.','<b>التوسع والحوكمة:</b> تشغيل كامل مع تقارير أداء دورية.','<b>التوسع متعدد المواسم:</b> التكرار عبر المواسم وتوسيع خطوط الخدمة في السعودية.'],
    noteBox:'<b>إخلاء مسؤولية مهم:</b> هذه الوثيقة مادة عرض وتقديرات توقعات للنقاش الأولي فقط، وليست طرحاً مالياً للعموم ولا ضماناً لعوائد ثابتة. تُؤكَّد جميع الأرقام وهياكل تقاسم الأرباح والأحكام القانونية والضريبية عبر الفحص النافي للجهالة والاتفاقات المكتوبة بين الأطراف.',
    contact:'التواصل مع الفريق',printed:'تاريخ الطباعة',printBtn:'طباعة / حفظ بصيغة PDF',emailSubject:t=>t+' — أفق المناسك'
  }
};

let pitchState={scope:'all',lang:'id',investorName:'',company:'',investorPhone:'',investorEmail:'',currency:'both',note:'',internalNote:'',sourceOrderId:''};
function pitchT(){return PITCH_UI[pitchState.lang]||PITCH_UI.id;}
function pitchPillar(p){const L=pitchState.lang;const tr=(L!=='id'&&PITCH_PILLARS_I18N[p.id]&&PITCH_PILLARS_I18N[p.id][L])||{};return Object.assign({},p,tr);}
function pitchMoney(s){
  const L=pitchState.lang;
  if(L==='id')return String(s);
  return String(s).replace(/Rp\s?/g,'IDR ').replace(/(\d)\.(?=\d{3}(?!\d))/g,'$1,');
}
function pitchPair(sar,idr){
  const c=pitchState.currency||'both', a=pitchMoney(sar), b=pitchMoney(idr);
  return c==='idr'?b:(c==='sar'?a:b+' ('+a+')');
}
function pitchPairHtml(idr,sar){
  const c=pitchState.currency||'both', a=esc(pitchMoney(sar)), b=esc(pitchMoney(idr));
  return c==='idr'?'<bdi>'+b+'</bdi>':(c==='sar'?'<bdi>'+a+'</bdi>':'<bdi>'+b+'</bdi> (<bdi>'+a+'</bdi>)');
}
function pitchPicLabel(){
  const cfg=getInvestCfg(), L=pitchState.lang;
  return L==='id'?(cfg.picName||INVEST_PIC.name):INVEST_PIC_I18N[L].name;
}
function pitchContact(){
  const cfg=getInvestCfg();
  const site=(typeof CMS!=='undefined'&&CMS&&CMS.site)?CMS.site:{};
  return {email:cfg.picEmail||site.email||'ufuqalmanasik@gmail.com',wa:cfg.picWhatsapp||site.whatsapp||''};
}
/* Teks eksternal: JANGAN pernah menyertakan pitchState.internalNote atau catatan audit internal PIC. */
function buildPitchText(){
  const T=pitchT(), u=typeof authUser==='function'?authUser():null;
  const pic=pitchPicLabel(), ct=pitchContact(), per=PITCH_PERIOD[pitchState.lang];
  const greeting=pitchState.investorName?T.greet(pitchState.investorName,pitchState.company):T.greetDefault;
  let body='';
  if(pitchState.scope==='all'){
    const rows=SAUDI_DECK_PILLARS.map(p=>{
      const q=pitchPillar(p);
      return q.no+'. *'+q.name+'*\n   • '+T.segment+': '+q.segment+'\n   • '+T.capital+': '+pitchPair(p.modalSar,p.modalIdr)+'\n   • '+T.net+': '+pitchPair(p.netSar,p.netIdr)+'\n   • '+T.share+': '+pitchPair(p.shareSar,p.shareIdr);
    }).join('\n\n');
    const M=SAUDI_DECK_META;
    body=greeting+'\n\n'+T.introAll(pic,per)+'\n\n*'+T.pillarsHead+'*\n\n'+rows+'\n\n*'+T.totalHead+'*\n• '+T.totalCapital+': '+pitchPair(M.totalModalSar,M.totalModalIdr)+'\n• '+T.totalGross+': '+pitchPair(M.totalGrossSar,M.totalGrossIdr)+'\n• '+T.totalNet+': '+pitchPair(M.totalNetSar,M.totalNetIdr)+'\n• '+T.totalShare+': '+pitchPair(M.totalShareSar,M.totalShareIdr)+'\n\n*'+T.modelHead+'*\n'+T.modelBody;
  }else{
    const p0=SAUDI_DECK_PILLARS.find(x=>x.id===pitchState.scope)||SAUDI_DECK_PILLARS[0];
    const p=pitchPillar(p0);
    const hz=(PITCH_HORIZON[pitchState.lang]||{})[p0.horizon]||p0.horizon;
    body=greeting+'\n\n'+T.introOne(pic,p.name,per)+'\n\n*'+T.profileHead+'*\n• '+T.pillarLbl+': '+p.name+' ('+hz+')\n• '+T.target+': '+p.segment+'\n• '+T.capital+': '+pitchPair(p0.modalSar,p0.modalIdr)+'\n• '+T.grossSeason+': '+pitchPair(p0.grossSar,p0.grossIdr)+'\n• '+T.netSeason+': '+pitchPair(p0.netSar,p0.netIdr)+'\n• '+T.share+': '+pitchPair(p0.shareSar,p0.shareIdr)+'\n\n*'+T.pointsHead+'*\n'+p.highlights.map(h=>'• '+h).join('\n')+'\n\n*'+T.nextHead+'*\n'+T.next.map((x,i)=>(i+1)+'. '+x).join('\n');
  }
  if(pitchState.note)body+='\n\n*'+T.noteHead+'*\n'+pitchState.note;
  body+='\n\n*'+T.disclaimerLbl+'* '+T.disclaimer+'\n\n'+T.regards+'\n'+(u&&u.name?u.name+' — ':'')+pic+'\nUfuq Almanasik · https://ufuqalmanasik.id/investasi.html'+(ct.wa?'\nWhatsApp: '+ct.wa:'')+(ct.email?'\nEmail: '+ct.email:'');
  return body;
}
function pitchSelectedText(){
  const ta=document.getElementById('pitchPreview');
  return (ta&&ta.value)?ta.value:buildPitchText();
}
function buildPrintableProposalHtml(){
  const T=pitchT(), L=pitchState.lang, dir=PITCH_LANGS[L].dir, rtl=dir==='rtl';
  const u=typeof authUser==='function'?authUser():null;
  const pic=pitchPicLabel(), ct=pitchContact(), per=PITCH_PERIOD[L];
  const items=pitchState.scope==='all'?SAUDI_DECK_PILLARS:SAUDI_DECK_PILLARS.filter(p=>p.id===pitchState.scope);
  const fp=(sar,idr)=>{
    const c=pitchState.currency||'both', a=esc(pitchMoney(sar)), b=esc(pitchMoney(idr));
    return c==='idr'?'<bdi>'+b+'</bdi>':(c==='sar'?'<bdi>'+a+'</bdi>':'<bdi>'+b+'</bdi><br><small style="color:#64748b"><bdi>'+a+'</bdi></small>');
  };
  const first=pitchPillar(items[0]);
  const titleText=pitchState.scope==='all'?T.titleAll:T.titleOne(first.name);
  const who=(pitchState.investorName?pitchState.investorName+(pitchState.company?' — '+pitchState.company:''):'');
  const toText=who?T.preparedFor(esc(who)):T.preparedDefault;
  const M=SAUDI_DECK_META;
  const totalRow=pitchState.scope==='all'?'<tr style="background:#eef8f2;font-weight:700"><td colspan="2">'+esc(T.totalRow)+'</td><td>'+fp(M.totalModalSar,M.totalModalIdr)+'</td><td>'+fp(M.totalNetSar,M.totalNetIdr)+'</td><td>'+fp(M.totalShareSar,M.totalShareIdr)+'</td></tr>':'';
  const rows=items.map(p0=>{const p=pitchPillar(p0);const hz=(PITCH_HORIZON[L]||{})[p0.horizon]||p0.horizon;return '<tr><td><b>'+esc(p.name)+'</b><br><small>'+esc(hz)+'</small></td><td>'+esc(p.segment)+'</td><td>'+fp(p0.modalSar,p0.modalIdr)+'</td><td>'+fp(p0.netSar,p0.netIdr)+'</td><td><b>'+fp(p0.shareSar,p0.shareIdr)+'</b></td></tr>';}).join('');
  const details=items.map(p0=>{const p=pitchPillar(p0);return '<div class="pillar-box"><h4>'+p0.no+'. '+esc(p.name)+'</h4><div style="font-size:11.5px;color:#475569">'+esc(T.segLbl)+': '+esc(p.segment)+' · '+esc(T.grossLbl)+': '+pitchPairHtml(p0.grossIdr,p0.grossSar)+'</div><ul>'+p.highlights.map(h=>'<li>'+esc(h)+'</li>').join('')+'</ul></div>';}).join('');
  const css='@page{size:A4;margin:16mm}body{font-family:'+(rtl?"'Amiri','Geeza Pro','Segoe UI',Tahoma,sans-serif":"-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif")+';color:#0f172a;line-height:1.55;font-size:12.5px;margin:0}'
   +'.hdr{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #136942;padding-bottom:12px;margin-bottom:16px}.hdr-brand{display:flex;align-items:center;gap:12px}.hdr-brand img{width:46px;height:50px;object-fit:contain}.hdr h1{margin:0;font-size:18px;color:#136942}.hdr small{color:#64748b;display:block}'
   +'.hero{background:#f4faf7;border:1px solid #cce5d8;border-radius:12px;padding:14px 16px;margin-bottom:16px}.hero h2{margin:0 0 6px;font-size:16px}.hero p{margin:0;color:#334155}'
   +'table{width:100%;border-collapse:collapse;margin:12px 0 16px;font-size:11.5px}th,td{border:1px solid #cbd5e1;padding:8px 9px;text-align:start;vertical-align:top}th{background:#136942;color:#fff}'
   +'.sec-title{font-size:14px;color:#136942;margin:16px 0 8px;border-inline-start:4px solid #d99a1e;padding-inline-start:8px}.pillar-box{border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;margin-bottom:10px;page-break-inside:avoid}.pillar-box h4{margin:0 0 4px;font-size:13px}.pillar-box ul{margin:6px 0 0;padding-inline-start:18px}'
   +'.note{background:#fefce8;border:1px solid #fde047;border-radius:10px;padding:10px 12px;font-size:11px;color:#713f12;margin-top:14px}.foot{margin-top:16px;padding-top:10px;border-top:1px solid #cbd5e1;display:flex;justify-content:space-between;font-size:11px;color:#475569}.no-print{margin-bottom:12px;text-align:end}@media print{.no-print{display:none}}';
  /* Catatan: pitchState.internalNote & catatan audit PIC sengaja TIDAK disertakan di dokumen eksternal ini. */
  return '<!doctype html><html lang="'+L+'" dir="'+dir+'"><head><meta charset="utf-8"><title>'+esc(titleText)+' — Ufuq Almanasik</title><link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap" rel="stylesheet"><style>'+css+'</style></head><body>'
   +'<div class="no-print"><button onclick="window.print()" style="background:#136942;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-weight:700;cursor:pointer">'+esc(T.printBtn)+'</button></div>'
   +'<div class="hdr"><div class="hdr-brand"><img src="/assets/logo.png" alt="Logo"><div><h1>UFUQ ALMANASIK</h1><small>شركة أفق المناسك للخدمات التجارية</small></div></div><div style="text-align:end;font-size:11px;color:#475569"><b>'+esc(T.confidential)+'</b><br>'+esc(T.periodLbl)+': '+esc(per)+'</div></div>'
   +'<div class="hero"><h2>'+esc(titleText)+'</h2><p>'+toText+'. '+esc(T.heroP)+'</p>'+(pitchState.note?'<p style="margin-top:8px"><b>'+esc(T.specialNote)+'</b> '+esc(pitchState.note)+'</p>':'')+'</div>'
   +'<h3 class="sec-title">'+esc(T.secSummary)+'</h3><table><thead><tr>'+T.cols.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+rows+totalRow+'</tbody></table>'
   +'<h3 class="sec-title">'+esc(T.secDetail)+'</h3>'+details
   +'<h3 class="sec-title">'+esc(T.secFlow)+'</h3><ol style="margin:0;padding-inline-start:18px">'+T.flow.map(x=>'<li>'+x+'</li>').join('')+'</ol>'
   +'<div class="note">'+T.noteBox+'</div>'
   +'<div class="foot"><div><b>'+esc(T.contact)+':</b> '+esc(u&&u.name?u.name+' — ':'')+esc(pic)+'<br>Email: '+esc(ct.email)+(ct.wa?' · WhatsApp: '+esc(ct.wa):'')+'</div><div style="text-align:end">https://ufuqalmanasik.id/investasi.html<br>'+esc(T.printed)+': '+new Date().toLocaleDateString(PITCH_LANGS[L].locale)+'</div></div>'
   +'</body></html>';
}
function openPrintableProposalPdf(){
  const htmlDoc=buildPrintableProposalHtml();
  const w=window.open('','_blank','width=960,height=780');
  if(!w){toast('Izinkan pop-up browser untuk mencetak Proposal PDF.');return false;}
  w.document.open();w.document.write(htmlDoc);w.document.close();
  setTimeout(()=>{try{w.focus();w.print();}catch(e){}},400);
  return true;
}

/* ---- Pipeline lead investor → proposal ---- */
function pitchPillarForOrder(o){
  const t=(String(o.note||'')+' '+String(o.pkg||'')+' '+String(o.service||'')).toLowerCase();
  if(/penukaran|money exchange|الصرافة/.test(t))return 'money_exchange';
  if(/provider visa|visa umroh|visa provider/.test(t))return 'visa_provider';
  if(/sewa.*hotel|pengelolaan hotel|hotel jemaah|hotel lease/.test(t))return 'hotel_lease';
  if(/restoran|dapur|katering|kitchen/.test(t))return 'restaurant_kitchen';
  if(/seat|pesawat|block seat/.test(t))return 'flight_seat';
  return 'all';
}
function startPitchForOrder(id){
  const u=authUser();
  if(!u||(u.role!=='super_admin'&&u.division!=='investment')){toast('Akses khusus Super Admin & PIC Investasi.');return;}
  const o=orders.find(x=>x.id===id); if(!o)return;
  pitchState=Object.assign({},pitchState,{
    scope:pitchPillarForOrder(o),investorName:String(o.name||''),company:String(o.company||''),
    investorPhone:String(o.phone||''),investorEmail:String(o.email||''),sourceOrderId:o.id,internalNote:'',note:''
  });
  atab='invest_pitch';
  $$('.admin-tabs button').forEach(x=>x.classList.toggle('active',x.dataset.atab==='invest_pitch'));
  renderAdmin();
  window.scrollTo({top:0,behavior:'smooth'});
  toast('Proposal disiapkan untuk '+(o.name||o.id)+'.');
}
function advanceLeadAfterPitch(){
  if(!pitchState.sourceOrderId||typeof setLeadStage!=='function')return;
  const o=orders.find(x=>x.id===pitchState.sourceOrderId); if(!o)return;
  const cur=typeof leadStageOf==='function'?leadStageOf(o):'baru';
  if(cur==='baru'||cur==='dihubungi'){
    setLeadStage(o,'pitch_terkirim','Proposal ('+pitchState.lang.toUpperCase()+') disiapkan/dikirim ke investor.');
    toast('Tahap prospek otomatis: Pitch Dikirim');
  }
}

function refreshPitchPreview(){
  const ta=document.getElementById('pitchPreview'); if(!ta)return;
  ta.value=buildPitchText();
  const d=PITCH_LANGS[pitchState.lang].dir;
  ta.dir=d;ta.style.textAlign=d==='rtl'?'right':'left';
}
function renderInvestPitchKit(){
  const u=authUser();
  if(!u||(u.role!=='super_admin'&&u.division!=='investment')){
    toast('Akses khusus Super Admin & PIC Investasi.');
    return;
  }
  const wrap=$('#orderList'); if(!wrap)return;
  const scopeOpts='<option value="all"'+(pitchState.scope==='all'?' selected':'')+'>Paket Lengkap — Seluruh 5 Pilar Bisnis Arab Saudi (SAR 7,1 Jt / Rp 30,88 M)</option>'+SAUDI_DECK_PILLARS.map(p=>'<option value="'+p.id+'"'+(pitchState.scope===p.id?' selected':'')+'>Pilar 0'+p.no+' — '+esc(p.name)+' ('+esc(p.modalSar)+' / '+esc(p.modalIdr)+')</option>').join('');
  const langOpts=Object.keys(PITCH_LANGS).map(k=>'<option value="'+k+'"'+(pitchState.lang===k?' selected':'')+'>'+esc(PITCH_LANGS[k].label)+'</option>').join('');
  const src=pitchState.sourceOrderId?orders.find(x=>x.id===pitchState.sourceOrderId):null;
  const srcBanner=src?'<div class="inv-prefill-banner"><b>Lead terhubung:</b> '+esc(src.id)+' · '+esc(src.name||'')+(src.company?' · '+esc(src.company):'')+'<div class="inv-prefill-pills"><span class="inv-prefill-pill">Tahap: '+esc(typeof leadStageLabel==='function'?leadStageLabel(src):'Baru')+'</span>'+(src.capital?'<span class="inv-prefill-pill">Modal: '+esc(src.capital)+'</span>':'')+(src.country?'<span class="inv-prefill-pill">'+esc(src.country)+'</span>':'')+'</div></div>':'';
  wrap.innerHTML='<div class="pitch-kit-card">'
  +'<div class="pitch-kit-head"><div><span class="inv-horizon-tag">Khusus PIC Investasi &amp; Super Admin</span>'
  +'<h3>Kit Proposal Siap Kirim — Saudi Arabia Business Opportunity (2026–2027)</h3>'
  +'<p>Pilih bahasa proposal (ID / EN / AR + RTL), cakupan pilar, lalu kirim lewat WhatsApp, Email, atau cetak PDF eksekutif. Catatan audit &amp; catatan internal PIC <b>tidak pernah</b> ikut terkirim ke investor.</p></div></div>'
  +srcBanner
  +'<div class="pitch-summary-strip"><div><span>Total Modal 5 Pilar</span><b>'+esc(SAUDI_DECK_META.totalModalSar)+'</b><small>'+esc(SAUDI_DECK_META.totalModalIdr)+'</small></div><div><span>Proyeksi Laba Bersih</span><b>'+esc(SAUDI_DECK_META.totalNetSar)+'</b><small>'+esc(SAUDI_DECK_META.totalNetIdr)+'</small></div><div><span>Porsi Investor (60%)</span><b>'+esc(SAUDI_DECK_META.totalShareSar)+'</b><small>'+esc(SAUDI_DECK_META.totalShareIdr)+'</small></div><div><span>Periode Model</span><b>1 Musim</b><small>Apr 2026 – Mar 2027</small></div></div>'
  +'<div class="pitch-audit-note"><b>Catatan Audit Internal PIC (tidak ikut terkirim ke investor &amp; tidak tercetak di PDF):</b> Sebelum finalisasi due diligence, pastikan bersama tim Finance: (1) pada deck sumber, Laba Bersih Restoran &amp; Dapur tercantum SAR 1.847.783 di halaman rincian (hal. 6) sedangkan tabel Summary (hal. 8) SAR 1.144.557 — proposal memakai angka konservatif Summary; (2) pada slide Booking Seat Pesawat (hal. 7) label satuan tertulis MYR namun dikonversi setara kurs 4.350 di tabel Summary SAR (hal. 8).</div>'
  +'<div class="form-grid" style="margin-top:12px">'
  +'<div class="field"><label for="pitchLang">Bahasa Proposal *</label><select id="pitchLang">'+langOpts+'</select></div>'
  +'<div class="field cms-wide"><label for="pitchScope">Pilih Cakupan Proposal *</label><select id="pitchScope">'+scopeOpts+'</select></div>'
  +'<div class="field"><label for="pitchInvName">Nama Calon Investor</label><input id="pitchInvName" value="'+esc(pitchState.investorName)+'" placeholder="Mis. Bapak Ahmad"></div>'
  +'<div class="field"><label for="pitchInvCompany">Perusahaan / Instansi</label><input id="pitchInvCompany" value="'+esc(pitchState.company)+'" placeholder="Mis. PT Maju Bersama"></div>'
  +'<div class="field"><label for="pitchCurr">Format Mata Uang</label><select id="pitchCurr"><option value="both"'+(pitchState.currency==='both'?' selected':'')+'>IDR + SAR (Lengkap)</option><option value="idr"'+(pitchState.currency==='idr'?' selected':'')+'>Rupiah (IDR) saja</option><option value="sar"'+(pitchState.currency==='sar'?' selected':'')+'>Riyal (SAR) saja</option></select></div>'
  +'<div class="field"><label for="pitchInvPhone">No. WhatsApp Investor (opsional)</label><input id="pitchInvPhone" value="'+esc(pitchState.investorPhone)+'" placeholder="62812... (untuk kirim WA langsung)"></div>'
  +'<div class="field"><label for="pitchInvEmail">Email Investor (opsional)</label><input id="pitchInvEmail" type="email" value="'+esc(pitchState.investorEmail)+'" placeholder="investor@perusahaan.com"></div>'
  +'<div class="field cms-wide"><label for="pitchNote">Catatan Tambahan / Ajakan Jadwal Pertemuan (ikut terkirim)</label><input id="pitchNote" value="'+esc(pitchState.note)+'" placeholder="Mis. Kami siap presentasi via Zoom / pertemuan langsung pekan depan."></div>'
  +'<div class="field cms-wide"><label for="pitchInternal">🔒 Catatan Internal PIC (tidak pernah terkirim / tercetak)</label><textarea id="pitchInternal" rows="2" placeholder="Catatan negosiasi, preferensi investor, tindak lanjut internal…">'+esc(pitchState.internalNote)+'</textarea></div>'
  +'</div>'
  +'<div class="field" style="margin-top:10px"><label for="pitchPreview">Pratinjau Proposal Siap Kirim (bisa diedit langsung sebelum disalin/dikirim)</label><textarea id="pitchPreview" rows="13" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:1.5"></textarea></div>'
  +'<div class="pitch-actions"><button type="button" class="btn btn-primary btn-sm" id="pitchCopyBtn">Salin Teks Pitching</button><button type="button" class="btn btn-primary btn-sm" id="pitchWaBtn" style="background:#16a34a;border-color:#16a34a">Kirim via WhatsApp</button><button type="button" class="btn btn-ghost btn-sm" id="pitchEmailBtn">Buka Draft Email</button><button type="button" class="btn btn-ghost btn-sm" id="pitchPdfBtn">Cetak / Simpan Proposal PDF</button>'+(src?'<button type="button" class="btn btn-ghost btn-sm" id="pitchSaveInternalBtn">Simpan Catatan Internal ke Lead</button>':'')+'</div>'
  +'</div>';
  refreshPitchPreview();
}
(function bindPitchKit(){
  const fieldMap={pitchLang:'lang',pitchScope:'scope',pitchInvName:'investorName',pitchInvCompany:'company',pitchCurr:'currency',pitchInvPhone:'investorPhone',pitchInvEmail:'investorEmail',pitchNote:'note',pitchInternal:'internalNote'};
  function pitchAllowed(){const u=typeof authUser==='function'?authUser():null;return !!u&&(u.role==='super_admin'||u.division==='investment');}
  function onField(e){
    const k=fieldMap[e.target&&e.target.id]; if(!k)return;
    if(!pitchAllowed())return;
    pitchState[k]=e.target.value;
    if(k!=='internalNote')refreshPitchPreview();
  }
  document.addEventListener('input',onField);
  document.addEventListener('change',onField);
  document.addEventListener('click',e=>{
    const b=e.target.closest('#pitchCopyBtn,#pitchWaBtn,#pitchEmailBtn,#pitchPdfBtn,#pitchSaveInternalBtn,[data-make-proposal]');
    if(!b)return;
    if(!pitchAllowed()){toast('Akses khusus Super Admin & PIC Investasi.');return;}
    if(b.matches('[data-make-proposal]')){startPitchForOrder(b.dataset.makeProposal);return;}
    const text=pitchSelectedText();
    if(b.id==='pitchCopyBtn'){
      if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>toast('Teks pitching disalin.')).catch(()=>toast('Gagal menyalin teks.'));
      else toast('Browser tidak mendukung salin otomatis.');
      return;
    }
    if(b.id==='pitchWaBtn'){
      const num=String(pitchState.investorPhone||'').replace(/\D/g,'');
      window.open('https://wa.me/'+num+'?text='+encodeURIComponent(text),'_blank','noopener');
      advanceLeadAfterPitch();return;
    }
    if(b.id==='pitchEmailBtn'){
      const T=pitchT();
      const title=pitchState.scope==='all'?T.titleAll:T.titleOne(pitchPillar(SAUDI_DECK_PILLARS.find(x=>x.id===pitchState.scope)||SAUDI_DECK_PILLARS[0]).name);
      location.href='mailto:'+encodeURIComponent(pitchState.investorEmail||'')+'?subject='+encodeURIComponent(T.emailSubject(title))+'&body='+encodeURIComponent(text);
      advanceLeadAfterPitch();return;
    }
    if(b.id==='pitchPdfBtn'){
      if(openPrintableProposalPdf())advanceLeadAfterPitch();
      return;
    }
    if(b.id==='pitchSaveInternalBtn'){
      const o=orders.find(x=>x.id===pitchState.sourceOrderId); if(!o)return;
      const t=String(pitchState.internalNote||'').trim(); if(!t){toast('Catatan internal masih kosong.');return;}
      addOrderEvent(o,'update','[INTERNAL PIC] '+t,authUser().name);
      o.events[o.events.length-1].visible=false;
      saveOrders();toast('Catatan internal disimpan ke lead (tidak tampil ke investor).');
    }
  });
})();

function invHorizonsHtml(onInvestorPage){
  const L=invLang();
  const list=getInvestHorizons();
  const defs=(typeof INVEST_HORIZONS_DEFAULT!=='undefined')?INVEST_HORIZONS_DEFAULT:[];
  return `<div class="inv-horizon-grid">${list.map(h=>{
    const def=defs.find(d=>d.id===h.id)||{};
    const ci=(L!=='id'&&h._i18n&&h._i18n[L])||null;
    const tr=(L!=='id'&&!h._custom&&INVEST_HORIZONS_I18N[h.id]&&INVEST_HORIZONS_I18N[h.id][L])||null;
    const tag=(ci&&ci.tag)||(tr&&(!h.tag||h.tag===def.tag)?tr.tag:(h.tag||h.title||'Horizon'));
    const title=(ci&&ci.title)||(tr&&(!h.title||h.title===def.title)?tr.title:h.title);
    const desc=(ci&&ci.desc)||(tr&&(!h.desc||h.desc===def.desc)?tr.desc:h.desc);
    const minTicket=(ci&&ci.minTicket)||(tr&&h.minTicket===def.minTicket?tr.minTicket:h.minTicket);
    const tenor=(ci&&ci.tenor)||(tr&&h.tenor===def.tenor?tr.tenor:h.tenor);
    const estReturn=(ci&&ci.estReturn)||(tr&&h.estReturn===def.estReturn?tr.estReturn:h.estReturn);
    const status=h.status?((ci&&ci.status)||(tr&&h.status===def.status?tr.status:invStatusLabel(h.status))):'';
    const rawPts=Array.isArray(h.points)?h.points:[];
    const pts=(ci&&Array.isArray(ci.points)&&ci.points.length)?ci.points:((tr&&JSON.stringify(rawPts)===JSON.stringify(def.points||[]))?tr.points:rawPts);
    const shortLabel=tr?tr.short:String(tag||'Horizon').split('·')[0].trim();
    const rawShort=String(h.tag||h.title||'Horizon').split('·')[0].trim();
    return `<article class="inv-horizon-card ${esc(h.cls||'mid')}">
      <div>
        <div class="inv-card-top">
          <span class="inv-horizon-tag">${esc(tag)}</span>
          ${status?`<span class="inv-status-pill ${invStatusCls(h.status)}">${esc(status)}</span>`:''}
        </div>
        <h3>${esc(title)}</h3>
        <p>${esc(desc)}</p>
        ${(minTicket||tenor||estReturn)?`<div class="inv-meta-box">
          ${minTicket?`<div><span>${esc(invL('Partisipasi minimal','Minimum participation','الحد الأدنى للمشاركة'))}</span><b>${esc(minTicket)}</b></div>`:''}
          ${tenor?`<div><span>${esc(invL('Tenor indikatif','Indicative tenor','المدة الاسترشادية'))}</span><b>${esc(tenor)}</b></div>`:''}
          ${estReturn?`<div class="wide"><span>${esc(invL('Skema hasil','Return structure','آلية العائد'))}</span><b>${esc(estReturn)}</b></div>`:''}
        </div>`:''}
        ${pts.length?`<ul>${pts.map(pt=>`<li>${esc(pt)}</li>`).join('')}</ul>`:''}
      </div>
      <div>
        ${onInvestorPage
          ? `<button type="button" class="btn btn-primary btn-sm btn-block" data-pick-horizon="${esc(h.tag||rawShort)}">${esc(invL('Pilih '+shortLabel,'Select '+shortLabel,'اختر '+shortLabel))}</button>`
          : `<a class="btn btn-primary btn-sm btn-block" data-inv-apply="1" data-sector="hospitality" data-horizon="${esc(h.tag||rawShort)}" data-deal="${esc(h.title||rawShort)}" href="#/investor?sector=hospitality&horizon=${encodeURIComponent(h.tag||rawShort)}">${esc(invL('Ajukan Minat '+shortLabel,'Apply for '+shortLabel,'تقديم اهتمام '+shortLabel))}</a>`}
      </div>
    </article>`;
  }).join('')}</div>`;
}
let invDealFilter='Semua';
function invDealsSectionHtml(){
  const L=invLang();
  const deals=getInvestDeals();
  if(!deals.length)return '';
  const defs=(typeof INVEST_DEALS_DEFAULT!=='undefined')?INVEST_DEALS_DEFAULT:[];
  const filters=['Semua','Jangka Pendek','Jangka Menengah','Jangka Panjang'];
  const filtered=invDealFilter==='Semua'?deals:deals.filter(d=>String(d.horizon||'')===invDealFilter);
  const cards=filtered.length?filtered.map(d=>{
    const def=defs.find(x=>x.id===d.id)||{};
    const ci=(L!=='id'&&d._i18n&&d._i18n[L])||null;
    const tr=(L!=='id'&&!d._custom&&INVEST_DEALS_I18N[d.id]&&INVEST_DEALS_I18N[d.id][L])||null;
    const title=(ci&&ci.title)||(tr&&d.title===def.title?tr.title:d.title);
    const horizon=(ci&&ci.horizon)||(tr&&d.horizon===def.horizon?tr.horizon:invHorizonLabel(d.horizon||invL('Kemitraan','Partnership','شراكة')));
    const status=(ci&&ci.status)||(tr&&d.status===def.status?tr.status:invStatusLabel(d.status||'Dibuka'));
    const loc=(ci&&ci.location)||(tr&&d.location===def.location?tr.location:(d.location||invL('Indonesia – Arab Saudi','Indonesia – Saudi Arabia','إندونيسيا – السعودية')));
    const summary=(ci&&ci.summary)||(tr&&d.summary===def.summary?tr.summary:d.summary);
    const minCapital=(ci&&ci.minCapital)||(tr&&d.minCapital===def.minCapital?tr.minCapital:d.minCapital);
    const targetCapital=(ci&&ci.targetCapital)||(tr&&d.targetCapital===def.targetCapital?tr.targetCapital:d.targetCapital);
    const model=(ci&&ci.model)||(tr&&d.model===def.model?tr.model:d.model);
    const rawHs=Array.isArray(d.highlights)?d.highlights:[];
    const hs=(ci&&Array.isArray(ci.highlights)&&ci.highlights.length)?ci.highlights:((tr&&JSON.stringify(rawHs)===JSON.stringify(def.highlights||[]))?tr.highlights:rawHs);
    const doc=safeUrl(d.docUrl);
    const secRaw=INVEST_SECTORS.find(x=>x.id===d.sector);
    const sec=secRaw?invLocalizeSector(secRaw):null;
    return `<article class="inv-deal-card">
      <div>
        <div class="inv-card-top">
          <span class="inv-horizon-tag">${esc(horizon)}</span>
          <span class="inv-status-pill ${invStatusCls(d.status)}">${esc(status)}</span>
        </div>
        <h3>${esc(title)}</h3>
        <p class="inv-deal-loc">${esc(loc)}${sec?' · '+esc(sec.short):''}</p>
        <p>${esc(summary)}</p>
        <div class="inv-meta-box">
          ${minCapital?`<div><span>${esc(invL('Minimal partisipasi','Minimum participation','الحد الأدنى للمشاركة'))}</span><b>${esc(minCapital)}</b></div>`:''}
          ${targetCapital?`<div><span>${esc(invL('Target proyek','Project target','الهدف التمويلي'))}</span><b>${esc(targetCapital)}</b></div>`:''}
          ${model?`<div class="wide"><span>${esc(invL('Model kerja sama','Partnership model','نموذج الشراكة'))}</span><b>${esc(model)}</b></div>`:''}
        </div>
        ${hs.length?`<ul class="inv-deal-ul">${hs.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
      </div>
      <div class="inv-deal-actions">
        <a class="btn btn-primary btn-sm" data-inv-apply="1" data-sector="${esc(d.sector||'hospitality')}" data-horizon="${esc(d.horizon||'')}" data-deal="${esc(d.title||'')}" href="#/investor?sector=${encodeURIComponent(d.sector||'hospitality')}&horizon=${encodeURIComponent(d.horizon||'')}&deal=${encodeURIComponent(d.title||'')}">${esc(invL('Ajukan Minat Proyek Ini','Express Interest in This Project','تقديم اهتمام بهذا المشروع'))}</a>
        ${doc?`<a class="btn btn-ghost btn-sm" href="${esc(doc)}" target="_blank" rel="noopener">${esc(invL('Lihat Teaser PDF','View Teaser PDF','عرض الملخص PDF'))}</a>`:''}
      </div>
    </article>`;
  }).join(''):`<div class="invest-panel"><p style="margin:0;color:var(--muted)">${esc(invL('Belum ada proyek pada kategori ','No projects yet in category ','لا توجد مشاريع حالياً في فئة '))}<b>${esc(invHorizonLabel(invDealFilter))}</b>.</p></div>`;
  return `<div class="invest-section-head" id="investProyek"><div><h2>${esc(invL('Katalog Proyek & Kerja Sama Indonesia–Arab Saudi','Indonesia–Saudi Projects & Partnerships Catalog','دليل المشاريع والشراكات الإندونيسية السعودية'))}</h2><p>${esc(invL('Daftar peluang yang sedang dibuka atau dalam tahap kurasi. Seluruh proyek dapat disesuaikan langsung dari panel Kelola Konten.','Open or curated partnership opportunities. All projects can be customized directly from Manage Content.','قائمة الفرص المفتوحة أو قيد الدراسة حالياً. يمكن تحديث كافة المشاريع مباشرة من لوحة إدارة المحتوى.'))}</p></div></div>
    <div class="inv-deal-filters" role="tablist" aria-label="${esc(invL('Filter horizon proyek','Filter project horizon','تصفية أفق المشاريع'))}">${filters.map(f=>`<button type="button" class="inv-filter-btn${f===invDealFilter?' active':''}" data-inv-deal-filter="${esc(f)}">${esc(invHorizonLabel(f))}</button>`).join('')}</div>
    <div class="inv-deal-grid">${cards}</div>`;
}
function invSimulatorHtml(){
  const cfg=getInvestCfg();
  if(cfg.showSimulator===false)return '';
  return `<div class="invest-section-head" id="investSim"><div><h2>${esc(invL('Simulator Proyeksi Indikatif','Indicative Projection Simulator','محاكي التوقعات الاسترشادي'))}</h2><p>${esc(invL('Alat bantu hitung cepat untuk memperkirakan skenario partisipasi sebelum berdiskusi dengan PIC Investasi.','Quick estimation tool to model participation scenarios before consulting with our Investment PIC.','أداة حساب سريعة لتقدير سيناريوهات المشاركة قبل النقاش مع فريق الاستثمار.'))}</p></div></div>
    <div class="inv-sim-card">
      <div class="inv-sim-grid">
        <div class="field"><label for="invSimCurr">${esc(invL('Mata uang','Currency','العملة'))}</label><select id="invSimCurr"><option value="IDR">${esc(invL('Rupiah (IDR)','Indonesian Rupiah (IDR)','الروبية الإندونيسية (IDR)'))}</option><option value="USD">${esc(invL('Dolar AS (USD)','US Dollar (USD)','الدولار الأمريكي (USD)'))}</option><option value="SAR">${esc(invL('Riyal Saudi (SAR)','Saudi Riyal (SAR)','الريال السعودي (SAR)'))}</option></select></div>
        <div class="field"><label for="invSimAmount">${esc(invL('Estimasi modal partisipasi','Estimated participation capital','رأس المال التقديري للمشاركة'))}</label><input id="invSimAmount" type="number" min="1" step="any" value="250000000"></div>
        <div class="field"><label for="invSimHorizon">${esc(invL('Horizon skema','Scheme horizon','أفق النموذج'))}</label><select id="invSimHorizon"><option value="pendek">${esc(invL('Jangka Pendek (3–12 Bulan)','Short-Term (3–12 Months)','قصير الأجل (3–12 شهراً)'))}</option><option value="menengah" selected>${esc(invL('Jangka Menengah (1–3 Tahun)','Medium-Term (1–3 Years)','متوسط الأجل (1–3 سنوات)'))}</option><option value="panjang">${esc(invL('Jangka Panjang (3–5+ Tahun)','Long-Term (3–5+ Years)','طويل الأجل (3–5+ سنوات)'))}</option></select></div>
        <div class="field"><label for="invSimMonths">${esc(invL('Durasi simulasi (bulan)','Simulation duration (months)','مدة المحاكاة (بالأشهر)'))}</label><input id="invSimMonths" type="number" min="3" max="72" value="18"></div>
        <div class="field cms-wide"><label for="invSimRate">${esc(invL('Asumsi proyeksi margin tahunan indikatif:','Indicative annual margin assumption:','افتراض هامش العائد السنوي الاسترشادي:'))} <b id="invSimRateLbl">${esc(invL('12% / tahun','12% / year','12% سنوياً'))}</b></label><input id="invSimRate" type="range" min="4" max="24" step="1" value="12"></div>
      </div>
      <div class="inv-sim-result" id="invSimResult"></div>
      <div class="inv-sim-foot">
        <small><b>${esc(invL('Catatan:','Note:','ملاحظة:'))}</b> ${esc(invL('Perhitungan ini hanya simulasi ilustratif untuk bahan diskusi awal, bukan penawaran efek ataupun jaminan imbal hasil.','This calculation is an illustrative simulation for initial discussion only, not a securities offering or guaranteed return.','هذه الحسابات محاكاة استرشادية للنقاش الأولي فقط، وليست طرحاً مالياً ولا ضماناً للعوائد.'))}</small>
        <button type="button" class="btn btn-primary btn-sm" id="invSimSendBtn">${esc(invL('Kirim Hasil Simulasi ke PIC Investasi','Send Simulation to Investment PIC','إرسال نتائج المحاكاة لفريق الاستثمار'))}</button>
      </div>
    </div>`;
}
function fmtSimMoney(val,curr){
  const n=Math.round(Number(val)||0);
  if(curr==='USD')return 'USD '+n.toLocaleString('en-US');
  if(curr==='SAR')return 'SAR '+n.toLocaleString('en-US');
  return 'Rp '+n.toLocaleString('id-ID');
}
const INV_SIM_KEY='ufuq_inv_sim_v1';
let invSimTouched=false;
function invCapitalBucket(amount,curr){
  const n=Number(amount)||0;
  if(n<=0)return 'Belum ditentukan';
  const usd=curr==='USD'?n:(curr==='SAR'?n/3.75:n/16200);
  if(usd<100000)return '< USD 100k';
  if(usd<=500000)return 'USD 100k–500k';
  if(usd<=2000000)return 'USD 500k–2m';
  return '> USD 2m';
}
function saveInvSimState(s){
  window.__ufuqInvSim=s;
  try{sessionStorage.setItem(INV_SIM_KEY,JSON.stringify(s));}catch(_e){}
}
function readInvSimState(){
  if(window.__ufuqInvSim)return window.__ufuqInvSim;
  try{const v=JSON.parse(sessionStorage.getItem(INV_SIM_KEY)||'null');if(v&&typeof v==='object'){window.__ufuqInvSim=v;return v;}}catch(_e){}
  return null;
}
function updateInvSim(){
  const out=$('#invSimResult'); if(!out)return;
  const curr=($('#invSimCurr')&&$('#invSimCurr').value)||'IDR';
  const amount=Math.max(0,parseFloat(($('#invSimAmount')&&$('#invSimAmount').value)||0)||0);
  const months=Math.max(1,Math.min(120,parseInt(($('#invSimMonths')&&$('#invSimMonths').value)||12,10)||12));
  const rate=Math.max(1,Math.min(50,parseFloat(($('#invSimRate')&&$('#invSimRate').value)||12)||12));
  const hVal=($('#invSimHorizon')&&$('#invSimHorizon').value)||'menengah';
  const hLabel=hVal==='pendek'?'Jangka Pendek':(hVal==='panjang'?'Jangka Panjang':'Jangka Menengah');
  const lbl=$('#invSimRateLbl'); if(lbl)lbl.textContent=invL(rate+'% / tahun',rate+'% / year',rate+'% سنوياً');
  const years=months/12;
  const consPct=Math.max(2,Math.round(rate*0.7));
  const consGain=amount*(Math.max(2,rate*0.7)/100)*years;
  const modGain=amount*(rate/100)*years;
  const simState={
    curr,amount,months,rate,hVal,hLabel,consPct,consGain,modGain,
    totalCons:amount+consGain,totalMod:amount+modGain,touched:invSimTouched,
    summaryId:`Modal ${fmtSimMoney(amount,curr)}, durasi ${months} bulan, margin ${rate}%/thn (${hLabel}) · proyeksi konservatif ${fmtSimMoney(amount+consGain,curr)} / moderat ${fmtSimMoney(amount+modGain,curr)}`,
    summaryEn:`Capital ${fmtSimMoney(amount,curr)}, ${months} months, ${rate}%/yr (${invHorizonLabel(hLabel)}) · conservative ${fmtSimMoney(amount+consGain,curr)} / moderate ${fmtSimMoney(amount+modGain,curr)}`,
    summaryAr:`رأس المال ${fmtSimMoney(amount,curr)}، المدة ${months} شهراً، الهامش ${rate}% سنوياً · المتحفظ ${fmtSimMoney(amount+consGain,curr)} / المعتدل ${fmtSimMoney(amount+modGain,curr)}`
  };
  saveInvSimState(simState);
  out.innerHTML=`
    <div class="inv-sim-kpi"><span>${esc(invL('Modal awal','Initial capital','رأس المال الأولي'))}</span><b>${esc(fmtSimMoney(amount,curr))}</b><small>${esc(invL('Durasi '+months+' bulan','Duration '+months+' months','المدة '+months+' شهراً'))}</small></div>
    <div class="inv-sim-kpi"><span>${esc(invL('Skenario konservatif ('+consPct+'%/thn)','Conservative scenario ('+consPct+'%/yr)','السيناريو المتحفظ ('+consPct+'% سنوياً)'))}</span><b>${esc(fmtSimMoney(amount+consGain,curr))}</b><small>${esc(invL('Estimasi hasil +','Estimated return +','العائد التقديري +'))}${esc(fmtSimMoney(consGain,curr))}</small></div>
    <div class="inv-sim-kpi accent"><span>${esc(invL('Skenario moderat ('+rate+'%/thn)','Moderate scenario ('+rate+'%/yr)','السيناريو المعتدل ('+rate+'% سنوياً)'))}</span><b>${esc(fmtSimMoney(amount+modGain,curr))}</b><small>${esc(invL('Estimasi hasil +','Estimated return +','العائد التقديري +'))}${esc(fmtSimMoney(modGain,curr))}</small></div>`;
}
function invFaqSectionHtml(){
  const L=invLang();
  const faqs=getInvestFaqs();
  if(!faqs.length)return '';
  const defs=(typeof INVEST_FAQ_DEFAULT!=='undefined')?INVEST_FAQ_DEFAULT:[];
  return `<div class="invest-section-head" id="investFaq"><div><h2>${esc(invL('FAQ Investasi & Kemitraan','Investment & Partnership FAQ','الأسئلة الشائعة حول الاستثمار والشراكة'))}</h2><p>${esc(invL('Jawaban singkat atas pertanyaan yang paling sering diajukan calon investor dan mitra.','Concise answers to the most common questions from prospective investors and partners.','إجابات مختصرة عن أكثر الأسئلة شيوعاً من المستثمرين والشركاء المحتملين.'))}</p></div></div>
    <div class="inv-faq-list">${faqs.map((f,i)=>{
      const def=defs.find(x=>x.id===f.id)||{};
      const ci=(L!=='id'&&f._i18n&&f._i18n[L])||null;
      const tr=(L!=='id'&&!f._custom&&INVEST_FAQ_I18N[f.id]&&INVEST_FAQ_I18N[f.id][L])||null;
      const q=(ci&&ci.q)||(tr&&f.q===def.q?tr.q:f.q);
      const a=(ci&&ci.a)||(tr&&f.a===def.a?tr.a:f.a);
      return `<details class="inv-faq-item"${i===0?' open':''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`;
    }).join('')}</div>`;
}
function invPublishedUpdatesHtml(){
  const approvedFromDrafts=(Array.isArray(drafts)?drafts:[]).filter(d=>d.status==='approved'&&d.targetPage==='investasi');
  const pub=approvedFromDrafts.length?approvedFromDrafts:(Array.isArray(window.__ufuqPublicUpdates)?window.__ufuqPublicUpdates:[]);
  if(!pub.length)return '';
  return `<div class="invest-section-head"><div><h2>${esc(invL('Update Kerja Sama Indonesia–Arab Saudi & Materi PIC','Indonesia–Saudi Partnership Updates & PIC Briefs','تحديثات الشراكة الإندونيسية السعودية وملفات الفريق'))}</h2><p>${esc(invL('Materi perkembangan proyek dan peluang kerja sama yang dikoordinasikan antara PIC Investasi dan PIC Konten.','Project progress and partnership opportunities coordinated between Investment PIC and Content PIC.','مستجدات المشاريع وفرص الشراكة المنسّقة بين فريق الاستثمار وفريق المحتوى.'))}</p></div></div>
    <div class="inv-update-grid">${pub.map(u=>`<article class="inv-update-card"><span class="inv-horizon-tag">${esc(u.category||invL('Kerja Sama Indonesia–Saudi','Indonesia–Saudi Partnership','الشراكة الإندونيسية السعودية'))}</span><h4>${esc(u.title)}</h4><p>${esc(u.body)}</p><small style="display:block;margin-top:8px;color:var(--muted)">${u.ts?esc(fmtDate(u.ts)):''}</small></article>`).join('')}</div>`;
}
function renderInvestasi(){
  const wrap=$('#investWrap');if(!wrap)return;
  const cfg=invLocalizeCfg(getInvestCfg());
  const broc=safeUrl(cfg.brochureUrl), meet=safeUrl(cfg.meetingUrl);
  const macro=[
    [invL('100 jt','100M','100 مليون'),invL('wisatawan 2024; target 150 jt 2030','tourists in 2024; 150M target by 2030','سائح في 2024؛ والهدف 150 مليون بحلول 2030'),'spaTourism'],
    [invL('19,5 jt','19.5M','19.5 مليون'),invL('jamaah luar negeri 2025','international pilgrims in 2025','حاج ومعتمر دولي في 2025'),'pep'],
    [invL('140,9 jt','140.9M','140.9 مليون'),invL('penumpang bandara 2025','airport passengers in 2025','مسافر عبر المطارات في 2025'),'gastatAir'],
    ['59',invL('pusat logistik direncanakan','planned logistics centers','مركزاً لوجستياً مخططاً'),'mot']
  ];
  const allCodes=INVEST_SECTORS.reduce((a,s)=>a.concat(s.codes),[]);
  const allSources=Array.from(new Set([].concat(...INVEST_SECTORS.map(s=>s.sources)).concat(['misa','vision2030','datasaudiTransport'])));
  const crHtml=cfg.showCrMap===false?'':`<div class="invest-panel" id="investorPeta"><h3>${esc(invL('Peta 38 kode aktivitas CR','38 CR Activity Codes Map','خريطة 38 رمز نشاط سجل تجاري'))}</h3><p>${esc(invL('Kode di bawah ini dipetakan dari daftar CR Activities resmi. CR adalah pintu masuk registrasi usaha; izin sektoral dan kepemilikan asing tetap mengikuti ketentuan instansi terkait.','The codes below are mapped from the official Saudi CR Activities directory. CR is the entry step for commercial registration; sectoral permits and foreign ownership remain subject to relevant authorities.','الرموز أدناه مأخوذة من دليل أنشطة السجل التجاري السعودي الرسمي. السجل التجاري هو بوابة التسجيل؛ وتخضع التراخيص القطاعية والملكية الأجنبية للجهات المختصة.'))}</p><details class="invest-code-details"><summary>${esc(invL('Lihat '+allCodes.length+' kode aktivitas (per bidang)','View '+allCodes.length+' activity codes (by sector)','عرض '+allCodes.length+' رمز نشاط (حسب القطاع)'))}</summary>${INVEST_SECTORS.map(raw=>{const s=invLocalizeSector(raw);return `<h4 style="font-size:12px;margin:12px 0 3px;color:var(--teal-800)">${esc(s.name)} (${s.codes.length})</h4><table class="invest-code-table"><thead><tr><th>${esc(invL('Kode','Code','الرمز'))}</th><th>${esc(invL('Aktivitas (CR)','Activity (CR)','النشاط (السجل التجاري)'))}</th></tr></thead><tbody>${s.codes.map(c=>`<tr><td>${esc(c[0])}</td><td>${esc(c[1])}</td></tr>`).join('')}</tbody></table>`;}).join('')}</details></div>`;
  const isAdm=typeof isSuper==='function'&&isSuper();
  wrap.innerHTML=`<div class="invest-hero"><span class="invest-eyebrow">${esc(cfg.eyebrow)}</span><h1>${esc(cfg.heroTitle)}</h1><p>${esc(cfg.heroDesc)}</p><div class="auth-actions" style="margin-top:14px"><a class="btn btn-primary" data-inv-apply="1" data-sector="hospitality" href="#/investor?sector=hospitality">${esc(invL('Ajukan Minat Investor','Submit Investor Interest','تقديم اهتمام مستثمر'))}</a>${broc?`<a class="btn btn-ghost" href="${esc(broc)}" target="_blank" rel="noopener">${esc(invL('Unduh Pitch Deck','Download Pitch Deck','تحميل العرض الاستثماري'))}</a>`:''}${meet?`<a class="btn btn-ghost" href="${esc(meet)}" target="_blank" rel="noopener">${esc(invL('Jadwalkan Diskusi','Schedule Discussion','حجز موعد نقاش'))}</a>`:''}<button type="button" class="btn btn-ghost" data-invest-scroll="investProyek">${esc(invL('Lihat Proyek Dibuka','View Open Projects','عرض المشاريع المفتوحة'))}</button>${cfg.showCrMap!==false?`<button type="button" class="btn btn-ghost" data-invest-scroll="investorPeta">${esc(invL('Peta 38 Kode CR','38 CR Codes Map','خريطة 38 رمز سجل تجاري'))}</button>`:''}${isAdm?`<a class="btn btn-ghost" href="#/kelola">${esc(invL('Sesuaikan Halaman (CMS)','Customize Page (CMS)','تخصيص الصفحة'))}</a>`:''}</div></div>
    <div class="invest-macro">${macro.map(m=>`<div class="invest-stat"><b>${esc(m[0])}</b><span>${esc(m[1])}</span>${invSourceLink(m[2])}</div>`).join('')}</div>
    <p class="invest-macro-note">${esc(invL('Data resmi dikutip dari SPA/Kementerian Pariwisata, Pilgrim Experience Program, GASTAT, dan Kementerian Transportasi & Layanan Logistik. Kurun data 2024–2026; klik nama instansi untuk sumber. ','Official data cited from SPA/Ministry of Tourism, Pilgrim Experience Program, GASTAT, and Ministry of Transport & Logistic Services (2024–2026). Click any agency name for the source. ','بيانات رسمية من وكالة الأنباء السعودية/وزارة السياحة وبرنامج خدمة ضيوف الرحمن والهيئة العامة للإحصاء ووزارة النقل والخدمات اللوجستية (2024–2026). انقر على اسم الجهة للمصدر. '))}<b>${esc(invL('Bukan nasihat investasi.','Not investment advice.','ليست نصيحة استثمارية.'))}</b></p>
    ${invPublicClueBandHtml()}
    <div class="invest-section-head" id="investHorizon"><div><h2>${esc(invL('Penawaran Investasi: Jangka Pendek, Menengah & Panjang','Investment Horizons: Short, Medium & Long Term','عروض الاستثمار: قصيرة ومتوسطة وطويلة الأجل'))}</h2><p>${esc(invL('Pilih horizon kerja sama yang sesuai dengan kesiapan modal dan target ekspansi Anda di ekosistem Indonesia–Arab Saudi.','Select the partnership horizon that aligns with your capital readiness and expansion goals in the Indonesia–Saudi ecosystem.','اختر الأفق الاستثماري المناسب لجاهزية رأس المال وأهداف التوسع في المنظومة الإندونيسية السعودية.'))}</p></div></div>
    ${invHorizonsHtml(false)}
    ${invDealsSectionHtml()}
    ${invSimulatorHtml()}
    ${invPublishedUpdatesHtml()}
    <div class="invest-section-head" id="investBidang"><div><h2>${esc(invL('5 Bidang Usaha Strategis (Berbasis CR Arab Saudi)','5 Strategic Business Sectors (Saudi CR-Based)','5 قطاعات أعمال استراتيجية (وفق السجل التجاري السعودي)'))}</h2><p>${esc(invL('Pilih bidang untuk membuka analisis lengkap, peluang masuk, regulasi, dan formulir minat investor.','Select a sector to view detailed analysis, entry models, regulations, and the investor interest form.','اختر القطاع لاستعراض التحليل الكامل ونماذج الدخول واللوائح ونموذج اهتمام المستثمر.'))}</p></div></div>
    <div class="invest-sector-grid">${INVEST_SECTORS.map(invSectorCard).join('')}</div>
    <div class="invest-section-head"><div><h2>${esc(invL('Ekspansi Usaha Berjenjang','Phased Business Expansion','مسار التوسع التدريجي للأعمال'))}</h2><p>${esc(invL('Semua bidang memakai alur yang sama: dari validasi awal sampai entitas lokal dan multi-kota. PIC khusus mengawal tiap tahap.','All sectors follow the same disciplined path: from initial discovery to local entity and multi-city expansion, guided by a dedicated PIC.','تتبع جميع القطاعات نفس المسار المنظم: من الدراسة الأولية حتى الكيان المحلي والتوسع في عدة مدن بإشراف فريق متخصص.'))}</p></div></div>
    <div class="invest-two-col"><div>${invTiersHtml()}</div><div>${invPicHtml()}</div></div>
    ${invFaqSectionHtml()}
    ${crHtml}
    <div class="invest-panel"><h3>${esc(invL('Sumber Lintas Kementerian & Otoritas','Official Ministry & Authority Sources','المصادر الرسمية للوزارات والهيئات'))}</h3><p>${esc(invL('Daftar berikut adalah sumber data dan pintu perizinan yang relevan. Verifikasi selalu ke laman resmi terbaru sebelum keputusan investasi.','The list below includes relevant data sources and licensing portals. Always verify directly on official portals before making any investment decision.','تتضمن القائمة أدناه مصادر البيانات وبوابات التراخيص ذات الصلة. يرجى التحقق دائماً من البوابات الرسمية قبل اتخاذ أي قرار استثماري.'))}</p><div class="invest-source-list">${invSourceList(allSources)}</div></div>
    <div class="invest-disclaimer"><b>${esc(invL('Catatan penting.','Important note.','ملاحظة مهمة.'))}</b> ${esc(cfg.disclaimer)}</div>`;
  updateInvSim();
  if(typeof window.ufuqAutoTranslatePage==='function')window.ufuqAutoTranslatePage();
}
function renderInvestor(sectorId,qs){
  const wrap=$('#investorWrap');if(!wrap)return;
  const L=invLang();
  const cfg=invLocalizeCfg(getInvestCfg());
  const rawS=INVEST_SECTORS.find(x=>x.id===sectorId)||INVEST_SECTORS[0];
  const s=invLocalizeSector(rawS);
  const opts=INVEST_SECTORS.map(x=>{const lx=invLocalizeSector(x);return `<option value="${x.id}"${x.id===s.id?' selected':''}>${esc(lx.name)}</option>`;}).join('');
  const sourceKeys=Array.from(new Set(s.sources.concat(['misaManual','sbc'])));
  const horizons=getInvestHorizons();
  const defs=(typeof INVEST_HORIZONS_DEFAULT!=='undefined')?INVEST_HORIZONS_DEFAULT:[];
  const hOpts=horizons.length?horizons.map(h=>{
    const def=defs.find(d=>d.id===h.id)||{};
    const tr=(L!=='id'&&!h._custom&&INVEST_HORIZONS_I18N[h.id]&&INVEST_HORIZONS_I18N[h.id][L])||null;
    const lbl=(tr&&(!h.tag||h.tag===def.tag))?tr.tag:(h.tag||h.title);
    return `<option value="${esc(h.tag||h.title)}">${esc(lbl)}</option>`;
  }).join(''):`<option value="Jangka Pendek · 3–12 Bulan">${esc(invL('Jangka Pendek (3–12 Bulan)','Short-Term (3–12 Months)','قصير الأجل (3–12 شهراً)'))}</option><option value="Jangka Menengah · 1–3 Tahun">${esc(invL('Jangka Menengah (1–3 Tahun)','Medium-Term (1–3 Years)','متوسط الأجل (1–3 سنوات)'))}</option><option value="Jangka Panjang · 3–5+ Tahun">${esc(invL('Jangka Panjang (3–5+ Tahun)','Long-Term (3–5+ Years)','طويل الأجل (3–5+ سنوات)'))}</option>`;
  const formIntroHtml=invL(
    'Data ini masuk ke antrean bidang <b>Investasi &amp; Ekspansi Usaha</b>. PIC akan melakukan screening awal; bukan penawaran final.',
    'This inquiry goes to the <b>Investment &amp; Business Expansion</b> queue. Our PIC conducts initial screening; this is not a final offer.',
    'يُحال هذا الطلب إلى قسم <b>الاستثمار وتوسيع الأعمال</b>. سيقوم الفريق بالتقييم الأولي؛ ولا يُعد هذا عرضاً نهائياً.'
  );
  wrap.innerHTML=`<div class="auth-actions" style="margin:0 0 6px"><a class="btn btn-ghost btn-sm" href="#/investasi">${esc(invL('← Kembali ke Halaman Investasi','← Back to Investment Page','← العودة إلى صفحة الاستثمار'))}</a><button type="button" class="btn btn-ghost btn-sm" data-invest-scroll="investorFormWrap">${esc(invL('Langsung ke Formulir Minat','Jump to Interest Form','الانتقال إلى نموذج الاهتمام'))}</button></div>
    <div class="investor-select"><label for="investorSectorSelect">${esc(invL('Pilih bidang investor:','Select investor sector:','اختر قطاع الاستثمار:'))}</label><select id="investorSectorSelect">${opts}</select><span class="auth-note">${esc(invL('Isi halaman mengikuti bidang yang dipilih.','Page content adapts to the selected sector.','يتكيف محتوى الصفحة حسب القطاع المختار.'))}</span></div>
    <div class="investor-head"><span class="invest-eyebrow">${esc(invL('Halaman khusus investor · '+s.short,'Dedicated investor page · '+s.short,'صفحة مخصصة للمستثمرين · '+s.short))}</span><h1>${esc(s.name)}</h1><p>${esc(s.summary)}</p><div class="codes">${s.codes.map(c=>`<span class="invest-code-pill">${esc(c[0])}</span>`).join('')}</div></div>
    <div class="invest-macro">${s.metrics.slice(0,4).map(invMetric).join('')}</div>
    <div class="invest-panel"><h2>${esc(invL('Potensi & tesis investasi','Potential & investment thesis','الإمكانات وأطروحة الاستثمار'))}</h2><ul class="invest-list">${s.thesis.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="auth-note" style="margin-top:8px"><b>${esc(invL('Potensi:','Potential:','الإمكانات:'))}</b> ${esc(s.potential)}</p></div>
    <div class="invest-section-head"><div><h2>${esc(invL('Peluang yang sesuai','Relevant opportunities','الفرص المناسبة'))}</h2><p>${esc(invL('Produk, kanal, dan model kemitraan yang dekat dengan kode aktivitas di atas.','Products, channels, and partnership models aligned with the activity codes above.','المنتجات والقنوات ونماذج الشراكة المرتبطة برموز الأنشطة أعلاه.'))}</p></div></div>
    <div class="investor-opps">${s.opportunities.map(o=>`<article class="investor-opp"><h3>${esc(o.title)}</h3><p>${esc(o.desc)}</p><div class="codes">${o.codes.map(c=>`<span class="invest-code-pill">${esc(c)}</span>`).join('')}</div></article>`).join('')}</div>
    <div class="invest-two-col" style="margin-top:14px"><div class="invest-panel"><h3>${esc(invL('Model masuk yang lazim','Common entry models','نماذج الدخول الشائعة'))}</h3><ul class="invest-list">${s.entryModels.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="invest-panel"><h3>${esc(invL('Izin, mitra & catatan sektoral','Licensing, partners & sectoral notes','التراخيص والشركاء والملاحظات القطاعية'))}</h3>${s.requirements.map(x=>`<div class="investor-requirement">${esc(x)}</div>`).join('')}</div></div>
    <div class="invest-panel"><h3>${esc(invL('Risiko yang perlu diuji','Key risks to evaluate','المخاطر الواجب تقييمها'))}</h3><ul class="invest-list">${s.risks.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="invest-section-head"><div><h2>${esc(invL('Pilihan Horizon Investasi','Investment Horizon Options','خيارات الأفق الاستثماري'))}</h2><p>${esc(invL('Klik salah satu horizon di bawah untuk langsung memilihnya pada formulir minat investor.','Click any horizon below to pre-select it in the investor interest form.','انقر على أحد الخيارات أدناه لتحديده مباشرة في نموذج اهتمام المستثمر.'))}</p></div></div>
    ${invHorizonsHtml(true)}
    <div class="invest-section-head" id="investorTiers"><div><h2>${esc(invL('Alur ekspansi berjenjang untuk bidang ini','Phased expansion roadmap for this sector','خارطة التوسع المتدرج لهذا القطاع'))}</h2><p>${esc(invL('Bukan janji hasil — ini kerangka kerja PIC untuk menguji dan memperbesar peluang secara bertahap.','Not a return guarantee — this is our PIC framework to validate and scale opportunities step by step.','ليس وعداً بعوائد — بل إطار عمل الفريق للتحقق من الفرص وتنميتها تدريجياً.'))}</p></div></div>
    ${invTiersHtml()}
    ${invPicHtml()}
    <div class="invest-panel" id="investorFormWrap"><h3>${esc(invL('Kirim minat investasi & kerja sama — '+s.short,'Submit investment & partnership interest — '+s.short,'تقديم اهتمام بالاستثمار والشراكة — '+s.short))}</h3><p>${formIntroHtml}</p><form class="investor-form" id="investorForm" novalidate><input type="hidden" name="sector" value="${esc(s.id)}"><div class="form-grid"><div class="field"><label for="invName">${esc(invL('Nama lengkap *','Full name *','الاسم الكامل *'))}</label><input id="invName" name="name" autocomplete="name" required></div><div class="field"><label for="invCompany">${esc(invL('Perusahaan / lembaga','Company / institution','الشركة / المؤسسة'))}</label><input id="invCompany" name="company" autocomplete="organization"></div><div class="field"><label for="invEmail">${esc(invL('Email *','Email *','البريد الإلكتروني *'))}</label><input id="invEmail" name="email" type="email" autocomplete="email" required></div><div class="field"><label for="invPhone">${esc(invL('WhatsApp *','WhatsApp *','رقم واتساب *'))}</label><input id="invPhone" name="phone" inputmode="tel" autocomplete="tel" required></div><div class="field"><label for="invCountry">${esc(invL('Negara / kota','Country / city','الدولة / المدينة'))}</label><input id="invCountry" name="country" autocomplete="address-level2"></div><div class="field"><label for="invHorizon">${esc(invL('Horizon investasi *','Investment horizon *','أفق الاستثمار *'))}</label><select id="invHorizon" name="horizon">${hOpts}</select></div><div class="field"><label for="invCapital">${esc(invL('Kesiapan modal (indikatif)','Indicative capital readiness','جاهزية رأس المال (استرشادية)'))}</label><select id="invCapital" name="capital"><option value="Belum ditentukan">${esc(invL('Belum ditentukan','Not yet determined','لم يُحدد بعد'))}</option><option value="< USD 100k">&lt; USD 100.000 / &lt; Rp 1,5 M</option><option value="USD 100k–500k">USD 100.000–500.000</option><option value="USD 500k–2m">${esc(invL('USD 500.000–2 juta','USD 500,000–2 million','500 ألف – 2 مليون دولار'))}</option><option value="> USD 2m">${esc(invL('> USD 2 juta','> USD 2 million','أكثر من 2 مليون دولار'))}</option></select></div></div><div class="field"><label for="invMessage">${esc(invL('Peluang yang diminati / model kemitraan *','Preferred opportunity / partnership model *','الفرصة المطلوبة / نموذج الشراكة *'))}</label><textarea id="invMessage" name="message" required placeholder="${esc(invL('Jelaskan proyek, kode aktivitas, model masuk, skala, dan waktu yang Anda bayangkan.','Describe your preferred project, activity code, entry model, scale, and timeline.','اشرح المشروع أو رمز النشاط ونموذج الدخول والحجم والجدول الزمني المتوقع.'))}"></textarea></div><div class="auth-error" id="investorFormError"></div><div class="auth-actions"><button type="submit" class="btn btn-primary">${esc(invL('Kirim minat ke PIC Investasi','Submit Interest to Investment PIC','إرسال الاهتمام لفريق الاستثمار'))}</button><span class="auth-note">${esc(invL('Data Anda disimpan di database server Ufuq Almanasik.','Your submission is securely stored on Ufuq Almanasik servers.','بياناتك محفوظة بأمان في خادم أفق المناسك.'))}</span></div></form></div>
    <div class="invest-panel"><h3>${esc(invL('Sumber data bidang '+s.short,'Data sources for '+s.short,'مصادر بيانات قطاع '+s.short))}</h3><p>${esc(invL('Metrik di atas berasal dari sumber berikut. Beberapa sumber mencakup beberapa bidang sekaligus.','The metrics above come from the following official sources. Some sources cover multiple sectors.','تستند المؤشرات أعلاه إلى المصادر الرسمية التالية، ويشمل بعضها أكثر من قطاع.'))}</p><div class="invest-source-list">${invSourceList(sourceKeys)}</div></div>
    <div class="invest-disclaimer"><b>${esc(invL('Disclaimer investasi.','Investment disclaimer.','إخلاء مسؤولية استثماري.'))}</b> ${esc(cfg.disclaimer)}</div>`;
  const qH=qs?qs.get('horizon'):'', qDeal=qs?qs.get('deal'):'', qSim=qs?qs.get('sim'):'', qCurr=qs?qs.get('curr'):'', qAmt=qs?qs.get('amount'):'';
  const savedSim=readInvSimState();
  const simSummary=qSim||(savedSim&&savedSim.touched?(L==='ar'?savedSim.summaryAr:(L==='en'?savedSim.summaryEn:savedSim.summaryId)):'');
  const effCurr=qCurr||(savedSim&&savedSim.touched?savedSim.curr:'');
  const effAmt=qAmt||(savedSim&&savedSim.touched?String(savedSim.amount):'');
  const prefillPills=[];
  if(qH)prefillPills.push(invL('Horizon: ','Horizon: ','الأفق: ')+invHorizonLabel(qH));
  if(qDeal)prefillPills.push(invL('Proyek/Pilar: ','Project/Pillar: ','المشروع/الركيزة: ')+qDeal);
  if(simSummary)prefillPills.push(invL('Simulasi: ','Simulation: ','المحاكاة: ')+simSummary);
  const prefillHtml=prefillPills.length?`<div class="inv-prefill-banner"><b>${esc(invL('Terisi otomatis dari pilihan Anda:','Auto-filled from your selection:','تمت التعبئة تلقائياً من اختيارك:'))}</b><div class="inv-prefill-pills">${prefillPills.map(x=>`<span class="inv-prefill-pill">${esc(x)}</span>`).join('')}</div></div>`:'';
  const formBox=$('#investorFormWrap');
  if(formBox&&prefillHtml){
    const fm=$('#investorForm');
    if(fm)fm.insertAdjacentHTML('beforebegin',prefillHtml);
  }
  const selH=$('#invHorizon');
  if(qH&&selH){
    const match=Array.from(selH.options).find(o=>o.value.toLowerCase().includes(qH.toLowerCase()));
    if(match)selH.value=match.value;
  }
  const selC=$('#invCapital');
  if(selC&&effAmt&&effCurr){
    selC.value=invCapitalBucket(effAmt,effCurr);
  }
  const msgEl=$('#invMessage');
  if(msgEl&&(qDeal||simSummary)){
    const parts=[];
    if(qDeal)parts.push(invL('Proyek / Pilar yang diminati: ','Preferred project / pillar: ','المشروع / الركيزة المطلوبة: ')+qDeal);
    if(simSummary)parts.push(invL('Ringkasan simulasi: ','Simulation summary: ','ملخص المحاكاة: ')+simSummary);
    msgEl.value=parts.join('\n')+'\n';
    const fw=$('#investorFormWrap');
    if(fw)setTimeout(()=>fw.scrollIntoView({behavior:'smooth',block:'start'}),120);
  }
  if(typeof window.ufuqAutoTranslatePage==='function')window.ufuqAutoTranslatePage();
}
async function handleInvestorForm(e){
  e.preventDefault();
  const fd=new FormData(e.target);
  const sector=INVEST_SECTORS.find(x=>x.id===String(fd.get('sector')||''))||INVEST_SECTORS[0];
  const name=String(fd.get('name')||'').trim(),company=String(fd.get('company')||'').trim(),email=String(fd.get('email')||'').trim(),phone=String(fd.get('phone')||'').trim(),country=String(fd.get('country')||'').trim(),horizon=String(fd.get('horizon')||'Jangka Menengah · 1–3 Tahun'),capital=String(fd.get('capital')||'Belum ditentukan'),message=String(fd.get('message')||'').trim();
  const fail=m=>showBoxError('investorFormError',m);
  if(!name||!email||!phone||!message){fail(invL('Lengkapi nama, email, WhatsApp, dan peluang yang diminati.','Please fill in name, email, WhatsApp, and preferred opportunity.','يرجى تعبئة الاسم والبريد الإلكتروني ورقم واتساب والفرصة المطلوبة.'));return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){fail(invL('Email tidak valid.','Invalid email address.','البريد الإلكتروني غير صالح.'));return;}
  const order=newOrder({name,phone,email,company,country,capital,service:'Investasi & Kemitraan — '+sector.name,pkg:'Investor — '+horizon,kind:'grup',pax:1,date:'—',city:country||'—',note:'Horizon: '+horizon+'; Minat investasi: '+sector.name+'; kode: '+sector.codes.map(c=>c[0]).join(', ')+'; kesiapan modal: '+capital+'; perusahaan: '+(company||'—')+'; email: '+email+'; pesan: '+message,division:'investment',type:'investment',leadStage:'baru',amount:0,items:[{label:'Konsultasi & asesmen awal investasi — '+sector.short,qty:1,unitPrice:0,total:0}],sectorId:sector.id});
  if(!await submitNewOrder(order))return;
  trackingPrefill={id:order.id,phone:order.phone};
  const wrap=$('#investorFormWrap');
  if(wrap)wrap.innerHTML=`<div class="investor-success"><span class="invest-eyebrow">${esc(invL('Minat terkirim','Interest submitted','تم إرسال الاهتمام'))}</span><h3>${esc(invL('Terima kasih, ','Thank you, ','شكراً لك، '))}${esc(name)}</h3><p>${esc(invL('Nomor referensi Anda:','Your reference number:','رقم المرجع الخاص بك:'))}</p><div class="ref">${esc(order.id)}</div><p>${invL('Permintaan ini masuk ke bidang <b>Investasi &amp; Ekspansi Usaha</b> dan dapat dipantau lewat halaman Lacak Pesanan. PIC khusus akan melakukan screening awal.','This inquiry has been routed to <b>Investment &amp; Business Expansion</b> and can be tracked via Track Order. Our dedicated PIC will conduct initial screening.','تم توجيه طلبك إلى قسم <b>الاستثمار وتوسيع الأعمال</b> ويمكنك متابعته عبر صفحة تتبع الطلب. سيقوم الفريق المختص بالتقييم الأولي.')}</p><div class="auth-actions"><button type="button" class="btn btn-primary btn-sm" data-track-order="${esc(order.id)}" data-track-phone="${esc(order.phone)}">${esc(invL('Lacak permintaan ini','Track this inquiry','تتبع هذا الطلب'))}</button><a class="btn btn-ghost btn-sm" href="#/investasi">${esc(invL('Kembali ke halaman investasi','Back to investment page','العودة إلى صفحة الاستثمار'))}</a></div></div>`;
  toast(invL('Minat investasi terkirim ke PIC Investasi','Investor interest sent to Investment PIC','تم إرسال اهتمام المستثمر إلى فريق الاستثمار'));
}
document.addEventListener('submit',e=>{if(e.target.id==='investorForm')handleInvestorForm(e);});
document.addEventListener('change',e=>{
  if(e.target.id==='investorSectorSelect')location.hash='#/investor?sector='+encodeURIComponent(e.target.value);
  if(e.target.id==='invSimHorizon'){
    invSimTouched=true;
    const v=e.target.value, mEl=$('#invSimMonths'), rEl=$('#invSimRate');
    if(v==='pendek'){if(mEl)mEl.value=6;if(rEl)rEl.value=10;}
    else if(v==='menengah'){if(mEl)mEl.value=18;if(rEl)rEl.value=12;}
    else{if(mEl)mEl.value=48;if(rEl)rEl.value=15;}
    updateInvSim();
  }
  if(e.target.id==='invSimCurr'){
    invSimTouched=true;
    const aEl=$('#invSimAmount');
    if(aEl){
      if(e.target.value==='USD')aEl.value=25000;
      else if(e.target.value==='SAR')aEl.value=100000;
      else aEl.value=250000000;
    }
    updateInvSim();
  }
});
document.addEventListener('input',e=>{
  if(['invSimAmount','invSimMonths','invSimRate'].includes(e.target.id)){invSimTouched=true;updateInvSim();}
});
document.addEventListener('click',e=>{
  const fl=e.target.closest('[data-inv-deal-filter]');
  if(fl){invDealFilter=fl.dataset.invDealFilter||'Semua';renderInvestasi();return;}
  const applyBtn=e.target.closest('[data-inv-apply]');
  if(applyBtn){
    e.preventDefault();
    const s=readInvSimState();
    const params=new URLSearchParams();
    params.set('sector',applyBtn.dataset.sector||'hospitality');
    if(applyBtn.dataset.horizon)params.set('horizon',applyBtn.dataset.horizon);
    if(applyBtn.dataset.deal)params.set('deal',applyBtn.dataset.deal);
    if(s&&s.touched){
      const L=invLang();
      params.set('curr',s.curr);
      params.set('amount',String(s.amount));
      params.set('months',String(s.months));
      params.set('rate',String(s.rate));
      params.set('sim',L==='ar'?s.summaryAr:(L==='en'?s.summaryEn:s.summaryId));
    }
    location.hash='#/investor?'+params.toString();
    return;
  }
  if(e.target.id==='invSimSendBtn'){
    invSimTouched=true;
    updateInvSim();
    const s=readInvSimState();
    const L=invLang();
    const params=new URLSearchParams();
    params.set('sector','hospitality');
    if(s){
      params.set('horizon',s.hLabel);
      params.set('curr',s.curr);
      params.set('amount',String(s.amount));
      params.set('months',String(s.months));
      params.set('rate',String(s.rate));
      params.set('sim',L==='ar'?s.summaryAr:(L==='en'?s.summaryEn:s.summaryId));
    }
    location.hash='#/investor?'+params.toString();
    return;
  }
  const ph=e.target.closest('[data-pick-horizon]');
  if(ph){
    const sel=$('#invHorizon'); if(sel){
      const m=Array.from(sel.options).find(o=>o.value===ph.dataset.pickHorizon||o.value.includes(ph.dataset.pickHorizon));
      if(m)sel.value=m.value;
    }
    const fw=$('#investorFormWrap'); if(fw)fw.scrollIntoView({behavior:'smooth',block:'start'});
    toast('Horizon '+ph.dataset.pickHorizon+' dipilih.');
  }
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-invest-scroll]');if(b){const t=document.getElementById(b.dataset.investScroll);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});}});
