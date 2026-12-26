/* ================= PORTAL ADMIN TRANSPORTASI: ATUR HARGA, PRICE LIST & SURAT PENAWARAN ================= */
(function(){
  const TR_DOC={
    id:{
      dir:'ltr',
      plTitle:'DAFTAR HARGA TRANSPORTASI TANAH SUCI',
      plSub:'Tarif Resmi Layanan Armada Makkah · Madinah · Jeddah',
      qtTitle:'SURAT PENAWARAN TRANSPORTASI',
      qtSub:'Penawaran Resmi Layanan Armada Haji, Umroh & Ziarah Arab Saudi',
      company:'UFUQ ALMANASIK',
      companyAr:'شركة أفق المناسك للخدمات التجارية',
      docNo:'No. Dokumen',
      date:'Tanggal',
      validUntil:'Berlaku s.d.',
      season:'Periode / Musim',
      rateNote:'Kurs Acuan',
      to:'Kepada Yth.',
      org:'Instansi / Travel / Grup',
      phone:'WhatsApp',
      refOrder:'Ref. Order',
      pax:'Jumlah Jemaah',
      tripDate:'Jadwal / Target',
      route:'Rute Perjalanan',
      vehicle:'Armada',
      seats:'kursi',
      qty:'Unit',
      unitPrice:'Tarif / Unit',
      subtotal:'Subtotal',
      discount:'Diskon',
      extra:'Biaya Tambahan',
      grandTotal:'TOTAL PENAWARAN',
      dpLabel:'Estimasi DP (30%)',
      incTitle:'Fasilitas Termasuk',
      termsTitle:'Syarat & Ketentuan',
      signTitle:'Hormat kami,',
      signRole:'PIC Transportasi Tanah Suci',
      waPlHead:'*PRICE LIST TRANSPORTASI UFUQ ALMANASIK*',
      waQtHead:'*SURAT PENAWARAN TRANSPORTASI — UFUQ ALMANASIK*',
      waFooter:'Konfirmasi ketersediaan armada & jadwal melalui PIC Transportasi Ufuq Almanasik.'
    },
    en:{
      dir:'ltr',
      plTitle:'HOLY LAND TRANSPORTATION PRICE LIST',
      plSub:'Official Fleet Tariff · Makkah · Madinah · Jeddah',
      qtTitle:'TRANSPORTATION QUOTATION LETTER',
      qtSub:'Official Fleet Quotation for Hajj, Umrah & Ziyarah in Saudi Arabia',
      company:'UFUQ ALMANASIK',
      companyAr:'شركة أفق المناسك للخدمات التجارية',
      docNo:'Document No.',
      date:'Date',
      validUntil:'Valid Until',
      season:'Season / Period',
      rateNote:'Reference Rate',
      to:'Prepared For',
      org:'Organization / Travel / Group',
      phone:'WhatsApp',
      refOrder:'Order Ref.',
      pax:'Passengers',
      tripDate:'Target Date',
      route:'Route',
      vehicle:'Vehicle',
      seats:'seats',
      qty:'Units',
      unitPrice:'Unit Rate',
      subtotal:'Subtotal',
      discount:'Discount',
      extra:'Additional Charges',
      grandTotal:'TOTAL QUOTATION',
      dpLabel:'Estimated Deposit (30%)',
      incTitle:'Inclusions',
      termsTitle:'Terms & Conditions',
      signTitle:'Sincerely,',
      signRole:'Transportation PIC — Saudi Arabia',
      waPlHead:'*UFUQ ALMANASIK — TRANSPORTATION PRICE LIST*',
      waQtHead:'*TRANSPORTATION QUOTATION — UFUQ ALMANASIK*',
      waFooter:'Please confirm fleet availability and pickup schedule with Ufuq Almanasik Transportation PIC.'
    },
    ar:{
      dir:'rtl',
      plTitle:'قائمة أسعار النقل في الأراضي المقدسة',
      plSub:'التعرفة الرسمية لأسطول النقل · مكة المكرمة · المدينة المنورة · جدة',
      qtTitle:'عرض سعر خدمات النقل',
      qtSub:'عرض سعر رسمي لخدمات النقل للحج والعمرة والزيارات في المملكة العربية السعودية',
      company:'أفق المناسك',
      companyAr:'شركة أفق المناسك للخدمات التجارية',
      docNo:'رقم المستند',
      date:'التاريخ',
      validUntil:'صالح حتى',
      season:'الموسم / الفترة',
      rateNote:'سعر الصرف المرجعي',
      to:'السادة / الأستاذ',
      org:'الجهة / المجموعة',
      phone:'واتساب',
      refOrder:'مرجع الطلب',
      pax:'عدد المعتمرين',
      tripDate:'تاريخ الخدمة',
      route:'المسار',
      vehicle:'المركبة',
      seats:'مقعد',
      qty:'العدد',
      unitPrice:'السعر للوحدة',
      subtotal:'المجموع الفرعي',
      discount:'الخصم',
      extra:'رسوم إضافية',
      grandTotal:'إجمالي عرض السعر',
      dpLabel:'دفعة مقدمة تقديرية (30%)',
      incTitle:'ما يشمله السعر',
      termsTitle:'الشروط والأحكام',
      signTitle:'مع خالص التحية،',
      signRole:'مسؤول النقل — أفق المناسك',
      waPlHead:'*قائمة أسعار النقل — شركة أفق المناسك*',
      waQtHead:'*عرض سعر خدمات النقل — شركة أفق المناسك*',
      waFooter:'لتأكيد توفر المركبات والمواعيد يرجى التواصل مع مسؤول النقل في أفق المناسك.'
    }
  };

  let tpAdminEdit=null;
  let plState={lang:'id',currency:'both',recipient:'',selectedRoutes:null};
  let qtState=null;

  function waShareLink(num,txt){
    const clean=String(num||'').replace(/\D/g,'');
    const waNum=clean.startsWith('0')?('62'+clean.slice(1)):clean;
    return ['https:','','wa.me',waNum].join('/')+'?text='+encodeURIComponent(txt||'');
  }
  function canAccessTransportAdmin(){
    const u=authUser();
    return !!u&&(u.role==='super_admin'||u.division==='transport');
  }
  function getTransportMeta(){
    const def=(typeof TRANSPORT_META_DEFAULT==='object'&&TRANSPORT_META_DEFAULT)?TRANSPORT_META_DEFAULT:{
      seasonLabel:'Tarif Reguler Musim Umroh',
      validUntil:'',
      inclusions:'Sudah termasuk unit kendaraan ber-AC, supir berpengalaman, BBM, parkir & tol rute standar Arab Saudi.',
      terms:'Tarif bersifat estimasi per unit kendaraan dan dapat menyesuaikan pada musim Ramadhan/Haji. Konfirmasi armada final dilakukan PIC Transportasi setelah verifikasi jadwal & nomor penerbangan.',
      picName:'PIC Transportasi Tanah Suci',
      picWhatsapp:''
    };
    return Object.assign({},def,(CMS&&CMS.transportMeta)||{});
  }
  function getTransportContact(){
    const meta=getTransportMeta();
    const site=(CMS&&CMS.site)||SITE_DEFAULT||{};
    return {
      picName:meta.picName||'PIC Transportasi Tanah Suci',
      whatsapp:meta.picWhatsapp||site.whatsapp||'',
      email:site.email||''
    };
  }
  function fmtPriceMode(sar,mode){
    const s=Math.max(0,Math.round(Number(sar)||0));
    const idr=Math.round(s*(Number(KURS_SAR)||4250));
    if(mode==='sar')return fmtSAR(s);
    if(mode==='idr')return fmtRp(idr);
    return fmtSAR(s)+' ('+fmtRp(idr)+')';
  }
  function makeQuoteNo(){
    const d=new Date();
    const p=n=>String(n).padStart(2,'0');
    return 'QT-TR-'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+String(Math.floor(100+Math.random()*900));
  }
  function plusDaysIso(days){
    const d=new Date();
    d.setDate(d.getDate()+Math.max(1,Number(days)||7));
    return d.toISOString().slice(0,10);
  }
  function recommendVehicleForPax(pax){
    const p=Math.max(1,Number(pax)||1);
    const sorted=(VEHICLES||[]).slice().sort((a,b)=>a.pax-b.pax);
    return sorted.find(v=>v.pax>=p)||sorted[sorted.length-1]||null;
  }
  function allTransportRelevantOrders(){
    return (orders||[]).filter(o=>o.division==='transport'||(typeof orderLinkedDivisions==='function'&&orderLinkedDivisions(o).includes('transport')));
  }
  function defaultQuoteState(){
    const meta=getTransportMeta();
    const r0=(ROUTES&&ROUTES[0])?ROUTES[0].id:'';
    const v0=(VEHICLES&&VEHICLES[0])?VEHICLES[0].id:'';
    const p0=(r0&&v0&&TP[v0+'-'+r0])?TP[v0+'-'+r0]:0;
    return {
      orderId:'',
      quoteNo:makeQuoteNo(),
      lang:'id',
      currency:'both',
      validDays:7,
      customerName:'',
      customerOrg:'',
      customerPhone:'',
      pax:10,
      tripDate:'',
      items:[{routeId:r0,customRoute:'',vehId:v0,qty:1,unitSar:p0,note:''}],
      discountSar:0,
      extraSar:0,
      extraLabel:'Overtime / Ziyadah',
      inclusions:meta.inclusions||'',
      terms:meta.terms||'',
      internalNote:''
    };
  }
  function ensureQuoteState(){
    if(!qtState)qtState=defaultQuoteState();
    if(!Array.isArray(qtState.items)||!qtState.items.length){
      const r0=(ROUTES&&ROUTES[0])?ROUTES[0].id:'';
      const v0=(VEHICLES&&VEHICLES[0])?VEHICLES[0].id:'';
      qtState.items=[{routeId:r0,customRoute:'',vehId:v0,qty:1,unitSar:(r0&&v0&&TP[v0+'-'+r0])||0,note:''}];
    }
    return qtState;
  }
  function prefillQuoteFromOrder(orderId){
    const q=defaultQuoteState();
    const o=(orders||[]).find(x=>x.id===orderId);
    if(!o){qtState=q;return q;}
    q.orderId=o.id;
    q.customerName=o.name||'';
    q.customerOrg=o.company||(o.kind==='grup'?'Rombongan Grup':'Jemaah Individu');
    q.customerPhone=o.phone||'';
    q.pax=Math.max(1,Number(o.pax)||1);
    q.tripDate=o.date||'';
    const tb=o.transportBrief||{};
    const th=(o.handoffs&&o.handoffs.transport)||{};
    const recVeh=VEHICLES.find(v=>v.id===(th.vehicleId||tb.vehId))||recommendVehicleForPax(q.pax);
    const vehId=recVeh?recVeh.id:((VEHICLES[0]&&VEHICLES[0].id)||'');
    let routeId=tb.routeId||'';
    if(!routeId&&ROUTES.length){
      const fulltrip=ROUTES.find(r=>/fulltrip|full trip/i.test(r.name));
      routeId=(o.division==='package'&&fulltrip)?fulltrip.id:ROUTES[0].id;
    }
    const catalogSar=(vehId&&routeId&&TP[vehId+'-'+routeId])?TP[vehId+'-'+routeId]:0;
    const unitSar=Number(th.vendorSar)||Number(tb.budgetSar)||catalogSar||0;
    const customNote=[
      tb.days?(tb.days+' hari (Makkah '+(tb.makkahNights||0)+'M / Madinah '+(tb.madinahNights||0)+'M)'):'',
      tb.flight&&tb.flight!=='—'?('Flight: '+tb.flight):'',
      tb.from&&tb.from!=='—'?('Jemput: '+tb.from):'',
      tb.to&&tb.to!=='—'?('Tujuan: '+tb.to):''
    ].filter(Boolean).join(' · ');
    q.items=[{
      routeId:routeId||'custom',
      customRoute:routeId?'':(o.service||'Layanan Transportasi'),
      vehId,
      qty:1,
      unitSar,
      note:customNote
    }];
    if(Array.isArray(tb.tours)&&tb.tours.length){
      q.items.push({
        routeId:'custom',
        customRoute:'Tambahan City Tour: '+tb.tours.join(', '),
        vehId,
        qty:1,
        unitSar:0,
        note:'Sesuai pilihan kalkulator / paket'
      });
    }
    if(th.note)q.internalNote=th.note;
    qtState=q;
    return q;
  }

  async function saveTransportCatalogToServer(vehicles,routes,transportPrices,transportMeta){
    const r=await apiCall('save_transport_catalog',{
      vehicles,
      routes,
      transportPrices,
      transportMeta
    });
    if(r.version)stateVersions.cms=Number(r.version)||stateVersions.cms;
    if(r.transport&&CMS){
      CMS.vehicles=r.transport.vehicles||vehicles;
      CMS.routes=r.transport.routes||routes;
      CMS.transportPrices=r.transport.transportPrices||transportPrices;
      CMS.transportMeta=r.transport.transportMeta||transportMeta;
      CMS.updatedAt=nowISO();
      applyCmsToLive();
      if(typeof fillRoutes==='function')fillRoutes();
    }
    return r;
  }

  /* ===== TAB 1: ATUR HARGA & GENERATOR PRICE LIST ===== */
  function renderTransportPricingHub(){
    const wrap=$('#orderList');
    if(!wrap)return;
    if(!canAccessTransportAdmin()){
      wrap.innerHTML='<div class="empty">Akses Atur Harga &amp; Price List khusus untuk PIC Transportasi dan Super Admin.</div>';
      return;
    }
    const vs=CMS.vehicles||[], rs=CMS.routes||[], tp=CMS.transportPrices||{};
    const meta=getTransportMeta();
    if(!Array.isArray(plState.selectedRoutes)){
      plState.selectedRoutes=rs.map(r=>r.id);
    }else{
      const validIds=new Set(rs.map(r=>r.id));
      plState.selectedRoutes=plState.selectedRoutes.filter(id=>validIds.has(id));
      if(!plState.selectedRoutes.length&&rs.length)plState.selectedRoutes=rs.map(r=>r.id);
    }

    const editForm=tpAdminEdit?renderTpItemForm():'';
    const vehList=vs.map((v,i)=>`<li><div><b>${esc(v.name)}</b><span>${v.pax} kursi · ${esc(v.id)}</span></div><div class="cms-mini-actions"><button type="button" data-ta-edit="vehicle" data-ta-i="${i}">Edit</button><button type="button" class="del" data-ta-del="vehicle" data-ta-i="${i}">Hapus</button></div></li>`).join('');
    const routeList=rs.map((r,i)=>`<li><div><b>${esc(r.name)}</b><span>${esc(r.id)}</span></div><div class="cms-mini-actions"><button type="button" data-ta-edit="route" data-ta-i="${i}">Edit</button><button type="button" class="del" data-ta-del="route" data-ta-i="${i}">Hapus</button></div></li>`).join('');
    const head=vs.map(v=>`<th><span>${esc(v.name)}</span><small>${v.pax} kursi</small></th>`).join('');
    const rows=rs.map(r=>`<tr><th>${esc(r.name)}<small>${esc(r.id)}</small></th>${vs.map(v=>{
      const key=v.id+'-'+r.id;
      const sar=tp[key]||'';
      const idrHint=sar?('≈ '+fmtRp(Number(sar)*KURS_SAR)):'—';
      return `<td><input type="number" min="0" step="25" inputmode="numeric" data-ta-route="${esc(r.id)}" data-ta-veh="${esc(v.id)}" value="${sar}" placeholder="SAR" aria-label="${esc(v.name)} — ${esc(r.name)}"><small class="ta-idr-hint">${esc(idrHint)}</small></td>`;
    }).join('')}</tr>`).join('');

    const plRoutes=rs.filter(r=>plState.selectedRoutes.includes(r.id));
    const L=TR_DOC[plState.lang]||TR_DOC.id;
    const plPreviewRows=plRoutes.map(r=>`<tr><td class="ta-pl-route"><b>${esc(r.name)}</b></td>${vs.map(v=>{
      const sar=tp[v.id+'-'+r.id]||0;
      return `<td>${sar?esc(fmtPriceMode(sar,plState.currency)):'—'}</td>`;
    }).join('')}</tr>`).join('');

    wrap.innerHTML=`
      <div class="ta-hub">
        <div class="ta-card">
          <div class="ta-head">
            <div>
              <span class="invest-eyebrow">Pengaturan Tarif Resmi · Sinkron Live Website</span>
              <h3>Atur Harga, Armada &amp; Rute Transportasi</h3>
              <p>Perubahan harga di sini langsung memperbarui halaman <b>Pesan Transportasi</b>, <b>Kalkulator</b>, dan data <b>Price List</b>. Kurs acuan saat ini: <b>1 SAR = ${fmtRp(KURS_SAR)}</b>.</p>
            </div>
            <button type="submit" form="taPricingForm" class="btn btn-primary btn-sm" id="taSaveBtn">Simpan &amp; Terapkan Harga</button>
          </div>
          ${editForm}
          <div class="cms-two-col">
            <div class="cms-tips">
              <div class="cms-list-head"><h3>Armada (${vs.length})</h3><button type="button" class="btn btn-ghost btn-sm" data-ta-add="vehicle">+ Tambah Armada</button></div>
              <ul class="cms-data-list">${vehList||'<li>Belum ada armada.</li>'}</ul>
            </div>
            <div class="cms-tips">
              <div class="cms-list-head"><h3>Rute (${rs.length})</h3><button type="button" class="btn btn-ghost btn-sm" data-ta-add="route">+ Tambah Rute</button></div>
              <ul class="cms-data-list">${routeList||'<li>Belum ada rute.</li>'}</ul>
            </div>
          </div>
          <form id="taPricingForm" class="cms-form" novalidate>
            <div class="ta-meta-box">
              <h4>Info Musim, Fasilitas &amp; Ketentuan Price List</h4>
              <div class="form-grid">
                <div class="field"><label for="taSeason">Label Periode / Musim</label><input id="taSeason" name="seasonLabel" value="${esc(meta.seasonLabel||'')}" placeholder="Mis. Tarif Reguler Musim Umroh 1448H"></div>
                <div class="field"><label for="taValid">Berlaku s.d. (opsional)</label><input id="taValid" name="validUntil" type="date" value="${esc(meta.validUntil||'')}"></div>
                <div class="field"><label for="taPicName">Nama / Jabatan PIC Transportasi</label><input id="taPicName" name="picName" value="${esc(meta.picName||'')}" placeholder="PIC Transportasi Tanah Suci"></div>
                <div class="field"><label for="taPicWa">WhatsApp PIC Transportasi (opsional)</label><input id="taPicWa" name="picWhatsapp" value="${esc(meta.picWhatsapp||'')}" placeholder="Kosongkan untuk pakai WA situs"></div>
                <div class="field cms-wide"><label for="taInc">Fasilitas Termasuk (tampil di Price List &amp; default Surat Penawaran)</label><textarea id="taInc" name="inclusions" rows="2">${esc(meta.inclusions||'')}</textarea></div>
                <div class="field cms-wide"><label for="taTerms">Syarat &amp; Ketentuan Umum</label><textarea id="taTerms" name="terms" rows="2">${esc(meta.terms||'')}</textarea></div>
              </div>
            </div>
            <div class="table-wrap"><table class="cms-matrix ta-matrix">
              <thead><tr><th>Rute \\ Armada</th>${head}</tr></thead>
              <tbody>${rows||'<tr><td colspan="99"><div class="cms-empty">Belum ada rute atau armada.</div></td></tr>'}</tbody>
            </table></div>
            <p class="cms-help">Kosongkan sel atau isi 0 jika kombinasi armada–rute tidak tersedia. Estimasi Rupiah di bawah kotak otomatis mengikuti kurs resmi.</p>
            <div class="cms-form-actions">
              <button type="submit" class="btn btn-primary">Simpan &amp; Terapkan ke Website</button>
              <a class="btn btn-ghost" href="#/transport">Lihat Halaman Transportasi</a>
            </div>
          </form>
        </div>

        <div class="ta-card">
          <div class="ta-head">
            <div>
              <span class="invest-eyebrow">Generator Price List Siap Kirim (ID / EN / AR)</span>
              <h3>Buat &amp; Cetak Price List Transportasi</h3>
              <p>Susun daftar harga resmi dari tarif terbaru untuk dibagikan ke travel mitra, rombongan, atau jemaah dalam bentuk PDF A4 atau pesan WhatsApp.</p>
            </div>
          </div>
          <div class="form-grid" style="margin-bottom:12px">
            <div class="field"><label for="plLang">Bahasa Dokumen</label><select id="plLang"><option value="id"${plState.lang==='id'?' selected':''}>Bahasa Indonesia (ID)</option><option value="en"${plState.lang==='en'?' selected':''}>English (EN)</option><option value="ar"${plState.lang==='ar'?' selected':''}>العربية (AR · RTL)</option></select></div>
            <div class="field"><label for="plCurr">Tampilan Mata Uang</label><select id="plCurr"><option value="both"${plState.currency==='both'?' selected':''}>SAR + Estimasi IDR</option><option value="sar"${plState.currency==='sar'?' selected':''}>SAR Saja</option><option value="idr"${plState.currency==='idr'?' selected':''}>IDR Saja</option></select></div>
            <div class="field cms-wide"><label for="plRecipient">Ditujukan Kepada (opsional — mis. Travel Mitra / Grup)</label><input id="plRecipient" value="${esc(plState.recipient||'')}" placeholder="Kosongkan untuk Price List umum"></div>
          </div>
          <div class="ta-route-picker">
            <div class="ta-route-picker-head">
              <b>Pilih Rute yang Ditampilkan (${plRoutes.length}/${rs.length})</b>
              <div style="display:flex;gap:6px"><button type="button" class="btn btn-ghost btn-sm" id="plSelectAll">Pilih Semua</button><button type="button" class="btn btn-ghost btn-sm" id="plClearAll">Kosongkan</button></div>
            </div>
            <div class="ta-route-checks">
              ${rs.map(r=>`<label><input type="checkbox" data-pl-route="${esc(r.id)}"${plState.selectedRoutes.includes(r.id)?' checked':''}><span>${esc(r.name)}</span></label>`).join('')}
            </div>
          </div>
          <div class="ta-pl-preview" dir="${L.dir}">
            <div class="ta-pl-preview-head">
              <div><b>${esc(L.plTitle)}</b><span>${esc(meta.seasonLabel||L.plSub)}</span></div>
              <small>1 SAR = ${fmtRp(KURS_SAR)}</small>
            </div>
            <div class="table-wrap"><table class="ta-pl-table">
              <thead><tr><th>${esc(L.route)}</th>${vs.map(v=>`<th>${esc(v.name)}<br><small>${v.pax} ${esc(L.seats)}</small></th>`).join('')}</tr></thead>
              <tbody>${plPreviewRows||'<tr><td colspan="99">Pilih minimal 1 rute untuk menampilkan Price List.</td></tr>'}</tbody>
            </table></div>
          </div>
          <div class="pitch-actions">
            <button type="button" class="btn btn-primary btn-sm" id="plPrintPdf">Cetak / Simpan PDF Price List</button>
            <button type="button" class="btn btn-ghost btn-sm" id="plCopyWa">Salin Teks WhatsApp</button>
            <button type="button" class="btn btn-gold btn-sm" id="plSendWa">Kirim via WhatsApp</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderTpItemForm(){
    const e=tpAdminEdit, d=e.draft, veh=e.kind==='vehicle';
    return `<div class="cms-tp-edit card" style="margin-bottom:14px">
      <div class="cms-head"><div><h3 style="margin:0">${e.mode==='new'?'Tambah':'Edit'} ${veh?'Armada':'Rute'}</h3><p style="margin:4px 0 0;font-size:12.5px;color:var(--muted)">${veh?'ID dipakai sebagai kunci tarif matriks. Kapasitas kursi otomatis menyaring pilihan di halaman Transportasi.':'ID dipakai sebagai kunci tarif rute.'}</p></div></div>
      <form id="taItemForm" class="cms-form" novalidate>
        <div class="form-grid">
          <div class="field"><label for="taItemId">ID</label><input id="taItemId" name="tpId" value="${esc(d.id)}" ${e.mode==='edit'?'readonly':''} required pattern="[A-Za-z0-9-]+"></div>
          <div class="field"><label for="taItemName">Nama ${veh?'Armada':'Rute'}</label><input id="taItemName" name="name" value="${esc(d.name||'')}" required></div>
          ${veh?`<div class="field"><label for="taItemPax">Kapasitas (kursi)</label><input id="taItemPax" name="pax" type="number" min="1" max="100" value="${d.pax||4}" required></div>`:''}
        </div>
        <div class="cms-form-actions"><button type="submit" class="btn btn-primary btn-sm">Simpan ${veh?'Armada':'Rute'}</button><button type="button" class="btn btn-ghost btn-sm" data-ta-cancel>Batal</button></div>
      </form>
    </div>`;
  }

  function buildPriceListText(){
    const L=TR_DOC[plState.lang]||TR_DOC.id;
    const meta=getTransportMeta();
    const contact=getTransportContact();
    const vs=CMS.vehicles||[], rs=(CMS.routes||[]).filter(r=>plState.selectedRoutes.includes(r.id)), tp=CMS.transportPrices||{};
    const lines=[L.waPlHead];
    if(meta.seasonLabel)lines.push(L.season+': '+meta.seasonLabel);
    if(plState.recipient)lines.push(L.to+': '+plState.recipient);
    if(meta.validUntil)lines.push(L.validUntil+': '+meta.validUntil);
    if(plState.currency!=='sar')lines.push(L.rateNote+': 1 SAR = '+fmtRp(KURS_SAR));
    lines.push('');
    rs.forEach(r=>{
      lines.push('*'+r.name+'*');
      vs.forEach(v=>{
        const sar=tp[v.id+'-'+r.id]||0;
        if(sar>0)lines.push('• '+v.name+' ('+v.pax+' '+L.seats+'): '+fmtPriceMode(sar,plState.currency));
      });
      lines.push('');
    });
    if(meta.inclusions)lines.push('*'+L.incTitle+':* '+meta.inclusions);
    if(meta.terms)lines.push('*'+L.termsTitle+':* '+meta.terms);
    lines.push('');
    lines.push(L.waFooter);
    if(contact.whatsapp)lines.push(contact.picName+' · WA: '+contact.whatsapp);
    return lines.join('\n');
  }

  function openPrintWindow(title,htmlBody,dir){
    const w=window.open('','_blank','width=960,height=780');
    if(!w){toast('Izinkan pop-up browser untuk mencetak PDF.');return;}
    w.document.open();
    w.document.write(`<!DOCTYPE html><html lang="${dir==='rtl'?'ar':'id'}" dir="${dir}"><head><meta charset="UTF-8"><title>${esc(title)}</title>
      <style>
        *{box-sizing:border-box}
        body{font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;color:#102A1E;margin:0;padding:24px;background:#fff;line-height:1.48;font-size:12.5px}
        .doc{max-width:820px;margin:0 auto}
        .letterhead{display:flex;justify-content:space-between;align-items:center;gap:16px;padding-bottom:14px;border-bottom:3px solid #136942;margin-bottom:16px}
        .lh-brand{display:flex;align-items:center;gap:12px}
        .lh-brand img{width:54px;height:54px;object-fit:contain;border-radius:10px;border:1px solid #D5E5DC;padding:3px;background:#fff}
        .lh-brand h1{margin:0;font-size:18px;color:#0D4E31;letter-spacing:.02em}
        .lh-brand .ar{font-size:13px;color:#8A5B00;font-weight:700;display:block;margin-top:2px}
        .lh-meta{text-align:${dir==='rtl'?'left':'right'};font-size:11.5px;color:#475E54}
        .doc-title{background:linear-gradient(135deg,#0D4E31,#136942);color:#fff;padding:12px 16px;border-radius:12px;margin-bottom:14px}
        .doc-title h2{margin:0;font-size:16px;letter-spacing:.02em}
        .doc-title p{margin:3px 0 0;font-size:12px;opacity:.88}
        .meta-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 14px;background:#F6FAF7;border:1px solid #DCE8E1;border-radius:10px;padding:12px 14px;margin-bottom:14px;font-size:12px}
        .meta-grid div span{display:block;font-size:10.5px;color:#5B7066;text-transform:uppercase}
        .meta-grid div b{color:#0D4E31}
        table{width:100%;border-collapse:collapse;margin:10px 0 14px;font-size:11.5px}
        th,td{border:1px solid #D3E2DA;padding:7px 8px;text-align:${dir==='rtl'?'right':'left'};vertical-align:top}
        th{background:#EDF6F1;color:#0D4E31;font-weight:700}
        td.num,th.num{text-align:${dir==='rtl'?'left':'right'};white-space:nowrap}
        .totals{margin-top:8px;margin-${dir==='rtl'?'right':'left'}:auto;width:320px;max-width:100%;border:1px solid #CBE0D5;border-radius:10px;overflow:hidden}
        .totals-row{display:flex;justify-content:space-between;padding:7px 12px;border-bottom:1px solid #E4EFE9;font-size:12px}
        .totals-row.grand{background:#0D4E31;color:#fff;font-weight:800;font-size:13.5px;border-bottom:0}
        .totals-row.dp{background:#FEF7E6;color:#7C5006;font-weight:700;border-bottom:0}
        .box{background:#F9FBFA;border:1px solid #E1ECE6;border-radius:10px;padding:10px 13px;margin-top:10px;font-size:12px}
        .box b{display:block;color:#0D4E31;margin-bottom:4px}
        .sign{margin-top:22px;display:flex;justify-content:flex-end}
        .sign-box{text-align:center;min-width:220px}
        .sign-line{height:48px;border-bottom:1px solid #9EB5A9;margin-bottom:6px}
        .no-print{margin-bottom:14px;display:flex;gap:8px;justify-content:flex-end}
        .no-print button{padding:8px 14px;border-radius:8px;border:1px solid #136942;background:#136942;color:#fff;font-weight:700;cursor:pointer}
        @media print{body{padding:0}.no-print{display:none!important}@page{size:A4;margin:12mm}}
      </style></head><body>
      <div class="doc">
        <div class="no-print"><button type="button" onclick="window.print()">Cetak / Simpan PDF</button></div>
        ${htmlBody}
      </div></body></html>`);
    w.document.close();
    setTimeout(()=>{try{w.focus();w.print();}catch(_e){}},260);
  }

  function printPriceListPdf(){
    const L=TR_DOC[plState.lang]||TR_DOC.id;
    const meta=getTransportMeta();
    const contact=getTransportContact();
    const vs=CMS.vehicles||[], rs=(CMS.routes||[]).filter(r=>plState.selectedRoutes.includes(r.id)), tp=CMS.transportPrices||{};
    if(!rs.length){toast('Pilih minimal 1 rute untuk dicetak.');return;}
    const logoUrl=location.origin+'/assets/img/brand-logo.webp';
    const body=`
      <div class="letterhead">
        <div class="lh-brand">
          <img src="${esc(logoUrl)}" alt="Ufuq Almanasik">
          <div><h1>${esc(L.company)}</h1><span class="ar">${esc(L.companyAr)}</span></div>
        </div>
        <div class="lh-meta">
          <div><b>${esc(L.date)}:</b> ${esc(fmtDate(new Date().toISOString()))}</div>
          ${meta.validUntil?`<div><b>${esc(L.validUntil)}:</b> ${esc(fmtDate(meta.validUntil))}</div>`:''}
          ${contact.whatsapp?`<div>WA: ${esc(contact.whatsapp)}</div>`:''}
          ${contact.email?`<div>${esc(contact.email)}</div>`:''}
        </div>
      </div>
      <div class="doc-title"><h2>${esc(L.plTitle)}</h2><p>${esc(meta.seasonLabel||L.plSub)}</p></div>
      <div class="meta-grid">
        <div><span>${esc(L.season)}</span><b>${esc(meta.seasonLabel||'—')}</b></div>
        <div><span>${esc(L.rateNote)}</span><b>1 SAR = ${esc(fmtRp(KURS_SAR))}</b></div>
        ${plState.recipient?`<div style="grid-column:1/-1"><span>${esc(L.to)}</span><b>${esc(plState.recipient)}</b></div>`:''}
      </div>
      <table>
        <thead><tr><th>${esc(L.route)}</th>${vs.map(v=>`<th class="num">${esc(v.name)}<br><small>${v.pax} ${esc(L.seats)}</small></th>`).join('')}</tr></thead>
        <tbody>${rs.map(r=>`<tr><td><b>${esc(r.name)}</b></td>${vs.map(v=>{
          const sar=tp[v.id+'-'+r.id]||0;
          return `<td class="num">${sar?esc(fmtPriceMode(sar,plState.currency)):'—'}</td>`;
        }).join('')}</tr>`).join('')}</tbody>
      </table>
      ${meta.inclusions?`<div class="box"><b>${esc(L.incTitle)}</b><div>${esc(meta.inclusions)}</div></div>`:''}
      ${meta.terms?`<div class="box"><b>${esc(L.termsTitle)}</b><div>${esc(meta.terms)}</div></div>`:''}
      <div class="sign"><div class="sign-box"><div>${esc(L.signTitle)}</div><div class="sign-line"></div><b>${esc(contact.picName)}</b><div style="font-size:11px;color:#5B7066">${esc(L.signRole)}</div></div></div>
    `;
    openPrintWindow(L.plTitle+' — Ufuq Almanasik',body,L.dir);
  }

  /* ===== TAB 2: GENERATOR SURAT PENAWARAN TRANSPORTASI ===== */
  function computeQuoteTotals(q){
    const subtotalSar=(q.items||[]).reduce((sum,it)=>{
      const qty=Math.max(1,parseInt(it.qty,10)||1);
      const unit=Math.max(0,parseInt(it.unitSar,10)||0);
      return sum+(qty*unit);
    },0);
    const discountSar=Math.max(0,parseInt(q.discountSar,10)||0);
    const extraSar=Math.max(0,parseInt(q.extraSar,10)||0);
    const grandSar=Math.max(0,subtotalSar-discountSar+extraSar);
    const dpSar=Math.round(grandSar*0.30);
    return {
      subtotalSar,
      discountSar,
      extraSar,
      grandSar,
      dpSar,
      grandIdr:Math.round(grandSar*(Number(KURS_SAR)||4250)),
      dpIdr:Math.round(dpSar*(Number(KURS_SAR)||4250))
    };
  }

  function renderTransportQuoteHub(){
    const wrap=$('#orderList');
    if(!wrap)return;
    if(!canAccessTransportAdmin()){
      wrap.innerHTML='<div class="empty">Akses Surat Penawaran khusus untuk PIC Transportasi dan Super Admin.</div>';
      return;
    }
    const q=ensureQuoteState();
    const tot=computeQuoteTotals(q);
    const relOrders=allTransportRelevantOrders();
    const orderOpts=`<option value="">— Buat penawaran baru (manual) —</option>`+relOrders.map(o=>{
      const tag=o.division==='transport'?'Transport':orderSourceLabel(o);
      return `<option value="${esc(o.id)}"${q.orderId===o.id?' selected':''}>[${esc(tag)}] ${esc(o.id)} — ${esc(o.name)} (${o.pax} pax · ${esc(o.date||'—')})</option>`;
    }).join('');
    const routeOpts=(selected)=>`<option value="custom"${selected==='custom'?' selected':''}>— Rute Kustom —</option>`+(ROUTES||[]).map(r=>`<option value="${esc(r.id)}"${selected===r.id?' selected':''}>${esc(r.name)}</option>`).join('');
    const vehOpts=(selected)=>(VEHICLES||[]).map(v=>`<option value="${esc(v.id)}"${selected===v.id?' selected':''}>${esc(v.name)} (${v.pax} kursi)</option>`).join('');

    const itemRows=(q.items||[]).map((it,idx)=>{
      const lineSar=Math.max(1,parseInt(it.qty,10)||1)*Math.max(0,parseInt(it.unitSar,10)||0);
      return `<div class="ta-qt-item" data-qt-row="${idx}">
        <div class="form-grid">
          <div class="field"><label>Rute</label><select data-qt-field="routeId" data-qt-idx="${idx}">${routeOpts(it.routeId)}</select></div>
          <div class="field"><label>Armada</label><select data-qt-field="vehId" data-qt-idx="${idx}">${vehOpts(it.vehId)}</select></div>
          ${it.routeId==='custom'?`<div class="field cms-wide"><label>Nama Rute Kustom</label><input data-qt-field="customRoute" data-qt-idx="${idx}" value="${esc(it.customRoute||'')}" placeholder="Mis. Fulltrip Jeddah–Makkah–Madinah + City Tour Taif"></div>`:''}
          <div class="field"><label>Jumlah Unit</label><input type="number" min="1" max="50" data-qt-field="qty" data-qt-idx="${idx}" value="${Math.max(1,parseInt(it.qty,10)||1)}"></div>
          <div class="field"><label>Tarif / Unit (SAR)</label><input type="number" min="0" inputmode="numeric" data-qt-field="unitSar" data-qt-idx="${idx}" value="${Math.max(0,parseInt(it.unitSar,10)||0)}"></div>
          <div class="field cms-wide"><label>Keterangan Baris (opsional — tanggal/jam/flight)</label><input data-qt-field="note" data-qt-idx="${idx}" value="${esc(it.note||'')}" placeholder="Mis. Jemput Bandara Jeddah SV 817 · 10:00 WAS"></div>
        </div>
        <div class="ta-qt-item-foot">
          <span>Subtotal: <b>${fmtSAR(lineSar)}</b> <small>(≈ ${fmtRp(lineSar*KURS_SAR)})</small></span>
          ${q.items.length>1?`<button type="button" class="btn btn-ghost btn-sm cms-danger" data-qt-del="${idx}">Hapus Baris</button>`:''}
        </div>
      </div>`;
    }).join('');

    wrap.innerHTML=`
      <div class="ta-hub">
        <div class="ta-card">
          <div class="ta-head">
            <div>
              <span class="invest-eyebrow">Surat Penawaran Resmi · 3 Bahasa (ID / EN / AR)</span>
              <h3>Buat Surat Penawaran Transportasi</h3>
              <p>Tarik data otomatis dari order Transportasi maupun order lintas PIC (Kalkulator &amp; Paket), sesuaikan rute/armada, lalu cetak PDF kop surat resmi atau kirim via WhatsApp.</p>
            </div>
          </div>
          <div class="form-grid" style="margin-bottom:12px">
            <div class="field cms-wide"><label for="qtOrderPick">Tarik Data dari Order Masuk (Langsung / Kalkulator / Paket)</label><select id="qtOrderPick">${orderOpts}</select></div>
            <div class="field"><label for="qtNo">Nomor Surat Penawaran</label><input id="qtNo" data-qt-top="quoteNo" value="${esc(q.quoteNo)}"></div>
            <div class="field"><label for="qtLang">Bahasa Surat</label><select id="qtLang" data-qt-top="lang"><option value="id"${q.lang==='id'?' selected':''}>Bahasa Indonesia (ID)</option><option value="en"${q.lang==='en'?' selected':''}>English (EN)</option><option value="ar"${q.lang==='ar'?' selected':''}>العربية (AR · RTL)</option></select></div>
            <div class="field"><label for="qtCurr">Mata Uang Ditampilkan</label><select id="qtCurr" data-qt-top="currency"><option value="both"${q.currency==='both'?' selected':''}>SAR + Estimasi IDR</option><option value="sar"${q.currency==='sar'?' selected':''}>SAR Saja</option><option value="idr"${q.currency==='idr'?' selected':''}>IDR Saja</option></select></div>
            <div class="field"><label for="qtValidDays">Masa Berlaku (hari)</label><input id="qtValidDays" type="number" min="1" max="90" data-qt-top="validDays" value="${esc(q.validDays||7)}"></div>
            <div class="field"><label for="qtCustName">Kepada / Nama Pemesan *</label><input id="qtCustName" data-qt-top="customerName" value="${esc(q.customerName||'')}" placeholder="Mis. H. Ahmad / PT Travel Mitra"></div>
            <div class="field"><label for="qtCustOrg">Instansi / Travel / Grup</label><input id="qtCustOrg" data-qt-top="customerOrg" value="${esc(q.customerOrg||'')}" placeholder="Mis. Rombongan Masjid Al-Ikhlas"></div>
            <div class="field"><label for="qtCustPhone">No. WhatsApp Pemesan</label><input id="qtCustPhone" data-qt-top="customerPhone" value="${esc(q.customerPhone||'')}" placeholder="08xx-xxxx-xxxx"></div>
            <div class="field"><label for="qtPax">Jumlah Jemaah</label><input id="qtPax" type="number" min="1" max="500" data-qt-top="pax" value="${esc(q.pax||1)}"></div>
            <div class="field cms-wide"><label for="qtTripDate">Tanggal / Periode Layanan</label><input id="qtTripDate" data-qt-top="tripDate" value="${esc(q.tripDate||'')}" placeholder="Mis. 12–21 Desember 2026"></div>
          </div>

          <div class="ta-qt-section-head">
            <h4>Rincian Rute &amp; Armada</h4>
            <button type="button" class="btn btn-ghost btn-sm" id="qtAddRow">+ Tambah Rute / Armada</button>
          </div>
          <div class="ta-qt-items">${itemRows}</div>

          <div class="form-grid" style="margin-top:12px">
            <div class="field"><label for="qtDisc">Diskon (SAR)</label><input id="qtDisc" type="number" min="0" inputmode="numeric" data-qt-top="discountSar" value="${esc(q.discountSar||0)}"></div>
            <div class="field"><label for="qtExtra">Biaya Tambahan / Overtime (SAR)</label><input id="qtExtra" type="number" min="0" inputmode="numeric" data-qt-top="extraSar" value="${esc(q.extraSar||0)}"></div>
            <div class="field cms-wide"><label for="qtExtraLbl">Keterangan Biaya Tambahan</label><input id="qtExtraLbl" data-qt-top="extraLabel" value="${esc(q.extraLabel||'Overtime / Ziyadah')}"></div>
            <div class="field cms-wide"><label for="qtInc">Fasilitas Termasuk</label><textarea id="qtInc" rows="2" data-qt-top="inclusions">${esc(q.inclusions||'')}</textarea></div>
            <div class="field cms-wide"><label for="qtTerms">Syarat &amp; Ketentuan</label><textarea id="qtTerms" rows="2" data-qt-top="terms">${esc(q.terms||'')}</textarea></div>
            <div class="field cms-wide"><label for="qtInternal">Catatan Internal PIC Transportasi (RAHASIA — tidak tercetak di PDF &amp; tidak terkirim ke WhatsApp)</label><textarea id="qtInternal" rows="2" data-qt-top="internalNote" placeholder="Mis. Harga modal vendor 2.800 SAR, margin 400 SAR, kontak vendor Abu Fahad.">${esc(q.internalNote||'')}</textarea></div>
          </div>

          <div class="pitch-summary-strip" id="qtSummaryStrip">
            <div><span>Subtotal Rute</span><b>${fmtSAR(tot.subtotalSar)}</b><small>≈ ${fmtRp(tot.subtotalSar*KURS_SAR)}</small></div>
            <div><span>Total Penawaran</span><b>${fmtSAR(tot.grandSar)}</b><small>≈ ${fmtRp(tot.grandIdr)}</small></div>
            <div><span>Estimasi DP (30%)</span><b>${fmtSAR(tot.dpSar)}</b><small>≈ ${fmtRp(tot.dpIdr)}</small></div>
            <div><span>Kurs Acuan</span><b>1 SAR = ${fmtRp(KURS_SAR)}</b><small>Berlaku ${esc(String(q.validDays||7))} hari</small></div>
          </div>

          <div class="pitch-actions">
            <button type="button" class="btn btn-primary btn-sm" id="qtPrintPdf">Cetak / Simpan PDF Surat Penawaran</button>
            <button type="button" class="btn btn-ghost btn-sm" id="qtCopyWa">Salin Teks Penawaran (WA)</button>
            <button type="button" class="btn btn-gold btn-sm" id="qtSendWa">Kirim via WhatsApp</button>
            ${q.orderId?`<button type="button" class="btn btn-ghost btn-sm" id="qtSaveToOrder">Simpan Penawaran ke Koordinasi Order (${esc(q.orderId)})</button>`:''}
          </div>
        </div>
      </div>
    `;
  }

  function resolveQuoteItemLabels(it){
    const rObj=it.routeId==='custom'?null:(ROUTES||[]).find(r=>r.id===it.routeId);
    const vObj=(VEHICLES||[]).find(v=>v.id===it.vehId);
    const routeName=rObj?rObj.name:(it.customRoute||'Rute Transportasi');
    const vehName=vObj?vObj.name:(it.vehId||'Armada');
    const vehPax=vObj?vObj.pax:0;
    const qty=Math.max(1,parseInt(it.qty,10)||1);
    const unitSar=Math.max(0,parseInt(it.unitSar,10)||0);
    return {routeName,vehName,vehPax,qty,unitSar,lineSar:qty*unitSar,note:it.note||''};
  }

  function buildQuoteWaText(){
    const q=ensureQuoteState();
    const L=TR_DOC[q.lang]||TR_DOC.id;
    const tot=computeQuoteTotals(q);
    const contact=getTransportContact();
    const lines=[L.waQtHead];
    lines.push(L.docNo+': '+q.quoteNo);
    lines.push(L.date+': '+fmtDate(new Date().toISOString())+' · '+L.validUntil+': '+fmtDate(plusDaysIso(q.validDays)));
    if(q.customerName)lines.push(L.to+': '+q.customerName+(q.customerOrg?' ('+q.customerOrg+')':''));
    if(q.orderId)lines.push(L.refOrder+': '+q.orderId);
    lines.push(L.pax+': '+q.pax+(q.tripDate?' · '+L.tripDate+': '+q.tripDate:''));
    lines.push('');
    (q.items||[]).forEach((raw,i)=>{
      const it=resolveQuoteItemLabels(raw);
      lines.push((i+1)+'. *'+it.routeName+'*');
      lines.push('   '+it.vehName+(it.vehPax?' ('+it.vehPax+' '+L.seats+')':'')+' × '+it.qty+' '+L.qty+' = '+fmtPriceMode(it.lineSar,q.currency));
      if(it.note)lines.push('   _'+it.note+'_');
    });
    lines.push('');
    if(tot.discountSar>0)lines.push(L.discount+': -'+fmtPriceMode(tot.discountSar,q.currency));
    if(tot.extraSar>0)lines.push((q.extraLabel||L.extra)+': +'+fmtPriceMode(tot.extraSar,q.currency));
    lines.push('*'+L.grandTotal+': '+fmtPriceMode(tot.grandSar,q.currency)+'*');
    lines.push(L.dpLabel+': '+fmtPriceMode(tot.dpSar,q.currency));
    if(q.inclusions){lines.push('');lines.push('*'+L.incTitle+':* '+q.inclusions);}
    if(q.terms){lines.push('*'+L.termsTitle+':* '+q.terms);}
    lines.push('');
    lines.push(L.waFooter);
    if(contact.whatsapp)lines.push(contact.picName+' · WA: '+contact.whatsapp);
    return lines.join('\n');
  }

  function printQuotePdf(){
    const q=ensureQuoteState();
    const L=TR_DOC[q.lang]||TR_DOC.id;
    const tot=computeQuoteTotals(q);
    const contact=getTransportContact();
    const logoUrl=location.origin+'/assets/img/brand-logo.webp';
    const rows=(q.items||[]).map((raw,i)=>{
      const it=resolveQuoteItemLabels(raw);
      return `<tr>
        <td>${i+1}</td>
        <td><b>${esc(it.routeName)}</b>${it.note?`<br><small style="color:#5B7066">${esc(it.note)}</small>`:''}</td>
        <td>${esc(it.vehName)}${it.vehPax?`<br><small>${it.vehPax} ${esc(L.seats)}</small>`:''}</td>
        <td class="num">${it.qty}</td>
        <td class="num">${esc(fmtPriceMode(it.unitSar,q.currency))}</td>
        <td class="num"><b>${esc(fmtPriceMode(it.lineSar,q.currency))}</b></td>
      </tr>`;
    }).join('');
    const body=`
      <div class="letterhead">
        <div class="lh-brand">
          <img src="${esc(logoUrl)}" alt="Ufuq Almanasik">
          <div><h1>${esc(L.company)}</h1><span class="ar">${esc(L.companyAr)}</span></div>
        </div>
        <div class="lh-meta">
          <div><b>${esc(L.docNo)}:</b> ${esc(q.quoteNo)}</div>
          <div><b>${esc(L.date)}:</b> ${esc(fmtDate(new Date().toISOString()))}</div>
          <div><b>${esc(L.validUntil)}:</b> ${esc(fmtDate(plusDaysIso(q.validDays)))}</div>
          ${contact.whatsapp?`<div>WA: ${esc(contact.whatsapp)}</div>`:''}
        </div>
      </div>
      <div class="doc-title"><h2>${esc(L.qtTitle)}</h2><p>${esc(L.qtSub)}</p></div>
      <div class="meta-grid">
        <div><span>${esc(L.to)}</span><b>${esc(q.customerName||'—')}</b></div>
        <div><span>${esc(L.org)}</span><b>${esc(q.customerOrg||'—')}</b></div>
        <div><span>${esc(L.phone)}</span><b>${esc(q.customerPhone||'—')}</b></div>
        <div><span>${esc(L.pax)}</span><b>${esc(String(q.pax||1))} pax</b></div>
        <div><span>${esc(L.tripDate)}</span><b>${esc(q.tripDate||'—')}</b></div>
        <div><span>${esc(L.refOrder)}</span><b>${esc(q.orderId||'—')}</b></div>
      </div>
      <table>
        <thead><tr><th>#</th><th>${esc(L.route)}</th><th>${esc(L.vehicle)}</th><th class="num">${esc(L.qty)}</th><th class="num">${esc(L.unitPrice)}</th><th class="num">${esc(L.subtotal)}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="totals">
        <div class="totals-row"><span>${esc(L.subtotal)}</span><b>${esc(fmtPriceMode(tot.subtotalSar,q.currency))}</b></div>
        ${tot.discountSar>0?`<div class="totals-row"><span>${esc(L.discount)}</span><b>-${esc(fmtPriceMode(tot.discountSar,q.currency))}</b></div>`:''}
        ${tot.extraSar>0?`<div class="totals-row"><span>${esc(q.extraLabel||L.extra)}</span><b>+${esc(fmtPriceMode(tot.extraSar,q.currency))}</b></div>`:''}
        <div class="totals-row grand"><span>${esc(L.grandTotal)}</span><span>${esc(fmtPriceMode(tot.grandSar,q.currency))}</span></div>
        <div class="totals-row dp"><span>${esc(L.dpLabel)}</span><span>${esc(fmtPriceMode(tot.dpSar,q.currency))}</span></div>
      </div>
      ${q.inclusions?`<div class="box"><b>${esc(L.incTitle)}</b><div>${esc(q.inclusions)}</div></div>`:''}
      ${q.terms?`<div class="box"><b>${esc(L.termsTitle)}</b><div>${esc(q.terms)}</div></div>`:''}
      <div class="sign"><div class="sign-box"><div>${esc(L.signTitle)}</div><div class="sign-line"></div><b>${esc(contact.picName)}</b><div style="font-size:11px;color:#5B7066">${esc(L.signRole)}</div></div></div>
    `;
    openPrintWindow(L.qtTitle+' '+q.quoteNo+' — Ufuq Almanasik',body,L.dir);
  }

  function startTransportQuoteForOrder(orderId){
    if(!canAccessTransportAdmin()){toast('Akses Surat Penawaran khusus PIC Transportasi & Super Admin.');return;}
    prefillQuoteFromOrder(orderId);
    atab='transport_quote';
    renderAdmin();
    const ol=$('#orderList');
    if(ol)ol.scrollIntoView({behavior:'smooth',block:'start'});
  }

  /* ===== EVENT LISTENERS (DELEGATED ON #orderList) ===== */
  document.addEventListener('click',async e=>{
    if(!e.target.closest('#orderList'))return;

    const taAdd=e.target.closest('[data-ta-add]');
    if(taAdd&&canAccessTransportAdmin()){
      const kind=taAdd.dataset.taAdd;
      const list=kind==='vehicle'?CMS.vehicles:CMS.routes;
      const draft=kind==='vehicle'
        ?{id:nextTpId('V',list),name:'',pax:4}
        :{id:nextTpId('R',list),name:''};
      tpAdminEdit={kind,mode:'new',index:null,draft};
      renderTransportPricingHub();
      return;
    }
    const taEdit=e.target.closest('[data-ta-edit]');
    if(taEdit&&canAccessTransportAdmin()){
      const kind=taEdit.dataset.taEdit, idx=Number(taEdit.dataset.taI);
      const list=kind==='vehicle'?CMS.vehicles:CMS.routes;
      if(!list[idx])return;
      tpAdminEdit={kind,mode:'edit',index:idx,draft:deepClone(list[idx])};
      renderTransportPricingHub();
      return;
    }
    const taDel=e.target.closest('[data-ta-del]');
    if(taDel&&canAccessTransportAdmin()){
      const kind=taDel.dataset.taDel, idx=Number(taDel.dataset.taI);
      const list=deepClone(kind==='vehicle'?CMS.vehicles:CMS.routes);
      const item=list[idx]; if(!item)return;
      if(!confirm(`Hapus ${kind==='vehicle'?'armada':'rute'} "${item.name}"? Tarif terkait juga akan dihapus.`))return;
      list.splice(idx,1);
      const nextVehicles=kind==='vehicle'?list:deepClone(CMS.vehicles);
      const nextRoutes=kind==='route'?list:deepClone(CMS.routes);
      const nextTp=deepClone(CMS.transportPrices||{});
      Object.keys(nextTp).forEach(k=>{
        if(kind==='vehicle'?k.startsWith(item.id+'-'):k.endsWith('-'+item.id))delete nextTp[k];
      });
      try{
        await saveTransportCatalogToServer(nextVehicles,nextRoutes,nextTp,getTransportMeta());
        tpAdminEdit=null;
        renderTransportPricingHub();
        toast((kind==='vehicle'?'Armada':'Rute')+' dihapus & disinkronkan.');
      }catch(err){toast(err.message||'Gagal menyimpan perubahan.');}
      return;
    }
    if(e.target.closest('[data-ta-cancel]')){tpAdminEdit=null;renderTransportPricingHub();return;}

    if(e.target.closest('#plSelectAll')){plState.selectedRoutes=(CMS.routes||[]).map(r=>r.id);renderTransportPricingHub();return;}
    if(e.target.closest('#plClearAll')){plState.selectedRoutes=[];renderTransportPricingHub();return;}
    if(e.target.closest('#plPrintPdf')){printPriceListPdf();return;}
    if(e.target.closest('#plCopyWa')){
      const txt=buildPriceListText();
      if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast('Teks Price List disalin untuk WhatsApp.')).catch(()=>toast('Gagal menyalin teks.'));
      return;
    }
    if(e.target.closest('#plSendWa')){
      window.open(waShareLink('',buildPriceListText()),'_blank','noopener');
      return;
    }

    if(e.target.closest('#qtAddRow')){
      const q=ensureQuoteState();
      const r0=(ROUTES&&ROUTES[0])?ROUTES[0].id:'custom';
      const v0=(VEHICLES&&VEHICLES[0])?VEHICLES[0].id:'';
      q.items.push({routeId:r0,customRoute:'',vehId:v0,qty:1,unitSar:(r0&&v0&&TP[v0+'-'+r0])||0,note:''});
      renderTransportQuoteHub();
      return;
    }
    const qtDel=e.target.closest('[data-qt-del]');
    if(qtDel){
      const q=ensureQuoteState();
      const idx=Number(qtDel.dataset.qtDel);
      if(q.items.length>1){q.items.splice(idx,1);renderTransportQuoteHub();}
      return;
    }
    if(e.target.closest('#qtPrintPdf')){printQuotePdf();return;}
    if(e.target.closest('#qtCopyWa')){
      const txt=buildQuoteWaText();
      if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast('Teks Surat Penawaran disalin untuk WhatsApp.')).catch(()=>toast('Gagal menyalin teks.'));
      return;
    }
    if(e.target.closest('#qtSendWa')){
      const q=ensureQuoteState();
      window.open(waShareLink(q.customerPhone,buildQuoteWaText()),'_blank','noopener');
      return;
    }
    if(e.target.closest('#qtSaveToOrder')){
      const q=ensureQuoteState();
      const o=(orders||[]).find(x=>x.id===q.orderId);
      if(!o){toast('Pilih order terlebih dahulu.');return;}
      const tot=computeQuoteTotals(q);
      const firstIt=q.items[0]?resolveQuoteItemLabels(q.items[0]):null;
      o.handoffs=o.handoffs&&typeof o.handoffs==='object'?o.handoffs:{};
      const prev=o.handoffs.transport||{};
      o.handoffs.transport=Object.assign({},prev,{
        status:prev.status==='terkunci'?'terkunci':'tersedia',
        vehicleId:(q.items[0]&&q.items[0].vehId)||prev.vehicleId||'',
        vehicleName:(firstIt&&firstIt.vehName)||prev.vehicleName||'',
        vendorSar:tot.grandSar,
        quoteNo:q.quoteNo,
        quoteTotalSar:tot.grandSar,
        quoteSavedAt:nowISO(),
        updatedAt:nowISO(),
        updatedBy:authUser()?authUser().name:'PIC Transportasi'
      });
      const summary='[Surat Penawaran '+q.quoteNo+'] Total '+fmtSAR(tot.grandSar)+' (≈ '+fmtRp(tot.grandIdr)+') untuk '+q.pax+' pax · '+(q.items.length)+' item rute/armada.';
      addOrderEvent(o,'coord',summary,(authUser()?authUser().name:'PIC Transportasi')+' (PIC Transportasi)');
      o.events[o.events.length-1].visible=false;
      await saveOrders();
      toast('Surat Penawaran '+q.quoteNo+' disimpan ke koordinasi order '+o.id+'.');
      return;
    }
  });

  document.addEventListener('submit',async e=>{
    if(e.target.id==='taItemForm'){
      e.preventDefault();
      if(!tpAdminEdit||!canAccessTransportAdmin())return;
      const fd=new FormData(e.target);
      const kind=tpAdminEdit.kind, veh=kind==='vehicle';
      const nextVehicles=deepClone(CMS.vehicles||[]), nextRoutes=deepClone(CMS.routes||[]);
      const list=veh?nextVehicles:nextRoutes;
      const id=String(fd.get('tpId')||'').trim().toUpperCase();
      const name=String(fd.get('name')||'').trim();
      if(!id||!/^[A-Z0-9-]+$/.test(id)){toast('ID hanya boleh huruf, angka, dan tanda hubung.');return;}
      if(!name){toast('Nama wajib diisi.');return;}
      if(list.some((x,i)=>x.id===id&&i!==tpAdminEdit.index)){toast('ID sudah dipakai.');return;}
      const next=Object.assign({},tpAdminEdit.draft,{id,name,_custom:true});
      if(veh){
        const pax=parseInt(fd.get('pax'),10);
        if(!Number.isFinite(pax)||pax<1||pax>100){toast('Kapasitas harus 1–100 kursi.');return;}
        next.pax=pax;
      }
      if(tpAdminEdit.mode==='new')list.push(next);
      else list[tpAdminEdit.index]=next;
      try{
        await saveTransportCatalogToServer(nextVehicles,nextRoutes,deepClone(CMS.transportPrices||{}),getTransportMeta());
        tpAdminEdit=null;
        renderTransportPricingHub();
        toast((veh?'Armada':'Rute')+' disimpan & disinkronkan ke website.');
      }catch(err){toast(err.message||'Gagal menyimpan perubahan.');}
      return;
    }
    if(e.target.id==='taPricingForm'){
      e.preventDefault();
      if(!canAccessTransportAdmin())return;
      const fd=new FormData(e.target);
      const nextTp={};
      e.target.querySelectorAll('[data-ta-route][data-ta-veh]').forEach(inp=>{
        const n=parseInt(String(inp.value||'').replace(/[^\d]/g,''),10);
        if(n>0)nextTp[inp.dataset.taVeh+'-'+inp.dataset.taRoute]=n;
      });
      const nextMeta={
        seasonLabel:String(fd.get('seasonLabel')||'').trim()||getTransportMeta().seasonLabel,
        validUntil:String(fd.get('validUntil')||'').trim(),
        picName:String(fd.get('picName')||'').trim()||'PIC Transportasi Tanah Suci',
        picWhatsapp:String(fd.get('picWhatsapp')||'').trim(),
        inclusions:String(fd.get('inclusions')||'').trim(),
        terms:String(fd.get('terms')||'').trim()
      };
      const btn=$('#taSaveBtn');
      if(btn){btn.disabled=true;btn.textContent='Menyimpan…';}
      try{
        await saveTransportCatalogToServer(deepClone(CMS.vehicles||[]),deepClone(CMS.routes||[]),nextTp,nextMeta);
        renderTransportPricingHub();
        toast('Tarif & info transportasi berhasil disimpan ke live website.');
      }catch(err){
        toast(err.message||'Gagal menyimpan tarif transportasi.');
        if(btn){btn.disabled=false;btn.textContent='Simpan & Terapkan Harga';}
      }
      return;
    }
  });

  document.addEventListener('input',e=>{
    if(!e.target.closest('#orderList'))return;
    if(e.target.matches('[data-ta-route][data-ta-veh]')){
      const n=parseInt(String(e.target.value||'').replace(/[^\d]/g,''),10)||0;
      const hint=e.target.parentElement&&e.target.parentElement.querySelector('.ta-idr-hint');
      if(hint)hint.textContent=n>0?('≈ '+fmtRp(n*KURS_SAR)):'—';
      return;
    }
    if(e.target.id==='plRecipient'){plState.recipient=e.target.value;return;}
    const qtTop=e.target.getAttribute('data-qt-top');
    if(qtTop){
      const q=ensureQuoteState();
      q[qtTop]=['pax','validDays','discountSar','extraSar'].includes(qtTop)?Math.max(0,parseInt(e.target.value,10)||0):e.target.value;
      updateQuoteSummaryStrip();
      return;
    }
    const qtField=e.target.getAttribute('data-qt-field');
    if(qtField){
      const q=ensureQuoteState();
      const idx=Number(e.target.getAttribute('data-qt-idx'));
      const it=q.items[idx]; if(!it)return;
      it[qtField]=['qty','unitSar'].includes(qtField)?Math.max(0,parseInt(e.target.value,10)||0):e.target.value;
      const row=e.target.closest('[data-qt-row]');
      if(row){
        const lineSar=Math.max(1,parseInt(it.qty,10)||1)*Math.max(0,parseInt(it.unitSar,10)||0);
        const foot=row.querySelector('.ta-qt-item-foot span');
        if(foot)foot.innerHTML='Subtotal: <b>'+fmtSAR(lineSar)+'</b> <small>(≈ '+fmtRp(lineSar*KURS_SAR)+')</small>';
      }
      updateQuoteSummaryStrip();
    }
  });

  document.addEventListener('change',e=>{
    if(!e.target.closest('#orderList'))return;
    if(e.target.id==='plLang'){plState.lang=e.target.value;renderTransportPricingHub();return;}
    if(e.target.id==='plCurr'){plState.currency=e.target.value;renderTransportPricingHub();return;}
    if(e.target.matches('[data-pl-route]')){
      const rid=e.target.getAttribute('data-pl-route');
      const set=new Set(plState.selectedRoutes||[]);
      if(e.target.checked)set.add(rid);else set.delete(rid);
      plState.selectedRoutes=[...set];
      renderTransportPricingHub();
      return;
    }
    if(e.target.id==='qtOrderPick'){
      prefillQuoteFromOrder(e.target.value);
      renderTransportQuoteHub();
      return;
    }
    const qtField=e.target.getAttribute('data-qt-field');
    if(qtField&&(qtField==='routeId'||qtField==='vehId')){
      const q=ensureQuoteState();
      const idx=Number(e.target.getAttribute('data-qt-idx'));
      const it=q.items[idx]; if(!it)return;
      it[qtField]=e.target.value;
      if(it.routeId!=='custom'&&it.vehId){
        const catSar=TP[it.vehId+'-'+it.routeId];
        if(catSar)it.unitSar=catSar;
      }
      renderTransportQuoteHub();
    }
  });

  function updateQuoteSummaryStrip(){
    const strip=$('#qtSummaryStrip');
    if(!strip)return;
    const q=ensureQuoteState();
    const tot=computeQuoteTotals(q);
    strip.innerHTML=`
      <div><span>Subtotal Rute</span><b>${fmtSAR(tot.subtotalSar)}</b><small>≈ ${fmtRp(tot.subtotalSar*KURS_SAR)}</small></div>
      <div><span>Total Penawaran</span><b>${fmtSAR(tot.grandSar)}</b><small>≈ ${fmtRp(tot.grandIdr)}</small></div>
      <div><span>Estimasi DP (30%)</span><b>${fmtSAR(tot.dpSar)}</b><small>≈ ${fmtRp(tot.dpIdr)}</small></div>
      <div><span>Kurs Acuan</span><b>1 SAR = ${fmtRp(KURS_SAR)}</b><small>Berlaku ${esc(String(q.validDays||7))} hari</small></div>
    `;
  }

  window.renderTransportPricingHub=renderTransportPricingHub;
  window.renderTransportQuoteHub=renderTransportQuoteHub;
  window.startTransportQuoteForOrder=startTransportQuoteForOrder;
})();
