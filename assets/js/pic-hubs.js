/* ================= HUB OPERASIONAL KHUSUS PER BIDANG PIC (NON-TUMPANG TINDIH) =================
   Melengkapi seluruh 9 bidang PIC agar setiap bidang memiliki ruang kerja khusus sesuai tanggung jawabnya:
   - hotel            -> Hotel & Rooming (tarif hotel Makkah/Madinah, allotment, voucher/rooming list PDF)
   - visa             -> Visa & Dokumen (checklist berkas paspor/Nusuk/Muassasah, status visa, PDF tanda terima)
   - package          -> Paket & Kuota (jadwal keberangkatan, kuota, ringkasan kesiapan lintas PIC, PDF penawaran paket)
   - tour             -> City Tour & Ziarah (katalog & tarif city tour, koordinasi muthawwif/jadwal, PDF daftar tour)
   - finance          -> Kasir & Rekap Invoice (KPI tagihan/piutang, filter status bayar, pengingat WA, PDF rekap)
   - customer_service -> Handling & Layanan (bandara, lansia/kursi roda, manasik, lembar handling PDF)
   - content          -> Katalog Konten & Promo (promo aktif, artikel, FAQ, PDF katalog promo)
   (transport & investment sudah memiliki hub khusus masing-masing di transport-admin.js & invest-auth.js)
*/
(function(){
  let finFilter='all';

  function waUrl(phone, text){
    const clean=String(phone||'').replace(/\D/g,'');
    const waNum=clean.startsWith('0')?('62'+clean.slice(1)):clean;
    return ['https:','','wa.me',waNum].join('/')+'?text='+encodeURIComponent(text||'');
  }
  function canDiv(divId){
    const u=authUser();
    return !!u&&(u.role==='super_admin'||u.division===divId);
  }
  function siteMeta(){
    const s=(typeof CMS!=='undefined'&&CMS&&CMS.site)?CMS.site:(typeof SITE_DEFAULT!=='undefined'?SITE_DEFAULT:{});
    return {whatsapp:s.whatsapp||'+966 55 939 9538', email:s.email||'ufuqelmanasik@gmail.com'};
  }
  function pdfHeader(metaLines){
    const logoUrl=location.origin+'/assets/img/logo-lockup.png';
    return `<div class="hero-band"><div class="hero-band-in">
      <div class="lh-brand"><img class="lh-lockup" src="${esc(logoUrl)}" alt="Ufuq Almanasik"></div>
      <div class="lh-meta">${metaLines.join('')}</div>
    </div></div>`;
  }
  function ordersForDiv(divId){
    return (orders||[]).filter(o=>o.division===divId||(typeof orderLinkedDivisions==='function'&&orderLinkedDivisions(o).includes(divId)));
  }

  /* ==================== 1. PIC HOTEL & AKOMODASI ==================== */
  const HOTEL_STATES={
    menunggu_cek:'Menunggu Cek Supplier',
    allotment_ok:'Allotment Tersedia',
    terkonfirmasi:'Voucher & Kamar Terkonfirmasi',
    time_limit:'Time Limit Mendesak'
  };

  function renderHotelHub(){
    const wrap=$('#orderList'); if(!wrap)return;
    if(!canDiv('hotel')){wrap.innerHTML='<div class="empty">Ruang kerja ini khusus PIC Hotel &amp; Akomodasi serta Super Admin.</div>';return;}
    const list=CMS.hotels||[];
    const rel=ordersForDiv('hotel');
    const rows=list.map((h,i)=>`<tr data-hh-row="${i}">
      <td><select data-hh-f="city"><option value="makkah"${h.city==='makkah'?' selected':''}>Makkah</option><option value="madinah"${h.city==='madinah'?' selected':''}>Madinah</option></select></td>
      <td><input data-hh-f="name" value="${esc(h.name||'')}" placeholder="Nama hotel"><small><input data-hh-f="distance" value="${esc(h.distance||'')}" placeholder="Jarak ke Haram/Nabawi" style="margin-top:4px;font-size:11px"></small></td>
      <td><input type="number" min="1" max="5" data-hh-f="star" value="${h.star||4}" style="width:52px"></td>
      <td><input type="number" min="0" step="50000" inputmode="numeric" data-hh-f="double" value="${h.double||0}"></td>
      <td><input type="number" min="0" step="50000" inputmode="numeric" data-hh-f="triple" value="${h.triple||0}"></td>
      <td><input type="number" min="0" step="50000" inputmode="numeric" data-hh-f="quad" value="${h.quad||0}"></td>
    </tr>`).join('');

    const orderRows=rel.map(o=>{
      const hh=(o.handoffs&&o.handoffs.hotel)||{};
      return `<div class="ta-qt-item" data-ho-card="${esc(o.id)}">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <div><b>${esc(o.id)}</b> · ${esc(o.name)} (${o.pax} pax) · <span class="badge">${esc(divisionLabel(o.division))}</span><br><small style="color:var(--muted)">Target: ${esc(o.date||'—')} · ${esc(o.service||'—')}</small></div>
          <span class="pic-sop-badge">${esc(HOTEL_STATES[hh.status]||'Menunggu Cek Supplier')}</span>
        </div>
        <div class="form-grid">
          <div class="field"><label>Status Allotment</label><select data-ho-f="status">${Object.entries(HOTEL_STATES).map(([k,l])=>`<option value="${k}"${hh.status===k?' selected':''}>${esc(l)}</option>`).join('')}</select></div>
          <div class="field"><label>Hotel Makkah &amp; Madinah</label><input data-ho-f="hotels" value="${esc(hh.hotels||(o.transportBrief&&o.transportBrief.hotels)||'')}" placeholder="Mis. Grand Zamzam / Al Eiman Taibah"></div>
          <div class="field"><label>Kode Voucher / Supplier</label><input data-ho-f="voucher" value="${esc(hh.voucher||'')}" placeholder="Mis. VCH-MKH-9021"></div>
          <div class="field"><label>Time Limit Pembayaran</label><input type="date" data-ho-f="timeLimit" value="${esc(hh.timeLimit||'')}"></div>
          <div class="field cms-wide"><label>Catatan Rooming List (Double/Triple/Quad, Mahram, Lansia)</label><input data-ho-f="rooming" value="${esc(hh.rooming||'')}" placeholder="Mis. 2 Double (pasangan), 1 Triple (keluarga dekat lift)"></div>
        </div>
        <div class="pitch-actions">
          <button type="button" class="btn btn-primary btn-sm" data-ho-save="${esc(o.id)}">Simpan Allotment &amp; Rooming</button>
          <button type="button" class="btn btn-gold btn-sm" data-ho-pdf="${esc(o.id)}">Cetak PDF Voucher / Rooming</button>
          <button type="button" class="btn btn-ghost btn-sm" data-doc-asg-open="${esc(o.id)}">Surat Tugas Petugas Check-in</button>
        </div>
      </div>`;
    }).join('');

    wrap.innerHTML=`<div class="ta-hub">
      <div class="ta-card">
        <div class="ta-head">
          <div><span class="invest-eyebrow">PIC Hotel &amp; Akomodasi · Sinkron Kalkulator Live</span><h3>Katalog Tarif Hotel Makkah &amp; Madinah</h3><p>Perbarui tarif kamar per malam (IDR) yang langsung dipakai oleh Kalkulator Biaya Umroh, lalu cetak Daftar Tarif Hotel resmi bertema hijau emerald–emas.</p></div>
          <div class="ta-head-actions">
            <button type="button" class="btn btn-primary btn-sm" id="hhSaveCatalog">Simpan Tarif Hotel</button>
            <button type="button" class="btn btn-gold btn-sm" id="hhPrintPdf">PDF Daftar Hotel</button>
          </div>
        </div>
        <div class="table-wrap"><table class="ta-matrix" id="hhTable">
          <thead><tr><th>Kota</th><th>Nama Hotel &amp; Jarak</th><th>Bintang</th><th>Double (Rp/mlm)</th><th>Triple (Rp/mlm)</th><th>Quad (Rp/mlm)</th></tr></thead>
          <tbody>${rows||'<tr><td colspan="6">Belum ada data hotel.</td></tr>'}</tbody>
        </table></div>
      </div>
      <div class="ta-card">
        <div class="ta-head"><div><span class="invest-eyebrow">Alokasi Kamar &amp; Voucher · Tidak Tumpang Tindih</span><h3>Order Butuh Allotment &amp; Rooming List (${rel.length})</h3><p>Mencakup order langsung Hotel serta order lintas PIC dari Paket &amp; Kalkulator. Status allotment otomatis terlihat oleh PIC Paket, Finance, dan Super Admin.</p></div></div>
        <div class="ta-qt-items">${orderRows||'<div class="empty">Belum ada order yang membutuhkan alokasi hotel.</div>'}</div>
      </div>
    </div>`;
  }

  function printHotelCatalogPdf(){
    const list=CMS.hotels||[];
    const c=siteMeta();
    const body=`${pdfHeader([`<div><b>Tanggal:</b> ${esc(fmtDate(nowISO()))}</div>`,`<div>WA: ${esc(c.whatsapp)}</div>`,`<div>${esc(c.email)}</div>`])}
      <div class="title-ribbon"><div><h2>DAFTAR TARIF HOTEL MAKKAH &amp; MADINAH</h2><p>Tarif estimasi kamar per malam (termasuk sarapan) — Ufuq Almanasik</p></div><span class="doc-badge">PIC Hotel &amp; Akomodasi</span></div>
      <div class="doc-body">
        <div class="tbl-wrap"><table>
          <thead><tr><th style="width:12%">Kota</th><th style="width:30%">Nama Hotel &amp; Jarak</th><th style="width:8%;text-align:center">★</th><th class="num" style="width:16%">Double</th><th class="num" style="width:17%">Triple</th><th class="num" style="width:17%">Quad</th></tr></thead>
          <tbody>${list.map(h=>`<tr><td><b>${h.city==='madinah'?'Madinah':'Makkah'}</b></td><td><b>${esc(h.name)}</b><br><small style="color:#587366">${esc(h.distance||'')} ${h.note?'· '+esc(h.note):''}</small></td><td style="text-align:center">${h.star||4}★</td><td class="num">${esc(fmtRp(h.double||0))}</td><td class="num">${esc(fmtRp(h.triple||0))}</td><td class="num">${esc(fmtRp(h.quad||0))}</td></tr>`).join('')}</tbody>
        </table></div>
        <div class="box gold"><b>Catatan Allotment &amp; Musim Ramai</b><div>Tarif kamar per malam bersifat estimasi dan mengikat setelah konfirmasi allotment supplier &amp; penerbitan voucher resmi oleh PIC Hotel Ufuq Almanasik.</div></div>
      </div>`;
    if(typeof window.ufuqOpenPdfDoc==='function')window.ufuqOpenPdfDoc({title:'Daftar Tarif Hotel — Ufuq Almanasik',bodyHtml:body,landscape:false});
  }

  function printHotelVoucherPdf(o){
    const hh=(o.handoffs&&o.handoffs.hotel)||{};
    const c=siteMeta();
    const body=`${pdfHeader([`<div><b>Ref. Order:</b> ${esc(o.id)}</div>`,`<div><b>Kode Voucher:</b> ${esc(hh.voucher||'MENUNGGU')}</div>`,`<div>WA: ${esc(c.whatsapp)}</div>`])}
      <div class="title-ribbon"><div><h2>KONFIRMASI HOTEL &amp; ROOMING LIST</h2><p>Dokumen acuan check-in hotel Makkah / Madinah — Ufuq Almanasik</p></div><span class="doc-badge">${esc(HOTEL_STATES[hh.status]||'Allotment')}</span></div>
      <div class="doc-body">
        <div class="meta-grid">
          <div><span>Nama Pemesan / Ketua Grup</span><b>${esc(o.name||'—')} (${esc(String(o.pax||1))} pax)</b></div>
          <div><span>WhatsApp Jemaah</span><b>${esc(o.phone||'—')}</b></div>
          <div><span>Hotel Makkah &amp; Madinah</span><b>${esc(hh.hotels||(o.transportBrief&&o.transportBrief.hotels)||'Sesuai konfirmasi')}</b></div>
          <div><span>Jadwal / Target</span><b>${esc(o.date||'—')}</b></div>
          <div><span>Kode Voucher / Supplier</span><b>${esc(hh.voucher||'—')}</b></div>
          <div><span>Time Limit</span><b>${hh.timeLimit?esc(fmtDate(hh.timeLimit)):'—'}</b></div>
        </div>
        <div class="box"><b>Susunan Kamar (Rooming List)</b><div>${esc(hh.rooming||'Belum diisi — silakan lengkapi di portal PIC Hotel.')}</div></div>
        <div class="box gold" style="margin-top:10px"><b>Catatan Jemaah</b><div>${esc(o.note||'Tidak ada catatan khusus.')}</div></div>
      </div>`;
    if(typeof window.ufuqOpenPdfDoc==='function')window.ufuqOpenPdfDoc({title:'Rooming & Voucher Hotel '+o.id,bodyHtml:body,landscape:false});
  }

  /* ==================== 2. PIC VISA & DOKUMEN ==================== */
  const VISA_STATES={
    menunggu_berkas:'Menunggu Berkas Jemaah',
    verifikasi:'Verifikasi Paspor & Dokumen',
    proses_nusuk:'Diajukan ke Nusuk / Muassasah',
    terbit:'Visa Terbit & Siap Serah',
    kendala:'Perlu Perbaikan Berkas'
  };

  let visaTypeFilter='all';
  function visaTypeOf(o){
    const vh=(o&&o.handoffs&&o.handoffs.visa)||{};
    const vi=(o&&o.visaInfo)||{};
    if(vh.visaType==='grup'||vh.visaType==='privat')return vh.visaType;
    if(vi.visaType==='grup'||vi.visaType==='privat')return vi.visaType;
    return (o&&o.kind==='grup')||(o&&Number(o.pax||0)>=10)?'grup':'privat';
  }

  function renderVisaHub(){
    const wrap=$('#orderList'); if(!wrap)return;
    if(!canDiv('visa')){wrap.innerHTML='<div class="empty">Ruang kerja ini khusus PIC Visa &amp; Dokumen serta Super Admin.</div>';return;}
    const allRel=ordersForDiv('visa');
    const grupCnt=allRel.filter(o=>visaTypeOf(o)==='grup').length;
    const privCnt=allRel.filter(o=>visaTypeOf(o)==='privat').length;
    const rel=visaTypeFilter==='all'?allRel:allRel.filter(o=>visaTypeOf(o)===visaTypeFilter);
    const cards=rel.map(o=>{
      const vh=(o.handoffs&&o.handoffs.visa)||{};
      const vi=o.visaInfo||{};
      const chk=vh.checks||{};
      const vType=visaTypeOf(o);
      const hasPi=!!vh.paketInfo;
      const depVal=vh.depFlight||vi.depFlight||'';
      const retVal=vh.retFlight||vi.retFlight||'';
      const hMdVal=vh.hotelMadinah||vi.hotelMadinah||'';
      const hMkVal=vh.hotelMakkah||vi.hotelMakkah||'';
      return `<div class="ta-qt-item" data-vh-card="${esc(o.id)}">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <div><b>${esc(o.id)}</b> · ${esc(o.name)} (${o.pax} pax) · <span class="vh-type-badge ${vType}">${vType==='grup'?'PENGAJUAN GRUP':'PENGAJUAN PRIVAT'}</span> <span class="badge">${esc(divisionLabel(o.division))}</span>${hasPi?' <span class="badge teal">Paket Info Siap</span>':' <span class="badge red">Paket Info Wajib</span>'}<br><small style="color:var(--muted)">Target: ${esc(o.date||'—')} · WA: ${esc(o.phone||'—')}</small></div>
          <span class="pic-sop-badge">${esc(VISA_STATES[vh.status]||'Menunggu Berkas Jemaah')}</span>
        </div>
        <div class="form-grid">
          <div class="field"><label>Jenis Pengajuan Visa</label><select data-vh-f="visaType"><option value="grup"${vType==='grup'?' selected':''}>Pengajuan Grup / Rombongan</option><option value="privat"${vType==='privat'?' selected':''}>Pengajuan Privat / Individu</option></select></div>
          <div class="field"><label>Status Progres Visa</label><select data-vh-f="status">${Object.entries(VISA_STATES).map(([k,l])=>`<option value="${k}"${vh.status===k?' selected':''}>${esc(l)}</option>`).join('')}</select></div>
          <div class="field"><label>No. Referensi / Provider / MOFA</label><input data-vh-f="mofa" value="${esc(vh.mofa||'')}" placeholder="Mis. MOFA-2026-88412"></div>
          <div class="field"><label>Tiket Keberangkatan (Wajib)</label><input data-vh-f="depFlight" value="${esc(depVal)}" placeholder="Mis. CGK–JED · SAUDIA SV 275 · 28-Des-26"></div>
          <div class="field"><label>Tiket Kepulangan (Wajib)</label><input data-vh-f="retFlight" value="${esc(retVal)}" placeholder="Mis. JED–CGK · SAUDIA SV 826 · 06-Jan-27"></div>
          <div class="field"><label>Hotel Madinah sesuai Program (Wajib)</label><input data-vh-f="hotelMadinah" value="${esc(hMdVal)}" placeholder="Nama hotel Madinah &amp; tgl IN–OUT"></div>
          <div class="field"><label>Hotel Makkah sesuai Program (Wajib)</label><input data-vh-f="hotelMakkah" value="${esc(hMkVal)}" placeholder="Nama hotel Makkah &amp; tgl IN–OUT"></div>
          <div class="field"><label>Catatan Verifikasi Berkas</label><input data-vh-f="note" value="${esc(vh.note||'')}" placeholder="Mis. Paspor berlaku s.d. 2029, tiket &amp; hotel sesuai program."></div>
        </div>
        <div class="ta-route-checks" style="margin:8px 0">
          <label><input type="checkbox" data-vh-chk="paspor"${chk.paspor?' checked':''}><span>Paspor ≥ 7 bulan</span></label>
          <label><input type="checkbox" data-vh-chk="foto"${chk.foto?' checked':''}><span>Foto 4×6 latar putih</span></label>
          <label><input type="checkbox" data-vh-chk="ktpkk"${chk.ktpkk?' checked':''}><span>KTP / KK / Mahram</span></label>
          <label><input type="checkbox" data-vh-chk="tiket"${chk.tiket?' checked':''}><span>Tiket PP (Berangkat &amp; Pulang)</span></label>
          <label><input type="checkbox" data-vh-chk="hotel"${chk.hotel?' checked':''}><span>Hotel Makkah &amp; Madinah</span></label>
          <label><input type="checkbox" data-vh-chk="paketInfo"${chk.paketInfo||hasPi?' checked':''}><span>Paket Info Bright Umrah (Wajib)</span></label>
          <label><input type="checkbox" data-vh-chk="vaksin"${chk.vaksin?' checked':''}><span>Vaksin / Syarat Kesehatan</span></label>
          <label><input type="checkbox" data-vh-chk="terbit"${chk.terbit?' checked':''}><span>Salinan Visa Terbit</span></label>
        </div>
        <div class="pitch-actions">
          <button type="button" class="btn btn-primary btn-sm" data-vh-save="${esc(o.id)}">Simpan Progres Visa</button>
          <button type="button" class="btn btn-gold btn-sm" data-vh-pi-form="${esc(o.id)}">Isi Form Paket Info (Bright Umrah)</button>
          <button type="button" class="btn btn-ghost btn-sm" data-vh-pi-pdf="${esc(o.id)}">PDF Paket Info</button>
          <button type="button" class="btn btn-ghost btn-sm" data-vh-pdf="${esc(o.id)}">PDF Checklist Visa</button>
          <button type="button" class="btn btn-ghost btn-sm" data-vh-wa="${esc(o.id)}">Kirim Checklist WA</button>
          <button type="button" class="btn btn-ghost btn-sm" data-doc-asg-open="${esc(o.id)}">Surat Tugas</button>
        </div>
      </div>`;
    }).join('');
    wrap.innerHTML=`<div class="ta-hub"><div class="ta-card">
      <div class="ta-head">
        <div><span class="invest-eyebrow">PIC Visa &amp; Dokumen · Grup &amp; Privat · Paket Info Bright Umrah</span><h3>Verifikasi Berkas, Tiket PP, Hotel &amp; Paket Info (${allRel.length})</h3><p>Bedakan pengajuan <b>Grup</b> dan <b>Privat</b>, verifikasi tiket keberangkatan/kepulangan serta hotel Makkah &amp; Madinah sesuai program, lalu terbitkan <b>PDF Paket Info (Bright Umrah Company)</b> secara otomatis.</p></div>
        <div class="ta-head-actions">
          <button type="button" class="btn btn-gold btn-sm" id="vhNewPaketInfo">+ Form Paket Info Mandiri (Bright Umrah)</button>
        </div>
      </div>
      <div class="ta-head-actions" style="margin-bottom:12px">
        <button type="button" class="btn ${visaTypeFilter==='all'?'btn-primary':'btn-ghost'} btn-sm" data-vh-filter="all">Semua (${allRel.length})</button>
        <button type="button" class="btn ${visaTypeFilter==='grup'?'btn-primary':'btn-ghost'} btn-sm" data-vh-filter="grup">Pengajuan Grup (${grupCnt})</button>
        <button type="button" class="btn ${visaTypeFilter==='privat'?'btn-primary':'btn-ghost'} btn-sm" data-vh-filter="privat">Pengajuan Privat (${privCnt})</button>
      </div>
      <div class="ta-qt-items">${cards||'<div class="empty">Belum ada order pada kategori pengajuan visa ini.</div>'}</div>
    </div></div>`;
  }

  function printVisaChecklistPdf(o){
    const vh=(o.handoffs&&o.handoffs.visa)||{};
    const vi=o.visaInfo||{};
    const chk=vh.checks||{};
    const vType=visaTypeOf(o);
    const c=siteMeta();
    const mark=v=>v?'✓ Lengkap':'○ Belum';
    const body=`${pdfHeader([`<div><b>Ref. Order:</b> ${esc(o.id)}</div>`,`<div><b>Jenis:</b> ${vType==='grup'?'Pengajuan Grup':'Pengajuan Privat'}</div>`,`<div>WA: ${esc(c.whatsapp)}</div>`])}
      <div class="title-ribbon"><div><h2>CHECKLIST &amp; TANDA TERIMA BERKAS VISA</h2><p>Verifikasi kelengkapan dokumen perjalanan — PIC Visa Ufuq Almanasik</p></div><span class="doc-badge">${esc(VISA_STATES[vh.status]||'Verifikasi')}</span></div>
      <div class="doc-body">
        <div class="meta-grid">
          <div><span>Nama Pemesan / Jemaah</span><b>${esc(o.name||'—')} (${esc(String(o.pax||1))} pax · ${vType==='grup'?'GRUP':'PRIVAT'})</b></div>
          <div><span>Ref. MOFA / Provider</span><b>${esc(vh.mofa||'—')}</b></div>
          <div><span>Tiket Berangkat &amp; Pulang</span><b>${esc(vh.depFlight||vi.depFlight||'—')} / ${esc(vh.retFlight||vi.retFlight||'—')}</b></div>
          <div><span>Hotel Madinah &amp; Makkah</span><b>${esc(vh.hotelMadinah||vi.hotelMadinah||'—')} / ${esc(vh.hotelMakkah||vi.hotelMakkah||'—')}</b></div>
        </div>
        <div class="tbl-wrap"><table>
          <thead><tr><th style="width:65%">Dokumen / Tahap Wajib</th><th style="width:35%">Status Verifikasi</th></tr></thead>
          <tbody>
            <tr><td>Paspor asli (masa berlaku minimal 7 bulan)</td><td><b>${mark(chk.paspor)}</b></td></tr>
            <tr><td>Pas foto berwarna 4×6 latar putih</td><td><b>${mark(chk.foto)}</b></td></tr>
            <tr><td>KTP, Kartu Keluarga, &amp; Dokumen Mahram</td><td><b>${mark(chk.ktpkk)}</b></td></tr>
            <tr><td>Tiket Keberangkatan &amp; Kepulangan (PP)</td><td><b>${mark(chk.tiket)}</b></td></tr>
            <tr><td>Konfirmasi Hotel Madinah &amp; Makkah sesuai Program</td><td><b>${mark(chk.hotel)}</b></td></tr>
            <tr><td>Lampiran Paket Info Resmi (Bright Umrah Company)</td><td><b>${mark(chk.paketInfo||!!vh.paketInfo)}</b></td></tr>
            <tr><td>Sertifikat Vaksin / Keterangan Kesehatan</td><td><b>${mark(chk.vaksin)}</b></td></tr>
            <tr><td>Penerbitan Salinan Visa Resmi</td><td><b>${mark(chk.terbit)}</b></td></tr>
          </tbody>
        </table></div>
        <div class="box"><b>Catatan PIC Visa &amp; Dokumen</b><div>${esc(vh.note||'Mohon melengkapi berkas yang bertanda belum agar pengajuan visa dapat segera diproses.')}</div></div>
      </div>`;
    if(typeof window.ufuqOpenPdfDoc==='function')window.ufuqOpenPdfDoc({title:'Checklist Visa '+o.id,bodyHtml:body,landscape:false});
  }

  /* ==================== 3. PIC PAKET & HARGA ==================== */
  function renderPackageHub(){
    const wrap=$('#orderList'); if(!wrap)return;
    if(!canDiv('package')){wrap.innerHTML='<div class="empty">Ruang kerja ini khusus PIC Paket &amp; Harga serta Super Admin.</div>';return;}
    const sched=CMS.schedule||[];
    const pkgOrders=(orders||[]).filter(o=>o.division==='package'||o.source==='kalkulator'||o.source==='paket');
    const schedRows=sched.map((s,i)=>`<tr data-pk-row="${i}">
      <td><input data-pk-f="pkg" value="${esc(s.pkg||'')}"></td>
      <td><input data-pk-f="date" value="${esc(s.date||'')}" style="width:110px"></td>
      <td><input data-pk-f="quota" value="${esc(s.quota||'')}" style="width:86px"></td>
      <td><input type="number" min="0" step="100000" data-pk-f="quad" value="${s.quad||0}"></td>
      <td><input type="number" min="0" step="100000" data-pk-f="triple" value="${s.triple||0}"></td>
      <td><input type="number" min="0" step="100000" data-pk-f="double" value="${s.double||0}"></td>
      <td><select data-pk-f="seat"><option value="Tersedia"${s.seat==='Tersedia'?' selected':''}>Tersedia</option><option value="Terbatas"${s.seat==='Terbatas'?' selected':''}>Terbatas</option><option value="Penuh"${s.seat==='Penuh'?' selected':''}>Penuh</option></select></td>
    </tr>`).join('');

    const orchRows=pkgOrders.map(o=>{
      const h=o.handoffs||{};
      const tSt=h.transport?(transportHandoffLabel(h.transport.status)+(h.transport.vendorSar?' · '+fmtSAR(h.transport.vendorSar):'')):'Belum dicek PIC Transport';
      const hoSt=h.hotel?(HOTEL_STATES[h.hotel.status]||'Dicek'):'Belum dicek PIC Hotel';
      const vSt=h.visa?(VISA_STATES[h.visa.status]||'Dicek'):'Belum dicek PIC Visa';
      return `<div class="ta-qt-item">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <div><b>${esc(o.id)}</b> · ${esc(o.name)} (${o.pax} pax · ${esc(o.date||'—')})<br><small style="color:var(--muted)">${esc(o.service)} ${o.pkg&&o.pkg!=='—'?'· '+esc(o.pkg):''}</small></div>
          <span class="status ${o.status}">${esc(statusLabel(o.status))}</span>
        </div>
        <div class="xpic-pills" style="margin:6px 0">
          <span class="xpic-pill linked">Transport: ${esc(tSt)}</span>
          <span class="xpic-pill linked">Hotel: ${esc(hoSt)}</span>
          <span class="xpic-pill linked">Visa: ${esc(vSt)}</span>
        </div>
        <div class="pitch-actions">
          <button type="button" class="btn btn-gold btn-sm" data-doc-rev-open="${esc(o.id)}">Penawaran / Revisi Harga</button>
          ${o.status==='approved'?`<button type="button" class="btn btn-primary btn-sm" data-doc-inv-pdf="${esc(o.id)}">PDF Invoice</button>`:''}
          <button type="button" class="btn btn-ghost btn-sm" data-doc-asg-open="${esc(o.id)}">Surat Penugasan Koordinator</button>
        </div>
      </div>`;
    }).join('');

    wrap.innerHTML=`<div class="ta-hub">
      <div class="ta-card">
        <div class="ta-head">
          <div><span class="invest-eyebrow">PIC Paket &amp; Harga · Sinkron Halaman Paket Live</span><h3>Jadwal Keberangkatan &amp; Kuota Paket</h3><p>Atur kuota kursi, status ketersediaan, dan estimasi harga Quad/Triple/Double yang tampil langsung di halaman Paket Ibadah.</p></div>
          <div class="ta-head-actions">
            <button type="button" class="btn btn-primary btn-sm" id="pkSaveSched">Simpan Jadwal &amp; Kuota</button>
            <button type="button" class="btn btn-gold btn-sm" id="pkPrintSchedPdf">PDF Jadwal &amp; Harga Paket</button>
          </div>
        </div>
        <div class="table-wrap"><table class="ta-matrix" id="pkSchedTable">
          <thead><tr><th>Nama Paket</th><th>Tanggal</th><th>Kuota</th><th>Quad (Rp)</th><th>Triple (Rp)</th><th>Double (Rp)</th><th>Status</th></tr></thead>
          <tbody>${schedRows||'<tr><td colspan="7">Belum ada jadwal keberangkatan.</td></tr>'}</tbody>
        </table></div>
      </div>
      <div class="ta-card">
        <div class="ta-head"><div><span class="invest-eyebrow">Orkestrasi Lintas Bidang · Pantauan Terpusat</span><h3>Kesiapan Lintas PIC untuk Order Paket &amp; Kalkulator (${pkgOrders.length})</h3><p>Pantau kesiapan armada (PIC Transport), allotment kamar (PIC Hotel), dan berkas (PIC Visa) sebelum menyetujui penawaran paket final.</p></div></div>
        <div class="ta-qt-items">${orchRows||'<div class="empty">Belum ada order paket atau kalkulator.</div>'}</div>
      </div>
    </div>`;
  }

  function printSchedulePdf(){
    const sched=CMS.schedule||[];
    const c=siteMeta();
    const body=`${pdfHeader([`<div><b>Tanggal:</b> ${esc(fmtDate(nowISO()))}</div>`,`<div>WA: ${esc(c.whatsapp)}</div>`,`<div>${esc(c.email)}</div>`])}
      <div class="title-ribbon"><div><h2>JADWAL KEBERANGKATAN &amp; HARGA PAKET IBADAH</h2><p>Estimasi paket Umroh &amp; Haji resmi — Ufuq Almanasik</p></div><span class="doc-badge">PIC Paket &amp; Harga</span></div>
      <div class="doc-body">
        <div class="tbl-wrap"><table>
          <thead><tr><th style="width:28%">Paket Ibadah</th><th style="width:13%">Tanggal</th><th style="width:11%;text-align:center">Kuota</th><th class="num" style="width:13%">Quad</th><th class="num" style="width:13%">Triple</th><th class="num" style="width:13%">Double</th><th style="width:9%;text-align:center">Status</th></tr></thead>
          <tbody>${sched.map(s=>`<tr><td><b>${esc(s.pkg)}</b></td><td>${esc(s.date)}</td><td style="text-align:center">${esc(s.quota)}</td><td class="num">${esc(fmtRp(s.quad||0))}</td><td class="num">${esc(fmtRp(s.triple||0))}</td><td class="num">${esc(fmtRp(s.double||0))}</td><td style="text-align:center"><b>${esc(s.seat||'Tersedia')}</b></td></tr>`).join('')}</tbody>
        </table></div>
        <div class="box gold"><b>Ketentuan Kuota &amp; Harga</b><div>Harga yang tertera merupakan estimasi mulai per jemaah. Kepastian kuota, nama hotel final, dan tiket pesawat disahkan oleh PIC Paket &amp; Admin Ufuq Almanasik.</div></div>
      </div>`;
    if(typeof window.ufuqOpenPdfDoc==='function')window.ufuqOpenPdfDoc({title:'Jadwal & Harga Paket — Ufuq Almanasik',bodyHtml:body,landscape:true});
  }

  /* ==================== 4. PIC CITY TOUR & ZIARAH ==================== */
  const TOUR_STATES={
    menunggu_jadwal:'Menunggu Susun Itinerary',
    muthawwif_siap:'Muthawwif & Rute Siap',
    terjadwal:'Terkonfirmasi & Siap Jalan'
  };

  function renderTourHub(){
    const wrap=$('#orderList'); if(!wrap)return;
    if(!canDiv('tour')){wrap.innerHTML='<div class="empty">Ruang kerja ini khusus PIC City Tour &amp; Ziarah serta Super Admin.</div>';return;}
    const list=CMS.tours||[];
    const rel=ordersForDiv('tour');
    const rows=list.map((tr,i)=>`<tr data-tr-row="${i}">
      <td><input data-tr-f="name" value="${esc(tr.name||'')}" placeholder="Nama program ziarah/city tour"></td>
      <td><input type="number" min="0" step="100000" inputmode="numeric" data-tr-f="price" value="${tr.price||0}"></td>
    </tr>`).join('');
    const relCards=rel.map(o=>{
      const th=(o.handoffs&&o.handoffs.tour)||{};
      return `<div class="ta-qt-item" data-to-card="${esc(o.id)}">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <div><b>${esc(o.id)}</b> · ${esc(o.name)} (${o.pax} pax · ${esc(o.date||'—')})<br><small style="color:var(--muted)">${esc(o.service||'—')}</small></div>
          <span class="pic-sop-badge">${esc(TOUR_STATES[th.status]||'Menunggu Susun Itinerary')}</span>
        </div>
        <div class="form-grid">
          <div class="field"><label>Status Kesiapan Ziarah</label><select data-to-f="status">${Object.entries(TOUR_STATES).map(([k,l])=>`<option value="${k}"${th.status===k?' selected':''}>${esc(l)}</option>`).join('')}</select></div>
          <div class="field"><label>Muthawwif / Tour Leader</label><input data-to-f="guide" value="${esc(th.guide||'')}" placeholder="Mis. Ust. Salman (Makkah–Taif)"></div>
          <div class="field cms-wide"><label>Jadwal &amp; Titik Kumpul (tidak bentrok waktu shalat)</label><input data-to-f="itinerary" value="${esc(th.itinerary||'')}" placeholder="Mis. 07:30 WAS Lobby Hotel → Taif → Masjid Abdullah bin Abbas"></div>
        </div>
        <div class="pitch-actions">
          <button type="button" class="btn btn-primary btn-sm" data-to-save="${esc(o.id)}">Simpan Koordinasi Ziarah</button>
          <button type="button" class="btn btn-ghost btn-sm" data-doc-asg-open="${esc(o.id)}">Surat Tugas Muthawwif</button>
        </div>
      </div>`;
    }).join('');
    wrap.innerHTML=`<div class="ta-hub">
      <div class="ta-card">
        <div class="ta-head">
          <div><span class="invest-eyebrow">PIC City Tour &amp; Ziarah · Sinkron Kalkulator Live</span><h3>Katalog &amp; Tarif Program City Tour / Ziarah</h3><p>Atur tarif add-on ziarah &amp; ziyadah (Taif, Al Ula, Jeddah, Hudaibiyah). Kebutuhan armada tetap dikoordinasikan ke PIC Transportasi agar tugas tidak tumpang tindih.</p></div>
          <div class="ta-head-actions">
            <button type="button" class="btn btn-primary btn-sm" id="trSaveCatalog">Simpan Tarif Tour</button>
            <button type="button" class="btn btn-gold btn-sm" id="trPrintPdf">PDF Daftar City Tour</button>
          </div>
        </div>
        <div class="table-wrap"><table class="ta-matrix" id="trTable">
          <thead><tr><th>Program City Tour / Ziarah</th><th>Tarif Add-on (Rp / grup)</th></tr></thead>
          <tbody>${rows||'<tr><td colspan="2">Belum ada program city tour.</td></tr>'}</tbody>
        </table></div>
      </div>
      <div class="ta-card">
        <div class="ta-head"><div><span class="invest-eyebrow">Koordinasi Muthawwif &amp; Itinerary</span><h3>Order Program City Tour &amp; Ziarah (${rel.length})</h3></div></div>
        <div class="ta-qt-items">${relCards||'<div class="empty">Belum ada order city tour / ziarah.</div>'}</div>
      </div>
    </div>`;
  }

  function printTourCatalogPdf(){
    const list=CMS.tours||[];
    const c=siteMeta();
    const body=`${pdfHeader([`<div><b>Tanggal:</b> ${esc(fmtDate(nowISO()))}</div>`,`<div>WA: ${esc(c.whatsapp)}</div>`,`<div>${esc(c.email)}</div>`])}
      <div class="title-ribbon"><div><h2>DAFTAR PROGRAM CITY TOUR &amp; ZIARAH</h2><p>Program ziyadah bersejarah Makkah · Madinah · Taif · Al Ula · Jeddah</p></div><span class="doc-badge">PIC City Tour &amp; Ziarah</span></div>
      <div class="doc-body">
        <div class="tbl-wrap"><table>
          <thead><tr><th style="width:10%;text-align:center">#</th><th style="width:60%">Program Ziarah / City Tour</th><th class="num" style="width:30%">Estimasi Tarif</th></tr></thead>
          <tbody>${list.map((tr,i)=>`<tr><td style="text-align:center">${i+1}</td><td><b>${esc(tr.name)}</b></td><td class="num"><b>${esc(fmtRp(tr.price||0))}</b></td></tr>`).join('')}</tbody>
        </table></div>
        <div class="box gold"><b>Standar Layanan Ziarah</b><div>Jadwal disusun menyesuaikan waktu shalat dan kondisi fisik jemaah lansia. Armada dikoordinasikan resmi bersama PIC Transportasi Ufuq Almanasik.</div></div>
      </div>`;
    if(typeof window.ufuqOpenPdfDoc==='function')window.ufuqOpenPdfDoc({title:'Daftar City Tour & Ziarah — Ufuq Almanasik',bodyHtml:body,landscape:false});
  }

  /* ==================== 5. PIC INVOICE & PEMBAYARAN (FINANCE) ==================== */
  function renderFinanceHub(){
    const wrap=$('#orderList'); if(!wrap)return;
    if(!canDiv('finance')){wrap.innerHTML='<div class="empty">Ruang kerja ini khusus PIC Invoice &amp; Pembayaran serta Super Admin.</div>';return;}
    const all=(orders||[]).map(o=>({o,inv:normalizeInvoice(o)}));
    const filtered=finFilter==='all'?all:all.filter(x=>x.inv.status===finFilter);
    let totIdr=0, paidIdr=0, unpaidCnt=0, paidCnt=0;
    all.forEach(({inv})=>{
      const mul=inv.currency==='SAR'?(Number(KURS_SAR)||4900):1;
      if(inv.status!=='cancelled'){
        totIdr+=Math.round((inv.total||0)*mul);
        paidIdr+=Math.round((inv.paid||0)*mul);
      }
      if(inv.status==='paid')paidCnt++;
      if(inv.status==='unpaid'||inv.status==='partial')unpaidCnt++;
    });
    const sisaIdr=Math.max(0,totIdr-paidIdr);
    const rows=filtered.map(({o,inv})=>{
      const sisa=Math.max(0,inv.total-inv.paid);
      return `<tr>
        <td><b>${esc(inv.no)}</b><br><small style="color:var(--muted)">${esc(o.id)} · ${esc(divisionLabel(o.division))}</small></td>
        <td><b>${esc(o.name)}</b><br><small style="color:var(--muted)">${esc(o.phone||'—')}</small></td>
        <td><span class="status ${o.status}">${esc(statusLabel(o.status))}</span><br><small>${esc(invoiceStatusLabel(inv.status))}</small></td>
        <td><b>${esc(fmtMoney(inv.total,inv.currency))}</b><br><small>Bayar: ${esc(fmtMoney(inv.paid,inv.currency))}</small></td>
        <td><b style="color:${sisa>0?'#B45309':'#0D4E31'}">${esc(fmtMoney(sisa,inv.currency))}</b><br><small>JT: ${inv.due?esc(fmtDate(inv.due)):'—'}</small></td>
        <td><div style="display:flex;gap:5px;flex-wrap:wrap">
          <button type="button" class="btn btn-primary btn-sm" data-doc-inv-pdf="${esc(o.id)}">PDF</button>
          <button type="button" class="btn btn-gold btn-sm" data-doc-inv-wa="${esc(o.id)}">WA Tagihan</button>
        </div></td>
      </tr>`;
    }).join('');
    wrap.innerHTML=`<div class="ta-hub"><div class="ta-card">
      <div class="ta-head">
        <div><span class="invest-eyebrow">PIC Invoice &amp; Pembayaran · Otoritas Keuangan Eksklusif</span><h3>Kasir, Penagihan &amp; Rekap Invoice Semua Bidang</h3><p>Pantau seluruh tagihan, pelunasan, dan piutang dari semua bidang secara terpusat. Perubahan nominal &amp; status lunas tetap eksklusif untuk PIC Finance &amp; Super Admin.</p></div>
        <button type="button" class="btn btn-gold btn-sm" id="finPrintRecap">PDF Rekap Piutang</button>
      </div>
      <div class="pitch-summary-strip">
        <div><span>Total Tagihan (Eq. IDR)</span><b>${esc(fmtRp(totIdr))}</b><small>${all.length} total invoice</small></div>
        <div><span>Total Diterima</span><b>${esc(fmtRp(paidIdr))}</b><small>${paidCnt} invoice lunas</small></div>
        <div><span>Sisa Piutang</span><b>${esc(fmtRp(sisaIdr))}</b><small>${unpaidCnt} belum/sebagian bayar</small></div>
      </div>
      <div class="inv-deal-filters">
        ${[['all','Semua'],['unpaid','Belum Dibayar'],['partial','Dibayar Sebagian'],['paid','Lunas'],['draft','Draft']].map(([k,l])=>`<button type="button" class="inv-filter-btn${finFilter===k?' active':''}" data-fin-filter="${k}">${l}</button>`).join('')}
      </div>
      <div class="table-wrap"><table class="ta-matrix">
        <thead><tr><th>Invoice &amp; Order</th><th>Pemesan</th><th>Status</th><th>Total / Dibayar</th><th>Sisa &amp; Jatuh Tempo</th><th>Aksi</th></tr></thead>
        <tbody>${rows||'<tr><td colspan="6">Tidak ada invoice pada filter ini.</td></tr>'}</tbody>
      </table></div>
    </div></div>`;
  }

  function printFinanceRecapPdf(){
    const all=(orders||[]).map(o=>({o,inv:normalizeInvoice(o)}));
    const c=siteMeta();
    const body=`${pdfHeader([`<div><b>Tanggal Cetak:</b> ${esc(fmtDate(nowISO()))}</div>`,`<div><b>Jumlah Invoice:</b> ${all.length}</div>`,`<div>WA: ${esc(c.whatsapp)}</div>`])}
      <div class="title-ribbon"><div><h2>REKAPITULASI INVOICE &amp; PEMBAYARAN</h2><p>Laporan operasional kasir lintas bidang — PIC Finance Ufuq Almanasik</p></div><span class="doc-badge">Rahasia Internal Finance</span></div>
      <div class="doc-body">
        <div class="tbl-wrap"><table>
          <thead><tr><th style="width:17%">No. Invoice</th><th style="width:13%">Bidang</th><th style="width:20%">Pemesan</th><th style="width:12%">Status</th><th class="num" style="width:13%">Total</th><th class="num" style="width:12%">Dibayar</th><th class="num" style="width:13%">Sisa</th></tr></thead>
          <tbody>${all.map(({o,inv})=>`<tr><td><b>${esc(inv.no)}</b><br><small>${esc(o.id)}</small></td><td>${esc(divisionLabel(o.division))}</td><td><b>${esc(o.name)}</b><br><small>${esc(o.phone||'—')}</small></td><td>${esc(invoiceStatusLabel(inv.status))}</td><td class="num">${esc(fmtMoney(inv.total,inv.currency))}</td><td class="num">${esc(fmtMoney(inv.paid,inv.currency))}</td><td class="num"><b>${esc(fmtMoney(Math.max(0,inv.total-inv.paid),inv.currency))}</b></td></tr>`).join('')}</tbody>
        </table></div>
      </div>`;
    if(typeof window.ufuqOpenPdfDoc==='function')window.ufuqOpenPdfDoc({title:'Rekap Invoice & Piutang — Ufuq Almanasik',bodyHtml:body,landscape:true});
  }

  /* ==================== 6. PIC LAYANAN PELANGGAN & HANDLING ==================== */
  function detectHandlingTier(o){
    const hay=(String((o&&o.service)||'')+' '+String((o&&o.note)||'')).toLowerCase();
    if(/handling\s+vip|\bvip\b/.test(hay))return 'vip';
    if(/handling\s+premium|\bpremium\b/.test(hay))return 'premium';
    if(/handling\s+basic|\bbasic\b/.test(hay))return 'basic';
    return 'basic';
  }
  function renderCsHub(){
    const wrap=$('#orderList'); if(!wrap)return;
    if(!canDiv('customer_service')){wrap.innerHTML='<div class="empty">Ruang kerja ini khusus PIC Layanan Pelanggan &amp; Handling serta Super Admin.</div>';return;}
    const rel=(orders||[]).filter(o=>o.division==='customer_service'||o.division==='package'||/lansia|kursi roda|sakit|handling|manasik|bandara/i.test(String(o.note||'')+' '+String(o.service||'')));
    const cards=rel.map(o=>{
      const hl=(o.handoffs&&o.handoffs.handling)||{};
      const chk=hl.checks||{};
      const tierKey=hl.tier||detectHandlingTier(o);
      const q=typeof handlingQuoteFor==='function'?handlingQuoteFor(tierKey,o.pax||1):null;
      const addons=Array.isArray(hl.addons)?hl.addons:[];
      return `<div class="ta-qt-item" data-cs-card="${esc(o.id)}">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <div><b>${esc(o.id)}</b> · ${esc(o.name)} (${o.pax} pax · ${esc(o.date||'—')})${q?` · <b style="color:#0D4E31">Est. $${q.usd}/pax (&plusmn; SAR ${q.sar})</b>`:''}<br><small style="color:var(--muted)">Catatan: ${esc(o.note||'—')}</small></div>
          <span class="pic-sop-badge">${esc(hl.status||'Siaga Handling')}</span>
        </div>
        <div class="form-grid">
          <div class="field"><label>Paket Handling Aktif</label><select data-cs-f="tier">
            <option value="basic"${tierKey==='basic'?' selected':''}>BASIC ($55–$366/pax)</option>
            <option value="premium"${tierKey==='premium'?' selected':''}>PREMIUM ($75–$390/pax)</option>
            <option value="vip"${tierKey==='vip'?' selected':''}>VIP ($123–$600/pax)</option>
          </select></div>
          <div class="field"><label>Petugas Handling Lapangan</label><input data-cs-f="picField" value="${esc(hl.picField||'')}" placeholder="Mis. Ust. Salman · +966 5x"></div>
        </div>
        <div class="ta-route-checks" style="margin:6px 0 8px">
          <label><input type="checkbox" data-cs-chk="welcome"${chk.welcome?' checked':''}><span>Welcome Drink (Zamzam &amp; Kurma)</span></label>
          <label><input type="checkbox" data-cs-chk="bandara"${chk.bandara?' checked':''}><span>Handling Bandara PP + Meal Box</span></label>
          <label><input type="checkbox" data-cs-chk="hotel"${chk.hotel||chk.koper?' checked':''}><span>Handling Hotel + Koper + Greeting Card</span></label>
          <label><input type="checkbox" data-cs-chk="snackTips"${chk.snackTips?' checked':''}><span>Snack 4x Trip + Tips Porter/Bellboy/Mandub/Supir</span></label>
          <label><input type="checkbox" data-cs-chk="zamzamDoc"${chk.zamzamDoc?' checked':''}><span>Air Zamzam 5L / Galon + Dokumentasi Foto/Video</span></label>
          <label><input type="checkbox" data-cs-chk="tierExtra"${chk.tierExtra?' checked':''}><span>Fasilitas Premium/VIP (X-Banner · Al Baik · Parcel Buah · Al Romansiah)</span></label>
        </div>
        <div class="ta-route-picker" style="margin:6px 0 8px">
          <b>Add-on Opsional (Di Luar Paket Basic/Premium/VIP):</b>
          <div class="ta-route-checks">
            <label><input type="checkbox" data-cs-addon="Muthawwif (250 SAR/hari)"${addons.includes('Muthawwif (250 SAR/hari)')?' checked':''}><span>Muthawwif (250 SAR/hari)</span></label>
            <label><input type="checkbox" data-cs-addon="Muthawwifah (200 SAR/hari)"${addons.includes('Muthawwifah (200 SAR/hari)')?' checked':''}><span>Muthawwifah (200 SAR/hari)</span></label>
            <label><input type="checkbox" data-cs-addon="Jasa dorong umrah (350 SAR)"${addons.includes('Jasa dorong umrah (350 SAR)')?' checked':''}><span>Jasa dorong umrah (350 SAR)</span></label>
          </div>
        </div>
        <div class="field"><label>Catatan Handling Lapangan</label><input data-cs-f="note" value="${esc(hl.note||'')}" placeholder="Mis. 2 kursi roda disiapkan di Terminal 1 Jeddah, X-Banner bus & hotel siap."></div>
        <div class="pitch-actions">
          <button type="button" class="btn btn-primary btn-sm" data-cs-save="${esc(o.id)}">Simpan Checklist Handling</button>
          <button type="button" class="btn btn-gold btn-sm" data-cs-pdf="${esc(o.id)}">PDF Lembar Handling</button>
          <button type="button" class="btn btn-ghost btn-sm" data-doc-asg-open="${esc(o.id)}">Surat Tugas Petugas Handling</button>
        </div>
      </div>`;
    }).join('');
    wrap.innerHTML=`<div class="ta-hub">
      <div class="ta-card">
        <div class="ta-head">
          <div><span class="invest-eyebrow">PIC Layanan Pelanggan &amp; Handling · Basic · Premium · VIP</span><h3>Daftar Harga &amp; Papan Operasional Handling (${rel.length})</h3><p>Kelola kesiapan komponen Handling (bandara, hotel, koper, konsumsi, tips, Air Zamzam, dokumentasi) dan add-on Muthawwif (250 SAR/hari), Muthawwifah (200 SAR/hari), serta Jasa dorong umrah (350 SAR).</p></div>
          <div class="ta-head-actions">
            <button type="button" class="btn btn-gold btn-sm" id="csPrintHandlingCatalog">Cetak PDF Paket Handling Service</button>
          </div>
        </div>
        <div class="ta-qt-items">${cards||'<div class="empty">Belum ada order yang membutuhkan checklist handling khusus.</div>'}</div>
      </div>
    </div>`;
  }

  function printHandlingCatalogPdf(){
    const c=siteMeta();
    const rate=(typeof USD_TO_SAR==='number'?USD_TO_SAR:3.75);
    const rows=(typeof HANDLING_BRACKETS!=='undefined'?HANDLING_BRACKETS:[]).map(b=>{
      const pB=HANDLING_TIER.basic.prices[b], pP=HANDLING_TIER.premium.prices[b], pV=HANDLING_TIER.vip.prices[b];
      return `<tr><td><b>${esc(b)} Pax</b></td><td class="r">$${pB} <span style="color:#64748B;font-size:9px">(SAR ${Math.round(pB*rate)})</span></td><td class="r" style="background:#FFFBEB"><b>$${pP}</b> <span style="color:#925E07;font-size:9px">(SAR ${Math.round(pP*rate)})</span></td><td class="r">$${pV} <span style="color:#64748B;font-size:9px">(SAR ${Math.round(pV*rate)})</span></td></tr>`;
    }).join('');
    const tierCols=[HANDLING_TIER.basic,HANDLING_TIER.premium,HANDLING_TIER.vip].map(t=>`<div class="box${t.popular?' gold':''}" style="margin:0"><b>${esc(t.name.toUpperCase())} — Termasuk</b><ul style="margin:5px 0 0;padding-left:15px;font-size:9.5px;line-height:1.45">${(t.includes||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
    const body=`${pdfHeader([`<div><b>Dokumen:</b> Daftar Harga Handling</div>`,`<div><b>Berlaku:</b> 4–47 Pax (USD / SAR)</div>`,`<div>WA: ${esc(c.whatsapp)}</div>`])}
      <div class="title-ribbon"><div><h2>PAKET HANDLING SERVICE TANAH SUCI</h2><p>Layanan profesional untuk memastikan kenyamanan jemaah Anda selama di Tanah Suci — Basic · Premium · VIP</p></div><span class="doc-badge">RESMI UFUQ</span></div>
      <div class="doc-body">
        <div class="tbl-wrap"><table>
          <thead><tr><th>Rentang Jumlah Jemaah</th><th class="r">BASIC</th><th class="r">PREMIUM (FAVORIT)</th><th class="r">VIP</th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px">${tierCols}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
          <div class="box"><b>Tidak Termasuk (Semua Paket)</b><div style="font-size:10px;margin-top:3px">✕ ${esc((HANDLING_EXCLUDES||[]).join(', '))}</div></div>
          <div class="box gold"><b>Catatan Add-on Opsional</b><div style="font-size:10px;margin-top:3px">${(HANDLING_ADDONS||[]).map(a=>`• ${esc(a.name)}: <b>${a.priceSar} ${esc(a.unit)}</b>`).join(' &nbsp;|&nbsp; ')}</div></div>
        </div>
      </div>`;
    if(typeof window.ufuqOpenPdfDoc==='function')window.ufuqOpenPdfDoc({title:'Paket Handling Service — Ufuq Almanasik',bodyHtml:body,landscape:true});
  }

  function printHandlingPdf(o){
    const hl=(o.handoffs&&o.handoffs.handling)||{};
    const chk=hl.checks||{};
    const tierKey=hl.tier||detectHandlingTier(o);
    const tierObj=(typeof HANDLING_TIER!=='undefined'&&HANDLING_TIER[tierKey])||null;
    const addons=Array.isArray(hl.addons)?hl.addons:[];
    const c=siteMeta();
    const mark=v=>v?'✓ Disiapkan':'—';
    const body=`${pdfHeader([`<div><b>Ref. Order:</b> ${esc(o.id)}</div>`,`<div><b>Paket Handling:</b> ${esc(String(tierKey).toUpperCase())}</div>`,`<div>WA: ${esc(c.whatsapp)}</div>`])}
      <div class="title-ribbon"><div><h2>LEMBAR HANDLING &amp; PENDAMPINGAN JEMAAH</h2><p>Checklist operasional lapangan — PIC Handling Ufuq Almanasik</p></div><span class="doc-badge">${esc(hl.status||'Siaga Handling')}</span></div>
      <div class="doc-body">
        <div class="meta-grid">
          <div><span>Nama Jemaah / Ketua Grup</span><b>${esc(o.name||'—')} (${esc(String(o.pax||1))} pax)</b></div>
          <div><span>Paket Handling &amp; Petugas</span><b>${esc(String(tierKey).toUpperCase())}${hl.picField?' · '+esc(hl.picField):''}</b></div>
          <div><span>Layanan &amp; Paket</span><b>${esc(o.service||'—')} ${o.pkg&&o.pkg!=='—'?'· '+esc(o.pkg):''}</b></div>
          <div><span>Target Jadwal</span><b>${esc(o.date||'—')}</b></div>
        </div>
        <div class="tbl-wrap"><table>
          <thead><tr><th style="width:68%">Komponen Handling Lapangan</th><th style="width:32%">Status Persiapan</th></tr></thead>
          <tbody>
            <tr><td>Welcome Drink (Air Zamzam &amp; Kurma)</td><td><b>${mark(chk.welcome)}</b></td></tr>
            <tr><td>Handling Bandara (Datang &amp; Pulang) + Meal Box Bandara</td><td><b>${mark(chk.bandara)}</b></td></tr>
            <tr><td>Handling Hotel (Check-in/out), Distribusi Koper &amp; Greeting Card</td><td><b>${mark(chk.hotel||chk.koper)}</b></td></tr>
            <tr><td>Snack 4x Trip + Tips Porter, Bellboy, Mandub Muassasah &amp; Supir</td><td><b>${mark(chk.snackTips)}</b></td></tr>
            <tr><td>Gratis Air Zamzam 5L / 1 Galon + Dokumentasi Foto/Video</td><td><b>${mark(chk.zamzamDoc)}</b></td></tr>
            <tr><td>Fasilitas Tambahan Tier (${esc(String(tierKey).toUpperCase())}: X-Banner / Al Baik / Parcel Buah / Al Romansiah)</td><td><b>${mark(chk.tierExtra)}</b></td></tr>
          </tbody>
        </table></div>
        ${tierObj?`<div class="box" style="margin-top:8px"><b>Rincian Standar Paket ${esc(tierObj.name)}</b><div style="font-size:10px;margin-top:3px">${tierObj.includes.map(x=>`✓ ${esc(x)}`).join(' · ')}</div></div>`:''}
        <div class="box" style="margin-top:8px"><b>Add-on Opsional Terpilih</b><div>${addons.length?esc(addons.join(' · ')):'Tidak ada add-on tambahan (Muthawwif 250 SAR/hari · Muthawwifah 200 SAR/hari · Jasa dorong 350 SAR).'}</div></div>
        <div class="box gold" style="margin-top:8px"><b>Instruksi PIC Handling</b><div>${esc(hl.note||'Koordinasikan kedatangan dengan PIC Transportasi & Petugas Check-in Hotel.')}</div></div>
      </div>`;
    if(typeof window.ufuqOpenPdfDoc==='function')window.ufuqOpenPdfDoc({title:'Lembar Handling '+o.id,bodyHtml:body,landscape:false});
  }

  /* ==================== 7. PIC KONTEN & EDUKASI ==================== */
  function renderContentHub(){
    const wrap=$('#orderList'); if(!wrap)return;
    if(!canDiv('content')){wrap.innerHTML='<div class="empty">Ruang kerja ini khusus PIC Konten &amp; Edukasi serta Super Admin.</div>';return;}
    const promos=CMS.promos||[], arts=CMS.articles||[], faqs=CMS.faqs||[];
    wrap.innerHTML=`<div class="ta-hub"><div class="ta-card">
      <div class="ta-head">
        <div><span class="invest-eyebrow">PIC Konten &amp; Edukasi · Kampanye &amp; Literasi 3 Bahasa</span><h3>Katalog Promo, Artikel Edukasi &amp; FAQ Aktif</h3><p>Kelola kualitas informasi publik, cetak Katalog Promo resmi bertema hijau emerald–emas untuk dibagikan via WhatsApp, dan tinjau usulan materi lintas bidang di tab Koordinasi &amp; Draf Konten.</p></div>
        <div class="ta-head-actions">
          <button type="button" class="btn btn-gold btn-sm" id="ctPrintPromoPdf">PDF Katalog Promo</button>
          <button type="button" class="btn btn-primary btn-sm" id="ctOpenDrafts">Buka Antrean Draf Konten</button>
        </div>
      </div>
      <div class="pitch-summary-strip">
        <div><span>Promo Aktif</span><b>${promos.length}</b><small>Siap cetak &amp; bagikan</small></div>
        <div><span>Artikel Edukasi</span><b>${arts.length}</b><small>Manasik, visa, kesehatan</small></div>
        <div><span>FAQ Jemaah</span><b>${faqs.length}</b><small>Sinkron PIC Al Ufuq 24/7</small></div>
      </div>
      <div class="ta-qt-items">
        ${promos.map(p=>`<div class="ta-qt-item"><b>${esc(p.title)}</b> · <span class="pic-sop-badge">${esc(p.disc)}</span><div style="font-size:12px;color:var(--muted);margin-top:4px">Kode: <b>${esc(p.code)}</b> · Berlaku: ${esc(p.period)}<br>${esc(p.note||'')}</div></div>`).join('')||'<div class="empty">Belum ada promo aktif.</div>'}
      </div>
    </div></div>`;
  }

  function printPromoCatalogPdf(){
    const promos=CMS.promos||[];
    const c=siteMeta();
    const body=`${pdfHeader([`<div><b>Tanggal:</b> ${esc(fmtDate(nowISO()))}</div>`,`<div>WA: ${esc(c.whatsapp)}</div>`,`<div>${esc(c.email)}</div>`])}
      <div class="title-ribbon"><div><h2>KATALOG PROMO &amp; PENAWARAN RESMI</h2><p>Program hemat Haji &amp; Umroh — Ufuq Almanasik</p></div><span class="doc-badge">PIC Konten &amp; Promosi</span></div>
      <div class="doc-body">
        <div class="tbl-wrap"><table>
          <thead><tr><th style="width:24%">Program Promo</th><th style="width:22%">Benefit / Diskon</th><th style="width:14%">Kode</th><th style="width:16%">Periode</th><th style="width:24%">Ketentuan</th></tr></thead>
          <tbody>${promos.map(p=>`<tr><td><b>${esc(p.title)}</b></td><td><b>${esc(p.disc)}</b></td><td><b>${esc(p.code)}</b></td><td>${esc(p.period)}</td><td>${esc(p.note||'')}</td></tr>`).join('')}</tbody>
        </table></div>
      </div>`;
    if(typeof window.ufuqOpenPdfDoc==='function')window.ufuqOpenPdfDoc({title:'Katalog Promo — Ufuq Almanasik',bodyHtml:body,landscape:false});
  }

  /* ==================== EVENT DELEGATION ==================== */
  document.addEventListener('click',async e=>{
    if(!e.target.closest('#orderList'))return;

    // Hotel Catalog Save & PDF
    if(e.target.closest('#hhSaveCatalog')){
      const rows=[...document.querySelectorAll('#hhTable tbody tr[data-hh-row]')];
      const next=(CMS.hotels||[]).map((orig,i)=>{
        const tr=rows[i]; if(!tr)return orig;
        const g=k=>{const el=tr.querySelector(`[data-hh-f="${k}"]`);return el?el.value:'';};
        return Object.assign({},orig,{
          city:g('city')==='madinah'?'madinah':'makkah',
          name:g('name').trim()||orig.name,
          distance:g('distance').trim(),
          star:Math.max(1,Math.min(5,parseInt(g('star'),10)||4)),
          double:Math.max(0,parseInt(g('double'),10)||0),
          triple:Math.max(0,parseInt(g('triple'),10)||0),
          quad:Math.max(0,parseInt(g('quad'),10)||0)
        });
      });
      try{
        const r=await apiCall('save_division_catalog',{division:'hotel',hotels:next});
        if(r.version)stateVersions.cms=Number(r.version)||stateVersions.cms;
        CMS.hotels=(r.data&&r.data.hotels)||next;
        applyCmsToLive();
        renderHotelHub();
        toast('Tarif hotel Makkah & Madinah berhasil disimpan ke website.');
      }catch(err){toast(err.message||'Gagal menyimpan tarif hotel.');}
      return;
    }
    if(e.target.closest('#hhPrintPdf')){printHotelCatalogPdf();return;}
    const hoSave=e.target.closest('[data-ho-save]');
    if(hoSave){
      const o=(orders||[]).find(x=>x.id===hoSave.dataset.hoSave);
      const card=document.querySelector(`[data-ho-card="${CSS.escape(hoSave.dataset.hoSave)}"]`);
      if(!o||!card)return;
      const g=k=>{const el=card.querySelector(`[data-ho-f="${k}"]`);return el?el.value.trim():'';};
      o.handoffs=o.handoffs&&typeof o.handoffs==='object'?o.handoffs:{};
      o.handoffs.hotel={status:g('status')||'menunggu_cek',hotels:g('hotels'),voucher:g('voucher'),timeLimit:g('timeLimit'),rooming:g('rooming'),updatedAt:nowISO(),updatedBy:authUser()?authUser().name:'PIC Hotel'};
      addOrderEvent(o,'coord','[PIC Hotel] '+(HOTEL_STATES[o.handoffs.hotel.status]||'Update')+(o.handoffs.hotel.hotels?' · '+o.handoffs.hotel.hotels:'')+(o.handoffs.hotel.voucher?' · Voucher '+o.handoffs.hotel.voucher:''),authUser()?authUser().name:'PIC Hotel');
      o.events[o.events.length-1].visible=false;
      await saveOrders();
      renderHotelHub();
      toast('Allotment & rooming hotel tersimpan dan tersinkron antar-PIC.');
      return;
    }
    const hoPdf=e.target.closest('[data-ho-pdf]');
    if(hoPdf){const o=(orders||[]).find(x=>x.id===hoPdf.dataset.hoPdf);if(o)printHotelVoucherPdf(o);return;}

    // Visa Filter, Paket Info Modal/PDF, Save, Checklist PDF & WA
    const vhFilt=e.target.closest('[data-vh-filter]');
    if(vhFilt){visaTypeFilter=vhFilt.dataset.vhFilter||'all';renderVisaHub();return;}
    if(e.target.closest('#vhNewPaketInfo')){
      if(window.UFUQ_VISA_PAKET_INFO)window.UFUQ_VISA_PAKET_INFO.openFormModal(null);
      return;
    }
    const vhPiForm=e.target.closest('[data-vh-pi-form]');
    if(vhPiForm){
      const o=(orders||[]).find(x=>x.id===vhPiForm.dataset.vhPiForm);
      if(o&&window.UFUQ_VISA_PAKET_INFO)window.UFUQ_VISA_PAKET_INFO.openFormModal(o,()=>renderVisaHub());
      return;
    }
    const vhPiPdf=e.target.closest('[data-vh-pi-pdf]');
    if(vhPiPdf){
      const o=(orders||[]).find(x=>x.id===vhPiPdf.dataset.vhPiPdf);
      if(o&&window.UFUQ_VISA_PAKET_INFO){
        const data=window.UFUQ_VISA_PAKET_INFO.defaultData(o);
        window.UFUQ_VISA_PAKET_INFO.printPdf(data);
      }
      return;
    }
    const vhSave=e.target.closest('[data-vh-save]');
    if(vhSave){
      const o=(orders||[]).find(x=>x.id===vhSave.dataset.vhSave);
      const card=document.querySelector(`[data-vh-card="${CSS.escape(vhSave.dataset.vhSave)}"]`);
      if(!o||!card)return;
      const g=k=>{const el=card.querySelector(`[data-vh-f="${k}"]`);return el?el.value.trim():'';};
      const chk={};
      card.querySelectorAll('[data-vh-chk]').forEach(el=>{chk[el.dataset.vhChk]=!!el.checked;});
      o.handoffs=o.handoffs&&typeof o.handoffs==='object'?o.handoffs:{};
      const prev=o.handoffs.visa||{};
      const vType=g('visaType')==='grup'?'grup':'privat';
      const depFlight=g('depFlight'), retFlight=g('retFlight'), hotelMadinah=g('hotelMadinah'), hotelMakkah=g('hotelMakkah');
      o.visaInfo=Object.assign({},o.visaInfo||{},{visaType:vType,depFlight,retFlight,hotelMadinah,hotelMakkah});
      o.handoffs.visa=Object.assign({},prev,{status:g('status')||'menunggu_berkas',visaType:vType,mofa:g('mofa'),depFlight,retFlight,hotelMadinah,hotelMakkah,note:g('note'),checks:chk,updatedAt:nowISO(),updatedBy:authUser()?authUser().name:'PIC Visa'});
      addOrderEvent(o,'coord','[PIC Visa] '+(VISA_STATES[o.handoffs.visa.status]||'Update')+' ('+(vType==='grup'?'Grup':'Privat')+')'+(o.handoffs.visa.mofa?' · '+o.handoffs.visa.mofa:''),authUser()?authUser().name:'PIC Visa');
      o.events[o.events.length-1].visible=false;
      await saveOrders();
      renderVisaHub();
      toast('Progres visa, tiket PP, hotel & checklist berkas tersimpan.');
      return;
    }
    const vhPdf=e.target.closest('[data-vh-pdf]');
    if(vhPdf){const o=(orders||[]).find(x=>x.id===vhPdf.dataset.vhPdf);if(o)printVisaChecklistPdf(o);return;}
    const vhWa=e.target.closest('[data-vh-wa]');
    if(vhWa){
      const o=(orders||[]).find(x=>x.id===vhWa.dataset.vhWa); if(!o)return;
      const vType=visaTypeOf(o)==='grup'?'Pengajuan Grup':'Pengajuan Privat';
      const txt=['*CHECKLIST SYARAT VISA — UFUQ ALMANASIK*','Ref. Order: '+o.id+' ('+vType+')','Yth. '+(o.name||'Jemaah')+', mohon menyiapkan berkas wajib berikut untuk proses visa:','1. Paspor asli (berlaku minimal 7 bulan)','2. Pas foto berwarna 4×6 latar putih','3. KTP, Kartu Keluarga & dokumen mahram (bila diperlukan)','4. Tiket pesawat keberangkatan & kepulangan (PP)','5. Konfirmasi booking hotel Madinah & Makkah sesuai program','6. Kelengkapan Paket Info resmi (Flight, Hotel, Transport, Rawdah)','7. Sertifikat vaksin / surat kesehatan','','Kirimkan berkas ke PIC Visa & Dokumen Ufuq Almanasik.'].join('\n');
      window.open(waUrl(o.phone,txt),'_blank','noopener');
      return;
    }

    // Package Schedule Save & PDF
    if(e.target.closest('#pkSaveSched')){
      const rows=[...document.querySelectorAll('#pkSchedTable tbody tr[data-pk-row]')];
      const next=(CMS.schedule||[]).map((orig,i)=>{
        const tr=rows[i]; if(!tr)return orig;
        const g=k=>{const el=tr.querySelector(`[data-pk-f="${k}"]`);return el?el.value:'';};
        return Object.assign({},orig,{
          pkg:g('pkg').trim()||orig.pkg,
          date:g('date').trim()||orig.date,
          quota:g('quota').trim()||orig.quota,
          quad:Math.max(0,parseInt(g('quad'),10)||0),
          triple:Math.max(0,parseInt(g('triple'),10)||0),
          double:Math.max(0,parseInt(g('double'),10)||0),
          seat:g('seat')||'Tersedia'
        });
      });
      try{
        const r=await apiCall('save_division_catalog',{division:'package',schedule:next});
        if(r.version)stateVersions.cms=Number(r.version)||stateVersions.cms;
        CMS.schedule=(r.data&&r.data.schedule)||next;
        applyCmsToLive();
        renderPackageHub();
        toast('Jadwal keberangkatan & kuota paket berhasil disimpan ke website.');
      }catch(err){toast(err.message||'Gagal menyimpan jadwal paket.');}
      return;
    }
    if(e.target.closest('#pkPrintSchedPdf')){printSchedulePdf();return;}

    // City Tour Save & PDF
    if(e.target.closest('#trSaveCatalog')){
      const rows=[...document.querySelectorAll('#trTable tbody tr[data-tr-row]')];
      const next=(CMS.tours||[]).map((orig,i)=>{
        const tr=rows[i]; if(!tr)return orig;
        const g=k=>{const el=tr.querySelector(`[data-tr-f="${k}"]`);return el?el.value:'';};
        return Object.assign({},orig,{name:g('name').trim()||orig.name,price:Math.max(0,parseInt(g('price'),10)||0)});
      });
      try{
        const r=await apiCall('save_division_catalog',{division:'tour',tours:next});
        if(r.version)stateVersions.cms=Number(r.version)||stateVersions.cms;
        CMS.tours=(r.data&&r.data.tours)||next;
        applyCmsToLive();
        renderTourHub();
        toast('Tarif City Tour & Ziarah berhasil disimpan ke website.');
      }catch(err){toast(err.message||'Gagal menyimpan tarif city tour.');}
      return;
    }
    if(e.target.closest('#trPrintPdf')){printTourCatalogPdf();return;}
    const toSave=e.target.closest('[data-to-save]');
    if(toSave){
      const o=(orders||[]).find(x=>x.id===toSave.dataset.toSave);
      const card=document.querySelector(`[data-to-card="${CSS.escape(toSave.dataset.toSave)}"]`);
      if(!o||!card)return;
      const g=k=>{const el=card.querySelector(`[data-to-f="${k}"]`);return el?el.value.trim():'';};
      o.handoffs=o.handoffs&&typeof o.handoffs==='object'?o.handoffs:{};
      o.handoffs.tour={status:g('status')||'menunggu_jadwal',guide:g('guide'),itinerary:g('itinerary'),updatedAt:nowISO(),updatedBy:authUser()?authUser().name:'PIC City Tour'};
      addOrderEvent(o,'coord','[PIC City Tour] '+(TOUR_STATES[o.handoffs.tour.status]||'Update')+(o.handoffs.tour.guide?' · '+o.handoffs.tour.guide:''),authUser()?authUser().name:'PIC City Tour');
      o.events[o.events.length-1].visible=false;
      await saveOrders();
      renderTourHub();
      toast('Koordinasi City Tour & Muthawwif tersimpan.');
      return;
    }

    // Finance Filter & Recap PDF
    const ff=e.target.closest('[data-fin-filter]');
    if(ff){finFilter=ff.dataset.finFilter||'all';renderFinanceHub();return;}
    if(e.target.closest('#finPrintRecap')){printFinanceRecapPdf();return;}

    // CS Handling Save & PDF
    if(e.target.closest('#csPrintHandlingCatalog')){printHandlingCatalogPdf();return;}
    const csSave=e.target.closest('[data-cs-save]');
    if(csSave){
      const o=(orders||[]).find(x=>x.id===csSave.dataset.csSave);
      const card=document.querySelector(`[data-cs-card="${CSS.escape(csSave.dataset.csSave)}"]`);
      if(!o||!card)return;
      const chk={};
      card.querySelectorAll('[data-cs-chk]').forEach(el=>{chk[el.dataset.csChk]=!!el.checked;});
      const addons=[];
      card.querySelectorAll('[data-cs-addon]:checked').forEach(el=>{addons.push(el.dataset.csAddon);});
      const tierEl=card.querySelector('[data-cs-f="tier"]');
      const picEl=card.querySelector('[data-cs-f="picField"]');
      const noteEl=card.querySelector('[data-cs-f="note"]');
      const doneCnt=Object.values(chk).filter(Boolean).length;
      o.handoffs=o.handoffs&&typeof o.handoffs==='object'?o.handoffs:{};
      o.handoffs.handling={status:doneCnt>=4?'Handling Siap':'Dalam Persiapan',tier:tierEl?tierEl.value:'basic',picField:picEl?picEl.value.trim():'',addons,checks:chk,note:noteEl?noteEl.value.trim():'',updatedAt:nowISO(),updatedBy:authUser()?authUser().name:'PIC Handling'};
      addOrderEvent(o,'coord','[PIC Handling] '+o.handoffs.handling.status+' · Paket '+String(o.handoffs.handling.tier).toUpperCase()+(addons.length?' · Add-on: '+addons.join(', '):'')+(o.handoffs.handling.note?' · '+o.handoffs.handling.note:''),authUser()?authUser().name:'PIC Handling');
      o.events[o.events.length-1].visible=false;
      await saveOrders();
      renderCsHub();
      toast('Checklist & paket handling lapangan tersimpan.');
      return;
    }
    const csPdf=e.target.closest('[data-cs-pdf]');
    if(csPdf){const o=(orders||[]).find(x=>x.id===csPdf.dataset.csPdf);if(o)printHandlingPdf(o);return;}

    // Content Hub
    if(e.target.closest('#ctPrintPromoPdf')){printPromoCatalogPdf();return;}
    if(e.target.closest('#ctOpenDrafts')){atab='drafts';renderAdmin();return;}
  });

  window.UFUQ_PIC_HUBS={
    hotel:renderHotelHub,
    visa:renderVisaHub,
    package:renderPackageHub,
    tour:renderTourHub,
    finance:renderFinanceHub,
    customer_service:renderCsHub,
    content:renderContentHub
  };
  window.UFUQ_HANDOFF_LABELS={HOTEL_STATES,VISA_STATES,TOUR_STATES};
})();
