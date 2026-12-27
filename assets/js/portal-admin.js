/* ================= ROUTER ================= */
const routes=['beranda','layanan','paket','promo','edukasi','admin','kalkulator','transport','kelola','lacak','masuk','pengguna','investasi','investor'];
function route(){
  let h=(location.hash||'#/beranda').replace('#/','').split('?')[0];
  const qs=new URLSearchParams((location.hash||'').split('?')[1]||'');
  if(!routes.includes(h))h='beranda';
  const user=authUser();
  if(['admin','kelola','pengguna'].includes(h)&&!user){toast('Silakan masuk terlebih dahulu.');location.hash='#/masuk';return;}
  if(['kelola','pengguna'].includes(h)&&user.role!=='super_admin'){toast('Halaman ini hanya untuk Super Admin.');location.hash='#/admin';return;}
  const adminView=['admin','kelola','pengguna'].includes(h);
  document.documentElement.classList.toggle('admin-view',adminView);
  if(adminView&&chatPanel.classList.contains('open'))closeChat();
  $$('.view').forEach(v=>v.classList.toggle('active',v.dataset.view===h));
  $$('.tab-btn').forEach(b=>{
    const on=b.dataset.goto==='#/'+h||(h==='investor'&&b.dataset.goto==='#/investasi');
    b.classList.toggle('active',on);
    if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  });
  window.scrollTo(0,0);
  if(h==='admin')renderAdmin();
  if(h==='kelola')renderCms();
  if(h==='masuk')renderLogin();
  if(h==='lacak')renderTracking();
  if(h==='pengguna')renderUsers();
  if(h==='investasi')renderInvestasi();
  if(h==='investor')renderInvestor(qs.get('sector'),qs);
  updateAuthUI();
  syncFab();
}
window.addEventListener('hashchange',route);

/* ================= RENDER: services ================= */
function svcCard(s,full){
  const pic=agentById(PIC_MAP[s.id]);
  const icon=ICONS[s.icon]||ICONS.grid;
  const name=trObj(TR_SVC,s,'name',s.name), tag=trObj(TR_SVC,s,'tag',s.tag), desc=trObj(TR_SVC,s,'desc',s.desc);
  const items=trObj(TR_SVC,s,'items',s.items), picName=tv(TR_AGENT,pic&&pic.id,'name',pic?pic.name:'');
  return `<div class="card">
    <div class="svc-icon">${icon}</div>
    <h2>${esc(name)}</h2>
    <p style="font-weight:600;color:var(--gold-600);font-size:12px;margin-bottom:6px">${esc(tag)}</p>
    <p>${esc(desc)}</p>
    ${full?`<ul class="svc-items">${(Array.isArray(items)?items:[]).map(i=>`<li>${ICONS.check}${esc(i)}</li>`).join('')}</ul>`:''}
    ${pic?`<div class="pic-line"><span class="dot"></span>${(t('pic.line')||'PIC: {name} · Siaga').replace('{name}',esc(picName))}</div>`:''}
    <div style="display:flex;gap:9px;flex-wrap:wrap;align-items:center">
      <button type="button" class="btn btn-ghost btn-sm" data-book-service="${esc(s.id)}">${t('btn.requestService')||'Minta Layanan Ini'}</button>
      ${pic?`<button type="button" class="btn btn-ghost btn-sm" data-agent="${pic.id}">${t('btn.consultPic')||'Konsultasi PIC'}</button>`:''}
    </div>
  </div>`;
}
function renderHandlingShowcase(){
  const wrap=$('#handlingShowcase');
  if(!wrap||typeof HANDLING_TIER==='undefined'||!HANDLING_TIER.basic)return;
  const tiers=[HANDLING_TIER.basic,HANDLING_TIER.premium,HANDLING_TIER.vip];
  const cards=tiers.map(tier=>{
    const minUsd=tier.prices['44-47'], maxUsd=tier.prices['4-7'];
    return `<div class="hs-card${tier.popular?' popular':''}">
      <div class="hs-card-head">
        <div><h3>${esc(tier.name)}</h3><small>${esc(tier.tag||'')}</small></div>
        <div class="hs-price-range">$${minUsd}–$${maxUsd}<span>per pax (4–47 pax)</span></div>
      </div>
      <div class="hs-sec-title">Termasuk</div>
      <ul class="hs-list">${(tier.includes||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
      <div class="hs-sec-title">Tidak Termasuk</div>
      <ul class="hs-list exc">${(HANDLING_EXCLUDES||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
      <div class="hs-addons"><b>Catatan Add-on Opsional</b><ul>${(HANDLING_ADDONS||[]).map(a=>`<li>${esc(a.name)}: <b>${a.priceSar} ${esc(a.unit)}</b></li>`).join('')}</ul></div>
      <button type="button" class="btn ${tier.popular?'btn-gold':'btn-primary'} btn-sm btn-block" data-book-handling="${esc(tier.id)}">Ajukan Handling ${esc(tier.name)}</button>
    </div>`;
  }).join('');
  const rows=(HANDLING_BRACKETS||[]).map(b=>{
    const pB=HANDLING_TIER.basic.prices[b], pP=HANDLING_TIER.premium.prices[b], pV=HANDLING_TIER.vip.prices[b];
    const rate=(typeof USD_TO_SAR==='number'?USD_TO_SAR:3.75);
    return `<tr>
      <td>${esc(b)} Pax</td>
      <td><b>$${pB}</b><small>&plusmn; SAR ${Math.round(pB*rate)}</small></td>
      <td class="pop"><b>$${pP}</b><small>&plusmn; SAR ${Math.round(pP*rate)}</small></td>
      <td><b>$${pV}</b><small>&plusmn; SAR ${Math.round(pV*rate)}</small></td>
    </tr>`;
  }).join('');
  wrap.innerHTML=`
    <div class="hs-banner">
      <div>
        <span class="hs-eyebrow">Komponen Resmi Handling Tanah Suci</span>
        <h2>Paket Handling Service — Basic · Premium · VIP</h2>
        <p>Layanan profesional untuk memastikan kenyamanan jemaah Anda dari bandara, hotel, koper, konsumsi, hingga kepulangan di Tanah Suci.</p>
      </div>
      <a class="btn btn-gold btn-sm" href="#/kalkulator">Hitung di Kalkulator &rarr;</a>
    </div>
    <div class="hs-grid">${cards}</div>
    <div class="hs-table-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div><h3 style="margin:0;color:var(--teal-900);font-size:16px">Daftar Tarif Paket Handling per Pax (4–47 Pax)</h3><small style="color:var(--muted)">Tarif resmi dalam USD per jemaah (dengan estimasi setara SAR @ 3,75). Untuk rombongan khusus atau add-on Muthawwif/Muthawwifah/Jasa Dorong, klik Ajukan di atas.</small></div>
      </div>
      <div class="hs-table-wrap"><table class="hs-table">
        <thead><tr><th>Jumlah Jemaah</th><th>BASIC</th><th class="pop">PREMIUM</th><th>VIP</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
    </div>`;
}
document.addEventListener('click',e=>{
  const bh=e.target.closest('[data-book-handling]');
  if(!bh||typeof HANDLING_TIER==='undefined')return;
  const tier=HANDLING_TIER[bh.dataset.bookHandling];
  if(!tier)return;
  const q=typeof handlingQuoteFor==='function'?handlingQuoteFor(tier.id,20):null;
  openBooking({
    service:'handling',
    serviceText:'Paket Handling Service — '+tier.name,
    division:'customer_service',
    source:'layanan',
    kind:'grup',
    pax:20,
    currency:'SAR',
    amountPerPax:q?q.sar:0,
    linkedDivisions:['finance','hotel','transport'],
    note:'Permintaan Paket Handling Service '+tier.name+(q?' ($'+q.usd+'/pax / est. SAR '+q.sar+'/pax untuk kategori '+q.bracket+' pax).':'.')+' Termasuk: '+tier.includes.slice(0,5).join(', ')+', dll. Catatan add-on opsional: Muthawwif 250 SAR/hari, Muthawwifah 200 SAR/hari, Jasa dorong umrah 350 SAR.'
  });
});
function renderServices(){
  const empty='<div class="empty">Belum ada layanan yang ditambahkan.</div>';
  $('#homeServices').innerHTML=SERVICES.length?SERVICES.slice(0,4).map(s=>svcCard(s,false)).join(''):empty;
  $('#servicesFull').innerHTML=SERVICES.length?SERVICES.map(s=>svcCard(s,true)).join(''):empty;
  renderHandlingShowcase();
}
function renderAgents(){
  $('#agentList').innerHTML=AGENTS.map(a=>{
    const name=tv(TR_AGENT,a.id,'name',a.name), role=tv(TR_AGENT,a.id,'role',a.role), duty=tv(TR_AGENT,a.id,'duty',a.duty);
    const scope=tv(TR_AGENT,a.id,'scope',a.scope);
    return `
  <div class="card agent-card">
    <div class="agent-top">
      <div class="agent-avatar${a.gold?' gold':''}">${a.init}</div>
      <div style="min-width:0"><div class="agent-name">${name}</div><div class="agent-role">${role}</div></div>
      <span class="agent-status"><span class="dot"></span>${t('agents.onDuty')||'Siaga'}</span>
    </div>
    <div class="agent-scope">${scope.map(x=>`<span>${esc(x)}</span>`).join('')}</div>
    <p class="agent-duty">${esc(duty)}</p>
    <button type="button" class="btn btn-ghost btn-sm btn-block" data-agent="${a.id}">${a.gold?(t('btn.picCoord')||'Tanya PIC Al Ufuq'):(t('btn.startConsult')||'Mulai Konsultasi')}</button>
  </div>`;
  }).join('');
}

/* ================= RENDER: packages ================= */
let pkgKind='individu';
function pkgCard(p){
  const name=trObj(TR_PKG,p,'name',p.name), days=trObj(TR_PKG,p,'days',p.days), badgeT=trObj(TR_PKG,p,'badge',p.badge), pax=trObj(TR_PKG,p,'pax',p.pax);
  const includes=trObj(TR_PKG,p,'includes',p.includes);
  const badgeCls=['teal','red'].includes(p.badgeCls)?p.badgeCls:'';
  const badge=badgeT?`<span class="badge ${badgeCls}">${esc(badgeT)}</span>`:'';
  return `<div class="card pkg">
    <div class="pkg-top">
      <div>
        <div class="pkg-name">${esc(name)}</div>
        <div class="pkg-meta"><span>${ICONS.clock}${esc(days)}</span><span>${ICONS.users}${esc(pax)}</span></div>
      </div>${badge}
    </div>
    <div class="price">${fmtRp(p.price)} ${p.price?`<small>${t('price.perPerson')||'mulai / orang'}</small>`:''}</div>
    <ul class="pkg-list">${(Array.isArray(includes)?includes:[]).map(i=>`<li>${ICONS.check}${esc(i)}</li>`).join('')}</ul>
    <button type="button" class="btn btn-primary btn-sm" data-book-pkg="${esc(p.id)}" data-kind="${esc(p.kind)}">${t('pkg.submitBtn')||'Ajukan Penawaran'}</button>
  </div>`;
}
function renderPackages(){
  const list=PACKAGES[pkgKind]||[];
  $('#packageList').innerHTML=list.length?list.map(p=>pkgCard({...p,kind:pkgKind})).join(''):'<div class="empty">Belum ada paket pada kategori ini.</div>';
  const homeList=[...PACKAGES.individu.slice(0,2)];
  if(PACKAGES.grup[0])homeList.push(PACKAGES.grup[0]);
  $('#homePackages').innerHTML=homeList.length?homeList.map(p=>pkgCard({...p,kind:PACKAGES.individu.includes(p)?'individu':'grup'})).join(''):'<div class="empty">Belum ada paket.</div>';
}

/* ================= RENDER: promos / testi ================= */
function renderPromos(){
  if(!PROMOS.length){$('#promoList').innerHTML='<div class="empty">Belum ada promo.</div>';$('#homePromos').innerHTML='<div class="empty">Belum ada promo.</div>';return;}
  $('#promoList').innerHTML=PROMOS.map((p,i)=>{
    const tr=Object.assign({},p._custom?{}:((TR_PROMO_MAP[p.id]||{})[lang]||{}),(p._i18n&&p._i18n[lang])||{});
    return `
    <div class="card promo">
      <span class="badge teal">${t('badge.ongoing')||'Promosi Berjalan'}</span>
      <div class="disc" style="margin-top:8px">${esc(tr.disc||p.disc)}</div>
      <h2 style="margin:4px 0 8px">${esc(tr.title||p.title)}</h2>
      <p style="font-size:13px">${esc(tr.note||p.note)}</p>
      <div style="margin:10px 0"><span class="promo-code">${t('promo.code')||'Kode: '}${esc(p.code)}</span></div>
      <div class="promo-period">${ICONS.clock}${t('promo.valid')||'Berlaku'} ${esc(tr.period||p.period)}</div>
      <button type="button" class="btn btn-gold btn-sm btn-block" data-open-chat style="margin-top:12px">${t('btn.askPic')||'Tanyakan ke PIC Al Ufuq'}</button>
    </div>`;}).join('');
  $('#homePromos').innerHTML=PROMOS.slice(0,2).map((p,i)=>{
    const tr=Object.assign({},p._custom?{}:((TR_PROMO_MAP[p.id]||{})[lang]||{}),(p._i18n&&p._i18n[lang])||{});
    return `
    <div class="card promo">
      <span class="badge teal">${t('badge.promo')||'Promo'}</span>
      <div class="disc" style="margin-top:8px;font-size:19px">${esc(tr.disc||p.disc)}</div>
      <h2 style="margin:4px 0 6px">${esc(tr.title||p.title)}</h2>
      <div class="promo-period">${ICONS.clock}${esc(tr.period||p.period)}</div>
    </div>`;}).join('');
}
function renderTesti(){
  $('#homeTesti').innerHTML=TESTIS.length?TESTIS.map((x,i)=>{
    const tr=Object.assign({},x._custom?{}:((TR_TST_MAP[x.id]||{})[lang]||{}),(x._i18n&&x._i18n[lang])||{});
    return `
    <div class="card testi">
      <div style="color:var(--gold-500);margin-bottom:8px">${Array(5).fill(ICONS.star).join('')}</div>
      <p>“${esc(tr.text||x.text)}”</p>
      <div class="testi-who"><div class="avatar">${esc(x.initials)}</div><div><b>${esc(tr.name||x.name)}</b><span>${esc(tr.city||x.city)}</span></div></div>
    </div>`;}).join(''):'<div class="empty">Belum ada testimoni.</div>';
}

/* ================= RENDER: edukasi ================= */
function renderEdukasi(){
  $('#articleList').innerHTML=ARTICLES.length?ARTICLES.map((a,i)=>{
    const tr=Object.assign({},a._custom?{}:((TR_ART_MAP[a.id]||{})[lang]||{}),(a._i18n&&a._i18n[lang])||{});
    return `
    <div class="article" data-article>
      <button type="button" class="article-head" aria-expanded="false">
        <span class="a-tag">${esc(tr.tag||a.tag)}</span>
        <span class="a-title">${esc(tr.title||a.title)}</span>
        <svg class="chev" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <div class="article-body">${sanitizeRich(tr.body||a.body)}</div>
    </div>`;}).join(''):'<div class="empty">Belum ada artikel edukasi.</div>';
  $('#faqList').innerHTML=FAQS.length?FAQS.map((f,i)=>{
    const tr=Object.assign({},f._custom?{}:((TR_FAQ_MAP[f.id]||{})[lang]||{}),(f._i18n&&f._i18n[lang])||{});
    return `
    <div class="faq-item" data-faq>
      <button type="button" class="faq-q" aria-expanded="false">${esc(tr.q||f.q)}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="faq-a">${esc(tr.a||f.a)}</div>
    </div>`;}).join(''):'<div class="empty">Belum ada FAQ.</div>';
}

/* ================= BOOKING MODAL ================= */
const modal=$('#bookingModal');
let lastBookingFocus=null;
let bookingServiceText='';
function fillSelects(){
  const sv=$('#fService'), pk=$('#fPkg');
  sv.innerHTML=`<option value="">${t('modal.svcPlaceholder')||'Layanan sesuai kebutuhan'}</option>`+SERVICES.map(s=>`<option value="${esc(s.id)}">${esc(trObj(TR_SVC,s,'name',s.name))}</option>`).join('');
  pk.innerHTML=`<option value="">${t('modal.pkgPlaceholder')||'Tanpa paket khusus (layanan satuan)'}</option>`+ALLPKG.map(p=>`<option value="${esc(p.id)}">[${p.kind==='individu'?(t('modal.individu')||'Individu'):(t('modal.grup')||'Grup')}] ${esc(trObj(TR_PKG,p,'name',p.name))}</option>`).join('');
}
function openBooking(pre={}){
  fillSelects();
  bookingServiceText=pre.serviceText||'';
  bookingDraft={
    amount:Math.max(0,Number(pre.amount)||0),
    amountPerPax:Math.max(0,Number(pre.amountPerPax)||0),
    items:Array.isArray(pre.items)?pre.items:[],
    division:pre.division||(pre.pkg?'package':(pre.service?divisionForService(pre.service):'')),
    currency:pre.currency||'IDR',
    source:pre.source||'',
    linkedDivisions:Array.isArray(pre.linkedDivisions)?pre.linkedDivisions.slice():[],
    transportBrief:pre.transportBrief||null
  };
  lastBookingFocus=document.activeElement;
  if(pre.service)$('#fService').value=pre.service;
  if(pre.pkg)$('#fPkg').value=pre.pkg;
  if(pre.kind)$('#fKind').value=pre.kind;
  if(pre.pax)$('#fPax').value=pre.pax;
  $('#fNote').value=pre.note||'';
  if(pre.name)$('#fName').value=pre.name;
  if(pre.phone)$('#fPhone').value=pre.phone;
  if(typeof syncVisaReqBox==='function')syncVisaReqBox();
  $('#bookingForm').style.display='block';
  $('#bookingDone').style.display='none';
  modal.classList.add('open');
  document.documentElement.classList.add('modal-open');
  const box=modal.querySelector('.modal'); if(box)box.scrollTop=0;
  if(window.matchMedia&&window.matchMedia('(min-width:640px)').matches){
    setTimeout(()=>{const f=$('#fName');if(f)f.focus();},60);
  }
}
function closeBooking(){
  if(!modal.classList.contains('open'))return;
  modal.classList.remove('open');
  document.documentElement.classList.remove('modal-open');
  if(lastBookingFocus&&typeof lastBookingFocus.focus==='function'){try{lastBookingFocus.focus();}catch(e){}}
}
function syncVisaReqBox(){
  const box=$('#visaReqFields'), sv=$('#fService'), fk=$('#fKind'), vt=$('#fVisaType');
  if(!box||!sv)return;
  const on=sv.value==='visa';
  box.style.display=on?'block':'none';
  if(on&&vt&&fk)vt.value=(fk.value==='grup'?'grup':'privat');
}
const _fSvcEl=$('#fService'); if(_fSvcEl)_fSvcEl.addEventListener('change',syncVisaReqBox);
const _fKindEl=$('#fKind'); if(_fKindEl)_fKindEl.addEventListener('change',()=>{const vt=$('#fVisaType');if(vt&&$('#fService')&&$('#fService').value==='visa')vt.value=_fKindEl.value==='grup'?'grup':'privat';});
const _fVtEl=$('#fVisaType'); if(_fVtEl)_fVtEl.addEventListener('change',()=>{const fk=$('#fKind');if(fk)fk.value=_fVtEl.value==='grup'?'grup':'individu';});
$('#bookingClose').addEventListener('click',closeBooking);
modal.addEventListener('click',e=>{if(e.target===modal)closeBooking();});
modal.addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;
  const items=[...modal.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetParent!==null);
  if(!items.length)return;
  const first=items[0], last=items[items.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
});

/* ================= USERS, ROLES, DIVISIONS, AUTH ================= */
const USERS_KEY='ufuq_users_v1', SESSION_KEY='ufuq_auth_v1';
const DIVISIONS=[
  {id:'transport',label:'Transportasi',desc:'Rute, kendaraan, tarif'},
  {id:'hotel',label:'Hotel & Akomodasi',desc:'Hotel, kamar, tarif'},
  {id:'visa',label:'Visa & Dokumen',desc:'Visa, paspor, dokumen'},
  {id:'package',label:'Paket & Harga',desc:'Paket, kalkulator, penawaran'},
  {id:'tour',label:'City Tour & Ziarah',desc:'Add-on city tour, ziarah'},
  {id:'content',label:'Konten & Edukasi',desc:'Artikel, promo, edukasi'},
  {id:'finance',label:'Invoice & Pembayaran',desc:'Invoice, DP, pelunasan'},
  {id:'customer_service',label:'Layanan Pelanggan',desc:'Handling, tindak lanjut'},
  {id:'investment',label:'Investasi & Ekspansi Usaha',desc:'Investasi, kemitraan, ekspansi bertahap'}
];
const DIV_LABEL=Object.fromEntries(DIVISIONS.map(d=>[d.id,d.label]));
const PIC_SOP={
  transport:{
    title:'PIC Transportasi Tanah Suci',
    modules:[{label:'Form Transportasi',href:'#/transport'},{label:'Kalkulator Biaya',href:'#/kalkulator'},{label:'Daftar Layanan',href:'#/layanan'}],
    workflow:[
      'Terima pengajuan langsung dari Form Transportasi maupun pesanan lintas PIC dari Kalkulator & Paket Ibadah di tab Order Lintas PIC.',
      'Kelola tarif armada & rute di tab Atur Harga & Price List, lalu cetak atau kirim Price List resmi (ID/EN/AR) ke mitra/jemaah.',
      'Buat Surat Penawaran Transportasi resmi 1-klik dari order, lalu kunci ketersediaan armada & tarif vendor di panel Koordinasi Lintas PIC.',
      'Status armada & catatan koordinasi langsung sinkron ke PIC Paket, PIC City Tour, PIC Finance, dan Super Admin.'
    ],
    sop:[
      'Wajib cek ulang nomor penerbangan & terminal kedatangan (Jeddah/Madinah) H-2.',
      'Dilarang mengonfirmasi harga final sebelum cek tarif musim ramai (Ramadhan/Haji) ke vendor.',
      'Jika kapasitas kendaraan kurang dari jumlah jemaah + koper, wajib sarankan upgrade armada.'
    ],
    human:'Koordinator operasional lapangan di Saudi (paham rute Jeddah–Makkah–Madinah, punya jaringan vendor armada & supir, responsif WhatsApp).',
    ai:'Validasi input form, rekomendasi jenis kendaraan otomatis sesuai jumlah pax, estimasi awal SAR→IDR, dan siapkan draf order ke Review Queue.'
  },
  hotel:{
    title:'PIC Hotel & Akomodasi',
    modules:[{label:'Kalkulator Hotel',href:'#/kalkulator'},{label:'Daftar Layanan',href:'#/layanan'}],
    workflow:[
      'Terima permintaan kamar Makkah/Madinah (durasi malam, jumlah jemaah, tipe Double/Triple/Quad).',
      'Periksa kecukupan kapasitas kamar (rooming list) dan kebutuhan khusus (dekat lift, lansia, kursi roda).',
      'Cek allotment & harga real-time ke supplier hotel sesuai tanggal check-in/check-out.',
      'Konfirmasi nama hotel final & kirim rincian ke PIC Paket/Finance untuk penerbitan invoice.'
    ],
    sop:[
      'Pastikan total kapasitas kamar >= jumlah jemaah dan pisahkan kamar mahram/non-mahram.',
      'Tarif di kalkulator bersifat estimasi; harga mengikat baru berlaku setelah konfirmasi allotment supplier.',
      'Catat batas waktu pembayaran (time limit) hotel agar booking tidak hangus.'
    ],
    human:'Staf reservasi/contracting hotel Saudi yang memiliki akses langsung ke wholesaler/hotel Makkah & Madinah serta teliti menyusun rooming list.',
    ai:'Hitung estimasi biaya kamar berdasarkan data CMS, deteksi anomali kapasitas kamar kurang, dan rangkum draf rooming list ke Review Queue.'
  },
  visa:{
    title:'PIC Visa & Dokumen',
    modules:[{label:'Daftar Layanan',href:'#/layanan'},{label:'Edukasi & FAQ',href:'#/edukasi'}],
    workflow:[
      'Terima daftar jemaah dan kirimkan checklist syarat paspor, foto, KTP/KK, dan dokumen mahram/vaksin.',
      'Verifikasi masa berlaku paspor (minimal 7 bulan sebelum keberangkatan) dan kesesuaian ejaan nama.',
      'Ajukan penerbitan visa melalui provider/sistem resmi (Nusuk/Muassasah) dan pantau statusnya.',
      'Perbarui progres di sistem Lacak Pesanan hingga visa terbit dan serahkan ke PIC Handling/Muthawwif.'
    ],
    sop:[
      'Jangan memproses visa jika paspor kurang dari 7 bulan atau data identitas belum sinkron.',
      'Data paspor & identitas jemaah bersifat rahasia—simpan hanya di kanal resmi, jangan sebar di grup umum.',
      'Laporkan segera ke Super Admin jika ada penolakan/keterlambatan sistem visa.'
    ],
    human:'Admin dokumen/visa yang sangat teliti, menguasai regulasi terbaru visa umroh/haji Saudi, dan terbiasa memantau deadline keberangkatan.',
    ai:'Menjawab FAQ syarat visa 24/7, mengirim checklist dokumen awal, dan menandai kekurangan berkas pada draf Review Queue.'
  },
  package:{
    title:'PIC Paket & Harga',
    modules:[{label:'Paket Ibadah',href:'#/paket'},{label:'Kalkulator Biaya',href:'#/kalkulator'},{label:'Promosi',href:'#/promo'}],
    workflow:[
      'Tinjau pengajuan paket Individu/Grup dan hasil estimasi Kalkulator dari jemaah.',
      'Cek ketersediaan kuota jadwal keberangkatan terdekat dan kecocokan promo/kupon aktif.',
      'Susun penawaran resmi (termasuk paket custom Masjid/Korporasi/Haji Khusus) bersama PIC Hotel, Transport, dan Visa.',
      'Setujui pengajuan jika kuota & harga final valid, lalu teruskan ke PIC Finance untuk penagihan DP.'
    ],
    sop:[
      'Dilarang mengunci kuota sebelum verifikasi ketersediaan kursi dan persetujuan Admin.',
      'Paket custom (Masjid/Komunitas, Korporasi, Haji Khusus) wajib dibuatkan penawaran tertulis khusus.',
      'Kurs SAR/IDR mengacu pada pengaturan resmi di CMS (tidak boleh diubah sepihak).'
    ],
    human:'Travel Consultant / Product Specialist Haji & Umroh yang paham komponen HPP paket (tiket, hotel, visa, LA) dan terampil negosiasi grup/korporasi.',
    ai:'Mencocokkan kebutuhan jemaah dengan paket & jadwal CMS, merangkum hasil kalkulator ke draf penawaran, dan menyaring lead grup/custom.'
  },
  tour:{
    title:'PIC City Tour & Ziarah',
    modules:[{label:'Daftar Layanan',href:'#/layanan'},{label:'Kalkulator Add-on',href:'#/kalkulator'}],
    workflow:[
      'Terima permintaan program Ziarah Makkah/Madinah atau Ziyadah (Taif, Al Ula, Jeddah, Hudaibiyah, Percetakan Al-Quran).',
      'Sesuaikan itinerary dengan jadwal ibadah utama jemaah agar tidak bentrok dengan waktu shalat/tawaf.',
      'Koordinasikan kebutuhan armada dengan PIC Transportasi serta ketersediaan muthawwif/guide lokal.',
      'Konfirmasi jadwal, titik kumpul, dan biaya add-on ke jemaah setelah disetujui.'
    ],
    sop:[
      'Prioritaskan keselamatan & kondisi fisik jemaah lansia untuk rute jauh (Taif/Al Ula).',
      'Pastikan izin masuk situs tertentu (seperti Raudhah/Percetakan Al-Quran) sudah dicek ketersediaannya.',
      'Sertakan rincian biaya tiket masuk, makan, dan transportasi secara transparan.'
    ],
    human:'Koordinator Tour & Muthawwif senior yang mengenal rute sejarah Islam di Arab Saudi dan manajemen waktu rombongan.',
    ai:'Menyusun draf itinerary ziarah sesuai durasi & profil rombongan serta menghitung estimasi biaya add-on dari katalog CMS.'
  },
  content:{
    title:'PIC Konten & Edukasi',
    modules:[{label:'Edukasi & FAQ',href:'#/edukasi'},{label:'Promosi',href:'#/promo'}],
    workflow:[
      'Kumpulkan pertanyaan jemaah yang paling sering muncul dari Antrean Review PIC & CS.',
      'Susun artikel manasik, tips kesehatan/lansia, etika masjid, FAQ baru, dan materi promosi musiman.',
      'Ajukan draf konten/promo ke Super Admin melalui antrean Draf Konten PIC untuk persetujuan tayang.',
      'Setelah disetujui, pastikan konten tampil rapi dalam 3 bahasa (ID / EN / AR) di website.'
    ],
    sop:[
      'Materi manasik & fikih ibadah wajib diverifikasi pembimbing ibadah/ustadz sebelum dipublikasikan.',
      'Promo & diskon wajib mencantumkan periode berlaku dan syarat ketentuan yang jelas.',
      'Dilarang menerbitkan klaim harga atau garansi visa tanpa persetujuan Super Admin.'
    ],
    human:'Content Writer / Digital Marketer islami yang memahami manasik umroh/haji dan mampu mengelola materi kampanye multi-bahasa.',
    ai:'Menjawab FAQ jemaah dari basis pengetahuan CMS 24/7 dan menyusun draf artikel edukasi/promo awal untuk ditinjau Admin.'
  },
  finance:{
    title:'PIC Invoice & Pembayaran',
    modules:[{label:'Lacak Pesanan',href:'#/lacak'},{label:'Portal Operasional',href:'#/admin'}],
    workflow:[
      'Pantau seluruh order yang disetujui dari semua bidang untuk menerbitkan nomor invoice & nominal DP/pelunasan.',
      'Tetapkan tanggal jatuh tempo, mata uang (IDR/SAR), dan catatan rekening resmi pada invoice.',
      'Verifikasi bukti transfer masuk, lalu perbarui status pembayaran (Belum Dibayar → Dibayar Sebagian → Lunas).',
      'Rekonsiliasi pembayaran dengan pembukuan keuangan Ufuq Almanasik dan informasikan status lunas ke PIC bidang.'
    ],
    sop:[
      'Hanya PIC Finance & Super Admin yang berwenang mengubah total, pembayaran, dan status invoice.',
      'Dilarang menandai Lunas sebelum mutasi bank terverifikasi nyata.',
      'Permintaan refund atau pembatalan wajib berstatus prioritas dan disetujui Super Admin.'
    ],
    human:'Staf Finance / Accounting yang teliti terhadap rekonsiliasi bank IDR & SAR, paham jadwal DP/pelunasan travel, dan disiplin arsip bukti bayar.',
    ai:'Membantu cek status invoice/order saat ditanya jemaah, mengingatkan jatuh tempo, dan menandai topik refund sebagai flag merah prioritas.'
  },
  customer_service:{
    title:'PIC Layanan Pelanggan & Handling',
    modules:[{label:'Daftar Layanan',href:'#/layanan'},{label:'Lacak Pesanan',href:'#/lacak'}],
    workflow:[
      'Tangani pertanyaan umum jemaah, kebutuhan handling & pendampingan lapangan (manasik, tawaf/sa’i, lansia/sakit), serta layanan pendukung (koper/ihram, asuransi, zakat/fidya, dokumentasi).',
      'Tinjau Antrean Review PIC untuk bidang CS, terutama tiket ber-flag merah (komplain, darurat jemaah sakit, pembatalan).',
      'Hubungi jemaah via WhatsApp (1-klik dari Review Queue) untuk memastikan kebutuhan terpenuhi.',
      'Catat seluruh tindak lanjut di riwayat order agar terpantau oleh jemaah dan Super Admin.'
    ],
    sop:[
      'Tiket ber-flag merah (jemaah sakit/darurat/komplain) wajib direspons maksimal 15 menit dan dieskalasi ke Super Admin.',
      'Pastikan kebutuhan pendampingan lansia/kursi roda diteruskan ke tim lapangan Makkah–Madinah sebelum keberangkatan.',
      'Gunakan bahasa yang santun, menenangkan, dan informatif.'
    ],
    human:'Customer Care & Koordinator Handling yang empatik, komunikatif, sigap menangani darurat lapangan, dan ramah kepada jemaah/keluarga.',
    ai:'Garda depan 24/7 dalam bahasa ID/EN/AR, menyaring pertanyaan rutin, mendeteksi kata kunci darurat/komplain otomatis, dan menyiapkan draf balasan.'
  },
  investment:{
    title:'PIC Investasi & Ekspansi Usaha',
    modules:[{label:'Investasi & Kemitraan',href:'#/investasi'},{label:'Form Investor',href:'#/investor'}],
    workflow:[
      'Terima lead calon investor, mitra agen/travel, dan kolaborasi korporasi dari halaman Investasi & Chat AI.',
      'Lakukan kualifikasi awal: profil mitra, skema minat (kemitraan agen, ekspansi hotel/transport, atau proyek jangka panjang), dan jadwal diskusi.',
      'Siapkan ringkasan profil & draf tindak lanjut untuk presentasi bersama manajemen/Super Admin.',
      'Catat progres negosiasi dan tindak lanjut secara tertutup di portal bidang Investasi.'
    ],
    sop:[
      'Dilarang menjanjikan imbal hasil (ROI) tetap atau komitmen legal tanpa persetujuan tertulis manajemen/Super Admin.',
      'Semua data profil investor dan dokumen penawaran kemitraan bersifat rahasia.',
      'Pastikan setiap klaim data pasar mengacu pada sumber resmi (GASTAT, SPA, PEP, MOT) yang tercantum di situs.'
    ],
    human:'Business Development / Partnership Manager yang memahami regulasi bisnis Indonesia–Arab Saudi, negosiasi B2B, dan komunikasi eksekutif.',
    ai:'Menyambut pertanyaan awal calon mitra/investor, menjelaskan ringkasan ekosistem Ufuq berbasis data situs, dan mencatat lead ke Review Queue.'
  }
};
function renderPicSopCard(divId, superAdmin){
  const el=$('#adminPicSop');
  if(!el)return;
  if(superAdmin&&!divId){
    el.innerHTML=`<div class="pic-sop-card">
      <div class="pic-sop-head">
        <div><h3>Ringkasan 9 Bidang PIC Al Ufuq</h3><small style="color:var(--muted)">Pilih salah satu bidang di bawah (atau lewat filter <b>Bidang</b>) untuk memeriksa SOP, alur kerja, modul web terkait, serta pembagian tugas tim lapangan &amp; dukungan otomasi PIC Al Ufuq.</small></div>
        <span class="pic-sop-badge">9 Bidang Sinkron</span>
      </div>
      <div class="pic-sop-links">${DIVISIONS.map(d=>`<button type="button" class="btn btn-ghost btn-sm" data-pick-div="${esc(d.id)}">${esc(d.label)}</button>`).join('')}</div>
    </div>`;
    return;
  }
  const s=PIC_SOP[divId];
  if(!s){el.innerHTML='';return;}
  el.innerHTML=`<div class="pic-sop-card">
    <div class="pic-sop-head">
      <div><h3>SOP &amp; Alur Kerja — ${esc(s.title)}</h3><small style="color:var(--muted)">Panduan operasional bidang ${esc(divisionLabel(divId))} yang sinkron dengan konten website &amp; Antrean Review PIC.</small></div>
      <span class="pic-sop-badge">Bidang: ${esc(divisionLabel(divId))}</span>
    </div>
    <div class="pic-sop-grid">
      <div class="pic-sop-box"><b>Alur Kerja (1 → 4)</b><ol>${s.workflow.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>
      <div class="pic-sop-box"><b>SOP &amp; Guardrail Wajib</b><ul>${s.sop.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="pic-sop-box"><b>Peran &amp; Standar Layanan PIC Al Ufuq</b><ul><li><b>Profil SDM / PIC Manusia:</b> ${esc(s.human)}</li><li><b>Dukungan Otomasi PIC Al Ufuq:</b> ${esc(s.ai)}</li></ul></div>
    </div>
    <div class="pic-sop-links">
      ${s.modules.map(m=>`<a class="btn btn-ghost btn-sm" href="${esc(m.href)}">Buka ${esc(m.label)} &rarr;</a>`).join('')}
      ${superAdmin?'<button type="button" class="btn btn-ghost btn-sm" data-pick-div="">Lihat Semua Bidang</button>':''}
    </div>
  </div>`;
}
document.addEventListener('click',e=>{
  const pd=e.target.closest('[data-pick-div]');
  if(pd&&isSuper()){adminDivFilter=pd.dataset.pickDiv||'';renderAdmin();}
});
function divisionLabel(id){return DIV_LABEL[id]||'Layanan Pelanggan';}
function divisionForService(id){
  return ({transportasi:'transport',transport:'transport',hotel:'hotel',visa:'visa',ziarah:'tour',tour:'tour',handling:'customer_service',edukasi:'content',paket:'package',package:'package',kalkulator:'package',investasi:'investment',investment:'investment'})[id]||'customer_service';
}
function divisionForServiceName(name){
  const s=String(name||'').toLowerCase();
  if(/transport|kendaraan|rute|bandara|jemput/.test(s))return 'transport';
  if(/hotel|kamar|akomodasi/.test(s))return 'hotel';
  if(/visa|paspor|dokumen/.test(s))return 'visa';
  if(/city tour|ziarah|tour|taif|al ula|jeddah/.test(s))return 'tour';
  if(/kalkulator|paket|harga|penawaran/.test(s))return 'package';
  if(/handling|pendamping|layanan pelanggan/.test(s))return 'customer_service';
  if(/artikel|edukasi|konten|promo/.test(s))return 'content';
  if(/investasi|investor|kemitraan|ekspansi|bisnis/.test(s))return 'investment';
  return 'customer_service';
}
function roleLabel(role){return role==='super_admin'?'Super Admin':'PIC Bidang';}
function statusLabel(status){return ({pending:'Menunggu',approved:'Disetujui',rejected:'Ditolak'})[status]||status;}
const LEAD_STAGES=[
  {id:'baru',label:'Baru'},
  {id:'dihubungi',label:'Dihubungi'},
  {id:'pitch_terkirim',label:'Pitch Dikirim'},
  {id:'due_diligence',label:'Due Diligence'},
  {id:'deal',label:'Deal'},
  {id:'arsip',label:'Arsip'}
];
const LEAD_STAGE_LABEL=Object.fromEntries(LEAD_STAGES.map(s=>[s.id,s.label]));
function leadStageOf(o){
  const s=String((o&&o.leadStage)||'baru');
  return LEAD_STAGE_LABEL[s]?s:'baru';
}
function leadStageLabel(o){
  const id=typeof o==='string'?o:leadStageOf(o);
  return LEAD_STAGE_LABEL[id]||'Baru';
}
function setLeadStage(o,stage,note){
  if(!o||!LEAD_STAGE_LABEL[stage])return;
  o.leadStage=stage;
  if(stage==='deal'&&o.status==='pending')o.status='approved';
  const msg=note||('Tahap prospek investor diubah menjadi '+leadStageLabel(stage)+'.');
  addOrderEvent(o,'status',msg,authUser()?authUser().name:'Sistem');
  saveOrders();
}
function invoiceStatusLabel(status){return ({draft:'Draft / Menunggu Penawaran',unpaid:'Belum Dibayar',partial:'Dibayar Sebagian',paid:'Lunas',cancelled:'Dibatalkan'})[status]||status;}
function fmtDT(v){try{return new Date(v).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'});}catch(e){return String(v||'—');}}
function fmtDate(v){try{return new Date(v).toLocaleDateString('id-ID',{dateStyle:'medium'});}catch(e){return String(v||'—');}}
function nowISO(){return new Date().toISOString();}
function randHex(n=16){const a=new Uint8Array(n);crypto.getRandomValues(a);return [...a].map(b=>b.toString(16).padStart(2,'0')).join('');}
function normalizeEmail(v){return String(v||'').trim().toLowerCase();}
function normalizePhone(v){return String(v||'').replace(/\D/g,'');}
function addDaysISO(days){const d=new Date();d.setDate(d.getDate()+days);return d.toISOString();}
async function hashPassword(password,salt){
  if(!window.crypto||!crypto.subtle)throw new Error('Browser tidak mendukung Web Crypto. Gunakan HTTPS atau browser modern.');
  const enc=new TextEncoder();
  const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:150000,hash:'SHA-256'},key,256);
  return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
let users=[], authSession=null;
function loadUsers(){/* data pengguna sekarang dari database melalui API */}
function saveUsers(){/* tidak ada penyimpanan browser untuk pengguna */}
function loadAuth(){/* sesi login dibaca dari cookie HttpOnly oleh server */}
function saveAuth(s){authSession=s;}
function clearAuth(){authSession=null;}
function authUser(){if(!authSession)return null;return users.find(u=>u.id===authSession.userId&&u.active)||null;}
function isSuper(){const u=authUser();return !!u&&u.role==='super_admin';}
function canManageOrder(o){const u=authUser();return !!u&&(u.role==='super_admin'||u.division===o.division);}
function canEditInvoice(o){const u=authUser();return !!u&&(u.role==='super_admin'||u.division==='finance');}
function updateAuthUI(){
  const u=authUser(), b=$('#adminEntry');
  if(!b)return;
  b.classList.toggle('auth-on',!!u);
  const portalLabel=t('nav.portal')||'Portal Agen/PIC';
  b.setAttribute('aria-label',u?((t('nav.account')||'Akun')+' '+u.name):portalLabel);
  b.setAttribute('title',u?((t('nav.account')||'Akun')+': '+u.name):portalLabel);
  const tl=$('#topbarLogin');
  if(tl){
    tl.dataset.i18n=u?'nav.account':'nav.login';
    tl.textContent=u?(t('nav.account')||'Akun'):(t('nav.login')||'Masuk');
  }
}
async function createUser({name,email,password,role,division,active=true}){
  const r=await apiCall('user_create',{name,email,password,role,division,active});
  users=r.users||users;
  return users.find(u=>normalizeEmail(u.email)===normalizeEmail(email))||null;
}
async function verifyUser(email,password){
  const boot=await apiCall('login',{email,password});
  applyServerBootstrap(boot);
  return authUser();
}
function loginAs(u){saveAuth({userId:u.id,at:nowISO()});updateAuthUI();}
async function logout(){
  try{await apiCall('logout');}catch(e){}
  clearAuth();users=[];orders=[];drafts=[];trackingState=null;trackingOrder=null;trackingPrefill=null;trackingForm={id:'',phone:''};trackingError='';
  try{const boot=await apiCall('bootstrap');applyServerBootstrap(boot);}catch(e){}
  updateAuthUI();
  if(location.hash==='#/masuk')renderLogin();else location.hash='#/masuk';
}

/* ================= INVOICE & ORDER NORMALIZATION ================= */
function invoiceNo(){const d=new Date();const p=n=>String(n).padStart(2,'0');return 'INV-'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+randHex(2).toUpperCase();}
function makeInvoice(o){
  const total=Math.max(0,Number(o.amount)||0);
  const items=Array.isArray(o.items)&&o.items.length?o.items.map(i=>({label:String(i.label||'Layanan'),qty:Math.max(1,Number(i.qty)||1),unitPrice:Math.max(0,Number(i.unitPrice)||0),total:Math.max(0,Number(i.total)||0)})):[{label:o.service||'Layanan',qty:1,unitPrice:total,total}];
  return {no:invoiceNo(),issued:o.ts||nowISO(),due:addDaysISO(7),status:total>0?'unpaid':'draft',currency:o.currency==='SAR'?'SAR':'IDR',subtotal:total,discount:0,total,paid:0,notes:'',items};
}
function normalizeInvoice(o){
  const inv=o.invoice&&typeof o.invoice==='object'?Object.assign({},o.invoice):makeInvoice(o);
  inv.no=inv.no||invoiceNo();
  inv.issued=inv.issued||o.ts||nowISO();
  inv.due=inv.due||addDaysISO(7);
  inv.total=Math.max(0,Number(inv.total)||0);
  inv.subtotal=Math.max(0,Number(inv.subtotal)||inv.total);
  inv.discount=Math.max(0,Number(inv.discount)||0);
  inv.paid=Math.min(inv.total,Math.max(0,Number(inv.paid)||0));
  inv.notes=inv.notes||'';
  inv.currency=inv.currency==='SAR'?'SAR':'IDR';
  if(!Array.isArray(inv.items)||!inv.items.length)inv.items=[{label:o.service||'Layanan',qty:1,unitPrice:inv.total,total:inv.total}];
  if(!['draft','unpaid','partial','paid','cancelled'].includes(inv.status))inv.status=inv.total>0?(inv.paid>=inv.total?'paid':(inv.paid>0?'partial':'unpaid')):'draft';
  if(inv.status!=='cancelled'&&inv.status!=='draft'){if(inv.paid>=inv.total&&inv.total>0)inv.status='paid';else if(inv.paid>0)inv.status='partial';else inv.status='unpaid';}
  return inv;
}
const TRANSPORT_HANDOFF_STATES={
  menunggu_cek:'Menunggu Cek Armada',
  tersedia:'Armada Tersedia',
  terkunci:'Armada & Supir Terkunci',
  perlu_upgrade:'Perlu Upgrade / Revisi'
};
function transportHandoffLabel(st){return TRANSPORT_HANDOFF_STATES[st]||'Menunggu Cek Armada';}
function orderSourceLabel(o){
  const src=String((o&&o.source)||'');
  if(src==='kalkulator')return 'Kalkulator Biaya';
  if(src==='paket')return 'Paket Ibadah';
  if(src==='transport_form')return 'Form Transportasi';
  if(src==='investor')return 'Form Investor';
  const s=String((o&&o.service)||'').toLowerCase();
  if(/kalkulator/.test(s))return 'Kalkulator Biaya';
  if(o&&o.division==='package')return 'Paket Ibadah';
  if(o&&o.division==='transport')return 'Form Transportasi';
  if(o&&o.division==='tour')return 'City Tour & Ziarah';
  return 'Pengajuan Layanan';
}
function orderLinkedDivisions(o){
  if(!o)return [];
  const valid=new Set(DIVISIONS.map(d=>d.id));
  let list=Array.isArray(o.linkedDivisions)?o.linkedDivisions.filter(d=>valid.has(d)&&d!==o.division):[];
  if(!list.length){
    const hay=(String(o.service||'')+' '+String(o.pkg||'')+' '+String(o.note||'')).toLowerCase();
    if(o.division==='package'||/kalkulator/.test(hay)){
      list=['transport','hotel','visa','finance'];
      if(/city tour|ziarah|taif|al ula|magnet|jeddah city/.test(hay))list.push('tour');
    }else if(o.division==='tour'){
      list=['transport','finance'];
    }else if(o.division==='transport'){
      list=['finance'];
    }
  }
  return [...new Set(list.filter(d=>valid.has(d)&&d!==o.division))];
}
function isOrderLinkedTo(o,divId){
  return !!divId&&!!o&&o.division!==divId&&orderLinkedDivisions(o).includes(divId);
}
function linkedOrdersFor(u){
  if(!u)return [];
  if(u.role==='super_admin'){
    const base=orders.filter(o=>orderLinkedDivisions(o).length>0);
    return adminDivFilter?base.filter(o=>o.division===adminDivFilter||orderLinkedDivisions(o).includes(adminDivFilter)):base;
  }
  return orders.filter(o=>isOrderLinkedTo(o,u.division));
}
function canCoordinateTransport(o){
  const u=authUser();
  return !!u&&!!o&&(u.role==='super_admin'||u.division==='transport')&&(o.division==='transport'||orderLinkedDivisions(o).includes('transport'));
}
function canPostCrossPicNote(o){
  const u=authUser();
  return !!u&&!!o&&(u.role==='super_admin'||u.division==='finance'||o.division===u.division||isOrderLinkedTo(o,u.division));
}
function normalizeOrder(o){
  o.status=['pending','approved','rejected'].includes(o.status)?o.status:'pending';
  const _svcHay=(String(o.service||'')+' '+String(o.pkg||'')).toLowerCase();
  const _isInv=/investasi|investor|kemitraan|ekspansi/.test(_svcHay);
  if(!_isInv&&/transport|sewa kendaraan|kendaraan|hiace|gmc|camry|staria|coaster|bus ac|shuttle|bandara/.test(_svcHay)){
    o.division='transport';
  }else if(_isInv){
    o.division='investment';
  }else{
    o.division=o.division||divisionForServiceName(o.service);
  }
  if(o.division==='investment')o.leadStage=leadStageOf(o);
  if(Array.isArray(o.linkedDivisions))o.linkedDivisions=[...new Set(o.linkedDivisions.filter(d=>d&&d!==o.division))];
  if(!o.handoffs||typeof o.handoffs!=='object')o.handoffs={};
  o.amount=Math.max(0,Number(o.amount)||0);
  o.invoice=normalizeInvoice(o);
  o.events=Array.isArray(o.events)?o.events:[];
  if(!o.events.length)o.events.push({at:o.ts||nowISO(),type:'created',text:'Pengajuan dibuat oleh jemaah.',by:'Sistem'});
  return o;
}
function addOrderEvent(o,type,text,by){
  o.events=Array.isArray(o.events)?o.events:[];
  o.events.push({at:nowISO(),type,text:String(text||''),by:by||(authUser()?authUser().name:'Sistem')});
}

/* ================= BOOKING CONTEXT ================= */
let bookingDraft={amount:0,amountPerPax:0,items:[],division:'',currency:'IDR',source:'',linkedDivisions:[],transportBrief:null};

/* ================= ORDERS (database-backed) ================= */
const KEY='ufuk_orders_v1';
let orders=[];
function loadOrders(){/* order dibaca dari database melalui bootstrap API */}
function saveOrders(){return saveServerState('orders',orders);}
async function submitNewOrder(order){
  try{
    const r=await apiCall('create_order',{order});
    if(r.version)stateVersions.orders=Number(r.version)||stateVersions.orders;
    if(!orders.some(o=>o.id===order.id))orders.unshift(normalizeOrder(order));
    return true;
  }catch(err){toast(err.message||'Gagal mengirim pesanan ke database.');return false;}
}
function newOrder(data){
  const o=Object.assign({id:'UAL-'+Date.now().toString(36).toUpperCase().slice(-5)+Math.random().toString(36).slice(2,4).toUpperCase(),ts:new Date().toISOString(),status:'pending',contoh:false},data);
  o.division=o.division||divisionForServiceName(o.service);
  o.amount=Math.max(0,Number(o.amount)||0);
  o.invoice=normalizeInvoice(o);
  o.events=Array.isArray(o.events)?o.events:[];
  if(!o.events.length)o.events.push({at:o.ts,type:'created',text:'Pengajuan dibuat oleh jemaah.',by:'Sistem'});
  return o;
}
$('#bookingForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const name=$('#fName').value.trim(), phone=$('#fPhone').value.trim();
  if(!name||!phone){toast(t('toast.transMissing')||'Mohon isi nama dan nomor WhatsApp');return;}
  const pkg=pkgById($('#fPkg').value);
  const svc=svcById($('#fService').value);
  const pax=Math.max(1,parseInt($('#fPax').value)||1);
  let amount=Math.max(0,Number(bookingDraft.amount)||0);
  let items=Array.isArray(bookingDraft.items)?bookingDraft.items.slice():[];
  if(bookingDraft.amountPerPax>0){
    amount=Math.round(bookingDraft.amountPerPax*pax);
    items=items.map(i=>({label:i.label,qty:pax,unitPrice:Math.max(0,Number(i.unitPrice)||0),total:Math.max(0,Number(i.unitPrice)||0)*pax}));
  }else if(!amount&&pkg){
    amount=Math.max(0,Number(pkg.price)||0)*pax;
    items=[{label:trObj(TR_PKG,pkg,'name',pkg.name),qty:pax,unitPrice:Math.max(0,Number(pkg.price)||0),total:amount}];
  }
  if(!items.length)items=[{label:(svc?trObj(TR_SVC,svc,'name',svc.name):(bookingServiceText||t('order.standalone')||'Layanan satuan')),qty:1,unitPrice:amount,total:amount}];
  const division=bookingDraft.division||(pkg?'package':(svc?divisionForService(svc.id):'customer_service'));
  const isVisaSvc=(svc&&svc.id==='visa')||division==='visa';
  let visaInfo=null;
  let extraVisaNote='';
  if(isVisaSvc){
    const vType=($('#fVisaType')&&$('#fVisaType').value)||($('#fKind').value==='grup'?'grup':'privat');
    const vSub=($('#fVisaSubAgent')&&$('#fVisaSubAgent').value.trim())||'';
    const vDep=($('#fVisaDepFlight')&&$('#fVisaDepFlight').value.trim())||'';
    const vRet=($('#fVisaRetFlight')&&$('#fVisaRetFlight').value.trim())||'';
    const vHmd=($('#fVisaHotelMadinah')&&$('#fVisaHotelMadinah').value.trim())||'';
    const vHmk=($('#fVisaHotelMakkah')&&$('#fVisaHotelMakkah').value.trim())||'';
    const vAck=!$('#fVisaPaketAck')||$('#fVisaPaketAck').checked;
    if(!vDep||!vRet){toast('Untuk pengajuan Visa, wajib mencantumkan tiket keberangkatan dan kepulangan.');return;}
    if(!vHmd||!vHmk){toast('Untuk pengajuan Visa, wajib mencantumkan hotel di Madinah dan Makkah sesuai program.');return;}
    if(!vAck){toast('Centang konfirmasi lampiran Paket Info resmi sebelum mengirim pengajuan Visa.');return;}
    visaInfo={visaType:vType,subAgent:vSub,depFlight:vDep,retFlight:vRet,hotelMadinah:vHmd,hotelMakkah:vHmk,paketInfoRequired:true};
    extraVisaNote='[Pengajuan Visa '+(vType==='grup'?'GRUP':'PRIVAT')+'] Berangkat: '+vDep+' | Pulang: '+vRet+' | Hotel Madinah: '+vHmd+' | Hotel Makkah: '+vHmk+(vSub?' | Sub Agent: '+vSub:'')+' | Paket Info: Wajib dilampirkan.';
  }
  const source=bookingDraft.source||(pkg?'paket':(svc?'layanan':'manual'));
  let linkedDivisions=Array.isArray(bookingDraft.linkedDivisions)?bookingDraft.linkedDivisions.slice():[];
  if(!linkedDivisions.length){
    if(division==='package')linkedDivisions=['transport','hotel','visa','finance'];
    else if(division==='visa')linkedDivisions=['hotel','finance'];
    else if(division==='tour')linkedDivisions=['transport','finance'];
    else if(division==='transport')linkedDivisions=['finance'];
  }
  linkedDivisions=[...new Set(linkedDivisions.filter(d=>d&&d!==division))];
  const userNote=$('#fNote').value.trim();
  const finalNote=[extraVisaNote,userNote].filter(Boolean).join(' — ')||(t('order.noNote')||'Tidak ada catatan khusus');
  const order=newOrder({
    name, phone,
    service:svc?(trObj(TR_SVC,svc,'name',svc.name)):(bookingServiceText||t('order.standalone')||'Layanan satuan / sesuai diskusi'),
    pkg:pkg?trObj(TR_PKG,pkg,'name',pkg.name):'—', kind:visaInfo?(visaInfo.visaType==='grup'?'grup':'individu'):$('#fKind').value,
    pax, date:$('#fDate').value||(t('order.dateTbd')||'Belum ditentukan'),
    city:$('#fCity').value.trim()||'—', note:finalNote,
    serviceId:svc?svc.id:null, packageId:pkg?pkg.id:null,
    source, linkedDivisions, transportBrief:bookingDraft.transportBrief||null, visaInfo, handoffs:{},
    amount, items, division, currency:bookingDraft.currency||'IDR'
  });
  if(!await submitNewOrder(order))return;
  $('#bookingForm').style.display='none';
  const d=$('#bookingDone');
  d.style.display='block';
  d.innerHTML=`
    <div class="order-ticket">
      <div style="font-size:12px;color:var(--muted)">${t('order.ticketNo')||'Nomor pengajuan'}</div>
      <div class="ref">${order.id}</div>
      <div style="margin-top:10px;display:grid;gap:5px;font-size:13px">
        <div><b>${esc(order.name)}</b> · ${esc(order.phone)}</div>
        <div>${esc(order.service)} · ${esc(order.pkg)}</div>
        <div>${order.kind==='grup'?(t('order.grup')||'Rombongan Grup'):(t('order.individu')||'Individu')} · ${order.pax} ${paxUnit(order.pax)} · ${t('orders.target')||'target'} ${esc(order.date)}</div>
      </div>
      <span class="status pending" style="margin-top:12px">${t('status.pending')||'Menunggu Persetujuan Admin'}</span>
      <div style="margin-top:8px;font-size:12px;color:var(--muted)">Invoice: <b>${esc(order.invoice.no)}</b> · ${fmtMoney(order.invoice.total,order.invoice.currency)}</div>
    </div>
    <p style="font-size:13px;color:var(--muted);margin-bottom:12px">${t('modal.doneNote')||'Pengajuan Anda telah dicatat. Admin Ufuq Almanasik akan memverifikasi kuota, hotel, visa, dan harga final sebelum menyetujui. Pantau status dan invoice melalui halaman Lacak Pesanan atau konfirmasi WhatsApp dari Admin.'}</p>
    <div style="display:grid;gap:8px">
      <button type="button" class="btn btn-primary btn-block" data-track-order="${esc(order.id)}" data-track-phone="${esc(order.phone)}">${esc(t('trans.successTrack')||'Lacak Pesanan & Lihat Invoice')}</button>
      <button type="button" class="btn btn-ghost btn-block" data-close-booking>${t('modal.doneBtn')||'Selesai'}</button>
    </div>`;
  e.target.reset();
  bookingDraft={amount:0,amountPerPax:0,items:[],division:'',currency:'IDR',source:'',linkedDivisions:[],transportBrief:null};
  toast(t('toast.submitted')||'Pengajuan terkirim — menunggu persetujuan Admin');
});

/* ================= ADMIN / PIC OPERATIONS ================= */
let atab='pending', adminDivFilter='';
function visibleOrders(){
  const u=authUser(); if(!u)return [];
  if(u.role==='super_admin'||u.division==='finance')return orders;
  return orders.filter(o=>o.division===u.division);
}
function canChangeOrder(o){
  const u=authUser(); return !!u&&(u.role==='super_admin'||o.division===u.division);
}
function canAddOrderUpdate(o){
  const u=authUser(); return !!u&&(u.role==='super_admin'||u.division==='finance'||o.division===u.division);
}
function renderLinkedOrders(){
  const u=authUser(); if(!u)return;
  const wrap=$('#orderList');
  const list=linkedOrdersFor(u);
  const superAdmin=u.role==='super_admin';
  const intro=`<div class="pic-coord-card xpic-intro">
    <h3>Koneksi Pesanan Antar-PIC (Kalkulator &amp; Paket Lainnya)</h3>
    <p style="margin:0;font-size:13px;color:var(--muted)">${superAdmin?'Menampilkan seluruh pesanan lintas bidang yang menghubungkan PIC Paket/Kalkulator, PIC Transportasi, PIC Hotel, PIC Visa, PIC City Tour, dan PIC Finance agar koordinasi armada &amp; tarif berjalan sinkron.':`Pesanan dari bidang lain (seperti <b>Kalkulator Biaya</b>, <b>Paket Ibadah</b>, atau <b>City Tour</b>) yang membutuhkan dukungan <b>PIC ${esc(divisionLabel(u.division))}</b>. Anda dapat memperbarui kesiapan armada, membuat Surat Penawaran, dan mengirim catatan koordinasi tanpa mengubah status persetujuan utama PIC pengirim.`}</p>
  </div>`;
  if(!list.length){
    wrap.innerHTML=intro+`<div class="empty">Belum ada pesanan lintas PIC yang terhubung dengan ${superAdmin?'filter ini':('bidang '+esc(divisionLabel(u.division)))}. Pesanan baru dari Kalkulator atau Paket Ibadah akan otomatis muncul di sini.</div>`;
    return;
  }
  wrap.innerHTML=intro+list.map(o=>orderCardHtml(o,{linkedMode:true})).join('');
}
function renderAdmin(){
  const u=authUser();
  if(!u){location.hash='#/masuk';return;}
  const superAdmin=u.role==='super_admin';
  const isTrans=superAdmin||u.division==='transport';
  const all=visibleOrders();
  const base=superAdmin&&adminDivFilter?all.filter(o=>o.division===adminDivFilter):all;
  const p=base.filter(o=>o.status==='pending').length,a=base.filter(o=>o.status==='approved').length,r=base.filter(o=>o.status==='rejected').length;
  $('#stPending').textContent=p;$('#stApproved').textContent=a;$('#stRejected').textContent=r;
  const bar=$('#adminUserBar');
  if(bar)bar.innerHTML=`<div class="who"><span class="role-badge ${superAdmin?'super':'pic'}">${esc(roleLabel(u.role))}</span><div><b>${esc(u.name)}</b><small>${esc(u.email)}${u.division?' · '+esc(divisionLabel(u.division)):''}</small></div></div><div class="mini-actions"><a class="btn btn-ghost btn-sm" href="#/lacak">Lacak</a><button type="button" class="btn btn-ghost btn-sm" data-logout>Keluar</button></div>`;
  const scope=$('#adminScope');
  if(scope)scope.textContent=superAdmin?'Super Admin — kontrol seluruh konten, pengguna, order, invoice, dan status.':u.division==='finance'?'PIC Invoice & Pembayaran — dapat melihat invoice semua bidang; perubahan status order tetap oleh PIC bidang/Super Admin.':u.division==='transport'?'PIC Transportasi — kelola order transportasi, koordinasi order lintas PIC (Kalkulator & Paket), atur harga, Price List, serta Surat Penawaran.':`PIC ${divisionLabel(u.division)} — order bidang ini dan koordinasi lintas PIC yang terhubung tampil di portal Anda.`;
  const banner=$('#adminBanner');
  if(banner)banner.innerHTML=superAdmin?'<b>Kontrol penuh.</b> Semua order, invoice, pengguna, konten, dan status dapat dikelola dari portal ini.':u.division==='finance'?'<b>Fokus invoice.</b> Anda dapat melihat semua order dan memperbarui total, pembayaran, jatuh tempo, serta catatan invoice.':u.division==='transport'?'<b>Operasional &amp; Tarif Transportasi.</b> Kelola order armada, pantau pesanan lintas PIC dari Kalkulator/Paket, perbarui tarif resmi, serta cetak Price List &amp; Surat Penawaran.':'<b>Akses bidang.</b> Anda hanya dapat melihat dan memperbarui order pada bidang yang ditugaskan serta berkoordinasi pada order lintas PIC.';
  renderPicSopCard(superAdmin?adminDivFilter:u.division,superAdmin);
  const df=$('#adminDivisionFilter');
  if(df){
    df.hidden=!superAdmin;
    if(superAdmin){df.innerHTML='<option value="">Semua bidang</option>'+DIVISIONS.map(d=>`<option value="${d.id}">${esc(d.label)}</option>`).join('');df.value=adminDivFilter;}
  }
  const cmsLink=$('#adminCmsLink'),usersLink=$('#adminUsersLink'),draftTab=$('#adminDraftTab'),demo=$('#adminDemoTools');
  if(cmsLink)cmsLink.style.display=superAdmin?'':'none';
  if(usersLink)usersLink.style.display=superAdmin?'':'none';
  if(draftTab)draftTab.style.display='';
  const linkedTab=$('#adminLinkedTab');
  const linkedList=linkedOrdersFor(u);
  if(linkedTab){
    linkedTab.style.display='';
    linkedTab.textContent='Order Lintas PIC'+(linkedList.length?' ('+linkedList.length+')':'');
  }
  const tpTab=$('#adminTransportPriceTab'), tqTab=$('#adminTransportQuoteTab');
  if(tpTab)tpTab.style.display=isTrans?'':'none';
  if(tqTab)tqTab.style.display=isTrans?'':'none';
  const pitchTab=$('#adminPitchTab');
  if(pitchTab)pitchTab.style.display=(superAdmin||u.division==='investment')?'':'none';
  const hubTabs={hotel:'#adminHotelHubTab',visa:'#adminVisaHubTab',package:'#adminPackageHubTab',tour:'#adminTourHubTab',finance:'#adminFinanceHubTab',customer_service:'#adminCsHubTab',content:'#adminContentHubTab'};
  Object.entries(hubTabs).forEach(([div,sel])=>{const el=$(sel);if(el)el.style.display=(superAdmin||u.division===div)?'':'none';});
  if(demo)demo.style.display=superAdmin?'':'none';
  if((atab==='transport_pricing'||atab==='transport_quote')&&!isTrans)atab='pending';
  if(atab==='invest_pitch'&&!(superAdmin||u.division==='investment'))atab='pending';
  if(atab.startsWith('hub_')){
    const hd=atab.slice(4);
    if(!hubTabs[hd]||!(superAdmin||u.division===hd))atab='pending';
  }
  $$('.admin-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.atab===atab));
  
  if(atab==='linked'){renderLinkedOrders();return;}
  if(atab==='transport_pricing'){if(typeof renderTransportPricingHub==='function')renderTransportPricingHub();return;}
  if(atab==='transport_quote'){if(typeof renderTransportQuoteHub==='function')renderTransportQuoteHub();return;}
  if(atab==='drafts'){renderDrafts();return;}
  if(atab==='ai_queue'){renderAiQueue();return;}
  if(atab==='invest_pitch'){if(typeof renderInvestPitchKit==='function')renderInvestPitchKit();return;}
  if(atab.startsWith('hub_')){
    const hd=atab.slice(4);
    if(window.UFUQ_PIC_HUBS&&typeof window.UFUQ_PIC_HUBS[hd]==='function'){window.UFUQ_PIC_HUBS[hd]();return;}
  }
  const list=atab==='all'?base:base.filter(o=>o.status===atab);
  const wrap=$('#orderList');
  if(!list.length){
    wrap.innerHTML=`<div class="empty"><svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12h6M9 16h6M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/></svg>${superAdmin?'Tidak ada pengajuan pada tab ini.':`Belum ada pengajuan untuk bidang ${esc(divisionLabel(u.division))} pada tab ini.`}</div>`;
    return;
  }
  const groups=DIVISIONS.map(d=>({id:d.id,label:d.label,items:list.filter(o=>o.division===d.id)})).filter(g=>g.items.length);
  const other=list.filter(o=>!DIVISIONS.some(d=>d.id===o.division));
  if(other.length)groups.push({id:'other',label:'Lainnya',items:other});
  wrap.innerHTML=groups.map(g=>`<div class="order-group-title"><span>${esc(g.label)}</span><span>${g.items.length} order</span></div>${g.items.map(o=>orderCardHtml(o)).join('')}`).join('');
}
function orderCardHtml(o,opts={}){
  const inv=normalizeInvoice(o);
  const superAdmin=isSuper();
  const canStatus=canChangeOrder(o);
  const canInv=canEditInvoice(o);
  const canUpdate=canAddOrderUpdate(o);
  const canTransCoord=canCoordinateTransport(o);
  const canCrossNote=canPostCrossPicNote(o);
  const updates=(o.events||[]).filter(e=>e.visible!==false).slice(-3).reverse();
  const coordEvents=(o.events||[]).filter(e=>e.type==='coord').slice(-4).reverse();
  const dueVal=inv.due?String(inv.due).slice(0,10):'';
  const curLabel=inv.currency==='SAR'?'SAR':'Rp';
  const invOptions=[['draft','Draft / Menunggu Penawaran'],['unpaid','Belum Dibayar'],['partial','Dibayar Sebagian'],['paid','Lunas'],['cancelled','Dibatalkan']].map(([v,l])=>`<option value="${v}"${inv.status===v?' selected':''}>${l}</option>`).join('');
  const isInvLead=o.division==='investment';
  const u=authUser();
  const canInvPitch=isInvLead&&!!u&&(u.role==='super_admin'||u.division==='investment');
  const curStage=isInvLead?leadStageOf(o):'';
  const stageOpts=canInvPitch?LEAD_STAGES.map(st=>`<option value="${st.id}"${curStage===st.id?' selected':''}>Tahap: ${esc(st.label)}</option>`).join(''):'';
  const invLeadControls=canInvPitch?`<button type="button" class="btn btn-primary btn-sm" data-make-proposal="${esc(o.id)}">Buat Proposal untuk Investor Ini</button><select class="lead-stage-select" data-lead-stage="${esc(o.id)}" aria-label="Tahap prospek investor">${stageOpts}</select>`:'';
  const transQuoteBtn=canTransCoord?`<button type="button" class="btn btn-gold btn-sm" data-make-transport-quote="${esc(o.id)}">Buat Surat Penawaran</button>`:'';
  const canDocOp=canStatus||canInv||canTransCoord||!!opts.linkedMode;
  const docRev=o.priceRevision||null;
  const docAsgs=Array.isArray(o.assignments)?o.assignments:[];
  const revBanner=docRev?`<div class="doc-rev-banner${docRev.status==='agreed'?' agreed':''}"><div><b>Penawaran / Revisi Harga (${esc(docRev.docNo)})</b> · ${fmtMoney(docRev.originalAmount,docRev.currency)} &rarr; <b>${fmtMoney(docRev.revisedAmount,docRev.currency)}</b> · <span class="doc-rev-st">${docRev.status==='agreed'?'Disetujui Pemesan':'Menunggu Konfirmasi Pemesan'}</span><div class="doc-rev-note">${esc(docRev.reason||'')}</div></div>${canDocOp?`<button type="button" class="btn btn-ghost btn-sm" data-doc-rev-open="${esc(o.id)}">Edit / Cetak</button>`:''}</div>`:'';
  const asgStrip=docAsgs.length?`<div class="doc-asg-strip"><div class="doc-asg-head"><b>Surat Penugasan Lapangan (${docAsgs.length})</b></div>${docAsgs.map(a=>`<div class="doc-asg-row"><div><b>${esc(a.docNo)}</b> · ${esc(a.staffName)} <span>(${esc(a.staffRole)} · ${esc(divisionLabel(a.division))})</span><small>${esc(a.schedule||'—')}${a.location?' · '+esc(a.location):''}</small></div><div class="doc-asg-btns"><button type="button" class="btn btn-ghost btn-sm" data-doc-asg-pdf="${esc(a.docNo)}" data-order-id="${esc(o.id)}">PDF</button><button type="button" class="btn btn-gold btn-sm" data-doc-asg-wa="${esc(a.docNo)}" data-order-id="${esc(o.id)}">WA Petugas</button></div></div>`).join('')}</div>`:'';
  const picDocControls=canDocOp?[
    o.status==='pending'?`<button type="button" class="btn btn-gold btn-sm" data-doc-rev-open="${esc(o.id)}">Penawaran / Revisi Harga</button>`:'',
    o.status==='approved'?`<button type="button" class="btn btn-primary btn-sm" data-doc-inv-pdf="${esc(o.id)}">PDF Invoice</button><button type="button" class="btn btn-gold btn-sm" data-doc-inv-wa="${esc(o.id)}">Kirim Invoice WA</button>`:'',
    o.status!=='rejected'?`<button type="button" class="btn btn-ghost btn-sm" data-doc-asg-open="${esc(o.id)}">Surat Penugasan</button>`:''
  ].filter(Boolean).join(''):'';
  const linkedDivs=orderLinkedDivisions(o);
  const th=(o.handoffs&&o.handoffs.transport)||null;
  const hh=(o.handoffs&&o.handoffs.hotel)||null;
  const vh=(o.handoffs&&o.handoffs.visa)||null;
  const trh=(o.handoffs&&o.handoffs.tour)||null;
  const hdh=(o.handoffs&&o.handoffs.handling)||null;
  const hLbl=(window.UFUQ_HANDOFF_LABELS)||{HOTEL_STATES:{},VISA_STATES:{},TOUR_STATES:{}};
  const tb=o.transportBrief||null;
  const hasXpic=linkedDivs.length>0||o.source==='kalkulator'||!!th||!!hh||!!vh||!!trh||!!hdh||!!tb;
  const xpicStrip=hasXpic?`<div class="xpic-strip">
    <div class="xpic-pills">
      <span class="xpic-pill src">Sumber: ${esc(orderSourceLabel(o))}</span>
      <span class="xpic-pill main">PIC Utama: ${esc(divisionLabel(o.division))}</span>
      ${linkedDivs.map(d=>`<span class="xpic-pill linked${u&&u.division===d?' me':''}">Terhubung: ${esc(divisionLabel(d))}</span>`).join('')}
    </div>
    ${tb?`<div class="xpic-brief">${tb.days?`<span>Durasi: <b>${esc(String(tb.days))} hari</b> (Makkah ${esc(String(tb.makkahNights||0))}M · Madinah ${esc(String(tb.madinahNights||0))}M)</span>`:''}${tb.budgetSar?`<span>Est. Transport: <b>${fmtSAR(tb.budgetSar)}</b></span>`:''}${tb.routeName?`<span>Rute: <b>${esc(tb.routeName)}</b></span>`:''}${tb.hotels?`<span>Hotel: <b>${esc(tb.hotels)}</b></span>`:''}${Array.isArray(tb.tours)&&tb.tours.length?`<span>City Tour: <b>${esc(tb.tours.join(', '))}</b></span>`:''}</div>`:''}
    ${th?`<div class="xpic-handoff st-${esc(th.status||'menunggu_cek')}"><div><b>Status PIC Transportasi: ${esc(transportHandoffLabel(th.status))}</b>${th.vehicleName?' · Armada: '+esc(th.vehicleName):''}${th.vendorSar?' · Tarif Final: '+fmtSAR(th.vendorSar):''}${th.driverInfo?' · Supir/Armada: '+esc(th.driverInfo):''}${th.quoteNo?' · Penawaran: '+esc(th.quoteNo)+(th.quoteTotalSar?' ('+fmtSAR(th.quoteTotalSar)+')':''):''}</div>${th.note?`<div class="xpic-handoff-note">Catatan Transportasi: ${esc(th.note)}</div>`:''}<small>Diperbarui ${th.updatedAt?esc(fmtDT(th.updatedAt)):'—'}${th.updatedBy?' oleh '+esc(th.updatedBy):''}</small></div>`:''}
    ${hh?`<div class="xpic-handoff st-${esc(hh.status||'menunggu')}"><div><b>Status PIC Hotel: ${esc(hLbl.HOTEL_STATES[hh.status]||hh.status||'Menunggu')}</b>${hh.hotelMakkah?' · Makkah: '+esc(hh.hotelMakkah):''}${hh.hotelMadinah?' · Madinah: '+esc(hh.hotelMadinah):''}${hh.rooms?' · Kamar: '+esc(hh.rooms):''}${hh.timeLimit?' · Time Limit: '+esc(hh.timeLimit):''}</div>${hh.note?`<div class="xpic-handoff-note">Catatan Hotel: ${esc(hh.note)}</div>`:''}<small>Diperbarui ${hh.updatedAt?esc(fmtDT(hh.updatedAt)):'—'}${hh.updatedBy?' oleh '+esc(hh.updatedBy):''}</small></div>`:''}
    ${vh?`<div class="xpic-handoff st-${esc(vh.status||'menunggu_berkas')}"><div><b>Status PIC Visa: ${esc(hLbl.VISA_STATES[vh.status]||vh.status||'Menunggu Berkas')}</b>${vh.visaType?' · '+(vh.visaType==='grup'?'Pengajuan Grup':'Pengajuan Privat'):''}${vh.mofa?' · MOFA: '+esc(vh.mofa):''}${vh.paketInfo?' · Paket Info Bright Umrah Siap':''}</div>${vh.note?`<div class="xpic-handoff-note">Catatan Visa: ${esc(vh.note)}</div>`:''}<small>Diperbarui ${vh.updatedAt?esc(fmtDT(vh.updatedAt)):'—'}${vh.updatedBy?' oleh '+esc(vh.updatedBy):''}</small></div>`:''}
    ${trh?`<div class="xpic-handoff st-${esc(trh.status||'direncanakan')}"><div><b>Status PIC City Tour: ${esc(hLbl.TOUR_STATES[trh.status]||trh.status||'Direncanakan')}</b>${trh.destinations?' · Destinasi: '+esc(trh.destinations):''}${trh.guideName?' · Muthawwif: '+esc(trh.guideName):''}${trh.tourDate?' · Tgl: '+esc(trh.tourDate):''}</div>${trh.note?`<div class="xpic-handoff-note">Catatan City Tour: ${esc(trh.note)}</div>`:''}<small>Diperbarui ${trh.updatedAt?esc(fmtDT(trh.updatedAt)):'—'}${trh.updatedBy?' oleh '+esc(trh.updatedBy):''}</small></div>`:''}
    ${hdh?`<div class="xpic-handoff st-${esc(hdh.status||'dijadwalkan')}"><div><b>Status PIC Handling/CS: ${esc(hdh.status||'Dijadwalkan')}</b>${hdh.tier?' · Paket: '+esc(String(hdh.tier).toUpperCase()):''}${Array.isArray(hdh.addons)&&hdh.addons.length?' · Add-on: '+esc(hdh.addons.join(', ')):''}${hdh.picField?' · Petugas: '+esc(hdh.picField):''}</div>${hdh.note?`<div class="xpic-handoff-note">Catatan Handling: ${esc(hdh.note)}</div>`:''}<small>Diperbarui ${hdh.updatedAt?esc(fmtDT(hdh.updatedAt)):'—'}${hdh.updatedBy?' oleh '+esc(hdh.updatedBy):''}</small></div>`:''}
  </div>`:'';
  const vehOpts=`<option value="">— Pilih rekomendasi armada —</option>`+(VEHICLES||[]).map(v=>`<option value="${esc(v.id)}"${th&&th.vehicleId===v.id?' selected':''}>${esc(v.name)} (${v.pax} kursi)</option>`).join('');
  const thStateOpts=Object.entries(TRANSPORT_HANDOFF_STATES).map(([k,l])=>`<option value="${k}"${(th&&th.status===k)?' selected':''}>${esc(l)}</option>`).join('');
  const transCoordBlock=canTransCoord?`<div class="tool-block xpic-coord-box">
    <h3>Koordinasi Armada &amp; Tarif Transportasi (Sinkron Antar-PIC)</h3>
    <p class="auth-note" style="margin:0 0 8px">Perubahan di sini langsung terlihat oleh PIC Utama (${esc(divisionLabel(o.division))}), PIC Finance, dan Super Admin tanpa mengubah status persetujuan utama paket.</p>
    <div class="form-grid">
      <div class="field"><label>Status Kesiapan Armada</label><select data-th-status="${esc(o.id)}">${thStateOpts}</select></div>
      <div class="field"><label>Rekomendasi / Armada Dipilih</label><select data-th-vehicle="${esc(o.id)}">${vehOpts}</select></div>
      <div class="field"><label>Tarif Final Vendor (SAR)</label><input type="number" min="0" inputmode="numeric" data-th-sar="${esc(o.id)}" value="${th&&th.vendorSar?th.vendorSar:(tb&&tb.budgetSar?tb.budgetSar:'')}" placeholder="Mis. 3500"></div>
      <div class="field"><label>Info Supir / Plat / Vendor (opsional)</label><input data-th-driver="${esc(o.id)}" value="${esc((th&&th.driverInfo)||'')}" placeholder="Mis. Abu Ahmad · +966 5x · Hiace 2025"></div>
    </div>
    <div class="field"><label>Catatan Koordinasi untuk PIC Paket / Finance</label><textarea data-th-note="${esc(o.id)}" placeholder="Mis. Unit Hiace 10 seat siap untuk 8 pax + koper; estimasi vendor 3.200 SAR fulltrip Jeddah–Makkah–Madinah.">${esc((th&&th.note)||'')}</textarea></div>
    <button type="button" class="btn btn-primary btn-sm" data-th-save="${esc(o.id)}">Simpan Koordinasi Transportasi</button>
  </div>`:'';
  const crossPicNoteBlock=canCrossNote?`<div class="tool-block">
    <h3>Catatan Koordinasi Antar-PIC (Internal)</h3>
    <div class="field" style="margin:0"><label for="coord-${esc(o.id)}">Kirim pesan internal ke PIC terhubung</label><textarea id="coord-${esc(o.id)}" data-coord-text="${esc(o.id)}" placeholder="Mis. @PIC Transportasi mohon cek unit bus 49 seat untuk tanggal keberangkatan ini, atau @PIC Paket tarif vendor sudah dikonfirmasi."></textarea></div>
    <button type="button" class="btn btn-ghost btn-sm" style="margin-top:6px" data-coord-save="${esc(o.id)}">Kirim Catatan Antar-PIC</button>
    ${coordEvents.length?`<div class="xpic-log">${coordEvents.map(e=>`<div class="xpic-log-row"><b>${esc(e.by||'PIC')}</b> · <span>${esc(fmtDT(e.at))}</span><br>${esc(e.text||'')}</div>`).join('')}</div>`:'<p class="auth-note" style="margin-top:6px">Belum ada catatan koordinasi antar-PIC.</p>'}
  </div>`:'';
  return `<div class="card order-card${opts.linkedMode?' is-linked-card':''}" data-order-id="${esc(o.id)}">
    <div style="display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap">
      <div><div class="ref" style="font-family:ui-monospace,monospace;font-weight:700;color:var(--teal-800)">${esc(o.id)}${o.contoh?' · <span class="badge">data contoh</span>':''}${opts.linkedMode?' · <span class="badge teal">Lintas PIC</span>':''}</div><b style="font-size:14px">${esc(o.name)}${o.company?' · '+esc(o.company):''}</b><div style="font-size:12px;color:var(--muted)">${esc(o.phone)}${o.email?' · '+esc(o.email):''} · ${esc(o.city||'—')}</div></div>
      <div style="text-align:right"><span class="status ${o.status}">${esc(statusLabel(o.status))}</span><br><span class="division-badge" style="margin-top:5px">${esc(divisionLabel(o.division))}</span>${isInvLead?`<br><span class="lead-stage-badge stage-${esc(curStage)}">Prospek: ${esc(leadStageLabel(curStage))}</span>`:''}</div>
    </div>
    ${xpicStrip}
    ${revBanner}
    ${asgStrip}
    <div class="order-meta">
      <div><b>Layanan</b>${esc(o.service)}</div>
      <div><b>Paket</b>${esc(o.pkg||'—')}</div>
      <div><b>${isInvLead?'Kesiapan Modal':'Jemaah'}</b>${isInvLead?esc(o.capital||'Belum ditentukan'):((o.kind==='grup'?'Grup':'Individu')+' · '+o.pax+' '+esc(paxUnit(o.pax)))}</div>
      <div><b>Target</b>${esc(o.date||'—')}</div>
    </div>
    <div class="inv-summary"><div><span>Invoice</span><b>${esc(inv.no)}</b></div><div><span>Status</span><b>${esc(invoiceStatusLabel(inv.status))}</b></div><div><span>Total</span><b>${fmtMoney(inv.total,inv.currency)}</b></div><div><span>Dibayar</span><b>${fmtMoney(inv.paid,inv.currency)}</b></div><div><span>Sisa</span><b>${fmtMoney(Math.max(0,inv.total-inv.paid),inv.currency)}</b></div><div><span>Jatuh tempo</span><b>${inv.due?esc(fmtDate(inv.due)):'—'}</b></div></div>
    <p style="font-size:12.5px;color:var(--muted);margin-top:8px"><b>${isInvLead?'Ringkasan minat investor':'Catatan jemaah'}:</b> ${esc(o.note||'—')}</p>
    <div class="order-actions">${invLeadControls}${transQuoteBtn}${picDocControls}${canStatus?(o.status==='pending'?`<button type="button" class="btn btn-primary btn-sm" data-set="${esc(o.id)}" data-st="approved">Setujui</button><button type="button" class="btn btn-ghost btn-sm" data-set="${esc(o.id)}" data-st="rejected" style="color:var(--red)">Tolak</button>`:`<button type="button" class="btn btn-ghost btn-sm" data-set="${esc(o.id)}" data-st="pending">Kembalikan ke Menunggu</button>`):''}</div>
    <details class="order-tools"${opts.linkedMode?' open':''}><summary>${opts.linkedMode?'Koordinasi Lintas PIC, armada &amp; detail':'Kelola order, koordinasi PIC, update &amp; invoice'}</summary><div class="tools-body">
      ${superAdmin?`<div class="field" style="margin:0"><label>Bidang PIC</label><select data-order-division="${esc(o.id)}">${DIVISIONS.map(d=>`<option value="${d.id}"${o.division===d.id?' selected':''}>${esc(d.label)}</option>`).join('')}</select></div>`:''}
      ${transCoordBlock}
      ${crossPicNoteBlock}
      ${canUpdate?`<div class="tool-block"><h3>Kirim update ke customer</h3><div class="field" style="margin:0"><label for="note-${esc(o.id)}">Update</label><textarea id="note-${esc(o.id)}" data-note-text="${esc(o.id)}" placeholder="Contoh: Dokumen visa sudah diterima, menunggu jadwal biometric."></textarea></div><label style="display:flex;align-items:center;gap:6px;font-size:11.5px;margin:6px 0"><input type="checkbox" data-note-visible="${esc(o.id)}" checked> Tampilkan di halaman Lacak Pesanan</label><button type="button" class="btn btn-primary btn-sm" data-add-note="${esc(o.id)}">Kirim update</button></div>`:''}
      <div class="tool-block"><h3>Invoice</h3>${canInv?`<div class="form-grid"><div class="field"><label>Status invoice</label><select data-inv-status="${esc(o.id)}">${invOptions}</select></div><div class="field"><label>Total (${curLabel})</label><input data-inv-total="${esc(o.id)}" inputmode="numeric" value="${inv.total}"></div><div class="field"><label>Dibayar (${curLabel})</label><input data-inv-paid="${esc(o.id)}" inputmode="numeric" value="${inv.paid}"></div><div class="field"><label>Jatuh tempo</label><input type="date" data-inv-due="${esc(o.id)}" value="${esc(dueVal)}"></div></div><div class="field"><label>Catatan invoice (tampil ke customer)</label><textarea data-inv-note="${esc(o.id)}">${esc(inv.notes||'')}</textarea></div><button type="button" class="btn btn-primary btn-sm" data-inv-save="${esc(o.id)}">Simpan invoice</button>`:`<p class="auth-note">Invoice hanya dapat diubah oleh Super Admin atau PIC Invoice &amp; Pembayaran. Status order tetap dapat diperbarui sesuai bidang.</p>`}</div>
      <div class="tool-block"><h3>Update customer terakhir</h3>${updates.length?updates.map(e=>`<div style="font-size:11.5px;margin-bottom:6px"><b>${esc(e.type==='invoice'?'Invoice':e.type==='status'?'Status':'Update')}</b> · ${esc(fmtDT(e.at))}<br>${esc(e.text||'')}</div>`).join(''):'<p class="auth-note">Belum ada update.</p>'}</div>
    </div></details>
  </div>`;
}
$('#orderList').addEventListener('click',e=>{
  const d=e.target.closest('[data-dset]');
  if(d){
    if(!canPublishDraft())return;
    const dr=drafts.find(x=>x.id===d.dataset.dset); if(!dr)return;
    dr.status=d.dataset.st; saveDrafts(); renderAdmin();
    toast(d.dataset.st==='approved'?'Draf disetujui Admin dan siap tayang':d.dataset.st==='rejected'?'Draf ditolak':'Draf dikembalikan ke antrean');
    return;
  }
  const b=e.target.closest('[data-set]');
  if(b){
    const o=orders.find(x=>x.id===b.dataset.set); if(!o||!canChangeOrder(o)){toast('Anda tidak berwenang mengubah order ini.');return;}
    o.status=b.dataset.st;
    addOrderEvent(o,'status','Status diubah menjadi '+statusLabel(o.status),authUser().name);
    saveOrders();renderAdmin();
    toast(b.dataset.st==='approved'?'Pengajuan disetujui':b.dataset.st==='rejected'?'Pengajuan ditolak':'Pengajuan dikembalikan ke antrean');
    return;
  }
  const thSave=e.target.closest('[data-th-save]');
  if(thSave){
    const o=orders.find(x=>x.id===thSave.dataset.thSave); if(!o||!canCoordinateTransport(o)){toast('Akses koordinasi transportasi khusus PIC Transportasi & Super Admin.');return;}
    const stEl=document.querySelector(`[data-th-status="${CSS.escape(o.id)}"]`);
    const vehEl=document.querySelector(`[data-th-vehicle="${CSS.escape(o.id)}"]`);
    const sarEl=document.querySelector(`[data-th-sar="${CSS.escape(o.id)}"]`);
    const drvEl=document.querySelector(`[data-th-driver="${CSS.escape(o.id)}"]`);
    const noteEl=document.querySelector(`[data-th-note="${CSS.escape(o.id)}"]`);
    const status=(stEl&&TRANSPORT_HANDOFF_STATES[stEl.value])?stEl.value:'menunggu_cek';
    const vehId=vehEl?vehEl.value:'';
    const vehObj=(VEHICLES||[]).find(v=>v.id===vehId)||null;
    const vendorSar=Math.max(0,parseInt(String(sarEl?sarEl.value:'').replace(/\D/g,''),10)||0);
    const driverInfo=drvEl?drvEl.value.trim():'';
    const note=noteEl?noteEl.value.trim():'';
    o.handoffs=o.handoffs&&typeof o.handoffs==='object'?o.handoffs:{};
    const prev=o.handoffs.transport||{};
    o.handoffs.transport=Object.assign({},prev,{
      status,
      vehicleId:vehId,
      vehicleName:vehObj?vehObj.name:(prev.vehicleName||''),
      vendorSar,
      driverInfo,
      note,
      updatedAt:nowISO(),
      updatedBy:authUser().name
    });
    const summary='[PIC Transportasi] '+transportHandoffLabel(status)+(vehObj?' · '+vehObj.name:'')+(vendorSar?' · Tarif '+fmtSAR(vendorSar):'')+(driverInfo?' · '+driverInfo:'')+(note?' — '+note:'');
    addOrderEvent(o,'coord',summary,authUser().name+' (PIC Transportasi)');
    o.events[o.events.length-1].visible=false;
    saveOrders();renderAdmin();toast('Koordinasi transportasi disimpan & tersinkron ke PIC terkait');
    return;
  }
  const coordSave=e.target.closest('[data-coord-save]');
  if(coordSave){
    const o=orders.find(x=>x.id===coordSave.dataset.coordSave); if(!o||!canPostCrossPicNote(o)){toast('Anda tidak berwenang mengirim catatan koordinasi pada order ini.');return;}
    const ta=document.querySelector(`[data-coord-text="${CSS.escape(o.id)}"]`); const text=ta?ta.value.trim():'';
    if(!text){toast('Tulis catatan koordinasi terlebih dahulu.');return;}
    const u=authUser();
    const sender=u.name+(u.division?' (PIC '+divisionLabel(u.division)+')':' (Super Admin)');
    addOrderEvent(o,'coord',text,sender);
    o.events[o.events.length-1].visible=false;
    saveOrders();renderAdmin();toast('Catatan koordinasi antar-PIC tersimpan');
    return;
  }
  const tqBtn=e.target.closest('[data-make-transport-quote]');
  if(tqBtn){
    if(typeof startTransportQuoteForOrder==='function')startTransportQuoteForOrder(tqBtn.dataset.makeTransportQuote);
    return;
  }
  const addNote=e.target.closest('[data-add-note]');
  if(addNote){
    const o=orders.find(x=>x.id===addNote.dataset.addNote); if(!o||!canAddOrderUpdate(o)){toast('Anda tidak berwenang menambah update.');return;}
    const ta=document.querySelector(`[data-note-text="${CSS.escape(o.id)}"]`); const text=ta?ta.value.trim():'';
    if(!text){toast('Tulis isi update terlebih dahulu.');return;}
    const visibleEl=document.querySelector(`[data-note-visible="${CSS.escape(o.id)}"]`);
    addOrderEvent(o,'update',text,authUser().name);
    if(visibleEl&&!visibleEl.checked)o.events[o.events.length-1].visible=false;
    saveOrders();renderAdmin();toast('Update dikirim');
    return;
  }
  const invSave=e.target.closest('[data-inv-save]');
  if(invSave){
    const o=orders.find(x=>x.id===invSave.dataset.invSave); if(!o||!canEditInvoice(o)){toast('Anda tidak berwenang mengubah invoice.');return;}
    const inv=normalizeInvoice(o);
    const statusEl=document.querySelector(`[data-inv-status="${CSS.escape(o.id)}"]`);
    const totalEl=document.querySelector(`[data-inv-total="${CSS.escape(o.id)}"]`);
    const paidEl=document.querySelector(`[data-inv-paid="${CSS.escape(o.id)}"]`);
    const dueEl=document.querySelector(`[data-inv-due="${CSS.escape(o.id)}"]`);
    const noteEl=document.querySelector(`[data-inv-note="${CSS.escape(o.id)}"]`);
    const total=Math.max(0,parseInt(String(totalEl?totalEl.value:'').replace(/\D/g,''),10)||0);
    const paid=Math.min(total,Math.max(0,parseInt(String(paidEl?paidEl.value:'').replace(/\D/g,''),10)||0));
    inv.total=total;inv.subtotal=total;inv.paid=paid;if(inv.items&&inv.items.length===1){inv.items[0].unitPrice=total;inv.items[0].total=total;}inv.due=(dueEl&&dueEl.value)?new Date(dueEl.value+'T12:00:00').toISOString():inv.due;inv.notes=noteEl?noteEl.value.trim():'';
    if(statusEl&&statusEl.value)inv.status=statusEl.value;
    if(inv.status!=='cancelled'&&inv.status!=='draft'){if(paid>=total&&total>0)inv.status='paid';else if(paid>0)inv.status='partial';else inv.status='unpaid';}
    o.invoice=inv;o.amount=total;
    addOrderEvent(o,'invoice','Invoice '+inv.no+' diperbarui: total '+fmtMoney(total,inv.currency)+', dibayar '+fmtMoney(paid,inv.currency)+', status '+invoiceStatusLabel(inv.status)+'.',authUser().name);
    saveOrders();renderAdmin();toast('Invoice diperbarui');
    return;
  }
});
$('#orderList').addEventListener('change',e=>{
  const leadSel=e.target.closest('[data-lead-stage]');
  if(leadSel){
    const o=orders.find(x=>x.id===leadSel.dataset.leadStage);
    const u=authUser();
    if(!o||!u||(u.role!=='super_admin'&&u.division!=='investment')){toast('Akses khusus Super Admin & PIC Investasi.');return;}
    setLeadStage(o,leadSel.value);
    renderAdmin();
    toast('Tahap prospek investor: '+leadStageLabel(o));
    return;
  }
  const sel=e.target.closest('[data-order-division]');
  if(sel){
    if(!isSuper())return;
    const o=orders.find(x=>x.id===sel.dataset.orderDivision);if(!o)return;
    o.division=sel.value;
    if(o.division==='investment'&&!o.leadStage)o.leadStage='baru';
    addOrderEvent(o,'update','Bidang PIC diubah ke '+divisionLabel(o.division)+'.',authUser().name);
    o.events[o.events.length-1].visible=false;
    saveOrders();renderAdmin();toast('Bidang order diperbarui');
  }
});
function canPublishDraft(){
  const u=authUser();
  return !!u&&(u.role==='super_admin'||u.division==='content');
}
function renderDrafts(){
  const u=authUser(); if(!u){renderAdmin();return;}
  const wrap=$('#orderList');
  const canPub=canPublishDraft();
  const isInv=u.division==='investment';
  const defaultTarget=isInv?'investasi':'edukasi';
  const catOptions=isInv
    ? ['Kerja Sama Indonesia–Arab Saudi','Penawaran Investasi Jangka Pendek','Penawaran Investasi Jangka Menengah','Penawaran Investasi Jangka Panjang','Update Proyek & Ekspansi Berjalan','Edukasi & Promosi']
    : ['Materi Edukasi Jemaah','Promosi & Paket','Update Operasional Bidang','Kerja Sama Indonesia–Arab Saudi'];
  const formHtml=`<div class="pic-coord-card">
    <h3>Kirim Usulan Materi ke PIC Konten &amp; Edukasi</h3>
    <p style="margin:0 0 10px;font-size:13px;color:var(--muted)">Gunakan wadah koordinasi ini untuk mengirim materi investasi, perkembangan kerja sama Indonesia–Arab Saudi, atau update bidang Anda agar ditinjau dan diposting oleh <b>PIC Konten &amp; Edukasi</b> / <b>Super Admin</b>.</p>
    <form id="picCoordForm">
      <div class="pic-coord-grid">
        <div><label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px">Kategori Materi</label><select name="category">${catOptions.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select></div>
        <div><label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px">Target Halaman Posting</label><select name="targetPage"><option value="investasi"${defaultTarget==='investasi'?' selected':''}>Halaman Investasi (#/investasi)</option><option value="edukasi"${defaultTarget==='edukasi'?' selected':''}>Halaman Edukasi (#/edukasi)</option><option value="promo">Halaman Promosi (#/promo)</option></select></div>
      </div>
      <div style="margin-bottom:10px"><label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px">Judul Materi *</label><input name="title" required placeholder="Contoh: Perkembangan Kerja Sama Transportasi &amp; Hospitality Indonesia–Saudi Q1 2027"></div>
      <div style="margin-bottom:10px"><label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px">Isi / Poin Materi untuk Diposting *</label><textarea name="body" required placeholder="Tulis poin utama, progres kerja sama, atau penawaran yang ingin dipublikasikan oleh PIC Konten…"></textarea></div>
      <button type="submit" class="btn btn-primary btn-sm">Kirim ke Antrean PIC Konten</button>
    </form>
  </div>`;
  const visibleDrafts=canPub?drafts:drafts.filter(d=>d.fromDivision===u.division||d.fromUserEmail===u.email);
  const label={pending:'Menunggu Review PIC Konten',approved:'Disetujui & Tayang',rejected:'Perlu Revisi / Ditolak'};
  const targetLbl={investasi:'Halaman Investasi',edukasi:'Halaman Edukasi',promo:'Halaman Promosi'};
  const listHtml=visibleDrafts.length?visibleDrafts.map(d=>{
    const a=agentById(d.agent);
    const fromLabel=d.fromDivision?('Usulan PIC '+divisionLabel(d.fromDivision)+(d.fromUser?' ('+d.fromUser+')':'')):(a?tv(TR_AGENT,a.id,'name',a.name):esc(d.agent||'Agent'));
    return `<div class="draft-item">
      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center">
        <div><span class="draft-type">${esc(d.category||d.kind||'Materi')}</span> <b style="font-size:14px">${esc(d.title)}</b></div>
        <span class="status ${d.status}">${esc(label[d.status]||d.status)}</span>
      </div>
      <div class="draft-meta">
        <span>Dari: ${esc(fromLabel)}</span>
        ${d.targetPage?`<span>Target: ${esc(targetLbl[d.targetPage]||d.targetPage)}</span>`:''}
        <span>${new Date(d.ts).toLocaleString(localeOf())}</span>
        ${d.contoh?'<span>data contoh</span>':''}
      </div>
      <div class="draft-body" style="white-space:pre-wrap">${esc(d.body)}</div>
      ${canPub?(d.status==='pending'
        ?`<div class="order-actions"><button type="button" class="btn btn-primary btn-sm" data-dset="${esc(d.id)}" data-st="approved">Setujui &amp; Tayangkan</button><button type="button" class="btn btn-ghost btn-sm" data-dset="${esc(d.id)}" data-st="rejected" style="color:var(--red)">Tolak / Revisi</button></div>`
        :`<div class="order-actions"><button type="button" class="btn btn-ghost btn-sm" data-dset="${esc(d.id)}" data-st="pending">Kembalikan ke Antrean</button></div>`
      ):''}
    </div>`;
  }).join(''):`<div class="empty">Belum ada usulan materi konten${canPub?'':' dari bidang Anda'}. Gunakan formulir di atas untuk berkoordinasi dengan PIC Konten &amp; Edukasi.</div>`;
  wrap.innerHTML=formHtml+listHtml;
}
document.addEventListener('submit',async e=>{
  if(e.target.id!=='picCoordForm')return;
  e.preventDefault();
  const u=authUser(); if(!u)return;
  const fd=new FormData(e.target);
  const title=String(fd.get('title')||'').trim(), body=String(fd.get('body')||'').trim();
  const category=String(fd.get('category')||'Materi').trim(), targetPage=String(fd.get('targetPage')||'edukasi').trim();
  if(!title||!body){toast('Isi judul dan materi terlebih dahulu.');return;}
  drafts.unshift(newDraft({
    kind:targetPage==='promo'?'Promosi':'Artikel',
    category,
    targetPage,
    title,
    body,
    agent:u.division||'edukasi',
    fromDivision:u.division||'super_admin',
    fromUser:u.name,
    fromUserEmail:u.email,
    status:'pending'
  }));
  await saveDrafts();
  if(typeof window.ufuqTranslateBatch==='function'){
    Promise.all([window.ufuqTranslateBatch('en',[title,body,category]),window.ufuqTranslateBatch('ar',[title,body,category])]).catch(()=>{});
  }
  e.target.reset();
  toast('Usulan materi terkirim ke antrean PIC Konten & Edukasi.');
  renderDrafts();
});
async function aiApiCall(action,payload){
  const r=await fetch('api/ai.php',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',cache:'no-store',body:JSON.stringify(Object.assign({action},payload||{}))});
  const d=await r.json().catch(()=>({ok:false,error:'Respons AI tidak valid.'}));
  if(!r.ok||!d.ok)throw new Error(d.error||('HTTP '+r.status));
  return d;
}
async function renderAiQueue(){
  const wrap=$('#orderList');
  if(!wrap)return;
  wrap.innerHTML='<div class="empty">Memuat Antrean Review PIC…</div>';
  try{
    const d=await aiApiCall('queue_list',{division:isSuper()?adminDivFilter:''});
    const items=Array.isArray(d.items)?d.items:[];
    if(!items.length){
      wrap.innerHTML='<div class="empty">Belum ada antrean draf AI untuk bidang ini. Percakapan jemaah yang butuh penawaran, verifikasi, atau prioritas otomatis masuk ke sini.</div>';
      return;
    }
    const stLbl={pending_review:'Menunggu Review',approved:'Disetujui',rejected:'Ditolak'};
    const stCls={pending_review:'pending',approved:'approved',rejected:'rejected'};
    wrap.innerHTML=items.map(it=>{
      const flags=Array.isArray(it.risk_flags)?it.risk_flags:[];
      const flagHtml=flags.length?flags.map(f=>`<span class="ai-flag">${esc(f.replace(/_/g,' '))}</span>`).join(''):'<span class="ai-flag normal">Normal</span>';
      const origMsg=(it.input&&it.input.message)?it.input.message:'';
      const waDigits=String(it.customer_phone||'').replace(/\D/g,'');
      return `<div class="ai-q-card ${it.priority==='high'?'high':''}" data-ai-card="${esc(it.id)}">
        <div class="ai-q-head">
          <div><b>${esc(it.id)}</b> · <span class="draft-type">${esc(divisionLabel(it.division))}</span> <small>(${esc(String(it.lang||'id').toUpperCase())})</small></div>
          <span class="status ${stCls[it.status]||'pending'}">${esc(stLbl[it.status]||it.status)}</span>
        </div>
        <div style="margin-bottom:6px">${flagHtml} <small style="color:var(--muted)">${it.created_at?esc(new Date(it.created_at).toLocaleString(localeOf())):''}${it.reviewed_by?' · Ditinjau: '+esc(it.reviewed_by):''}</small></div>
        <div class="ai-q-box"><b>Ringkasan Admin (ID):</b>\n${esc(it.admin_summary_id||'')}</div>
        <div class="ai-q-box"><b>Pesan Asli Jemaah:</b>\n${esc(origMsg)}</div>
        <label style="font-size:12.5px;font-weight:700;display:block;margin-top:8px">Draf Balasan (dapat diedit sebelum disetujui):</label>
        <textarea class="ai-q-textarea" data-ai-edit="${esc(it.id)}">${esc(it.reply_draft||'')}</textarea>
        <div class="order-actions">
          ${it.status==='pending_review'?`
            <button type="button" class="btn btn-primary btn-sm" data-ai-act="approved" data-ai-id="${esc(it.id)}">Setujui Draf</button>
            <button type="button" class="btn btn-ghost btn-sm" data-ai-act="rejected" data-ai-id="${esc(it.id)}" style="color:var(--red)">Tolak</button>
          `:`<button type="button" class="btn btn-ghost btn-sm" data-ai-act="pending_review" data-ai-id="${esc(it.id)}">Kembalikan ke Antrean</button>`}
          <button type="button" class="btn btn-ghost btn-sm" data-ai-copy="${esc(it.id)}">Salin Balasan</button>
          ${waDigits?`<button type="button" class="btn btn-ghost btn-sm" data-ai-wa="${esc(it.id)}" data-wa-num="${esc(waDigits)}">Kirim via WhatsApp</button>`:''}
        </div>
      </div>`;
    }).join('');
  }catch(err){
    wrap.innerHTML=`<div class="empty">${esc(err.message||'Gagal memuat Antrean Review PIC.')}</div>`;
  }
}
document.addEventListener('click',async e=>{
  const actBtn=e.target.closest('[data-ai-act]');
  if(actBtn){
    const id=actBtn.dataset.aiId, decision=actBtn.dataset.aiAct;
    const ta=document.querySelector(`[data-ai-edit="${CSS.escape(id)}"]`);
    actBtn.disabled=true;
    try{
      await aiApiCall('queue_review',{id,decision,reply_draft:ta?ta.value:''});
      toast('Status draf AI diperbarui.');
      renderAiQueue();
    }catch(err){toast(err.message||'Gagal memperbarui draf AI.');actBtn.disabled=false;}
    return;
  }
  const cpBtn=e.target.closest('[data-ai-copy]');
  if(cpBtn){
    const ta=document.querySelector(`[data-ai-edit="${CSS.escape(cpBtn.dataset.aiCopy)}"]`);
    if(ta&&navigator.clipboard){navigator.clipboard.writeText(ta.value).then(()=>toast('Draf balasan disalin.')).catch(()=>{});}
    return;
  }
  const waBtn=e.target.closest('[data-ai-wa]');
  if(waBtn){
    const ta=document.querySelector(`[data-ai-edit="${CSS.escape(waBtn.dataset.aiWa)}"]`);
    const num=waBtn.dataset.waNum||'';
    if(num)window.open('https://wa.me/'+num+'?text='+encodeURIComponent(ta?ta.value:''),'_blank','noopener');
    return;
  }
});
$$('.admin-tabs button').forEach(b=>b.addEventListener('click',()=>{
  
  $$('.admin-tabs button').forEach(x=>x.classList.remove('active')); b.classList.add('active'); atab=b.dataset.atab; renderAdmin();
}));
$('#adminDivisionFilter').addEventListener('change',e=>{if(!isSuper())return;adminDivFilter=e.target.value;renderAdmin();});
$('#seedDemo').addEventListener('click',()=>{
  if(!isSuper()){toast('Hanya Super Admin yang dapat memuat data contoh.');return;}
  orders.unshift(newOrder({name:'Budi Santoso (Contoh)',phone:'0812-0000-0001',service:'Handling & Pendampingan',pkg:'Umroh Regular Iqro',kind:'individu',pax:2,date:'2026-12-12',city:'Jakarta',note:'Kedua jemaah lansia, mohon pendampingan khusus saat tawaf.',contoh:true,amount:57000000,items:[{label:'Umroh Regular Iqro',qty:2,unitPrice:28500000,total:57000000}],division:'customer_service'}));
  orders.unshift(newOrder({name:'Siti Aminah (Contoh)',phone:'0813-0000-0002',service:'Transportasi — Bandara Jeddah — Hotel Makkah (PP)',pkg:'Toyota Hiace (10 kursi)',kind:'grup',pax:8,date:'2026-12-20',city:'Jeddah',note:'Rombongan keluarga, antar ke Hotel Makkah.',contoh:true,amount:8500000,items:[{label:'Bandara Jeddah — Hotel Makkah (PP) · Toyota Hiace',qty:1,unitPrice:8500000,total:8500000}],division:'transport'}));
  saveOrders();renderAdmin();toast('Data contoh ditambahkan');
});
$('#clearDemo').addEventListener('click',()=>{if(!isSuper())return;orders=[];drafts=[];saveOrders();saveDrafts();renderAdmin();toast('Data demo dikosongkan');});

