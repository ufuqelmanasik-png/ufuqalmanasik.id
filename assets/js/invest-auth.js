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
function invSourceLink(key){const s=INVEST_SOURCES[key];return s?`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.agency)}</a>`:''}
function invSourceList(keys){const seen=new Set();return (keys||[]).filter(k=>INVEST_SOURCES[k]&&!seen.has(k)&&seen.add(k)).map(k=>{const s=INVEST_SOURCES[k];return `<div class="invest-source"><b>${esc(s.agency)}</b><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></div>`}).join('')}
function invMetric(m){return `<div class="invest-stat"><b>${esc(m[0])}</b><span>${esc(m[1])}</span>${invSourceLink(m[2])}</div>`}
function invIcon(id){const map={hospitality:'hotel',transport:'bus',logistics:'grid',retail:'star',manufacturing:'mosque'};return ICONS[map[id]]||ICONS.grid}
function invSectorCard(s){
  return `<article class="invest-sector-card">
    <div class="invest-sector-top"><div><span class="potensi">${esc(s.potential)}</span><h3>${esc(s.name)}</h3></div><div class="invest-sector-icon">${invIcon(s.id)}</div></div>
    <p>${esc(s.summary)}</p>
    <div class="invest-codes">${s.codes.slice(0,7).map(c=>`<span class="invest-code-pill">${esc(c[0])}</span>`).join('')}${s.codes.length>7?`<span class="invest-code-pill">+${s.codes.length-7}</span>`:''}</div>
    <div class="invest-sector-meta"><span>${s.codes.length} kode CR</span><span>data resmi 2024–2026</span></div>
    <a class="btn btn-primary btn-sm" href="#/investor?sector=${encodeURIComponent(s.id)}">Buka halaman investor ${esc(s.short)}</a>
  </article>`;
}
function invTiersHtml(){
  return `<div class="invest-stage-list">${INVEST_TIERS.map(t=>`<div class="invest-stage"><div class="num">${t.n}</div><div><b>${esc(t.name)}</b><small>${esc(t.time)} · ${esc(t.pic)}</small><p>${esc(t.desc)}</p><div class="out">Output: ${esc(t.out)}</div></div></div>`).join('')}</div>`;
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
  const site=(typeof CMS!=='undefined'&&CMS&&CMS.site)?CMS.site:{};
  const cfg=getInvestCfg();
  const wa=String(cfg.picWhatsapp||site.whatsapp||'').replace(/\D/g,'');
  const email=cfg.picEmail||site.email||'';
  const meet=safeUrl(cfg.meetingUrl);
  const broc=safeUrl(cfg.brochureUrl);
  return `<div class="invest-pic"><span class="invest-eyebrow">PIC khusus · ekspansi berjenjang</span><h3>${esc(cfg.picName||INVEST_PIC.name)}</h3><p>${esc(cfg.picScope||INVEST_PIC.scope)}</p><div class="who"><div class="avatar">${esc(INVEST_PIC.initials)}</div><div><b>${esc(cfg.picRole||INVEST_PIC.role)}</b><small>Kontak awal: ${email?`<a href="mailto:${esc(email)}">${esc(email)}</a>`:'email situs'}</small></div></div><div class="auth-actions" style="margin:8px 0 10px">${wa?`<a class="btn btn-primary btn-sm" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">WhatsApp PIC Investasi</a>`:''}${meet?`<a class="btn btn-ghost btn-sm" href="${esc(meet)}" target="_blank" rel="noopener">Jadwalkan Diskusi</a>`:''}${broc?`<a class="btn btn-ghost btn-sm" href="${esc(broc)}" target="_blank" rel="noopener">Unduh Pitch Deck</a>`:''}<a class="btn btn-ghost btn-sm" href="#/masuk">Login PIC</a></div><div class="invest-pic-tier">${INVEST_PIC.tiers.map(t=>`<div><span>${t.n}</span><div><b>${esc(t.name)}</b> — ${esc(t.desc)}</div></div>`).join('')}</div><p class="auth-note" style="margin-top:8px">Semua permintaan investor otomatis masuk ke antrean bidang <b>Investasi &amp; Ekspansi Usaha</b>. Pengaturan teks, proyek, dan tautan Pitch Deck dapat diubah kapan saja lewat <a href="#/kelola">Kelola Konten</a>.</p></div>`;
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

function invPublicClueBandHtml(){
  return `<section class="inv-clue-band" id="investClue">
    <div class="inv-clue-head">
      <span class="inv-clue-badge">Brief Eksklusif 2026–2027 · Akses Terbatas</span>
      <h2>5 Pilar Peluang Bisnis Arab Saudi dengan Pasar Captive Jemaah &amp; PMI</h2>
      <p>Ufuq Almanasik telah menyusun kajian model bisnis 1 musim (April 2026 – Maret 2027) pada 5 sektor kebutuhan utama ekosistem Haji, Umroh, dan Pekerja Migran Indonesia di Arab Saudi. Rincian proyeksi keuangan lengkap tersedia khusus bagi calon investor yang mengajukan permintaan resmi melalui PIC Investasi.</p>
    </div>
    <div class="inv-clue-kpis">
      <div class="inv-clue-kpi"><b>5 Pilar</b><span>Ekosistem saling terhubung (Penukaran Uang, Visa, Hotel, F&amp;B, Seat Pesawat)</span></div>
      <div class="inv-clue-kpi"><b>Hingga 60%</b><span>Indikasi porsi bagi hasil investor per musim (sesuai skema &amp; uji tuntas)</span></div>
      <div class="inv-clue-kpi"><b>Mulai SAR 500 Rb</b><span>Opsi masuk per pilar bisnis atau kolaborasi konsorsium multi-pilar</span></div>
    </div>
    <div class="inv-clue-grid">
      ${SAUDI_DECK_PILLARS.map(p=>`<article class="inv-clue-card">
        <div class="inv-clue-num">Pilar 0${p.no} · ${esc(p.horizon)}</div>
        <h3>${esc(p.name)}</h3>
        <div class="inv-clue-seg">Segmen: ${esc(p.segment)}</div>
        <p>${esc(p.clue)}</p>
        <div class="inv-clue-lock"><span>🔒 Proyeksi arus kas &amp; laba-rugi 12 bulan tersedia via PIC Investasi</span></div>
      </article>`).join('')}
    </div>
    <div class="inv-clue-cta">
      <div><b>Tertarik mempelajari angka proyeksi, kebutuhan modal, dan skema bagi hasil tiap pilar?</b><span>Ajukan permintaan proposal resmi — PIC Investasi &amp; Ekspansi Usaha akan mengirimkan dokumen pitching lengkap setelah verifikasi singkat.</span></div>
      <a class="btn btn-primary" href="#/investor?sector=hospitality&horizon=Jangka%20Menengah&deal=${encodeURIComponent('Proposal 5 Pilar Peluang Bisnis Arab Saudi 2026–2027')}">Minta Proposal Lengkap ke PIC</a>
    </div>
  </section>`;
}

let pitchState={scope:'all',investorName:'',investorPhone:'',investorEmail:'',currency:'both',note:''};

function buildPitchText(){
  const cfg=getInvestCfg();
  const site=(typeof CMS!=='undefined'&&CMS&&CMS.site)?CMS.site:{};
  const u=typeof authUser==='function'?authUser():null;
  const picLabel=cfg.picName||'PIC Investasi & Ekspansi Usaha';
  const picEmail=cfg.picEmail||site.email||'ufuqalmanasik@gmail.com';
  const picWa=cfg.picWhatsapp||site.whatsapp||'';
  const greeting=pitchState.investorName?`Yth. Bapak/Ibu ${pitchState.investorName},`:'Yth. Bapak/Ibu Calon Investor & Mitra Strategis,';
  const curr=pitchState.currency||'both';
  const fmtPair=(sar,idr)=>curr==='idr'?idr:(curr==='sar'?sar:`${idr} (${sar})`);

  let body='';
  if(pitchState.scope==='all'){
    const rows=SAUDI_DECK_PILLARS.map(p=>`${p.no}. *${p.name}*\n   • Segmen: ${p.segment}\n   • Kebutuhan Modal: ${fmtPair(p.modalSar,p.modalIdr)}\n   • Proyeksi Laba Bersih/Musim: ${fmtPair(p.netSar,p.netIdr)}\n   • Proyeksi Bagi Hasil Investor (60%): ${fmtPair(p.shareSar,p.shareIdr)}`).join('\n\n');
    body=`${greeting}

Perkenalkan, kami dari *Ufuq Almanasik (${picLabel})* menyampaikan ringkasan proposal peluang kerja sama & investasi ekosistem bisnis di Arab Saudi untuk periode *${SAUDI_DECK_META.period}*.

*RINGKASAN 5 PILAR PELUANG BISNIS ARAB SAUDI:*

${rows}

*TOTAL GABUNGAN 5 PILAR (1 MUSIM):*
• Total Kebutuhan Modal: ${fmtPair(SAUDI_DECK_META.totalModalSar,SAUDI_DECK_META.totalModalIdr)}
• Proyeksi Pendapatan Kotor: ${fmtPair(SAUDI_DECK_META.totalGrossSar,SAUDI_DECK_META.totalGrossIdr)}
• Proyeksi Laba Bersih: ${fmtPair(SAUDI_DECK_META.totalNetSar,SAUDI_DECK_META.totalNetIdr)}
• Proyeksi Bagi Hasil Investor (60%): ${fmtPair(SAUDI_DECK_META.totalShareSar,SAUDI_DECK_META.totalShareIdr)}

*MODEL PARTISIPASI:*
Investor dapat memilih masuk pada *1 pilar spesifik* (mulai SAR 500.000 / ~Rp 2,175 M) maupun kolaborasi *lintas pilar / konsorsium* dengan tahapan transparan: Screening & NDA → Due Diligence → Struktur Akad/Legalitas → Operasional & Pelaporan Berkala.`;
  }else{
    const p=SAUDI_DECK_PILLARS.find(x=>x.id===pitchState.scope)||SAUDI_DECK_PILLARS[0];
    body=`${greeting}

Perkenalkan, kami dari *Ufuq Almanasik (${picLabel})* menyampaikan ringkasan proposal peluang investasi khusus untuk pilar *${p.name}* di Arab Saudi periode *${SAUDI_DECK_META.period}*.

*PROFIL PELUANG:*
• Pilar Usaha: ${p.name} (${p.horizon})
• Target Segmen Pasar: ${p.segment}
• Kebutuhan Modal: ${fmtPair(p.modalSar,p.modalIdr)}
• Proyeksi Pendapatan Kotor Semusim: ${fmtPair(p.grossSar,p.grossIdr)}
• Proyeksi Laba Bersih Semusim: ${fmtPair(p.netSar,p.netIdr)}
• Proyeksi Bagi Hasil Investor (60%): ${fmtPair(p.shareSar,p.shareIdr)}

*POIN UTAMA & ASUMSI OPERASIONAL:*
${p.highlights.map(h=>'• '+h).join('\n')}

*TAHAPAN LANJUTAN:*
1. Penjadwalan paparan detail arus kas 12 bulan & penandatanganan NDA.
2. Uji tuntas legalitas, struktur kemitraan, dan kesepakatan akad tertulis.
3. Eksekusi operasional & pelaporan kinerja berkala.`;
  }

  if(pitchState.note)body+=`\n\n*Catatan Tambahan:*\n${pitchState.note}`;
  body+=`\n\n*Disclaimer:* Angka proyeksi di atas merupakan estimasi model bisnis internal untuk bahan diskusi awal, bukan penawaran efek ataupun jaminan imbal hasil tetap. Nilai akhir mengikuti hasil uji tuntas dan kesepakatan tertulis.

Hormat kami,
${u&&u.name?u.name+' — ':''}${picLabel}
Ufuq Almanasik · https://ufuqalmanasik.id/investasi.html${picWa?'\nWhatsApp: '+picWa:''}${picEmail?'\nEmail: '+picEmail:''}`;
  return body;
}

function openPrintableProposalPdf(){
  const cfg=getInvestCfg();
  const site=(typeof CMS!=='undefined'&&CMS&&CMS.site)?CMS.site:{};
  const u=typeof authUser==='function'?authUser():null;
  const picLabel=cfg.picName||'PIC Investasi & Ekspansi Usaha';
  const picEmail=cfg.picEmail||site.email||'ufuqalmanasik@gmail.com';
  const picWa=cfg.picWhatsapp||site.whatsapp||'';
  const curr=pitchState.currency||'both';
  const fmtPair=(sar,idr)=>curr==='idr'?idr:(curr==='sar'?sar:`${idr}<br><small style="color:#64748b">${sar}</small>`);
  const items=pitchState.scope==='all'?SAUDI_DECK_PILLARS:SAUDI_DECK_PILLARS.filter(p=>p.id===pitchState.scope);
  const titleText=pitchState.scope==='all'?'Proposal Peluang Investasi — 5 Pilar Bisnis Arab Saudi (2026–2027)':('Proposal Peluang Investasi — '+items[0].name);
  const toText=pitchState.investorName?`Disiapkan Khusus Untuk: <b>${esc(pitchState.investorName)}</b>`:'Dokumen Ringkasan Eksekutif Calon Investor & Mitra Strategis';
  const totalRow=pitchState.scope==='all'?`<tr style="background:#eef8f2;font-weight:700"><td colspan="2">TOTAL 5 PILAR (1 MUSIM)</td><td>${fmtPair(SAUDI_DECK_META.totalModalSar,SAUDI_DECK_META.totalModalIdr)}</td><td>${fmtPair(SAUDI_DECK_META.totalNetSar,SAUDI_DECK_META.totalNetIdr)}</td><td>${fmtPair(SAUDI_DECK_META.totalShareSar,SAUDI_DECK_META.totalShareIdr)}</td></tr>`:'';
  const htmlDoc=`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${esc(titleText)} — Ufuq Almanasik</title>
  <style>
    @page{size:A4;margin:16mm}
    body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;line-height:1.5;font-size:12.5px;margin:0}
    .hdr{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #136942;padding-bottom:12px;margin-bottom:16px}
    .hdr-brand{display:flex;align-items:center;gap:12px}
    .hdr-brand img{width:46px;height:50px;object-fit:contain}
    .hdr h1{margin:0;font-size:18px;color:#136942}
    .hdr small{color:#64748b;display:block}
    .hero{background:#f4faf7;border:1px solid #cce5d8;border-radius:12px;padding:14px 16px;margin-bottom:16px}
    .hero h2{margin:0 0 6px;font-size:16px;color:#0f172a}
    .hero p{margin:0;color:#334155}
    table{width:100%;border-collapse:collapse;margin:12px 0 16px;font-size:11.5px}
    th,td{border:1px solid #cbd5e1;padding:8px 9px;text-align:left;vertical-align:top}
    th{background:#136942;color:#fff;font-weight:700}
    .sec-title{font-size:14px;color:#136942;margin:16px 0 8px;border-left:4px solid #d99a1e;padding-left:8px}
    .pillar-box{border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;margin-bottom:10px;page-break-inside:avoid}
    .pillar-box h4{margin:0 0 4px;font-size:13px;color:#0f172a}
    .pillar-box ul{margin:6px 0 0;padding-left:18px}
    .note{background:#fefce8;border:1px solid #fde047;border-radius:10px;padding:10px 12px;font-size:11px;color:#713f12;margin-top:14px}
    .foot{margin-top:16px;padding-top:10px;border-top:1px solid #cbd5e1;display:flex;justify-content:space-between;font-size:11px;color:#475569}
    .no-print{margin-bottom:12px;text-align:right}
    @media print{.no-print{display:none}}
  </style></head><body>
  <div class="no-print"><button onclick="window.print()" style="background:#136942;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-weight:700;cursor:pointer">Cetak / Simpan sebagai PDF</button></div>
  <div class="hdr">
    <div class="hdr-brand"><img src="/assets/logo.png" alt="Logo"><div><h1>UFUQ ALMANASIK</h1><small>شركة أفق المناسك للخدمات التجارية · Investasi &amp; Ekspansi Usaha</small></div></div>
    <div style="text-align:right;font-size:11px;color:#475569"><b>CONFIDENTIAL PITCH</b><br>Periode: ${esc(SAUDI_DECK_META.period)}</div>
  </div>
  <div class="hero">
    <h2>${esc(titleText)}</h2>
    <p>${toText}. Materi ini merangkum proyeksi indikatif ekosistem layanan jemaah Haji, Umroh, Travel, dan PMI di Arab Saudi dengan skema bagi hasil investor indikatif 60%.</p>
    ${pitchState.note?`<p style="margin-top:8px"><b>Catatan Khusus:</b> ${esc(pitchState.note)}</p>`:''}
  </div>
  <h3 class="sec-title">Ringkasan Proyeksi Keuangan Semusim (Asumsi Kurs Rp 4.350 / SAR)</h3>
  <table>
    <thead><tr><th>Pilar Bisnis</th><th>Segmen Pasar</th><th>Kebutuhan Modal</th><th>Proyeksi Laba Bersih</th><th>Bagi Hasil Investor (60%)</th></tr></thead>
    <tbody>
      ${items.map(p=>`<tr><td><b>${esc(p.name)}</b><br><small>${esc(p.horizon)}</small></td><td>${esc(p.segment)}</td><td>${fmtPair(p.modalSar,p.modalIdr)}</td><td>${fmtPair(p.netSar,p.netIdr)}</td><td><b>${fmtPair(p.shareSar,p.shareIdr)}</b></td></tr>`).join('')}
      ${totalRow}
    </tbody>
  </table>
  <h3 class="sec-title">Rincian Asumsi &amp; Keunggulan Operasional</h3>
  ${items.map(p=>`<div class="pillar-box"><h4>${p.no}. ${esc(p.name)}</h4><div style="font-size:11.5px;color:#475569">Segmen: ${esc(p.segment)} · Pendapatan Kotor Semusim: ${esc(p.grossIdr)} (${esc(p.grossSar)})</div><ul>${p.highlights.map(h=>`<li>${esc(h)}</li>`).join('')}</ul></div>`).join('')}
  <h3 class="sec-title">Alur Kemitraan Berjenjang (5 Tahap)</h3>
  <ol style="margin:0;padding-left:18px">
    <li><b>Discovery &amp; NDA:</b> Presentasi rinci arus kas 12 bulan, validasi kode CR, dan penandatanganan NDA.</li>
    <li><b>Kemitraan &amp; Perizinan:</b> Penetapan struktur usaha, akad tertulis, serta kelengkapan legalitas/MISA.</li>
    <li><b>Pilot Komersial:</b> Eksekusi awal terukur bersama PIC bidang teknis &amp; PIC Finance.</li>
    <li><b>Skala &amp; Tata Kelola:</b> Operasional penuh dengan laporan kinerja berkala.</li>
    <li><b>Ekspansi Multi-Musim:</b> Replikasi lintas musim dan perluasan lini layanan di Arab Saudi.</li>
  </ol>
  <div class="note"><b>Disclaimer Penting:</b> Dokumen ini merupakan bahan presentasi dan estimasi proyeksi internal untuk keperluan diskusi awal, bukan penawaran efek kepada publik maupun jaminan imbal hasil tetap. Seluruh angka, struktur bagi hasil, dan ketentuan hukum/pajak akan dikonfirmasi melalui proses due diligence dan perjanjian tertulis para pihak.</div>
  <div class="foot">
    <div><b>Kontak PIC:</b> ${esc(u&&u.name?u.name+' — ':'')}${esc(picLabel)}<br>Email: ${esc(picEmail)}${picWa?' · WhatsApp: '+esc(picWa):''}</div>
    <div style="text-align:right">https://ufuqalmanasik.id/investasi.html<br>Dicetak: ${new Date().toLocaleDateString('id-ID')}</div>
  </div>
  </body></html>`;
  const w=window.open('','_blank','width=960,height=780');
  if(!w){toast('Izinkan pop-up browser untuk mencetak Proposal PDF.');return;}
  w.document.open();
  w.document.write(htmlDoc);
  w.document.close();
  setTimeout(()=>{try{w.focus();w.print();}catch(e){}},350);
}

function renderInvestPitchKit(){
  const u=authUser();
  if(!u||(u.role!=='super_admin'&&u.division!=='investment')){
    toast('Akses khusus Super Admin & PIC Investasi.');
    return;
  }
  const wrap=$('#orderList'); if(!wrap)return;
  const text=buildPitchText();
  const scopeOpts=`<option value="all"${pitchState.scope==='all'?' selected':''}>Paket Lengkap — Seluruh 5 Pilar Bisnis Arab Saudi (SAR 7,1 Jt / Rp 30,88 M)</option>`+SAUDI_DECK_PILLARS.map(p=>`<option value="${p.id}"${pitchState.scope===p.id?' selected':''}>Pilar 0${p.no} — ${esc(p.name)} (${esc(p.modalSar)} / ${esc(p.modalIdr)})</option>`).join('');
  wrap.innerHTML=`<div class="pitch-kit-card">
    <div class="pitch-kit-head">
      <div>
        <span class="inv-horizon-tag">Khusus PIC Investasi &amp; Super Admin</span>
        <h3>Kit Proposal Siap Kirim — Saudi Arabia Business Opportunity (2026–2027)</h3>
        <p>Diolah langsung dari deck proyeksi 5 pilar bisnis Arab Saudi (Penukaran Uang, Provider Visa, Sewa Hotel, Restoran &amp; Dapur, Booking Seat Pesawat). Pilih cakupan pilar, isi nama calon investor, lalu kirim lewat WhatsApp, Email, atau cetak sebagai PDF eksekutif.</p>
      </div>
    </div>

    <div class="pitch-summary-strip">
      <div><span>Total Modal 5 Pilar</span><b>${esc(SAUDI_DECK_META.totalModalSar)}</b><small>${esc(SAUDI_DECK_META.totalModalIdr)}</small></div>
      <div><span>Proyeksi Laba Bersih</span><b>${esc(SAUDI_DECK_META.totalNetSar)}</b><small>${esc(SAUDI_DECK_META.totalNetIdr)}</small></div>
      <div><span>Porsi Investor (60%)</span><b>${esc(SAUDI_DECK_META.totalShareSar)}</b><small>${esc(SAUDI_DECK_META.totalShareIdr)}</small></div>
      <div><span>Periode Model</span><b>1 Musim</b><small>Apr 2026 – Mar 2027</small></div>
    </div>

    <div class="pitch-audit-note">
      <b>Catatan Audit Internal PIC (tidak ikut terkirim ke investor):</b> Sebelum finalisasi <i>due diligence</i>, harap pastikan bersama tim Finance: (1) pada deck sumber, Laba Bersih Restoran &amp; Dapur tercantum SAR 1.847.783 di halaman rincian (hal. 6) sedangkan di tabel Summary (hal. 8) tercatat SAR 1.144.557 (proposal ini menggunakan angka konservatif Summary SAR 1.144.557); (2) pada slide Booking Seat Pesawat (hal. 7) label satuan tertulis MYR namun dikonversi setara kurs 4.350 di tabel Summary SAR (hal. 8).
    </div>

    <div class="form-grid" style="margin-top:12px">
      <div class="field cms-wide"><label for="pitchScope">Pilih Cakupan Proposal *</label><select id="pitchScope">${scopeOpts}</select></div>
      <div class="field"><label for="pitchInvName">Nama Calon Investor / Perusahaan</label><input id="pitchInvName" value="${esc(pitchState.investorName)}" placeholder="Mis. Bapak Ahmad / PT Maju Bersama"></div>
      <div class="field"><label for="pitchCurr">Format Mata Uang</label><select id="pitchCurr"><option value="both"${pitchState.currency==='both'?' selected':''}>IDR + SAR (Lengkap)</option><option value="idr"${pitchState.currency==='idr'?' selected':''}>Rupiah (IDR) saja</option><option value="sar"${pitchState.currency==='sar'?' selected':''}>Riyal (SAR) saja</option></select></div>
      <div class="field"><label for="pitchInvPhone">No. WhatsApp Investor (opsional)</label><input id="pitchInvPhone" value="${esc(pitchState.investorPhone)}" placeholder="62812... (untuk kirim WA langsung)"></div>
      <div class="field"><label for="pitchInvEmail">Email Investor (opsional)</label><input id="pitchInvEmail" type="email" value="${esc(pitchState.investorEmail)}" placeholder="investor@perusahaan.com"></div>
      <div class="field cms-wide"><label for="pitchNote">Catatan Tambahan / Ajakan Jadwal Pertemuan (opsional)</label><input id="pitchNote" value="${esc(pitchState.note)}" placeholder="Mis. Kami siap presentasi via Zoom / pertemuan langsung pekan depan."></div>
    </div>

    <div class="field" style="margin-top:10px">
      <label for="pitchPreview">Pratinjau Proposal Siap Kirim (bisa diedit langsung sebelum disalin/dikirim)</label>
      <textarea id="pitchPreview" rows="13" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:1.5">${esc(text)}</textarea>
    </div>

    <div class="pitch-actions">
      <button type="button" class="btn btn-primary btn-sm" id="pitchCopyBtn">Salin Teks Pitching</button>
      <button type="button" class="btn btn-primary btn-sm" id="pitchWaBtn" style="background:#16a34a;border-color:#16a34a">Kirim via WhatsApp</button>
      <button type="button" class="btn btn-ghost btn-sm" id="pitchEmailBtn">Buka Draft Email</button>
      <button type="button" class="btn btn-ghost btn-sm" id="pitchPdfBtn">Cetak / Simpan Proposal PDF</button>
    </div>
  </div>`;
}

function invHorizonsHtml(onInvestorPage){
  const list=getInvestHorizons();
  return `<div class="inv-horizon-grid">${list.map(h=>{
    const pts=Array.isArray(h.points)?h.points:[];
    const shortLabel=String(h.tag||h.title||'Horizon').split('·')[0].trim();
    return `<article class="inv-horizon-card ${esc(h.cls||'mid')}">
      <div>
        <div class="inv-card-top">
          <span class="inv-horizon-tag">${esc(h.tag||shortLabel)}</span>
          ${h.status?`<span class="inv-status-pill ${invStatusCls(h.status)}">${esc(h.status)}</span>`:''}
        </div>
        <h3>${esc(h.title)}</h3>
        <p>${esc(h.desc)}</p>
        ${(h.minTicket||h.tenor||h.estReturn)?`<div class="inv-meta-box">
          ${h.minTicket?`<div><span>Partisipasi minimal</span><b>${esc(h.minTicket)}</b></div>`:''}
          ${h.tenor?`<div><span>Tenor indikatif</span><b>${esc(h.tenor)}</b></div>`:''}
          ${h.estReturn?`<div class="wide"><span>Skema hasil</span><b>${esc(h.estReturn)}</b></div>`:''}
        </div>`:''}
        ${pts.length?`<ul>${pts.map(pt=>`<li>${esc(pt)}</li>`).join('')}</ul>`:''}
      </div>
      <div>
        ${onInvestorPage
          ? `<button type="button" class="btn btn-primary btn-sm btn-block" data-pick-horizon="${esc(h.tag||shortLabel)}">Pilih ${esc(shortLabel)}</button>`
          : `<a class="btn btn-primary btn-sm btn-block" href="#/investor?sector=hospitality&horizon=${encodeURIComponent(h.tag||shortLabel)}">Ajukan Minat ${esc(shortLabel)}</a>`}
      </div>
    </article>`;
  }).join('')}</div>`;
}
let invDealFilter='Semua';
function invDealsSectionHtml(){
  const deals=getInvestDeals();
  if(!deals.length)return '';
  const filters=['Semua','Jangka Pendek','Jangka Menengah','Jangka Panjang'];
  const filtered=invDealFilter==='Semua'?deals:deals.filter(d=>String(d.horizon||'')===invDealFilter);
  const cards=filtered.length?filtered.map(d=>{
    const hs=Array.isArray(d.highlights)?d.highlights:[];
    const doc=safeUrl(d.docUrl);
    const sec=INVEST_SECTORS.find(x=>x.id===d.sector);
    return `<article class="inv-deal-card">
      <div>
        <div class="inv-card-top">
          <span class="inv-horizon-tag">${esc(d.horizon||'Kemitraan')}</span>
          <span class="inv-status-pill ${invStatusCls(d.status)}">${esc(d.status||'Dibuka')}</span>
        </div>
        <h3>${esc(d.title)}</h3>
        <p class="inv-deal-loc">${esc(d.location||'Indonesia – Arab Saudi')}${sec?' · '+esc(sec.short):''}</p>
        <p>${esc(d.summary)}</p>
        <div class="inv-meta-box">
          ${d.minCapital?`<div><span>Minimal partisipasi</span><b>${esc(d.minCapital)}</b></div>`:''}
          ${d.targetCapital?`<div><span>Target proyek</span><b>${esc(d.targetCapital)}</b></div>`:''}
          ${d.model?`<div class="wide"><span>Model kerja sama</span><b>${esc(d.model)}</b></div>`:''}
        </div>
        ${hs.length?`<ul class="inv-deal-ul">${hs.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
      </div>
      <div class="inv-deal-actions">
        <a class="btn btn-primary btn-sm" href="#/investor?sector=${encodeURIComponent(d.sector||'hospitality')}&horizon=${encodeURIComponent(d.horizon||'')}&deal=${encodeURIComponent(d.title||'')}">Ajukan Minat Proyek Ini</a>
        ${doc?`<a class="btn btn-ghost btn-sm" href="${esc(doc)}" target="_blank" rel="noopener">Lihat Teaser PDF</a>`:''}
      </div>
    </article>`;
  }).join(''):`<div class="invest-panel"><p style="margin:0;color:var(--muted)">Belum ada proyek pada kategori <b>${esc(invDealFilter)}</b>. Pilih kategori lain atau tambahkan melalui menu Kelola Konten.</p></div>`;
  return `<div class="invest-section-head" id="investProyek"><div><h2>Katalog Proyek &amp; Kerja Sama Indonesia–Arab Saudi</h2><p>Daftar peluang yang sedang dibuka atau dalam tahap kurasi. Seluruh proyek dapat disesuaikan langsung dari panel Kelola Konten.</p></div></div>
    <div class="inv-deal-filters" role="tablist" aria-label="Filter horizon proyek">${filters.map(f=>`<button type="button" class="inv-filter-btn${f===invDealFilter?' active':''}" data-inv-deal-filter="${esc(f)}">${esc(f)}</button>`).join('')}</div>
    <div class="inv-deal-grid">${cards}</div>`;
}
function invSimulatorHtml(){
  const cfg=getInvestCfg();
  if(cfg.showSimulator===false)return '';
  return `<div class="invest-section-head" id="investSim"><div><h2>Simulator Proyeksi Indikatif</h2><p>Alat bantu hitung cepat untuk memperkirakan skenario partisipasi sebelum berdiskusi dengan PIC Investasi.</p></div></div>
    <div class="inv-sim-card">
      <div class="inv-sim-grid">
        <div class="field"><label for="invSimCurr">Mata uang</label><select id="invSimCurr"><option value="IDR">Rupiah (IDR)</option><option value="USD">Dolar AS (USD)</option><option value="SAR">Riyal Saudi (SAR)</option></select></div>
        <div class="field"><label for="invSimAmount">Estimasi modal partisipasi</label><input id="invSimAmount" type="number" min="1" step="any" value="250000000"></div>
        <div class="field"><label for="invSimHorizon">Horizon skema</label><select id="invSimHorizon"><option value="pendek">Jangka Pendek (3–12 Bulan)</option><option value="menengah" selected>Jangka Menengah (1–3 Tahun)</option><option value="panjang">Jangka Panjang (3–5+ Tahun)</option></select></div>
        <div class="field"><label for="invSimMonths">Durasi simulasi (bulan)</label><input id="invSimMonths" type="number" min="3" max="72" value="18"></div>
        <div class="field cms-wide"><label for="invSimRate">Asumsi proyeksi margin tahunan indikatif: <b id="invSimRateLbl">12% / tahun</b></label><input id="invSimRate" type="range" min="4" max="24" step="1" value="12"></div>
      </div>
      <div class="inv-sim-result" id="invSimResult"></div>
      <div class="inv-sim-foot">
        <small><b>Catatan:</b> Perhitungan ini hanya simulasi ilustratif untuk bahan diskusi awal, bukan penawaran efek ataupun jaminan imbal hasil.</small>
        <button type="button" class="btn btn-primary btn-sm" id="invSimSendBtn">Kirim Hasil Simulasi ke PIC Investasi</button>
      </div>
    </div>`;
}
function fmtSimMoney(val,curr){
  const n=Math.round(Number(val)||0);
  if(curr==='USD')return 'USD '+n.toLocaleString('en-US');
  if(curr==='SAR')return 'SAR '+n.toLocaleString('en-US');
  return 'Rp '+n.toLocaleString('id-ID');
}
function updateInvSim(){
  const out=$('#invSimResult'); if(!out)return;
  const curr=($('#invSimCurr')&&$('#invSimCurr').value)||'IDR';
  const amount=Math.max(0,parseFloat(($('#invSimAmount')&&$('#invSimAmount').value)||0)||0);
  const months=Math.max(1,Math.min(120,parseInt(($('#invSimMonths')&&$('#invSimMonths').value)||12,10)||12));
  const rate=Math.max(1,Math.min(50,parseFloat(($('#invSimRate')&&$('#invSimRate').value)||12)||12));
  const lbl=$('#invSimRateLbl'); if(lbl)lbl.textContent=rate+'% / tahun';
  const years=months/12;
  const consGain=amount*(Math.max(2,rate*0.7)/100)*years;
  const modGain=amount*(rate/100)*years;
  out.innerHTML=`
    <div class="inv-sim-kpi"><span>Modal awal</span><b>${esc(fmtSimMoney(amount,curr))}</b><small>Durasi ${months} bulan</small></div>
    <div class="inv-sim-kpi"><span>Skenario konservatif (${Math.max(2,Math.round(rate*0.7))}%/thn)</span><b>${esc(fmtSimMoney(amount+consGain,curr))}</b><small>Estimasi hasil +${esc(fmtSimMoney(consGain,curr))}</small></div>
    <div class="inv-sim-kpi accent"><span>Skenario moderat (${rate}%/thn)</span><b>${esc(fmtSimMoney(amount+modGain,curr))}</b><small>Estimasi hasil +${esc(fmtSimMoney(modGain,curr))}</small></div>`;
}
function invFaqSectionHtml(){
  const faqs=getInvestFaqs();
  if(!faqs.length)return '';
  return `<div class="invest-section-head" id="investFaq"><div><h2>FAQ Investasi &amp; Kemitraan</h2><p>Jawaban singkat atas pertanyaan yang paling sering diajukan calon investor dan mitra.</p></div></div>
    <div class="inv-faq-list">${faqs.map((f,i)=>`<details class="inv-faq-item"${i===0?' open':''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>`;
}
function invPublishedUpdatesHtml(){
  const approvedFromDrafts=(Array.isArray(drafts)?drafts:[]).filter(d=>d.status==='approved'&&d.targetPage==='investasi');
  const pub=approvedFromDrafts.length?approvedFromDrafts:(Array.isArray(window.__ufuqPublicUpdates)?window.__ufuqPublicUpdates:[]);
  if(!pub.length)return '';
  return `<div class="invest-section-head"><div><h2>Update Kerja Sama Indonesia–Arab Saudi &amp; Materi PIC</h2><p>Materi perkembangan proyek dan peluang kerja sama yang dikoordinasikan antara PIC Investasi dan PIC Konten.</p></div></div>
    <div class="inv-update-grid">${pub.map(u=>`<article class="inv-update-card"><span class="inv-horizon-tag">${esc(u.category||'Kerja Sama Indonesia–Saudi')}</span><h4>${esc(u.title)}</h4><p>${esc(u.body)}</p><small style="display:block;margin-top:8px;color:var(--muted)">${u.ts?esc(fmtDate(u.ts)):''}</small></article>`).join('')}</div>`;
}
function renderInvestasi(){
  const wrap=$('#investWrap');if(!wrap)return;
  const cfg=getInvestCfg();
  const broc=safeUrl(cfg.brochureUrl), meet=safeUrl(cfg.meetingUrl);
  const macro=[['100 jt','wisatawan 2024; target 150 jt 2030','spaTourism'],['19,5 jt','jamaah luar negeri 2025','pep'],['140,9 jt','penumpang bandara 2025','gastatAir'],['59','pusat logistik direncanakan','mot']];
  const allCodes=INVEST_SECTORS.reduce((a,s)=>a.concat(s.codes),[]);
  const allSources=Array.from(new Set([].concat(...INVEST_SECTORS.map(s=>s.sources)).concat(['misa','vision2030','datasaudiTransport'])));
  const crHtml=cfg.showCrMap===false?'':`<div class="invest-panel" id="investorPeta"><h3>Peta 38 kode aktivitas CR</h3><p>Kode di bawah ini dipetakan dari daftar CR Activities resmi. CR adalah pintu masuk registrasi usaha; izin sektoral dan kepemilikan asing tetap mengikuti ketentuan instansi terkait.</p><details class="invest-code-details"><summary>Lihat ${allCodes.length} kode aktivitas (per bidang)</summary>${INVEST_SECTORS.map(s=>`<h4 style="font-size:12px;margin:12px 0 3px;color:var(--teal-800)">${esc(s.name)} (${s.codes.length})</h4><table class="invest-code-table"><thead><tr><th>Kode</th><th>Aktivitas (CR)</th></tr></thead><tbody>${s.codes.map(c=>`<tr><td>${esc(c[0])}</td><td>${esc(c[1])}</td></tr>`).join('')}</tbody></table>`).join('')}</details></div>`;
  const isAdm=typeof isSuper==='function'&&isSuper();
  wrap.innerHTML=`<div class="invest-hero"><span class="invest-eyebrow">${esc(cfg.eyebrow)}</span><h1>${esc(cfg.heroTitle)}</h1><p>${esc(cfg.heroDesc)}</p><div class="auth-actions" style="margin-top:14px"><a class="btn btn-primary" href="#/investor?sector=hospitality">Ajukan Minat Investor</a>${broc?`<a class="btn btn-ghost" href="${esc(broc)}" target="_blank" rel="noopener">Unduh Pitch Deck</a>`:''}${meet?`<a class="btn btn-ghost" href="${esc(meet)}" target="_blank" rel="noopener">Jadwalkan Diskusi</a>`:''}<button type="button" class="btn btn-ghost" data-invest-scroll="investProyek">Lihat Proyek Dibuka</button>${cfg.showCrMap!==false?`<button type="button" class="btn btn-ghost" data-invest-scroll="investorPeta">Peta 38 Kode CR</button>`:''}${isAdm?`<a class="btn btn-ghost" href="#/kelola">Sesuaikan Halaman (CMS)</a>`:''}</div></div>
    <div class="invest-macro">${macro.map(m=>`<div class="invest-stat"><b>${esc(m[0])}</b><span>${esc(m[1])}</span>${invSourceLink(m[2])}</div>`).join('')}</div>
    <p class="invest-macro-note">Data resmi dikutip dari SPA/Kementerian Pariwisata, Pilgrim Experience Program, GASTAT, dan Kementerian Transportasi &amp; Layanan Logistik. Kurun data 2024–2026; klik nama instansi untuk sumber. <b>Bukan nasihat investasi.</b></p>
    <div class="invest-section-head" id="investHorizon"><div><h2>Penawaran Investasi: Jangka Pendek, Menengah &amp; Panjang</h2><p>Pilih horizon kerja sama yang sesuai dengan kesiapan modal dan target ekspansi Anda di ekosistem Indonesia–Arab Saudi.</p></div></div>
    ${invHorizonsHtml(false)}
    ${invDealsSectionHtml()}
    ${invSimulatorHtml()}
    ${invPublishedUpdatesHtml()}
    <div class="invest-section-head" id="investBidang"><div><h2>5 Bidang Usaha Strategis (Berbasis CR Arab Saudi)</h2><p>Pilih bidang untuk membuka analisis lengkap, peluang masuk, regulasi, dan formulir minat investor.</p></div></div>
    <div class="invest-sector-grid">${INVEST_SECTORS.map(invSectorCard).join('')}</div>
    <div class="invest-section-head"><div><h2>Ekspansi Usaha Berjenjang</h2><p>Semua bidang memakai alur yang sama: dari validasi awal sampai entitas lokal dan multi-kota. PIC khusus mengawal tiap tahap.</p></div></div>
    <div class="invest-two-col"><div>${invTiersHtml()}</div><div>${invPicHtml()}</div></div>
    ${invFaqSectionHtml()}
    ${crHtml}
    <div class="invest-panel"><h3>Sumber Lintas Kementerian &amp; Otoritas</h3><p>Daftar berikut adalah sumber data dan pintu perizinan yang relevan. Verifikasi selalu ke laman resmi terbaru sebelum keputusan investasi.</p><div class="invest-source-list">${invSourceList(allSources)}</div></div>
    <div class="invest-disclaimer"><b>Catatan penting.</b> ${esc(cfg.disclaimer)}</div>`;
  updateInvSim();
  if(typeof window.ufuqAutoTranslatePage==='function')window.ufuqAutoTranslatePage();
}
function renderInvestor(sectorId,qs){
  const wrap=$('#investorWrap');if(!wrap)return;
  const cfg=getInvestCfg();
  let s=INVEST_SECTORS.find(x=>x.id===sectorId)||INVEST_SECTORS[0];
  const opts=INVEST_SECTORS.map(x=>`<option value="${x.id}"${x.id===s.id?' selected':''}>${esc(x.name)}</option>`).join('');
  const sourceKeys=Array.from(new Set(s.sources.concat(['misaManual','sbc'])));
  const horizons=getInvestHorizons();
  const hOpts=horizons.length?horizons.map(h=>`<option value="${esc(h.tag||h.title)}">${esc(h.tag||h.title)}</option>`).join(''):'<option value="Jangka Pendek · 3–12 Bulan">Jangka Pendek (3–12 Bulan)</option><option value="Jangka Menengah · 1–3 Tahun">Jangka Menengah (1–3 Tahun)</option><option value="Jangka Panjang · 3–5+ Tahun">Jangka Panjang (3–5+ Tahun)</option>';
  wrap.innerHTML=`<div class="auth-actions" style="margin:0 0 6px"><a class="btn btn-ghost btn-sm" href="#/investasi">← Kembali ke Halaman Investasi</a><button type="button" class="btn btn-ghost btn-sm" data-invest-scroll="investorFormWrap">Langsung ke Formulir Minat</button></div>
    <div class="investor-select"><label for="investorSectorSelect">Pilih bidang investor:</label><select id="investorSectorSelect">${opts}</select><span class="auth-note">Isi halaman mengikuti bidang yang dipilih.</span></div>
    <div class="investor-head"><span class="invest-eyebrow">Halaman khusus investor · ${esc(s.short)}</span><h1>${esc(s.name)}</h1><p>${esc(s.summary)}</p><div class="codes">${s.codes.map(c=>`<span class="invest-code-pill">${esc(c[0])}</span>`).join('')}</div></div>
    <div class="invest-macro">${s.metrics.slice(0,4).map(invMetric).join('')}</div>
    <div class="invest-panel"><h2>Potensi &amp; tesis investasi</h2><ul class="invest-list">${s.thesis.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="auth-note" style="margin-top:8px"><b>Potensi:</b> ${esc(s.potential)}</p></div>
    <div class="invest-section-head"><div><h2>Peluang yang sesuai</h2><p>Produk, kanal, dan model kemitraan yang dekat dengan kode aktivitas di atas.</p></div></div>
    <div class="investor-opps">${s.opportunities.map(o=>`<article class="investor-opp"><h3>${esc(o.title)}</h3><p>${esc(o.desc)}</p><div class="codes">${o.codes.map(c=>`<span class="invest-code-pill">${esc(c)}</span>`).join('')}</div></article>`).join('')}</div>
    <div class="invest-two-col" style="margin-top:14px"><div class="invest-panel"><h3>Model masuk yang lazim</h3><ul class="invest-list">${s.entryModels.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="invest-panel"><h3>Izin, mitra &amp; catatan sektoral</h3>${s.requirements.map(x=>`<div class="investor-requirement">${esc(x)}</div>`).join('')}</div></div>
    <div class="invest-panel"><h3>Risiko yang perlu diuji</h3><ul class="invest-list">${s.risks.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="invest-section-head"><div><h2>Pilihan Horizon Investasi</h2><p>Klik salah satu horizon di bawah untuk langsung memilihnya pada formulir minat investor.</p></div></div>
    ${invHorizonsHtml(true)}
    <div class="invest-section-head" id="investorTiers"><div><h2>Alur ekspansi berjenjang untuk bidang ini</h2><p>Bukan janji hasil — ini kerangka kerja PIC untuk menguji dan memperbesar peluang secara bertahap.</p></div></div>
    ${invTiersHtml()}
    ${invPicHtml()}
    <div class="invest-panel" id="investorFormWrap"><h3>Kirim minat investasi &amp; kerja sama — ${esc(s.short)}</h3><p>Data ini masuk ke antrean bidang <b>Investasi &amp; Ekspansi Usaha</b>. PIC akan melakukan screening awal; bukan penawaran final.</p><form class="investor-form" id="investorForm" novalidate><input type="hidden" name="sector" value="${esc(s.id)}"><div class="form-grid"><div class="field"><label for="invName">Nama lengkap *</label><input id="invName" name="name" autocomplete="name" required></div><div class="field"><label for="invCompany">Perusahaan / lembaga</label><input id="invCompany" name="company" autocomplete="organization"></div><div class="field"><label for="invEmail">Email *</label><input id="invEmail" name="email" type="email" autocomplete="email" required></div><div class="field"><label for="invPhone">WhatsApp *</label><input id="invPhone" name="phone" inputmode="tel" autocomplete="tel" required></div><div class="field"><label for="invCountry">Negara / kota</label><input id="invCountry" name="country" autocomplete="address-level2"></div><div class="field"><label for="invHorizon">Horizon investasi *</label><select id="invHorizon" name="horizon">${hOpts}</select></div><div class="field"><label for="invCapital">Kesiapan modal (indikatif)</label><select id="invCapital" name="capital"><option value="Belum ditentukan">Belum ditentukan</option><option value="< USD 100k">&lt; USD 100.000 / &lt; Rp 1,5 M</option><option value="USD 100k–500k">USD 100.000–500.000</option><option value="USD 500k–2m">USD 500.000–2 juta</option><option value="> USD 2m">&gt; USD 2 juta</option></select></div></div><div class="field"><label for="invMessage">Peluang yang diminati / model kemitraan *</label><textarea id="invMessage" name="message" required placeholder="Jelaskan proyek, kode aktivitas, model masuk, skala, dan waktu yang Anda bayangkan."></textarea></div><div class="auth-error" id="investorFormError"></div><div class="auth-actions"><button type="submit" class="btn btn-primary">Kirim minat ke PIC Investasi</button><span class="auth-note">Data Anda disimpan di database server Ufuq Almanasik.</span></div></form></div>
    <div class="invest-panel"><h3>Sumber data bidang ${esc(s.short)}</h3><p>Metrik di atas berasal dari sumber berikut. Beberapa sumber mencakup beberapa bidang sekaligus.</p><div class="invest-source-list">${invSourceList(sourceKeys)}</div></div>
    <div class="invest-disclaimer"><b>Disclaimer investasi.</b> ${esc(cfg.disclaimer)}</div>`;
  if(qs){
    const qH=qs.get('horizon'), qDeal=qs.get('deal'), qSim=qs.get('sim');
    const selH=$('#invHorizon');
    if(qH&&selH){
      const match=Array.from(selH.options).find(o=>o.value.toLowerCase().includes(qH.toLowerCase()));
      if(match)selH.value=match.value;
    }
    const msgEl=$('#invMessage');
    if(msgEl&&(qDeal||qSim)){
      const parts=[];
      if(qDeal)parts.push('Proyek yang diminati: '+qDeal);
      if(qSim)parts.push('Ringkasan simulasi: '+qSim);
      msgEl.value=parts.join('\n')+'\n';
      const fw=$('#investorFormWrap');
      if(fw)setTimeout(()=>fw.scrollIntoView({behavior:'smooth',block:'start'}),120);
    }
  }
  if(typeof window.ufuqAutoTranslatePage==='function')window.ufuqAutoTranslatePage();
}
async function handleInvestorForm(e){
  e.preventDefault();
  const fd=new FormData(e.target);
  const sector=INVEST_SECTORS.find(x=>x.id===String(fd.get('sector')||''))||INVEST_SECTORS[0];
  const name=String(fd.get('name')||'').trim(),company=String(fd.get('company')||'').trim(),email=String(fd.get('email')||'').trim(),phone=String(fd.get('phone')||'').trim(),country=String(fd.get('country')||'').trim(),horizon=String(fd.get('horizon')||'Jangka Menengah · 1–3 Tahun'),capital=String(fd.get('capital')||'Belum ditentukan'),message=String(fd.get('message')||'').trim();
  const fail=m=>showBoxError('investorFormError',m);
  if(!name||!email||!phone||!message){fail('Lengkapi nama, email, WhatsApp, dan peluang yang diminati.');return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){fail('Email tidak valid.');return;}
  const order=newOrder({name,phone,email,company,country,capital,service:'Investasi & Kemitraan — '+sector.name,pkg:'Investor — '+horizon,kind:'grup',pax:1,date:'—',city:country||'—',note:'Horizon: '+horizon+'; Minat investasi: '+sector.name+'; kode: '+sector.codes.map(c=>c[0]).join(', ')+'; kesiapan modal: '+capital+'; perusahaan: '+(company||'—')+'; email: '+email+'; pesan: '+message,division:'investment',type:'investment',amount:0,items:[{label:'Konsultasi & asesmen awal investasi — '+sector.short,qty:1,unitPrice:0,total:0}],sectorId:sector.id});
  if(!await submitNewOrder(order))return;
  trackingPrefill={id:order.id,phone:order.phone};
  const wrap=$('#investorFormWrap');
  if(wrap)wrap.innerHTML=`<div class="investor-success"><span class="invest-eyebrow">Minat terkirim</span><h3>Terima kasih, ${esc(name)}</h3><p>Nomor referensi Anda:</p><div class="ref">${esc(order.id)}</div><p>Permintaan ini masuk ke bidang <b>Investasi &amp; Ekspansi Usaha</b> dan dapat dipantau lewat halaman Lacak Pesanan. PIC khusus akan melakukan screening awal.</p><div class="auth-actions"><button type="button" class="btn btn-primary btn-sm" data-track-order="${esc(order.id)}" data-track-phone="${esc(order.phone)}">Lacak permintaan ini</button><a class="btn btn-ghost btn-sm" href="#/investasi">Kembali ke halaman investasi</a></div></div>`;
  toast('Minat investasi terkirim ke PIC Investasi');
}
document.addEventListener('submit',e=>{if(e.target.id==='investorForm')handleInvestorForm(e);});
document.addEventListener('change',e=>{
  if(e.target.id==='investorSectorSelect')location.hash='#/investor?sector='+encodeURIComponent(e.target.value);
  if(e.target.id==='invSimHorizon'){
    const v=e.target.value, mEl=$('#invSimMonths'), rEl=$('#invSimRate');
    if(v==='pendek'){if(mEl)mEl.value=6;if(rEl)rEl.value=10;}
    else if(v==='menengah'){if(mEl)mEl.value=18;if(rEl)rEl.value=12;}
    else{if(mEl)mEl.value=48;if(rEl)rEl.value=15;}
    updateInvSim();
  }
  if(e.target.id==='invSimCurr'){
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
  if(['invSimAmount','invSimMonths','invSimRate'].includes(e.target.id))updateInvSim();
});
document.addEventListener('click',e=>{
  const fl=e.target.closest('[data-inv-deal-filter]');
  if(fl){invDealFilter=fl.dataset.invDealFilter||'Semua';renderInvestasi();return;}
  if(e.target.id==='invSimSendBtn'){
    const curr=($('#invSimCurr')&&$('#invSimCurr').value)||'IDR';
    const amount=parseFloat(($('#invSimAmount')&&$('#invSimAmount').value)||0)||0;
    const months=parseInt(($('#invSimMonths')&&$('#invSimMonths').value)||12,10)||12;
    const rate=parseFloat(($('#invSimRate')&&$('#invSimRate').value)||12)||12;
    const hVal=($('#invSimHorizon')&&$('#invSimHorizon').value)||'menengah';
    const hLabel=hVal==='pendek'?'Jangka Pendek':(hVal==='panjang'?'Jangka Panjang':'Jangka Menengah');
    const simStr=`Modal ${fmtSimMoney(amount,curr)}, durasi ${months} bulan, asumsi ${rate}%/thn (${hLabel})`;
    location.hash='#/investor?sector=hospitality&horizon='+encodeURIComponent(hLabel)+'&sim='+encodeURIComponent(simStr);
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
