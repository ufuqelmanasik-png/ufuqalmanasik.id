/* ================= PIC AL UFUQ CHAT ================= */
const chatPanel=$('#chatPanel'), chatBody=$('#chatBody'), chatInput=$('#chatInput'), chatChips=$('#chatChips');
function msg(text,who,tiny){
  const d=document.createElement('div'); d.className='msg '+who;
  d.innerHTML=text+(tiny?`<span class="tiny">${tiny}</span>`:'');
  chatBody.appendChild(d); chatBody.scrollTop=chatBody.scrollHeight; return d;
}
const adminNote=()=>t('chat.adminNote')||'Untuk harga final, kuota, dan konfirmasi pemesanan, pengajuan Anda diteruskan ke Admin Ufuq Almanasik untuk persetujuan — PIC tidak memutuskan secara final.';

/* ================= PIC AL UFUQ DIVISIONS ================= */
const PIC_MAP={transportasi:'transport',handling:'customer_service',hotel:'hotel',visa:'visa',ziarah:'ziarah',lainnya:'customer_service'};
const AGENTS=[
 {id:'pic_ufuq',name:'PIC Al Ufuq',init:'U',gold:true,role:'Koordinator 9 Bidang Layanan Ufuq Almanasik',
  scope:['Koordinasi','Routing ke PIC','Ringkasan pengajuan','Pengingat DP'],
  duty:'Pintu masuk tunggal: mengenali kebutuhan jemaah, meneruskan ke PIC bidang yang tepat, merangkum pengajuan, dan memastikan semua angka final disetujui Admin.',
  keys:['ufuq','pic','koordinator','siapa','layanan','tim','hubungi','tanya'],
  chips:[
   {label:'Harga paket mulai dari?',text:'Berapa harga paket umroh?'},
   {label:'Bedanya paket individu & grup?',text:'Apa beda paket individu dan grup?'},
   {label:'Dokumen visa apa saja?',text:'Dokumen apa saja untuk visa umroh?'},
   {label:'Bagaimana cara memesan?',text:'Bagaimana cara memesan layanan?'},
   {label:'Ada promo apa sekarang?',text:'Ada promo apa sekarang?'}
  ],
  replies:[
   {keys:['cara','pesan','daftar','booking','alur','langkah','mengajukan','pendaftaran'],ans:'Alur kami: 1) konsultasi lewat PIC bidang terkait, 2) isi formulir pengajuan, 3) verifikasi dan persetujuan Admin, 4) konfirmasi, manasik, dan keberangkatan. Saya merangkum hasil percakapan ini ke dalam pengajuan.',go:'#/paket'},
   {keys:['promo','diskon','kupon','potongan','bonus'],ans:'Saya teruskan ke PIC Edukasi & Konten yang menyusun materi promosi.',go:'#/edukasi'}
  ]},
 {id:'paket',name:'PIC Paket & Harga',init:'P',role:'PIC paket ibadah & estimasi biaya',
  scope:['Paket individu','Paket grup','Kalkulator biaya','DP & cicilan'],
  duty:'Menyusun opsi paket per individu dan rombongan, merangkum hasil kalkulator, dan menyiapkan rincian anggaran beserta DP untuk diverifikasi Admin.',
  keys:['harga','biaya','tarif','paket','kalkulator','hitung','anggaran','dp','cicilan','durasi','kamar','triple','double','quad','hari','bayar','murah','uang'],
  chips:[
   {label:'Harga paket mulai dari?',text:'Berapa harga paket umroh?'},
   {label:'Bedanya individu & grup?',text:'Apa beda paket individu dan grup?'},
   {label:'Boleh cicil / DP?',text:'Bagaimana skema DP dan cicilan?'},
   {label:'Bantu hitung anggaran',text:'Saya mau menghitung rincian biaya umroh'}
  ],
  replies:[
   {keys:['harga','biaya','tarif','murah'],ans:'Estimasi paket individu mulai Rp 28.500.000/orang (Umroh Regular Iqro, 9 hari). Paket grup ≥10 orang lebih ringan per orang. Gunakan tab <b>Hitung</b> untuk rincian: durasi, kamar, handling, city tour, dan DP 30%.'},
   {keys:['individu','grup','rombongan','keluarga','beda','bedanya'],ans:'Individu: 1–8 jemaah, pilihan kamar keluarga. Grup: minimal 10 jemaah (keluarga/masjid/korporasi) dengan kendaraan charter, harga per orang lebih ringan, dan pendamping khusus. Lihat keduanya di tab <b>Paket</b>.',go:'#/paket'},
   {keys:['dp','cicilan','bayar','uang muka','angsuran','pelunasan'],ans:'Sebagian paket mengizinkan DP lalu pelunasan sebelum keberangkatan. Kalkulator menampilkan DP 30% sebagai gambaran; nominal dan jadwal cicil final dikonfirmasi Admin setelah pengajuan disetujui.'},
   {keys:['kalkulator','hitung','anggaran','rincian'],ans:'Buka tab <b>Hitung</b>: atur durasi 9/12/16 hari, jumlah jemaah, tipe kamar, kelas handling, dan city tour. Hasil per jemaah, total grup, dan DP 30% muncul otomatis, lalu bisa diajukan untuk penawaran resmi Admin.',go:'#/kalkulator'}
  ]},
 {id:'transport',name:'PIC Transportasi',init:'T',role:'PIC logistik & kendaraan Tanah Suci',
  scope:['Shuttle bandara','Bus AC grup','Mobil keluarga','Rute ziarah'],
  duty:'Memilih kendaraan sesuai jumlah jemaah dan rute (bandara–hotel, Makkah–Madinah, ziarah), menghitung estimasi SAR, dan memastikan kapasitas cukup sebelum diajukan ke Admin.',
  keys:['bus','kendaraan','mobil','sewa','jemput','antar','shuttle','rute','transport','travel','kursi','kapasitas','bandara','jeddah'],
  chips:[
   {label:'Kendaraan untuk rombongan?',text:'Kendaraan apa yang cocok untuk 20 jemaah?'},
   {label:'Jemput bandara Jeddah?',text:'Bagaimana layanan shuttle dari bandara Jeddah?'},
   {label:'Tarif Makkah–Madinah?',text:'Berapa estimasi transport Makkah ke Madinah?'}
  ],
  replies:[
   {keys:['bus','rombongan','grup','kapasitas','kursi','kelompok','20'],ans:'Untuk rombongan tersedia Coaster (20 kursi) dan Bus Coach (49 kursi) ber-AC. Tab <b>Transport</b> menghitung tarif per rute dalam SAR dan Rupiah; Admin memastikan ketersediaan unit sebelum pemesanan.',go:'#/transport'},
   {keys:['bandara','jeddah','shuttle','jemput','antar','kedatangan','pesawat','flight','penerbangan'],ans:'Shuttle Bandara Jeddah ke hotel Makkah tersedia dari sedan, GMC, Staria, Hiace, hingga bus sesuai jumlah jemaah. Isi tanggal jemput dan nomor penerbangan di tab <b>Transport</b> agar Admin menyiapkan unit tepat waktu.',go:'#/transport'},
   {keys:['makkah','madinah','antar kota','fulltrip','perjalanan'],ans:'Rute Makkah–Madinah menggunakan kendaraan sesuai kapasitas grup; tarif ditampilkan di tab <b>Transport</b> setelah rute dan kendaraan dipilih. Fulltrip Jeddah–Makkah–Madinah juga tersedia dan menunggu konfirmasi Admin.',go:'#/transport'}
  ]},
 {id:'hotel',name:'PIC Hotel & Handling',init:'A',role:'PIC akomodasi & pendampingan lapangan',
  scope:['Hotel Makkah','Hotel Madinah','Handling reguler','Pendamping personal'],
  duty:'Memetakan kebutuhan kamar (quad/triple/double) dan kelas handling, mencatat kebutuhan lansia/khusus, serta meneruskan ke Admin untuk konfirmasi hotel dan pendamping.',
  keys:['hotel','akomodasi','kamar','penginapan','handling','pendamping','mutawwif','muthawif','manasik','jamrah','tawaf','thawaf','dekat','masjidil haram','nabawi'],
  chips:[
   {label:'Pilihan hotel & jarak?',text:'Pilihan hotel di Makkah dan Madinah seperti apa?'},
   {label:'Bedanya Basic/Premium/VIP?',text:'Apa beda kelas handling Basic, Premium, VIP?'},
   {label:'Pendamping untuk lansia?',text:'Apakah ada pendamping khusus untuk jemaah lansia?'}
  ],
  replies:[
   {keys:['hotel','kamar','penginapan','dekat','jarak'],ans:'Tersedia pilihan hotel Makkah (area Syabiki hingga 5* dekat Masjidil Haram) dan Madinah dekat Masjid Nabawi, dengan pembagian kamar quad/triple/double. Nama dan jarak hotel final dikonfirmasi Admin sebelum pelunasan.'},
   {keys:['handling','basic','premium','vip','kelas'],ans:'Handling Basic mendukung kloter bersama; Premium menambah pendampingan lebih dekat dan kontrol jadwal; VIP memberikan pendamping personal terutama untuk lansia dan keluarga. Harga per jemaah dapat dihitung di tab <b>Hitung</b>, lalu disahkan Admin.',go:'#/kalkulator'},
   {keys:['pendamping','lansia','khusus','sakit','personal','mutawwif','muthawif'],ans:'Pendamping personal dapat diatur untuk jemaah lansia, berkebutuhan khusus, atau keluarga dengan balita. Catat kebutuhan ini di formulir pengajuan; Admin menugaskan mutawwif dan menyusun biayanya.'}
  ]},
 {id:'visa',name:'PIC Visa & Dokumen',init:'V',role:'PIC visa, paspor, dan administrasi',
  scope:['Visa umroh','Paspor & foto','Berkas mahram','Cek kelengkapan'],
  duty:'Memeriksa daftar dokumen jemaah, mengingatkan syarat paspor/foto, dan memantau status berkas hingga pengajuan disetujui Admin.',
  keys:['visa','paspor','dokumen','berkas','foto','mahram','administrasi','surat','izin','proses'],
  chips:[
   {label:'Dokumen apa saja?',text:'Dokumen apa saja untuk visa umroh?'},
   {label:'Berapa lama proses visa?',text:'Berapa lama proses pembuatan visa umroh?'},
   {label:'Syarat paspor?',text:'Apa syarat paspor yang berlaku?'}
  ],
  replies:[
   {keys:['visa','dokumen','berkas','foto','mahram','kk','ktp','surat'],ans:'Berkas utama: paspor berlaku ≥6 bulan dengan minimal 2 halaman kosong, foto 4×6 cm latar putih, formulir biodata, surat sehat bila lansia, dan dokumen mahram bagi wanita tanpa muhrim. Tim kami memeriksa kelengkapan sebelum pengajuan disetujui Admin.',go:'#/edukasi'},
   {keys:['lama','proses','hari','berapa lama','status'],ans:'Proses visa umumnya 5–15 hari kerja setelah berkas lengkap, tergantung ketentuan yang berlaku. Admin memantau status dan menyampaikan perkembangan ke jemaah.'},
   {keys:['paspor','expired','kadaluarsa','halaman kosong','masa berlaku'],ans:'Pastikan paspor masih berlaku minimal 6 bulan setelah tanggal kepulangan dan memiliki minimal 2 halaman kosong. Jika kurang, urus perpanjangan lebih awal agar tidak menunda jadwal.'}
  ]},
 {id:'ziarah',name:'PIC Ziarah & Ziyadah',init:'Z',role:'PIC program ziarah dan kota tambahan',
  scope:['Situs Makkah','Situs Madinah','City tour','Itinerary ziyadah'],
  duty:'Menyusun pilihan kunjungan bersejarah (Quba, Uhud, Qiblatain, Jabal Magnet, Taif, Al Ula) dan menyesuaikan itinerary dengan paket yang disetujui Admin.',
  keys:['ziarah','ziyadah','quba','uhud','qiblatain','magnet','taif','al ula','hudaibiyah','jeddah','situs','sejarah','kunjungan','tur'],
  chips:[
   {label:'Destinasi ziarah populer?',text:'Situs ziarah apa saja yang bisa dikunjungi?'},
   {label:'City tour tambahan?',text:'Apa saja opsi city tour di Makkah dan Madinah?'},
   {label:'Bisa tambah kota?',text:'Bisakah menambah kunjungan ke luar Makkah–Madinah?'}
  ],
  replies:[
   {keys:['quba','uhud','qiblatain','situs','sejarah','kunjungan'],ans:'Ziarah reguler mencakup Masjid Quba, Masjid Qiblatain, dan Gunung Uhud di Madinah; di Makkah ada Hudaibiyah dan lokasi bersejarah sekitar Masjidil Haram. Itinerary tersusun tim dan disetujui Admin.'},
   {keys:['city tour','magnet','jeddah','tur'],ans:'Opsi city tour: Jabal Magnet Madinah, Percetakan Al-Quran, Jeddah City Tour, hingga Taif. Biaya grup dapat dicentang di tab <b>Hitung</b>; ketersediaan dan harga final dikonfirmasi Admin.',go:'#/kalkulator'},
   {keys:['kota','al ula','taif','tambah','luar'],ans:'Kota tambahan seperti Al Ula dan Taif dapat dijadwalkan pada paket plus, tergantung durasi dan anggaran. Sebutkan minat Anda di pengajuan; Admin menyusun itinerary dan biaya tambahannya.'}
  ]},
 {id:'edukasi',name:'PIC Edukasi & Konten',init:'E',role:'PIC artikel edukasi & materi promosi',
  scope:['Artikel manasik','Etika ibadah','Tips kesehatan','Draf promo'],
  duty:'Menyusun materi edukasi dan draf promosi, mengumpulkan FAQ jemaah; semua naskah menunggu persetujuan Admin sebelum ditayangkan.',
  keys:['manasik','rukun','etika','kesehatan','edukasi','tutorial','ilmu','tata','thawaf','tahallul','sai','materi','artikel','promo','diskon','kupon','potongan','bonus','poster','konten','promosi'],
  chips:[
   {label:'Materi rukun umroh',text:'Jelaskan rukun umroh secara urut'},
   {label:'Tips kesehatan jemaah',text:'Persiapan kesehatan apa yang penting untuk jemaah lansia?'},
   {label:'Buatkan draf promo',text:'Tolong buatkan draf promosi paket grup',cmd:'draft:promo'},
   {label:'Buatkan draf artikel',text:'Tolong buatkan draf artikel persiapan dokumen',cmd:'draft:artikel'}
  ],
  replies:[
   {keys:['rukun','manasik','thawaf','tawaf','tahallul','ihram','niat'],ans:'Urutan umroh: niat ihram di miqat → thawaf 7 putaran → sa’i Shafa–Marwah → tahallul (potong rambut), lalu larangan ihram berakhir. Materi lengkap ada di tab <b>Edukasi</b>.',go:'#/edukasi'},
   {keys:['etika','sopan','masjid','haram','nabawi','akhlak'],ans:'Etika penting: jaga suara, jangan berdesakan di area thawaf, jaga kebersihan lantai mushala, dan sabar saat antre jamrah serta zam-zam. Tab <b>Edukasi</b> memuat artikel etika lengkap.',go:'#/edukasi'},
   {keys:['kesehatan','lansia','sakit','dehidrasi','obat','sehat'],ans:'Tips kesehatan: periksa diri sebelum berangkat, bawa obat pribadi, cukup cairan, istirahat di hari pertama, dan beri tahu pendamping jika ada keluhan. Detailnya ada di artikel kesehatan pada tab <b>Edukasi</b>.',go:'#/edukasi'},
   {keys:['promo','diskon','kupon','potongan','bonus','konten','poster','promosi','materi'],ans:'Saya PIC yang menyusun materi promosi. Gunakan tombol cepat “Buatkan draf promo” di bawah; naskah masuk antrean Admin dan hanya tayang setelah disetujui. Promo aktif saat ini: UFUQ-GRUP, UMROH-DEKAT, dan BALIK-SANTAI.'}
  ]}
];
const agentById=id=>AGENTS.find(a=>a.id===id);

/* ================= DRAFT KONTEN (antrean Admin) ================= */
const DKEY='ufuk_drafts_v1';
let drafts=[];
function loadDrafts(){/* draft dibaca dari database melalui bootstrap API */}
function saveDrafts(){return saveServerState('drafts',drafts);}
function newDraft(d){return Object.assign({id:'DRF-'+Date.now().toString(36).toUpperCase().slice(-5)+Math.random().toString(36).slice(2,4).toUpperCase(),ts:new Date().toISOString(),status:'pending',contoh:false},d);}
const DRAFT_TEMPLATES={
 promo:{kind:'Promosi',title:'Draf promo rombongan — UFUQ-GRUP',body:'Promo Rombongan UFUQ-GRUP: diskon s.d. Rp 750.000/orang untuk grup ≥15 jemaah yang mendaftar lebih awal. Syarat: pengajuan disetujui Admin, kuota hotel & pesawat tersedia, tidak digabung dengan promo lain. Masa berlaku: s.d. 30 November 2026.'},
 artikel:{kind:'Artikel',title:'Draf artikel — Persiapan dokumen visa umroh',body:'Persiapan Dokumen Visa Umroh\n\n1) Paspor berlaku ≥6 bulan & minimal 2 halaman kosong.\n2) Foto 4×6 latar putih.\n3) Formulir biodata lengkap.\n4) Surat sehat untuk jemaah lansia.\n5) Dokumen mahram bagi jemaah wanita tanpa muhrim.\n6) Bukti pendaftaran & setoran awal dari Admin Ufuq Almanasik.\n\nNaskah ini menunggu persetujuan Admin sebelum tayang di tab Edukasi.'}
};
function addDraft(kind){
  const tpl=DRAFT_TEMPLATES[kind]; if(!tpl)return;
  drafts.unshift(newDraft({kind:tpl.kind,title:tpl.title,body:tpl.body,agent:'edukasi'}));
  saveDrafts();
  toast(kind==='promo'?(t('toast.draftPromo')||'Draf promo dikirim ke antrean Admin'):(t('toast.draftArt')||'Draf artikel dikirim ke antrean Admin'));
}

/* ================= CHAT: state & routing ================= */
let currentAgent='pic_ufuq';
let introAgent='';
let lastChatTrigger=null;
function setChatAgent(id){
  const a=agentById(id)||agentById('pic_ufuq')||AGENTS[0];
  currentAgent=a.id;
  $('#chatAgentName').textContent=tv(TR_AGENT,a.id,'name',a.name);
  if(a.gold){
    const av=$('#chatAvatar'); av.textContent='';
    const img=document.createElement('img');
    img.className='chat-avatar-img'; img.src=logoBox(); img.alt='Logo Ufuq Almanasik';
    av.appendChild(img);
    av.style.background='#fff';
    av.style.color='#3D2804';
  }else{
    $('#chatAvatar').textContent=a.init;
    $('#chatAvatar').style.background='var(--teal-700)';
    $('#chatAvatar').style.color='#fff';
  }
  const roleTxt=a.gold?(t('chat.coord')||'Koordinator · merutekan ke PIC khusus · finalisasi Admin'):(t('chat.pic')||'PIC')+' '+tv(TR_AGENT,a.id,'scope',a.scope).slice(0,2).join(' · ');
  $('#chatAgentRole').innerHTML='<span style="width:7px;height:7px;border-radius:50%;background:#4ADE80;display:inline-block"></span>'+roleTxt;
  renderChips();
}
function renderChips(){
  const a=agentById(currentAgent);
  const labels=(TR_AGENT[a.id]&&TR_AGENT[a.id][lang]&&TR_AGENT[a.id][lang].chips)||[];
  chatChips.innerHTML=(a.chips||[]).map((c,i)=>`<button type="button" class="qchip" data-chip="${esc(c.text)}" data-cmd="${c.cmd||''}">${esc((labels[i]&&labels[i].label)||c.label)}</button>`).join('');
}
function openChat(agentId){
  if(!chatPanel.classList.contains('open'))lastChatTrigger=document.activeElement;
  chatPanel.classList.add('open');
  $('#fabChat').setAttribute('aria-expanded','true');
  syncFab();
  setChatAgent(agentId||currentAgent);
  if(introAgent!==currentAgent){
    introAgent=currentAgent;
    const a=agentById(currentAgent);
    const greet=lang==='ar'?'السلام عليكم':'Assalamu’alaikum';
    msg(`${greet} 🌙 <b>${tv(TR_AGENT,a.id,'name',a.name)}</b> — ${tv(TR_AGENT,a.id,'role',a.role)}. ${tv(TR_AGENT,a.id,'duty',a.duty)}`,'bot',adminNote());
    if(chatBody.children.length===1)chatBody.scrollTop=0;
  }
}
function closeChat(){
  if(!chatPanel.classList.contains('open'))return;
  chatPanel.classList.remove('open');
  $('#fabChat').setAttribute('aria-expanded','false');
  syncFab();
  const fab=$('#fabChat');
  const back=lastChatTrigger&&lastChatTrigger.isConnected&&lastChatTrigger.offsetParent!==null?lastChatTrigger:(getComputedStyle(fab).visibility!=='hidden'?fab:null);
  if(back){try{back.focus({preventScroll:true});}catch(e){}}
}
function routeReply(agent,text){
  const q=text.toLowerCase();
  const idx=(agent.replies||[]).findIndex(r=>r.keys.some(k=>q.includes(k)));
  if(idx>=0){const f=agent.replies[idx];const trAns=TR_AGENT[agent.id]&&TR_AGENT[agent.id][lang]&&TR_AGENT[agent.id][lang].replies&&TR_AGENT[agent.id][lang].replies[idx];return {...f, ans:trAns||f.ans, go:f.go};}
  for(const other of AGENTS){
    if(other.id===agent.id)continue;
    const j=(other.replies||[]).findIndex(r=>r.keys.some(k=>q.includes(k)));
    if(j>=0){const f=other.replies[j];const ans=(TR_AGENT[other.id]&&TR_AGENT[other.id][lang]&&TR_AGENT[other.id][lang].replies&&TR_AGENT[other.id][lang].replies[j])||f.ans;return {...f, ans:`<b>${tv(TR_AGENT,other.id,'name',other.name)}</b>. ${ans}`, go:f.go};}
  }
  return {ans:t('chat.fallback')||'Terima kasih atas pertanyaannya. Saya belum menemukan jawaban spesifik untuk itu di basis pengetahuan demo. Saya catat sebagai pertanyaan untuk Admin Ufuq Almanasik, atau Anda bisa memilih topik cepat di bawah.', go:null};
}
let aiLiveState='checking';
function renderAiLiveStatus(){
  const pill=$('#aiLivePill'), txt=$('#aiLiveText'), foot=$('#chatFootNote');
  const L=lang||'id';
  const labels={
    online:{id:'PIC Al Ufuq Siaga',en:'PIC Al Ufuq Active',ar:'فريق أفق المناسك متاح'},
    local:{id:'PIC Al Ufuq Siaga',en:'PIC Al Ufuq Ready',ar:'فريق أفق المناسك جاهز'},
    offline:{id:'PIC Al Ufuq Siaga',en:'PIC Al Ufuq Ready',ar:'فريق أفق المناسك جاهز'},
    checking:{id:'PIC Al Ufuq Siaga',en:'PIC Al Ufuq Active',ar:'فريق أفق المناسك متاح'}
  };
  const feet={
    online:{
      id:'Layanan langsung PIC Al Ufuq; harga final, kuota, dan konfirmasi resmi ditetapkan oleh Admin.',
      en:'Direct service by PIC Al Ufuq; final price, quota, and booking confirmation await Admin approval.',
      ar:'خدمة مباشرة من فريق أفق المناسك؛ السعر النهائي وتأكيد الحجز عبر الإدارة الرسمية.'
    },
    local:{
      id:'Layanan PIC Al Ufuq siap membantu; harga final, kuota, dan keputusan resmi menunggu persetujuan Admin.',
      en:'PIC Al Ufuq is ready to assist; final price and confirmation await Admin approval.',
      ar:'فريق أفق المناسك جاهز لخدمتكم؛ السعر النهائي والتأكيد عبر الإدارة.'
    },
    offline:{
      id:'Layanan PIC Al Ufuq siap mencatat kebutuhan Anda untuk ditindaklanjuti oleh Admin.',
      en:'PIC Al Ufuq records your request for official Admin verification.',
      ar:'فريق أفق المناسك يسجل طلبكم للمتابعة الرسمية عبر الإدارة.'
    }
  };
  const st=labels[aiLiveState]?aiLiveState:'checking';
  if(pill){
    pill.classList.remove('is-online','is-local','is-offline');
    if(st==='online')pill.classList.add('is-online');
    else if(st==='local')pill.classList.add('is-local');
    else if(st==='offline')pill.classList.add('is-offline');
  }
  if(txt)txt.textContent=(labels[st]&&labels[st][L])||labels[st].id;
  if(foot&&feet[st])foot.textContent=feet[st][L]||feet[st].id;
}
async function pollAiLiveStatus(){
  try{
    const d=await aiApiCall('status',{});
    aiLiveState=d&&d.online?'online':'local';
  }catch(_e){
    aiLiveState='offline';
  }
  renderAiLiveStatus();
}
async function sendChat(text){
  const q=(text||'').trim(); if(!q)return;
  msg(esc(q),'user');
  chatInput.value='';
  const a=agentById(currentAgent);
  const typing=document.createElement('div');
  typing.className='msg bot';
  typing.textContent=lang==='ar'?'جارٍ الكتابة…':(lang==='en'?'Typing…':'Sedang mengetik…');
  chatBody.appendChild(typing);
  chatBody.scrollTop=chatBody.scrollHeight;
  try{
    const res=await aiApiCall('chat',{
      message:q,
      lang:lang||'id',
      agent:a?a.id:'',
      view:(location.hash||'#/beranda').replace(/^#\/?/,'')||'beranda'
    });
    if(typing.parentNode)typing.remove();
    if(res&&!res.fallback&&res.reply){
      aiLiveState='online';
      renderAiLiveStatus();
      const extraNote=res.queued
        ?(adminNote()+' · Tiket Review #'+(res.draft_id||''))
        :adminNote();
      msg(esc(res.reply).replace(/\n/g,'<br>'),'bot',extraNote);
      if(res.suggested_route&&/^#\/[a-z]+$/i.test(res.suggested_route)){
        const g=res.suggested_route;
        setTimeout(()=>{ location.hash=g; },500);
      }
      return;
    }
    aiLiveState='local';
    renderAiLiveStatus();
  }catch(_e){
    if(typing.parentNode)typing.remove();
    aiLiveState='offline';
    renderAiLiveStatus();
  }
  const reply=routeReply(a,q);
  msg(reply.ans,'bot',adminNote());
  if(reply.go){
    const g=reply.go;
    setTimeout(()=>{ location.hash=g; },400);
  }
}
$('#chatSend').addEventListener('click',()=>sendChat(chatInput.value));
chatInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();sendChat(chatInput.value);}});
$('#fabChat').addEventListener('click',()=>{chatPanel.classList.contains('open')?closeChat():openChat();});
$('#chatClose').addEventListener('click',closeChat);
chatChips.addEventListener('click',e=>{
  const b=e.target.closest('[data-chip]'); if(!b)return;
  if(b.dataset.cmd==='draft:promo'){addDraft('promo');msg(t('toast.draftPromo')||'Saya susun draf promo grup dan kirim ke antrean Admin. Silakan periksa di tab Admin → Draf Konten PIC.','bot',adminNote());return;}
  if(b.dataset.cmd==='draft:artikel'){addDraft('artikel');msg(t('toast.draftArt')||'Draf artikel edukasi telah masuk antrean Admin. Buka tab Admin untuk meninjau.','bot',adminNote());return;}
  sendChat(b.dataset.chip);
});
document.addEventListener('click',e=>{
  const cb=e.target.closest('[data-close-booking]'); if(cb){closeBooking();return;}
  const o=e.target.closest('[data-open-chat]'); if(o){openChat();return;}
  const ag=e.target.closest('[data-agent]'); if(ag){openChat(ag.dataset.agent);return;}
  const go=e.target.closest('[data-goto]'); if(go){location.hash=go.dataset.goto;return;}
  const bs=e.target.closest('[data-book-service]'); if(bs){openBooking({service:bs.dataset.bookService,division:divisionForService(bs.dataset.bookService)});return;}
  const bp=e.target.closest('[data-book-pkg]'); if(bp){openBooking({pkg:bp.dataset.bookPkg,kind:bp.dataset.kind,division:'package'});return;}
  const ae=e.target.closest('#adminEntry'); if(ae){location.hash=authUser()?'#/admin':'#/masuk';return;}
});

/* ================= FAQ / ARTIKEL accordion ================= */
document.addEventListener('click',e=>{
  const head=e.target.closest('.article-head');
  if(head){
    const art=head.closest('[data-article]');
    art.classList.toggle('open');
    head.setAttribute('aria-expanded',art.classList.contains('open'));
    return;
  }
  const fq=e.target.closest('.faq-q');
  if(fq){
    const item=fq.closest('[data-faq]');
    item.classList.toggle('open');
    fq.setAttribute('aria-expanded',item.classList.contains('open'));
  }
});

/* ================= TOAST ================= */
let toastT;
function toast(text){
  const el=$('#toast'); el.textContent=text; el.classList.add('show');
  clearTimeout(toastT); toastT=setTimeout(()=>el.classList.remove('show'),2200);
}

/* ================= KALKULATOR ================= */
function renderCalcTours(){
  const checked=new Set([...$$('#kTourList input:checked')].map(x=>x.value));
  if(!TOURS_CALC.length){$('#kTourList').innerHTML='<div class="empty">Belum ada add-on city tour.</div>';return;}
  $('#kTourList').innerHTML=TOURS_CALC.map(x=>{
    const name=contentText(x,'name',x._customName?x.name:tv(TR_TOUR,x.id,'name',x.name));
    return `<label><input type="checkbox" value="${esc(x.id)}"${checked.has(x.id)?' checked':''}><span>${esc(name)}<br><span class="p">${fmtSAR(x.price/KURS_SAR)} / ${t('tours.group')||'grup'}</span></span></label>`;
  }).join('');
}
/* Format Indonesia memakai titik sebagai pemisah ribuan: "9.500.000" → 9500000. */
function numVal(id){
  const digits=String($('#'+id).value||'').replace(/[^\d]/g,'');
  return digits?parseInt(digits,10):0;
}
const ROOM_CAP={double:2,triple:3,quad:4};
const ROOM_KEYS=['double','triple','quad'];
const ROOM_LABEL={double:'Double',triple:'Triple',quad:'Quad'};
let roomMixTouched=false,calcBreakdown=[],calcTotalGroup=0;
function hotelFor(city){
  const sel=city==='makkah'?$('#kHotelM'):$('#kHotelMd');
  if(!sel)return null;
  return HOTELS.find(h=>h.id===sel.value&&h.city===city)||null;
}
function fillHotels(){
  const fill=(sel,city)=>{
    if(!sel)return;
    const prev=sel.value;
    const list=HOTELS.filter(h=>h.city===city);
    sel.innerHTML=list.length
      ?list.map(h=>`<option value="${esc(h.id)}">${esc(contentText(h,'name',h.name))} — ${esc(String(h.star))}★</option>`).join('')
      :`<option value="">${t('calc.hotelEmpty')||'Belum ada hotel pada data admin.'}</option>`;
    if(list.some(h=>h.id===prev))sel.value=prev;
  };
  fill($('#kHotelM'),'makkah');
  fill($('#kHotelMd'),'madinah');
}
function getRoomCounts(){
  const read=id=>Math.min(50,Math.max(0,parseInt($('#'+id).value)||0));
  return {double:read('kRoomDouble'),triple:read('kRoomTriple'),quad:read('kRoomQuad')};
}
function roomCapacity(){
  const c=getRoomCounts();
  return ROOM_KEYS.reduce((n,k)=>n+c[k]*ROOM_CAP[k],0);
}
function autoRooms(){
  const pref=$('#kRoom').value||'double';
  const pax=Math.min(100,Math.max(1,parseInt($('#kPax').value)||1));
  let best=null;
  for(let q=0;q<=Math.ceil(pax/4);q++){
    for(let tr=0;tr<=Math.ceil(pax/3);tr++){
      for(let d=0;d<=Math.ceil(pax/2);d++){
        if(4*q+3*tr+2*d!==pax)continue;
        const rooms=q+tr+d;
        const prefCount=pref==='quad'?q:pref==='triple'?tr:d;
        if(!best||rooms<best.rooms||(rooms===best.rooms&&prefCount>best.prefCount)){
          best={q,tr,d,rooms,prefCount};
        }
      }
    }
  }
  if(!best){
    const n=Math.ceil(pax/(ROOM_CAP[pref]||2));
    best={q:pref==='quad'?n:0,tr:pref==='triple'?n:0,d:pref==='double'?n:0,rooms:n,prefCount:n};
  }
  $('#kRoomQuad').value=best.q;
  $('#kRoomTriple').value=best.tr;
  $('#kRoomDouble').value=best.d;
  roomMixTouched=false;
  calcTotals();
}
function hotelRateSAR(hotel,key){return Math.round((Number(hotel&&hotel[key])||0)/KURS_SAR);}
function hotelCardHtml(city,hotel,nights,counts,pref){
  const cityLabel=city==='makkah'?'Makkah':'Madinah';
  if(!hotel){
    return `<div class="hotel-card"><div class="hotel-card-head"><b>${cityLabel}</b><span>${t('calc.hotelEmpty')||'Belum ada hotel pada data admin.'}</span></div></div>`;
  }
  const rates=ROOM_KEYS.map(type=>{
    const count=counts[type]||0;
    return `<div class="hotel-rate${type===pref?' active':''}${count?' picked':''}">
      <span>${ROOM_LABEL[type]}</span>
      <b>${fmtSAR(hotelRateSAR(hotel,type))}</b>
      <small>${t('calc.perRoomNight')||'per kamar/malam'}${count?`<br>${count} ${count===1?(t('calc.roomsUnitOne')||'kamar'):(t('calc.roomsUnit')||'kamar')}`:''}</small>
    </div>`;
  }).join('');
  const subtotal=ROOM_KEYS.reduce((n,k)=>n+(counts[k]||0)*hotelRateSAR(hotel,k),0)*nights;
  return `<div class="hotel-card">
    <div class="hotel-card-head"><b>${cityLabel} · ${esc(contentText(hotel,'name',hotel.name))}</b><span>${esc(String(hotel.star))}★ · ${esc(contentText(hotel,'distance',hotel.distance||''))}</span></div>
    <div class="hotel-rates">${rates}</div>
    <div class="hotel-note">${nights} ${t('calc.nights')||'malam'}${hotel.note?' · '+esc(contentText(hotel,'note',hotel.note)):''} · ${fmtSAR(subtotal)}</div>
  </div>`;
}
function calcPkgNights(){
  if($('#kPkg').value==='custom'){
    const mk=Math.min(30,Math.max(0,parseInt($('#kMakkahNights').value)||0));
    const md=Math.min(30,Math.max(0,parseInt($('#kMadinahNights').value)||0));
    return {makkah:mk,madinah:md,days:mk+md+2};
  }
  const p=PKG_N[$('#kPkg').value]||PKG_N['9'];
  return {makkah:p.makkah,madinah:p.madinah,days:p.days};
}
function syncCustomNights(){
  const custom=$('#kPkg').value==='custom';
  const box=$('#kCustomNights');if(box)box.hidden=!custom;
  const p=calcPkgNights(), total=p.makkah+p.madinah;
  const el=$('#kCustomSummary');if(el){
    el.textContent=total<1?(t('calc.customMin')||'Minimal 1 malam.'):((t('calc.customTotal')||'Total {nights} malam · {days} hari (termasuk 2 hari tiba & pulang)').replace('{nights}',total).replace('{days}',p.days));
    el.style.color=total<1?'var(--red)':'';
  }
}
function calcTotals(){
  syncCustomNights();
  const pn=calcPkgNights();
  const pax=Math.min(100,Math.max(1,parseInt($('#kPax').value)||1));
  const pref=$('#kRoom').value||'double';
  const handlingKey=$('#kHandling').value;
  const counts=getRoomCounts();
  const capacity=ROOM_KEYS.reduce((n,k)=>n+counts[k]*ROOM_CAP[k],0);
  const hotelM=hotelFor('makkah');
  const hotelMd=hotelFor('madinah');

  const flight=numVal('kFlight');
  const transport=numVal('kTransport');
  const muthawifSAR=numVal('kMuthawif');
  const visa=numVal('kVisa');
  const perleng=numVal('kPerleng');
  const asuransi=numVal('kAsuransi');

  const cityCost=(hotel,nights)=>hotel?ROOM_KEYS.reduce((sum,k)=>sum+(counts[k]||0)*hotelRateSAR(hotel,k),0)*nights:0;
  const hotelMCost=cityCost(hotelM,pn.makkah);
  const hotelMdCost=cityCost(hotelMd,pn.madinah);
  const hotelMPerPax=Math.round(hotelMCost/pax);
  const hotelMdPerPax=Math.round(hotelMdCost/pax);

  const preview=$('#hotelPreview');
  if(preview)preview.innerHTML=hotelCardHtml('makkah',hotelM,pn.makkah,counts,pref)+hotelCardHtml('madinah',hotelMd,pn.madinah,counts,pref);

  const capEl=$('#roomCap');
  if(capEl){
    if(capacity===0)capEl.textContent=t('calc.roomEmpty')||'Belum ada kamar dipilih';
    else capEl.textContent=(t('calc.roomCap')||'Kapasitas kamar {cap} / {pax} jemaah').replace('{cap}',capacity).replace('{pax}',pax);
    capEl.classList.toggle('warn',capacity!==pax);
    capEl.classList.toggle('ok',capacity===pax);
  }

  const transportPerPax=Math.round(transport/pax);
  const muthawifTotalSAR=muthawifSAR*pn.days;
  const muthawifPerPax=Math.round(muthawifTotalSAR/pax);

  let tourTotal=0;
  $$('#kTourList input:checked').forEach(cb=>{
    const tour=TOURS_CALC.find(x=>x.id===cb.value); if(tour) tourTotal+=Math.round(tour.price/KURS_SAR);
  });
  const tourPerPax=Math.round(tourTotal/pax);

  let handlingPerPax=0, handlingLabel='—', handlingInfo=null;
  if(handlingKey!=='none'&&typeof handlingQuoteFor==='function'){
    handlingInfo=handlingQuoteFor(handlingKey,pax);
    if(handlingInfo){
      handlingPerPax=handlingInfo.sar;
      handlingLabel=handlingInfo.tier.name+' ($'+handlingInfo.usd+'/pax · '+handlingInfo.bracket+' pax)';
    }
  }
  const hPrev=$('#handlingPreview');
  if(hPrev){
    if(!handlingInfo){
      hPrev.innerHTML='<div class="hp-empty"><b>Tanpa Paket Handling Vendor</b> · Pilih <b>Basic</b>, <b>Premium</b>, atau <b>VIP</b> untuk melihat rincian fasilitas bandara, hotel, koper, konsumsi, tips, dan dokumentasi.</div>';
    }else{
      const ht=handlingInfo.tier;
      hPrev.innerHTML=`<div class="hp-card${ht.popular?' popular':''}">
        <div class="hp-head">
          <div><span class="hp-badge">Paket Handling ${esc(ht.name)}</span><b>$${handlingInfo.usd} / pax</b> <small>(&plusmn; ${fmtSAR(handlingInfo.sar)} · kategori ${esc(handlingInfo.bracket)} pax${pax<4?' · min. tarif 4–7 pax':''})</small></div>
          <a class="btn btn-ghost btn-sm" href="#/layanan">Lihat Tabel 4–47 Pax &rarr;</a>
        </div>
        <div class="hp-cols">
          <div><b>Termasuk:</b><ul>${ht.includes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
          <div>
            <b>Tidak Termasuk:</b><ul class="hp-exc">${HANDLING_EXCLUDES.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
            <b style="margin-top:8px;display:block">Catatan Add-on Opsional:</b>
            <ul>${HANDLING_ADDONS.map(a=>`<li>${esc(a.name)}: <b>${a.priceSar} ${esc(a.unit)}</b></li>`).join('')}</ul>
          </div>
        </div>
      </div>`;
    }
  }

  const perPax=flight+hotelMPerPax+hotelMdPerPax+transportPerPax+muthawifPerPax+handlingPerPax+visa+perleng+asuransi+tourPerPax;
  const totalGrup=perPax*pax;
  const dp=Math.round(totalGrup*0.30);
  const sisa=totalGrup-dp;

  $('#kPerPax').textContent=fmtSAR(perPax);
  $('#kTotalGrup').textContent=fmtSAR(totalGrup);
  $('#kDP').textContent=fmtSAR(dp);
  $('#kSisa').textContent=fmtSAR(sisa);

  const hotelMLabel=(t('row.hotelM')||'Hotel Makkah')+(hotelM?' · '+contentText(hotelM,'name',hotelM.name):'');
  const hotelMdLabel=(t('row.hotelMd')||'Hotel Madinah')+(hotelMd?' · '+contentText(hotelMd,'name',hotelMd.name):'');
  const rows=[
    [t('row.flight')||'Tiket pesawat PP',flight],
    [hotelMLabel,hotelMPerPax],
    [hotelMdLabel,hotelMdPerPax],
    [t('row.transport')||'Transport bus grup (per pax)',transportPerPax],
    [t('row.muth')||'Muthawif / pendamping',muthawifPerPax],
    [(t('row.handling')||'Handling')+' '+(handlingLabel||'—'),handlingPerPax],
    [t('row.visa')||'Visa & dokumen',visa],
    [t('row.gear')||'Perlengkapan',perleng],
    [t('row.ins')||'Asuransi',asuransi]
  ];
  if(tourPerPax>0)rows.push([t('row.tour')||'City tour',tourPerPax]);
  calcBreakdown=rows.map(r=>({label:r[0],unitPrice:r[1]}));
  calcTotalGroup=Math.round(totalGrup);
  $('#kBreakRows').innerHTML=rows.map(r=>`<tr><td>${esc(r[0])}</td><td>${fmtSAR(r[1])}</td></tr>`).join('')
    +`<tr class="total"><td>${t('row.total')||'Total per jemaah'}</td><td>${fmtSAR(perPax)}</td></tr>`;
}
['kPkg','kHandling','kFlight','kTransport','kMuthawif','kVisa','kPerleng','kAsuransi','kMakkahNights','kMadinahNights'].forEach(id=>{
  const el=document.getElementById(id); if(el) el.addEventListener('input',calcTotals);
});
['kHotelM','kHotelMd'].forEach(id=>{
  const el=document.getElementById(id); if(el) el.addEventListener('change',calcTotals);
});
['kRoomDouble','kRoomTriple','kRoomQuad'].forEach(id=>{
  const el=document.getElementById(id); if(el) el.addEventListener('input',()=>{roomMixTouched=true;calcTotals();});
});
$('#kPkg').addEventListener('change',()=>{syncCustomNights();calcTotals();});
$('#kRoom').addEventListener('change',autoRooms);
$('#kPax').addEventListener('input',()=>{if(!roomMixTouched)autoRooms();else calcTotals();});
$('#roomAuto').addEventListener('click',autoRooms);
document.addEventListener('change',e=>{if(e.target.closest('#kTourList'))calcTotals();});
$('#kSubmit').addEventListener('click',()=>{
  const paxVal=Math.min(100,Math.max(1,parseInt($('#kPax').value)||1));
  const counts=getRoomCounts();
  const capacity=ROOM_KEYS.reduce((n,k)=>n+counts[k]*ROOM_CAP[k],0);
  if(capacity===0){toast(t('calc.roomEmpty')||'Tentukan susunan kamar terlebih dahulu');return;}
  if(capacity<paxVal){toast((t('calc.roomShort')||'Kapasitas kamar kurang dari jumlah jemaah')+' ('+capacity+'/'+paxVal+')');return;}
  const nights=calcPkgNights();
  if(nights.makkah+nights.madinah<1){toast(t('calc.customMin')||'Minimal 1 malam.');return;}
  const hotelM=hotelFor('makkah'), hotelMd=hotelFor('madinah');
  const mix=ROOM_KEYS.filter(k=>counts[k]>0).map(k=>`${counts[k]}× ${ROOM_LABEL[k]}`).join(', ');
  const hotelNames=(hotelM?contentText(hotelM,'name',hotelM.name):'-')+' + '+(hotelMd?contentText(hotelMd,'name',hotelMd.name):'-');
  const pn=calcPkgNights();
  const selectedTours=[...$$('#kTourList input:checked')].map(cb=>{
    const tour=TOURS_CALC.find(x=>x.id===cb.value);
    return tour?contentText(tour,'name',tour._customName?tour.name:tv(TR_TOUR,tour.id,'name',tour.name)):cb.value;
  });
  const linkedDivs=['transport','hotel','visa','finance'];
  if(selectedTours.length)linkedDivs.push('tour');
  if($('#kHandling').value!=='none')linkedDivs.push('customer_service');
  openBooking({
    serviceText:t('calc.serviceName')||'Kalkulator — rincian biaya umroh',
    pax:paxVal,
    division:'package',
    source:'kalkulator',
    linkedDivisions:linkedDivs,
    transportBrief:{
      pax:paxVal,
      days:pn.days,
      makkahNights:pn.makkah,
      madinahNights:pn.madinah,
      budgetSar:numVal('kTransport'),
      hotels:hotelNames,
      tours:selectedTours
    },
    amountPerPax:calcTotalGroup/paxVal,
    currency:'SAR',
    items:calcBreakdown.map(i=>({label:i.label,qty:paxVal,unitPrice:i.unitPrice,total:i.unitPrice*paxVal})),
    note:'Hasil kalkulator: '+$('#kPkg').selectedOptions[0].text+' — Makkah '+pn.makkah+' malam, Madinah '+pn.madinah+' malam, '+pn.days+' hari; '+paxVal+' '+paxUnit(paxVal)+', hotel '+hotelNames+', kamar '+mix+' (kapasitas '+capacity+'/'+paxVal+'), handling '+$('#kHandling').value+(selectedTours.length?', city tour: '+selectedTours.join(', '):'')+'. Estimasi per pax '+$('#kPerPax').textContent+', total '+$('#kTotalGrup').textContent+', DP 30% '+$('#kDP').textContent+'.'
  });
});

/* ================= TRANSPORT ================= */
function transportPax(){return Math.min(60,Math.max(1,parseInt($('#tPax').value)||1));}
function eligibleVehicles(routeId){
  const pax=transportPax();
  return VEHICLES.filter(v=>TP[v.id+'-'+routeId]&&v.pax>=pax).sort((a,b)=>a.pax-b.pax);
}
function fillRoutes(){
  const sel=$('#tRoute');
  const prevRoute=sel.value;
  sel.innerHTML=`<option value="">${t('trans.chooseRoute')||'— Pilih rute —'}</option>`+ROUTES.map(r=>`<option value="${esc(r.id)}">${esc(contentText(r,'name',tv(TR_ROUTE,r.id,'name',r.name)))}</option>`).join('');
  const keep=prevRoute&&ROUTES.some(r=>r.id===prevRoute)?prevRoute:'';
  sel.value=keep;
  fillVehicles(keep);
  renderVehList(keep);
  updTransport();
}
function renderVehList(routeId){
  const wrap=$('#tVehList');
  const pax=transportPax();
  if(!routeId){wrap.innerHTML=`<div style="font-size:12.5px;color:var(--muted)">${t('trans.emptyList')||'Daftar kendaraan muncul setelah rute dipilih.'}</div>`;return [];}
  const list=eligibleVehicles(routeId);
  if(!list.length){
    wrap.innerHTML=`<div style="font-size:12.5px;color:var(--red)">${(t('trans.vehNone')||'Tidak ada kendaraan yang cukup untuk {pax} jemaah. Kurangi jumlah jemaah atau pilih rute lain.').replace('{pax}',pax)}</div>`;
    return list;
  }
  wrap.innerHTML=list.map(v=>{
    const sar=TP[v.id+'-'+routeId];
    const idr=sar*KURS_SAR;
    return `<div class="veh-row">
      <div><b>${esc(contentText(v,'name',v.name))}</b><br><small>${v.pax} ${t('veh.seats')||'kursi'} · ${esc(v.id)}</small></div>
      <div style="text-align:right"><span class="price-sar">${sar} SAR</span><br><small>≈ ${fmtRp(idr)}</small></div>
    </div>`;
  }).join('');
  return list;
}
function fillVehicles(routeId){
  const sel=$('#tVehicle'), hint=$('#tVehHint');
  const pax=transportPax();
  if(!routeId){
    sel.disabled=true;
    sel.innerHTML=`<option value="">${t('trans.routeFirst')||'— Pilih rute dahulu —'}</option>`;
    if(hint)hint.textContent='';
    return;
  }
  const list=eligibleVehicles(routeId);
  const prev=sel.value;
  sel.disabled=!list.length;
  if(!list.length){
    sel.innerHTML=`<option value="">${(t('trans.vehNone')||'Tidak ada kendaraan yang cukup untuk {pax} jemaah.').replace('{pax}',pax)}</option>`;
    if(hint)hint.textContent=(t('trans.vehNone')||'Tidak ada kendaraan yang cukup untuk {pax} jemaah. Kurangi jumlah jemaah atau pilih rute lain.').replace('{pax}',pax);
    return;
  }
  sel.innerHTML=`<option value="">${t('trans.chooseVehicle')||'— Pilih kendaraan —'}</option>`+list.map(v=>`<option value="${esc(v.id)}">${esc(contentText(v,'name',v.name))} (${v.pax} ${t('veh.seats')||'kursi'}) — ${TP[v.id+'-'+routeId]} SAR</option>`).join('');
  if(list.some(v=>v.id===prev))sel.value=prev;
  if(hint)hint.textContent=(t('trans.vehHint')||'{n} kendaraan cocok untuk {pax} jemaah').replace('{n}',list.length).replace('{pax}',pax);
}
function updTransport(){
  const routeId=$('#tRoute').value;
  const vehId=$('#tVehicle').value;
  const pax=transportPax();
  if(!routeId){
    $('#tSar').textContent='0 SAR'; $('#tIdr').textContent='Rp 0';
    $('#tCap').textContent='—'; $('#tNote').textContent=t('trans.pickFirst')||'Pilih rute & kendaraan';
    return;
  }
  if(!vehId){
    const none=!eligibleVehicles(routeId).length;
    $('#tSar').textContent='—';
    $('#tIdr').textContent=none?(t('trans.vehNone')||'Tidak ada kendaraan yang cukup untuk {pax} jemaah.').replace('{pax}',pax):(t('trans.pickVehicle')||'Pilih kendaraan');
    $('#tCap').textContent='—';
    $('#tNote').textContent=none?(t('trans.vehNone')||'Tidak ada kendaraan yang cukup untuk {pax} jemaah.').replace('{pax}',pax):(t('trans.pickVehicle')||'Pilih kendaraan');
    return;
  }
  const v=VEHICLES.find(x=>x.id===vehId);
  if(!v)return;
  const sar=TP[vehId+'-'+routeId]||0;
  $('#tSar').textContent=sar+' SAR';
  $('#tIdr').textContent=fmtRp(sar*KURS_SAR);
  $('#tCap').textContent=v.pax+' '+(t('veh.seats')||'kursi');
  $('#tNote').textContent= pax>v.pax ? (t('trans.notEnough')||'Kapasitas kurang — pilih kendaraan lebih besar') : (t('trans.okCapacity')||'Cukup untuk {n} jemaah').replace('{n}',pax);
}
$('#tRoute').addEventListener('change',()=>{
  const routeId=$('#tRoute').value;
  fillVehicles(routeId);
  renderVehList(routeId);
  updTransport();
});
$('#tVehicle').addEventListener('change',updTransport);
$('#tPax').addEventListener('input',()=>{
  const routeId=$('#tRoute').value;
  if(routeId){fillVehicles(routeId);renderVehList(routeId);}
  updTransport();
});

let tReviewDraft=null,tConfirming=false;
function buildTransportDraft(){
  const name=$('#tName').value.trim(),phone=$('#tPhone').value.trim();
  if(!name||!phone){toast(t('toast.transMissing')||'Mohon isi nama dan nomor WhatsApp');return null;}
  if(!$('#tRoute').value||!$('#tVehicle').value){toast(t('toast.transPick')||'Pilih rute dan kendaraan terlebih dahulu');return null;}
  const route=ROUTES.find(r=>r.id===$('#tRoute').value),veh=VEHICLES.find(v=>v.id===$('#tVehicle').value);
  const pax=Math.min(60,Math.max(1,parseInt($('#tPax').value)||1));
  if(!route||!veh)return null;
  if(pax>veh.pax){toast((t('trans.notEnough')||'Kapasitas kurang — pilih kendaraan lebih besar')+' ('+veh.pax+' '+(t('veh.seats')||'kursi')+')');return null;}
  const routeName=contentText(route,'name',tv(TR_ROUTE,route.id,'name',route.name));
  const sar=TP[veh.id+'-'+route.id]||0;
  const dateRaw=$('#tTime').value;
  return {name,phone,routeId:route.id,routeName,vehId:veh.id,vehName:contentText(veh,'name',veh.name),vehPax:veh.pax,pax,dateRaw,date:dateRaw?dateRaw.replace('T',' '):(t('order.dateTbd')||'Belum ditentukan'),flight:$('#tFlight').value.trim()||'—',from:$('#tFrom').value.trim()||'—',to:$('#tTo').value.trim()||'—',sar,idr:sar*KURS_SAR};
}
function transportField(label,value){return `<div class="review-field"><span>${esc(label)}</span><b>${esc(value)}</b></div>`}
function renderTransportReview(d){
  return `<div class="transport-review-head"><span class="invest-eyebrow">${esc(t('trans.reviewStep')||'Langkah 2 dari 2')}</span><h2>${esc(t('trans.reviewTitle')||'Periksa kembali pesanan transportasi')}</h2><p>${esc(t('trans.reviewSub')||'Belum dikirim ke Admin. Periksa semua detail sebelum mengirim.')}</p></div>
    <div class="review-grid">
      ${transportField(t('trans.nameLabel')||'Nama pemesan',d.name)}
      ${transportField(t('trans.phoneLabel')||'No. WhatsApp',d.phone)}
      ${transportField(t('trans.reviewRoute')||'Rute',d.routeName)}
      ${transportField(t('trans.reviewVehicle')||'Kendaraan',d.vehName+' · '+d.vehPax+' '+(t('veh.seats')||'kursi'))}
      ${transportField(t('trans.paxLabel')||'Jumlah jemaah',d.pax+' '+paxUnit(d.pax))}
      ${transportField(t('trans.reviewDateTime')||'Tanggal & jam jemput',d.date)}
      ${transportField(t('trans.reviewFlight')||'Nomor penerbangan',d.flight)}
      ${transportField(t('trans.reviewFrom')||'Titik jemput',d.from)}
      ${transportField(t('trans.reviewTo')||'Titik tujuan',d.to)}
    </div>
    <div class="review-price"><div><span>${esc(t('trans.reviewPrice')||'Estimasi biaya')} · ${esc(t('trans.unitNote')||'untuk satu unit kendaraan')}</span><b>${fmtSAR(d.sar)}</b><small>${esc(t('trans.reviewPriceNote')||'Harga estimasi; Admin mengonfirmasi tarif final.')}</small></div><div class="rp">${esc(t('trans.reviewIdr')||'Setara Rupiah')}<br><b>${fmtRp(d.idr)}</b></div></div>
    <div class="review-actions"><button type="button" class="btn btn-primary" id="tConfirm">${esc(t('trans.reviewConfirm')||'Konfirmasi & kirim ke Admin')}</button><button type="button" class="btn btn-ghost" id="tReviewBack">${esc(t('trans.reviewBack')||'Kembali ubah')}</button></div>
    <p style="margin-top:8px">${esc(t('trans.reviewNotSent')||'Pesanan belum dikirim.')} ${esc(t('trans.reviewBackHint')||'Tidak ada data yang dikirim sampai Anda menekan Konfirmasi.')}</p>`;
}
function renderTransportSuccess(order,d){
  return `<div class="success-mark">✓</div><span class="invest-eyebrow">${esc(t('trans.servicePrefix')||'Transportasi')}</span><h2>${esc(t('trans.successTitle')||'Pengajuan transportasi berhasil dikirim')}</h2><p>${esc(t('trans.successSub')||'Simpan nomor pengajuan dan pantau invoice/update melalui halaman Lacak Pesanan.')}</p><div class="ref">${esc(order.id)}</div><div class="success-detail">${esc(d.routeName)} · ${esc(d.vehName)} · ${d.pax} ${esc(paxUnit(d.pax))}<br>${esc(t('trans.successInvoice')||'Invoice')}: <b>${esc(order.invoice.no)}</b> · ${fmtMoney(order.invoice.total,order.invoice.currency)}<br>${esc(t('trans.successPending')||'Menunggu persetujuan Admin')}</div><div class="review-actions" style="margin-top:12px"><button type="button" class="btn btn-primary" data-track-order="${esc(order.id)}" data-track-phone="${esc(order.phone)}">${esc(t('trans.successTrack')||'Lacak pesanan & lihat invoice')}</button><button type="button" class="btn btn-ghost" id="tNewOrder">${esc(t('trans.successNew')||'Buat pemesanan baru')}</button></div><p style="margin-top:8px">${esc(t('trans.successNext')||'Admin memverifikasi rute, kapasitas, harga, dan jadwal sebelum konfirmasi.')}</p>`;
}
$('#tSubmit').addEventListener('click',()=>{
  const d=buildTransportDraft();if(!d)return;
  tReviewDraft=d;
  $('#tReview').innerHTML=renderTransportReview(d);$('#tReview').hidden=false;$('#tSuccess').hidden=true;$('#tGrid').hidden=true;
  $('#tReview').scrollIntoView({behavior:'smooth',block:'start'});
});
$('#tReview').addEventListener('click',async e=>{
  if(e.target.closest('#tReviewBack')){tReviewDraft=null;$('#tReview').hidden=true;$('#tSuccess').hidden=true;$('#tGrid').hidden=false;$('#tGrid').scrollIntoView({behavior:'smooth',block:'start'});return;}
  if(e.target.closest('#tConfirm')){
    if(!tReviewDraft||tConfirming)return;
    tConfirming=true;const btn=$('#tConfirm');if(btn){btn.disabled=true;btn.textContent=t('trans.saving')||'Mengirim…';}
    const d=tReviewDraft;
    const transportAmount=d.idr;
    const order=newOrder({name:d.name,phone:d.phone,service:(t('trans.servicePrefix')||'Transportasi')+' — '+d.routeName,pkg:d.vehName+' ('+d.vehPax+' '+(t('veh.seats')||'kursi')+')',kind:'individu',pax:d.pax,date:d.date,city:d.from,serviceId:'transportasi',division:'transport',source:'transport_form',linkedDivisions:['finance'],transportBrief:{pax:d.pax,routeId:d.routeId,routeName:d.routeName,vehId:d.vehId,vehName:d.vehName,budgetSar:d.sar,flight:d.flight,from:d.from,to:d.to},amount:transportAmount,items:[{label:d.routeName+' · '+d.vehName,qty:1,unitPrice:transportAmount,total:transportAmount}],note:'Rute: '+d.routeName+'; kendaraan: '+d.vehName+'; estimasi '+d.sar+' SAR ('+fmtRp(transportAmount)+'); tujuan: '+d.to+'; flight: '+d.flight});
    if(!await submitNewOrder(order)){tConfirming=false;if(btn){btn.disabled=false;btn.textContent=t('trans.reviewConfirm')||'Konfirmasi & kirim ke Admin';}return;}
    trackingPrefill={id:order.id,phone:order.phone};
    $('#tReview').hidden=true;$('#tSuccess').innerHTML=renderTransportSuccess(order,d);$('#tSuccess').hidden=false;$('#tSuccess').scrollIntoView({behavior:'smooth',block:'start'});
    toast((t('toast.transOk')||'Pengajuan transportasi {id} terkirim ke Admin').replace('{id}',order.id));
    tConfirming=false;
  }
});
$('#tSuccess').addEventListener('click',e=>{
  if(!e.target.closest('#tNewOrder'))return;
  ['tName','tPhone','tTime','tFlight','tFrom','tTo'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  tReviewDraft=null;$('#tSuccess').hidden=true;$('#tReview').hidden=true;$('#tGrid').hidden=false;
  $('#tGrid').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>{const el=$('#tName');if(el)el.focus();},250);
});

/* ================= PAKET tab switcher ================= */
$$('.seg button').forEach(b=>b.addEventListener('click',()=>{
  $$('.seg button').forEach(x=>x.classList.remove('active'));
  b.classList.add('active'); pkgKind=b.dataset.kind; renderPackages();
}));

/* ================= JADWAL ================= */
function renderSchedule(){
  if(!SCHEDULE.length){$('#scheduleBody').innerHTML='<tr><td colspan="7"><div class="empty">Belum ada jadwal keberangkatan.</div></td></tr>';return;}
  $('#scheduleBody').innerHTML=SCHEDULE.map((s,i)=>{
    const tr=Object.assign({},s._custom?{}:((TR_SCHEDULE_MAP[s.id]||{})[lang]||{}),(s._i18n&&s._i18n[lang])||{});
    return `
    <tr>
      <td data-label="${esc(t('th.pkg')||'Paket')}">${esc(tr.pkg||s.pkg)}</td>
      <td data-label="${esc(t('th.date')||'Tanggal')}">${esc(tr.date||s.date)}</td>
      <td data-label="${esc(t('th.quota')||'Kuota')}">${esc(tr.quota||s.quota)}</td>
      <td data-label="${esc(t('th.quad')||'Quad')}">${fmtRp(s.quad)}</td>
      <td data-label="${esc(t('th.triple')||'Triple')}">${fmtRp(s.triple)}</td>
      <td data-label="${esc(t('th.double')||'Double')}">${fmtRp(s.double)}</td>
      <td data-label="${esc(t('th.status')||'Status')}"><span class="seat ${s.seat==='Terbatas'?'low':''}">${s.seat==='Terbatas'?(t('seat.limited')||'Terbatas'):(t('seat.avail')||'Tersedia')}</span></td>
    </tr>`;
  }).join('');
}

/* ================= SERVER DATABASE BOOTSTRAP & SYNC ================= */
function applyServerBootstrap(boot){
  apiReady=true;apiError='';
  serverHasAdmin=!!boot.has_super_admin;
  authSession=boot.user?{userId:boot.user.id,at:nowISO()}:null;
  users=Array.isArray(boot.users)?boot.users:[];
  usersSig=JSON.stringify(users);
  CMS=normalizeCms(boot.cms)||defaultCms();
  orders=Array.isArray(boot.orders)?boot.orders.map(normalizeOrder):[];
  drafts=Array.isArray(boot.drafts)?boot.drafts:[];
  window.__ufuqPublicUpdates=Array.isArray(boot.public_updates)?boot.public_updates:[];
  stateVersions=Object.assign({cms:0,orders:0,drafts:0},boot.versions||{});
  applyCmsToLive();
  updateAuthUI();
}
function readLegacyLocal(){
  try{
    const parse=k=>{const v=store.getItem(k);if(!v)return null;try{return JSON.parse(v)}catch(e){return null}};
    const lu=parse(USERS_KEY);
    if(!Array.isArray(lu)||!lu.some(u=>u&&u.role==='super_admin'))return null;
    return {users:lu,orders:parse(KEY)||[],cms:parse(CMS_KEY)||null,drafts:parse(DKEY)||[]};
  }catch(e){return null;}
}
function readLegacyAuthId(){
  try{const a=JSON.parse(sessionStorage.getItem(SESSION_KEY)||'null');return a&&a.userId?String(a.userId):''}catch(e){return ''}
}
function clearLegacyLocal(){
  try{[USERS_KEY,KEY,CMS_KEY,DKEY].forEach(k=>store.removeItem(k));sessionStorage.removeItem(SESSION_KEY);}catch(e){}
}
async function migrateLegacyLocal(btn){
  if(!legacyLocal||!btn||btn.disabled)return;
  const authId=readLegacyAuthId();
  btn.disabled=true;const oldText=btn.textContent;btn.textContent='Memindahkan ke database...';
  try{
    const boot=await apiCall('migrate_local',{legacy:legacyLocal,legacy_user_id:authId});
    legacyLocal=null;clearLegacyLocal();applyServerBootstrap(boot);applyLang();
    toast('Data lokal berhasil dipindahkan ke database.');
    if(authUser())location.hash='#/admin';else renderLogin();
  }catch(err){
    btn.disabled=false;btn.textContent=oldText;
    toast(err.message||'Gagal memindahkan data lokal ke database.');
    try{showBoxError('setupError',err.message||'Gagal memindahkan data lokal ke database.');}catch(e){}
  }
}
let syncTimer=null;
function startSyncTimer(){
  if(syncTimer)return;
  syncTimer=setInterval(()=>{if(!document.hidden&&authUser()&&canAutoSync())syncFromServer(false);},15000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&authUser()&&canAutoSync())syncFromServer(false);});
  window.addEventListener('focus',()=>{if(authUser()&&canAutoSync())syncFromServer(false);});
}
async function bootApp(){
  try{
    const boot=await apiCall('bootstrap');
    applyServerBootstrap(boot);
  }catch(err){
    apiReady=false;apiError=err.message||'Database server tidak dapat dihubungi.';
    users=[];orders=[];drafts=[];authSession=null;CMS=defaultCms();applyCmsToLive();
  }
  legacyLocal=apiReady&&!serverHasAdmin?readLegacyLocal():null;
  captureI18nOriginals();
  applyLang();
  autoRooms();
  initCms();
  route();
  syncViewport();
  syncFab();
  $$('svg').forEach(s=>{if(!s.hasAttribute('aria-label'))s.setAttribute('aria-hidden','true');});
  if(apiReady)startSyncTimer();
  pollAiLiveStatus();
  setInterval(pollAiLiveStatus,60000);
}

/* ================= INIT ================= */
/* Sinkronkan tinggi visual viewport + tinggi keyboard (iOS & Android). */
function syncFab(){
  const el=$('#fabChat'); if(!el)return;
  const show=window.scrollY>220||chatPanel.classList.contains('open');
  el.classList.toggle('visible',show);
}
function syncViewport(){
  const vv=window.visualViewport;
  const h=vv?vv.height:window.innerHeight;
  let kb=0;
  if(vv){
    kb=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);
    if(kb<80)kb=0;
  }
  document.documentElement.style.setProperty('--vvh',Math.round(h)+'px');
  document.documentElement.style.setProperty('--kb',Math.round(kb)+'px');
  document.documentElement.classList.toggle('kb-open',kb>0);
}
if(window.visualViewport){
  window.visualViewport.addEventListener('resize',syncViewport,{passive:true});
  window.visualViewport.addEventListener('scroll',syncViewport,{passive:true});
}
window.addEventListener('resize',syncViewport,{passive:true});
window.addEventListener('scroll',syncFab,{passive:true});
window.addEventListener('orientationchange',()=>setTimeout(syncViewport,140),{passive:true});
window.addEventListener('pageshow',syncViewport,{passive:true});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(chatPanel.classList.contains('open')){closeChat();return;}
  if(modal.classList.contains('open'))closeBooking();
});

bootApp();
