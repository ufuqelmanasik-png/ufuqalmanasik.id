/* ================= DATA (contoh isi — angka harga adalah estimasi) ================= */
const ICONS = {
  bus:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="14" rx="3"/><path d="M4 11h16M8 18v2m8-2v2"/><circle cx="8.5" cy="14.5" r="1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="14.5" r="1" fill="currentColor" stroke="none"/></svg>',
  guide:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c2.6.3 5 2.3 5 5.8"/></svg>',
  hotel:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16"/><path d="M15 9h4a1 1 0 0 1 1 1v11"/><path d="M2 21h20M7 7h3M7 11h3M7 15h3"/></svg>',
  visa:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/></svg>',
  mosque:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3M5 21h14M6 21v-7a6 6 0 0 1 12 0v7"/><path d="M3 21v-5l3 2v3m15 0v-5l-3 2v3"/></svg>',
  grid:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
  star:'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9 2.9-6z"/></svg>',
  check:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>',
  clock:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  users:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c2.6.3 5 2.3 5 5.8"/></svg>'
};

let SERVICES = [
  {id:'transportasi', icon:'bus', name:'Transportasi', tag:'Mobilitas di Tanah Suci', desc:'Kendaraan bersih dan ber-AC untuk kebutuhan pribadi maupun rombongan.', items:['Shuttle bandara Jeddah / Madinah–hotel pulang-pergi','Bus ber-AC untuk rombongan dengan bagasi lega','Mobil pribadi/keluarga dengan itinerary fleksibel','Antar-jemput ziarah Masjid Quba, Qiblatain, dan Uhud']},
  {id:'handling', icon:'guide', name:'Handling & Pendampingan', tag:'Basic · Premium · VIP (4–47 Pax)', desc:'Layanan profesional memastikan kenyamanan jemaah dari tiba di bandara, hotel, koper, konsumsi, hingga kepulangan di Tanah Suci.', items:['3 pilihan paket: Basic ($55–$366), Premium ($75–$390), VIP ($123–$600/pax)','Handling bandara & hotel (check-in/out), distribusi koper, welcome drink Zamzam & kurma','Snack 4x trip, tips porter/bellboy/mandub/supir, Air Zamzam 5L/galon & dokumentasi','Opsi add-on resmi: Muthawwif 250 SAR/hari, Muthawwifah 200 SAR/hari, Jasa dorong 350 SAR']},
  {id:'hotel', icon:'hotel', name:'Hotel & Akomodasi', tag:'Makkah · Madinah', desc:'Pilihan jarak dan kelas hotel sesuai anggaran jemaah.', items:['Hotel Makkah dengan jarak pilihan ke Masjidil Haram','Hotel Madinah dekat Masjid Nabawi','Kamar keluarga dan pembagian kamar grup','Nama hotel final dikonfirmasi Admin sebelum pelunasan']},
  {id:'visa', icon:'visa', name:'Visa & Dokumen', tag:'Pengajuan Grup & Privat · Paket Info Wajib', desc:'Pengurusan visa umroh & dokumen perjalanan untuk rombongan grup maupun jemaah privat dengan verifikasi tiket PP, hotel Makkah–Madinah, dan Paket Info resmi.', items:['Pemisahan alur pengajuan Visa Grup (rombongan) & Visa Privat (individu/keluarga)','Wajib mencantumkan tiket keberangkatan & kepulangan serta hotel Makkah & Madinah sesuai program','Wajib melampirkan Form Paket Info resmi (Flight, Hotel, Transport, Kereta & Rawdah)','Verifikasi paspor min. 7 bulan, foto, KTP/KK/mahram, hingga terbit salinan visa']},
  {id:'ziarah', icon:'mosque', name:'Ziarah & Ziyadah', tag:'Program ibadah tambahan', desc:'Kunjungan bersejarah yang tertata dan aman untuk jemaah.', items:['Ziarah situs bersejarah Makkah dan Madinah','Opsi kota tambahan pada paket plus','Itinerary tersusun tim dan disetujui Admin','Pemandu agama yang menjelaskan sejarah lokasi']},
  {id:'lainnya', icon:'grid', name:'Layanan Pendukung', tag:'Kebutuhan kecil yang penting', desc:'Layanan pelengkap agar ibadah lebih nyaman.', items:['Asuransi perjalanan jemaah','Koper, pakaian ihram, dan perlengkapan ibadah','Zakat, infaq, dan fidya selama ibadah','Penerjemah, dukungan kesehatan, dan dokumentasi']}
];

let PACKAGES = {
  individu:[
    {id:'iqro', name:'Umroh Regular Iqro', days:'9 Hari · 8 Malam', price:28500000, badge:'Paling diminati', badgeCls:'teal', pax:'Kuota reguler: 12 jemaah', includes:['Tiket pesawat PP Jeddah/Madinah','Hotel Makkah 4* area Syabiki & Madinah 4*','Handling tawaf, sa’i, dan ziarah dasar','Transportasi AC di Tanah Suci','Mutawwif berpengalaman + zam-zam 5 L','Asuransi perjalanan jemaah']},
    {id:'ziyadah', name:'Umroh Plus Ziyadah', days:'12 Hari', price:38900000, badge:'Hotel 5* Makkah', badgeCls:'', pax:'Tersedia untuk individu dan keluarga kecil', includes:['Seluruh layanan paket Iqro','Hotel Makkah 5* dekat Masjidil Haram','Hari ziarah dan ziyadah lebih panjang','Opsi kota tambahan setelah persetujuan Admin']},
    {id:'haji', name:'Pendampingan Haji Khusus', days:'Estimasi kuota resmi', price:null, badge:'Sesuai kuota Kemenag', badgeCls:'', pax:'Kuota terbatas — konfirmasi Admin', includes:['Pengurusan dokumen haji sesuai ketentuan','Manasik dan pembekalan jemaah','Pembayaran bertahap terjadwal','Koordinasi kloter dan handling di Arab Saudi']}
  ],
  grup:[
    {id:'keluarga', name:'Rombongan Keluarga', days:'9 Hari · min. 10 orang', price:26900000, badge:'Harga grup', badgeCls:'teal', pax:'Minimal 10 jemaah', includes:['Harga per orang lebih ringan untuk ≥10 jemaah','Kamar keluarga 2–4 orang sesuai permintaan','Itinerary keluarga yang tenang','Kendaraan grup eksklusif']},
    {id:'masjid', name:'Paket Masjid & Komunitas', days:'9–12 Hari · min. 25 orang', price:null, badge:'Manasik gratis', badgeCls:'', pax:'Minimal 25 jemaah', includes:['Manasik intensif gratis sebelum keberangkatan','Kendaraan charter untuk rombongan','Pembina jemaah dan pembagian tugas','Laporan kegiatan untuk pengurus']},
    {id:'custom', name:'Custom Korporasi / Instansi', days:'Fleksibel sesuai program', price:null, badge:'Sesuai anggaran', badgeCls:'', pax:'Untuk instansi, sekolah, dan komunitas', includes:['Durasi, hotel, dan kelas pesawat sesuai anggaran','Penjadwalan sesuai tanggal acara','Invoice dan faktur resmi','Pendamping khusus grup']}
  ]
};

let HOTELS = [
  {id:'h-makkah-4', city:'makkah', name:'Grand Zamzam Makkah', star:4, distance:'±350 m dari Masjidil Haram', note:'Termasuk sarapan', double:1400000, triple:1700000, quad:2000000},
  {id:'h-makkah-5', city:'makkah', name:'Swissôtel Al Maqam', star:5, distance:'±150 m dari Masjidil Haram', note:'Termasuk sarapan', double:2200000, triple:2600000, quad:3000000},
  {id:'h-madinah-4', city:'madinah', name:'Al Eiman Taibah', star:4, distance:'±300 m dari Masjid Nabawi', note:'Termasuk sarapan', double:1100000, triple:1300000, quad:1500000},
  {id:'h-madinah-5', city:'madinah', name:'Frontel Al Harithia', star:5, distance:'±200 m dari Masjid Nabawi', note:'Termasuk sarapan', double:1800000, triple:2100000, quad:2400000}
];

let PROMOS = [
  {id:'promo-awal', title:'Early Bird Rombongan', disc:'Diskon s.d. Rp 750.000/orang', code:'UFUQ-GRUP', period:'s.d. 30 November 2026', note:'Untuk grup ≥15 orang yang mendaftar lebih awal. Kuota hotel dan pesawat menunggu konfirmasi Admin.'},
  {id:'promo-manasik', title:'Bonus Manasik & Koper', disc:'Gratis untuk 20 pendaftar pertama', code:'UMROH-DEKAT', period:'s.d. 20 Desember 2026', note:'Setiap pengajuan yang disetujui mendapat pembekalan manasik dan koper 20 inci.'},
  {id:'promo-referral', title:'Promosi Referral', disc:'Potongan Rp 300.000', code:'BALIK-SANTAI', period:'Sepanjang periode pendaftaran', note:'Jemaah lama yang mengajak satu teman pada paket yang sama, setelah kedua pengajuan disetujui Admin.'}
];

let ARTICLES = [
  {id:'art-dokumen', tag:'Dokumen', title:'Persiapan Dokumen Visa Umroh: Daftar Lengkap yang Perlu Disiapkan', body:'<p>Kelengkapan dokumen menentukan kecepatan penerbitan visa. Siapkan berkas berikut sebelum pengajuan Anda disetujui Admin:</p><ol><li>Paspor masih berlaku minimal 6 bulan sejak tanggal kepulangan dan memiliki minimal 2 halaman kosong.</li><li>Foto berwarna ukuran 4×6 cm dengan latar putih sesuai ketentuan visa.</li><li>Formulir data diri dan biodata jemaah yang diisi lengkap.</li><li>Surat keterangan sehat bila jemaah lansia atau memiliki riwayat penyakit tertentu.</li><li>Dokumen mahram bagi jemaah wanita yang berangkat tanpa pendamping suami/muhrim.</li><li>Bukti pendaftaran dan setoran awal yang diterbitkan oleh Admin Ufuq Almanasik.</li></ol>'},
  {id:'art-manasik', tag:'Manasik', title:'Rukun Umroh Tertib: Dari Niat hingga Tahallul', body:'<p>Umroh terdiri dari rangkaian ibadah yang berurutan. Hafalkan urutannya bersama pembimbing manasik:</p><ol><li>Niat ihram di miqat berikut larangan-larangan yang berlaku.</li><li>Thawaf mengelilingi Baitullah tujuh putaran.</li><li>Sa’i antara Shafa dan Marwah tujuh putaran.</li><li>Memendekkan/ mencukur rambut (tahallul), setelah itu larangan ihram berakhir.</li><li>Disunnahkan mengunjungi Masjid Nabawi di Madinah sebelum atau sesudah umroh.</li></ol>'},
  {id:'art-etika', tag:'Etika', title:'Etika & Tata Krama di Masjidil Haram dan Masjid Nabawi', body:'<p>Menghormati jemaah dari berbagai negara adalah bagian dari ibadah. Terapkan etika berikut:</p><ol><li>Menjaga suara dan tidak berdesak-desakan di area thawaf serta maqam.</li><li>Tidak mendahului antrean pada jam ramai serta menjaga kebersihan lantai mushala.</li><li>Berpakaian sopan sesuai pakaian ihram dan tidak menggambar/ video yang mengganggu jemaah.</li><li>Menjaga perilaku sabar saat antre jamrah, air zam-zam, dan masuk area Riyadhul Jannah.</li></ol>'},
  {id:'art-kesehatan', tag:'Kesehatan', title:'Kesehatan di Tanah Suci: Tips Jemaah Lansia dan Keluarga', body:'<p>Cuaca panas dan jarak antar lokasi menuntut kesiapan fisik. Lakukan persiapan ini:</p><ol><li>Pemeriksaan kesehatan sebelum keberangkatan dan membawa obat pribadi secukupnya.</li><li>Cukupi cairan tubuh dan istirahat saat hari pertama tiba agar tidak dehidrasi.</li><li>Bawa identitas medis dan riwayat penyakit untuk diberikan ke pendamping handling.</li><li>Mengurangi kerumunan pada jam puncak serta memakai alas kaki yang nyaman.</li><li>Berkoordinasi dengan pendamping bila muncul keluhan agar penanganan cepat.</li></ol>'},
  {id:'art-layanan', tag:'Layanan', title:'Bedanya Handling Reguler dan Pendampingan Personal', body:'<p>Handling reguler melayani satu kloter secara bersama: arahan bus, jamrah, dan jadwal bersama rombongan. Pendampingan personal menugaskan satu pendamping khusus untuk jemaah lansia, jemaah berkebutuhan khusus, atau keluarga dengan balita, dengan jadwal yang lebih fleksibel. Kedua skema tetap masuk dalam pengajuan yang diverifikasi dan disetujui Admin, beserta penyesuaian biayanya.</p>'}
];

let FAQS = [
  {id:'faq-visa', q:'Berapa lama proses visa umroh?', a:'Umumnya 5–15 hari kerja setelah dokumen dinyatakan lengkap, tergantung ketentuan yang berlaku. Admin Ufuq Almanasik memantau status dokumen dan menyampaikan perkembangan ke jemaah.'},
  {id:'faq-satuan', q:'Apakah bisa memesan layanan satuan tanpa paket?', a:'Bisa. Misalnya hanya transportasi, hanya hotel, atau bantuan visa saja. Kirim pengajuan melalui formulir; Admin menyiapkan penawaran satuan sesuai kebutuhan.'},
  {id:'faq-cicil', q:'Apakah pembayaran bisa dicicil?', a:'Sebagian paket mengizinkan pembayaran bertahap (DP lalu pelunasan beberapa hari sebelum keberangkatan). Ketentuan cicil per paket dikonfirmasikan Admin setelah pengajuan disetujui.'},
  {id:'faq-harga', q:'Apakah harga yang tertera itu pasti?', a:'Angka pada halaman ini adalah estimasi harga mulai. Harga final tergantung tanggal keberangkatan, kelas hotel, ketersediaan kursi pesawat, dan kuota, lalu disahkan oleh Admin.'},
  {id:'faq-usia', q:'Apakah ada batas usia jemaah?', a:'Tidak ada batas usia mutlak, tetapi jemaah lansia disarankan membawa surat keterangan sehat dan didampingi keluarga atau pendamping. Tim Admin menilai kesiapan sebelum persetujuan.'},
  {id:'faq-tanggal', q:'Bagaimana jika rombongan belum menentukan tanggal pasti?', a:'Ajukan dengan perkiraan bulan keberangkatan; Admin menelusuri opsi jadwal dan hotel sebelum menyampaikan harga final untuk persetujuan.'}
];

let TESTIS = [
  {id:'testi-rina', name:'Rina Marlina', city:'Bandung — Jemaah Umroh Regular', text:'Pertama kali umroh, dibantu pelan-pelan oleh pendamping saat tawaf. Alur dari chat PIC Al Ufuq sampai pengajuan disetujui Admin jelas dan rapi.', initials:'RM'},
  {id:'testi-fauzi', name:'Ustadz Fauzi A.', city:'Rombongan Masjid Al-Hidayah — 28 jemaah', text:'Bus, hotel, dan pembagian kloter tertata baik. Admin responsif saat ada penyesuaian jadwal. Cocok untuk perjalanan komunitas.', initials:'FA'}
];

/* ===== Data alat bantu: kurs, paket, handling, transport ===== */
let KURS_SAR = 4904.35; const KURS_USD = 16200;
const PKG_N = {
  '9':{makkah:4, madinah:3, days:9,  label:'Paket 9 Hari'},
  '12':{makkah:6, madinah:4, days:12, label:'Paket 12 Hari'},
  '16':{makkah:6, madinah:8, days:16, label:'Paket 16 Hari'}
};
const UPGRADE = {
  triple:{'9':1500000,'12':2500000,'16':4000000},
  double:{'9':2750000,'12':4500000,'16':6500000}
};
const USD_TO_SAR = 3.75;
const HANDLING_BRACKETS = ['44-47','40-43','36-39','32-35','28-31','24-27','20-23','16-19','12-15','8-11','4-7'];
const HANDLING_EXCLUDES = ['Muthawwif & Muthawwifah Raudhah'];
const HANDLING_ADDONS = [
  {id:'muthawwif', name:'Muthawwif', priceSar:250, unit:'SAR/hari'},
  {id:'muthawwifah', name:'Muthawwifah', priceSar:200, unit:'SAR/hari'},
  {id:'dorong', name:'Jasa dorong umrah', priceSar:350, unit:'SAR'}
];
const HANDLING_TIER = {
  none:null,
  basic:{
    id:'basic', name:'Basic', tag:'Standar Operasional Lengkap',
    prices:{'4-7':366,'8-11':182,'12-15':128,'16-19':102,'20-23':87,'24-27':77,'28-31':70,'32-35':65,'36-39':61,'40-43':58,'44-47':55},
    includes:[
      'Welcome drink (Air Zamzam & kurma)',
      'Handling bandara (datang & pulang)',
      'Meal box bandara (datang & pulang)',
      'Handling hotel (check-in & check-out)',
      'Distribusi koper ke kamar',
      'Greeting card di setiap kamar',
      'Snack hemat 4x trip',
      'Tips porter bandara',
      'Tips bellboy hotel',
      'Tips mandub muassasah',
      'Tips supir untuk semua perjalanan',
      'Gratis Air Zamzam 5 liter (Kepulangan)',
      'Gratis dokumentasi foto/video',
      'Operasional Muthawwif'
    ]
  },
  premium:{
    id:'premium', name:'Premium', tag:'Favorit Rombongan', popular:true,
    prices:{'4-7':390,'8-11':203,'12-15':148,'16-19':122,'20-23':107,'24-27':97,'28-31':90,'32-35':85,'36-39':81,'40-43':78,'44-47':75},
    includes:[
      'Semua fasilitas paket Basic',
      'X-Banner penyambutan di bus kedatangan dan hotel (Opsional)',
      'Mealbox (opsi Al Baik 1x)',
      'Snack premium 4x trip',
      'Parcel buah di setiap kamar',
      'Air Mineral di setiap kamar'
    ]
  },
  vip:{
    id:'vip', name:'VIP', tag:'Layanan Eksklusif Tanah Suci',
    prices:{'4-7':600,'8-11':317,'12-15':234,'16-19':195,'20-23':171,'24-27':156,'28-31':146,'32-35':138,'36-39':132,'40-43':127,'44-47':123},
    includes:[
      'Semua fasilitas paket Basic',
      'X-Banner penyambutan di bus kedatangan dan hotel (Opsional)',
      'Arabian Kuliner di Restoran Al Romansiah',
      'Snack VIP 4x trip',
      'Parcel buah VIP di kamar',
      'Air Zamzam 1 galon di setiap kamar',
      'Gratis Al Baik (perjalanan Madinah–Makkah)'
    ]
  }
};
function handlingQuoteFor(tierKey, pax){
  const tier = HANDLING_TIER[tierKey];
  if(!tier) return null;
  const n = Math.max(1, parseInt(pax, 10) || 1);
  const keys = Object.keys(tier.prices);
  const bracket = keys.find(k=>{const [lo,hi]=k.split('-').map(Number); return n>=lo && n<=hi;}) || (n<4 ? '4-7' : '44-47');
  const usd = Number(tier.prices[bracket] || 0);
  const sar = Math.round(usd * USD_TO_SAR);
  return {tier, bracket, usd, sar};
}
let TOURS_CALC = [
  {id:'alula', name:'Al Ula (Madinah)', price:5000000},
  {id:'magnet', name:'Jabal Magnet (Madinah)', price:2000000},
  {id:'quran', name:'Percetakan Al-Quran (Madinah)', price:1500000},
  {id:'taif', name:'Taif (Makkah)', price:4000000},
  {id:'hudaibiyah', name:'Hudaibiyah (Makkah)', price:1200000},
  {id:'jeddah', name:'Jeddah City Tour', price:3500000}
];
let SCHEDULE = [
  {id:'sched-iqro', pkg:'Umroh Regular Iqro (9 Hari)', date:'12 Des 2026', quota:'18 / 40', quad:28500000, triple:30000000, double:31250000, seat:'Tersedia'},
  {id:'sched-ziyadah', pkg:'Umroh Plus Ziyadah (12 Hari)', date:'05 Jan 2027', quota:'9 / 25', quad:38900000, triple:41400000, double:43400000, seat:'Terbatas'},
  {id:'sched-keluarga', pkg:'Rombongan Keluarga (grup)', date:'18 Feb 2027', quota:'12 / 30', quad:26900000, triple:28400000, double:29650000, seat:'Tersedia'}
];
let VEHICLES = [
  {id:'V01', name:'Sedan Camry / Sonata', pax:4},
  {id:'IND-GMC', name:'GMC + Driver Indonesia', pax:6},
  {id:'V05', name:'Hyundai Staria', pax:7},
  {id:'V07', name:'Toyota Hiace', pax:10},
  {id:'V10', name:'Sprinter VIP', pax:11},
  {id:'V08', name:'Coaster', pax:20},
  {id:'V09', name:'Bus Coach', pax:49}
];
let ROUTES = [
  {id:'R01', name:'Bandara Jeddah — Hotel Makkah (PP)'},
  {id:'R02', name:'Bandara Madinah — Hotel Madinah (PP)'},
  {id:'R03', name:'Bandara Jeddah — Hotel Madinah (PP)'},
  {id:'R05', name:'Hotel Makkah — Hotel Madinah'},
  {id:'R06', name:'Ziarah Kota Makkah / City Tour'},
  {id:'R07', name:'Ziarah Kota Madinah / City Tour'},
  {id:'R08', name:'Makkah — Taif (PP)'},
  {id:'R09', name:'Madinah — Al Ula (PP)'},
  {id:'R20', name:'Sewa Kendaraan per Jam Tambahan'},
  {id:'R21', name:'Fulltrip Jeddah–Makkah–Madinah (akhir Madinah)'}
];
let TP = {
  'V01-R01':225,'IND-GMC-R01':600,'V05-R01':460,'V07-R01':500,'V10-R01':800,'V08-R01':600,'V09-R01':700,
  'V01-R02':225,'IND-GMC-R02':450,'V05-R02':340,'V07-R02':400,'V10-R02':800,'V08-R02':600,'V09-R02':700,
  'V01-R03':325,'IND-GMC-R03':1000,'V05-R03':700,'V07-R03':725,'V10-R03':900,'V08-R03':750,'V09-R03':800,
  'V01-R05':650,'IND-GMC-R05':1000,'V05-R05':550,'V07-R05':630,'V10-R05':1900,'V08-R05':1150,'V09-R05':1200,
  'V01-R06':350,'IND-GMC-R06':625,'V05-R06':415,'V07-R06':425,'V10-R06':950,'V08-R06':600,'V09-R06':500,
  'V01-R07':350,'IND-GMC-R07':625,'V05-R07':415,'V07-R07':425,'V10-R07':950,'V08-R07':600,'V09-R07':450,
  'V01-R08':650,'IND-GMC-R08':1050,'V05-R08':750,'V07-R08':800,'V10-R08':2550,'V08-R08':1150,'V09-R08':950,
  'V01-R09':1150,'IND-GMC-R09':2300,'V05-R09':1500,'V07-R09':1550,'V10-R09':2550,'V08-R09':2350,'V09-R09':2550,
  'V01-R20':150,'IND-GMC-R20':300,'V05-R20':200,'V07-R20':250,'V10-R20':400,'V08-R20':250,'V09-R20':300,
  'V01-R21':1050,'IND-GMC-R21':4600,'V05-R21':1400,'V07-R21':1550,'V10-R21':3550,'V08-R21':2450,'V09-R21':2550
};

/* ===== Data awal CMS: disimpan sebagai cadangan & tombol Reset ===== */
const SITE_DEFAULT = {
  whatsapp: '+62 812-0000-0000',
  email: 'admin@ufuqalmanasik.example.id',
  hours: '08.00–20.00 WIB',
  rateSarIdr: 4904.35,
  rateSource: 'xe',
  rateUpdated: '2026-12-14'
};
const SEED_CONTENT = JSON.parse(JSON.stringify({
  services: SERVICES,
  individu: PACKAGES.individu,
  grup: PACKAGES.grup,
  promos: PROMOS,
  articles: ARTICLES,
  faqs: FAQS,
  testis: TESTIS,
  schedule: SCHEDULE,
  hotels: HOTELS,
  vehicles: VEHICLES,
  routes: ROUTES,
  transportPrices: TP,
  tours: TOURS_CALC,
  site: SITE_DEFAULT
}));
