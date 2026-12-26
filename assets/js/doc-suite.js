/* ================= SUITE DOKUMEN PDF & OPERASIONAL SEMUA BIDANG PIC =================
   Mencakup:
   1. Engine Cetak PDF A4 Hijau Emerald + Emas (Portrait & Landscape, print-color-adjust: exact)
   2. Pengiriman Invoice Resmi (PDF + WhatsApp) setelah pesanan disetujui (semua PIC bidang)
   3. Surat Penawaran / Revisi Harga sebelum persetujuan (jika ada kenaikan / selisih harga)
   4. Surat Penugasan Resmi (Supir, Petugas Check-in Hotel, Visa, Muthawwif, Handling, dll.)
*/
(function(){
  const ROLE_PRESETS={
    transport:{
      role:'Supir / Koordinator Armada',
      task:'Penjemputan & pengantaran jemaah sesuai rute, jadwal penerbangan, dan standar layanan armada Ufuq Almanasik.',
      checklist:'Cek kebersihan & AC kendaraan, tiba 30 menit sebelum jadwal jemput, bawa papan nama jemaah, konfirmasi lokasi via WhatsApp PIC.'
    },
    hotel:{
      role:'Petugas Check-in & Handling Hotel',
      task:'Pendampingan proses check-in/check-out hotel Makkah/Madinah, verifikasi rooming list, kunci kamar, dan distribusi koper jemaah.',
      checklist:'Verifikasi kode voucher hotel H-1, cek kesesuaian tipe kamar (Double/Triple/Quad) & kebutuhan lansia, pastikan makan sesuai paket.'
    },
    visa:{
      role:'Petugas Pengurusan Visa & Dokumen',
      task:'Verifikasi paspor, pengajuan visa melalui sistem resmi/Muassasah, serta penyerahan dokumen perjalanan jemaah.',
      checklist:'Cek masa berlaku paspor >= 7 bulan, cocokan ejaan nama & nomor paspor, arsipkan salinan visa dan lapor progres ke PIC.'
    },
    tour:{
      role:'Muthawwif / Tour Leader Ziarah',
      task:'Memimpin rangkaian ziarah/city tour, penjelasan sejarah & doa, pengaturan titik kumpul, serta keselamatan rombongan.',
      checklist:'Koordinasi jam keberangkatan dengan supir, cek daftar hadir & kondisi jemaah lansia, pastikan tidak bentrok jadwal shalat.'
    },
    package:{
      role:'Koordinator Lapangan & Handling Paket',
      task:'Mengawal kelancaran rangkaian layanan paket (bandara, hotel, transportasi, konsumsi, dan jadwal manasik/ibadah).',
      checklist:'Sinkronkan jadwal dengan PIC Transportasi & Hotel, pastikan semua voucher & dokumen siap H-2, lapor update berkala.'
    },
    customer_service:{
      role:'Petugas Handling Bandara & Pendamping Jemaah',
      task:'Penyambutan jemaah di bandara, bantuan imigrasi/bagasi, pendampingan lansia/kursi roda, dan layanan pelanggan lapangan.',
      checklist:'Pantau status kedatangan flight, siapkan kursi roda bila dibutuhkan, dokumentasikan serah terima jemaah ke armada/hotel.'
    },
    finance:{
      role:'Petugas Verifikasi & Administrasi Pembayaran',
      task:'Verifikasi bukti pembayaran, penyerahan kwitansi/invoice resmi, dan rekonsiliasi biaya operasional vendor.',
      checklist:'Cocokkan mutasi bank, arsipkan bukti transfer & invoice, konfirmasi status lunas ke PIC bidang terkait.'
    },
    content:{
      role:'Petugas Dokumentasi & Publikasi Lapangan',
      task:'Dokumentasi kegiatan ibadah/layanan jemaah serta penyusunan laporan konten resmi Ufuq Almanasik.',
      checklist:'Jaga privasi jemaah, ambil foto/video sesuai arahan brand hijau-emas, serahkan materi ke PIC Konten.'
    },
    investment:{
      role:'Koordinator Kunjungan & Presentasi Mitra',
      task:'Pendampingan kunjungan lapangan calon investor/mitra serta koordinasi pertemuan bisnis Indonesia–Arab Saudi.',
      checklist:'Siapkan materi presentasi resmi, konfirmasi jadwal & lokasi pertemuan, catat hasil diskusi di portal internal.'
    }
  };

  function waUrl(phone, text){
    const clean=String(phone||'').replace(/\D/g,'');
    const waNum=clean.startsWith('0')?('62'+clean.slice(1)):clean;
    return ['https:','','wa.me',waNum].join('/')+'?text='+encodeURIComponent(text||'');
  }
  function makeCode(prefix){
    const d=new Date();
    const p=n=>String(n).padStart(2,'0');
    return prefix+'-'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+String(Math.floor(100+Math.random()*900));
  }
  function siteContact(){
    const site=(typeof CMS!=='undefined'&&CMS&&CMS.site)?CMS.site:(typeof SITE_DEFAULT!=='undefined'?SITE_DEFAULT:{});
    return {
      whatsapp:site.whatsapp||'+966 55 939 9538',
      email:site.email||'ufuqelmanasik@gmail.com',
      hours:site.hours||'08.00–20.00 WIB'
    };
  }
  function canOperateOrder(o){
    const u=authUser();
    if(!u||!o)return false;
    if(u.role==='super_admin'||u.division==='finance'||o.division===u.division)return true;
    if(typeof isOrderLinkedTo==='function'&&isOrderLinkedTo(o,u.division))return true;
    return false;
  }

  /* ===== ENGINE CETAK PDF HIJAU EMERALD + EMAS (CANVA-GRADE A4) ===== */
  function ufuqOpenPdfDoc(opts){
    const o=opts||{};
    const title=o.title||'Dokumen Resmi — Ufuq Almanasik';
    const dir=o.dir==='rtl'?'rtl':'ltr';
    const landscape=!!o.landscape;
    const footerLeft=o.footerLeft||'UFUQ ALMANASIK · شركة أفق المناسك للخدمات التجارية';
    const w=window.open('','_blank',landscape?'width=1160,height=800':'width=940,height=820');
    if(!w){toast('Izinkan pop-up browser untuk membuka & menyimpan PDF.');return;}
    const pageRule=landscape?'A4 landscape':'A4 portrait';
    const pageMargin=landscape?'9mm':'11mm';
    const maxW=landscape?'1080px':'790px';
    w.document.open();
    w.document.write(`<!DOCTYPE html><html lang="${dir==='rtl'?'ar':'id'}" dir="${dir}"><head><meta charset="UTF-8"><title>${esc(title)}</title>
      <style>
        *{box-sizing:border-box;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important;color-adjust:exact!important}
        html,body{margin:0;padding:0;background:#EEF5F1;color:#102A1E;font-family:'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:${landscape?'11px':'12px'};line-height:1.45}
        .sheet-wrap{padding:18px 14px 28px}
        .no-print{max-width:${maxW};margin:0 auto 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;background:#fff;border:1px solid #D3E4DA;border-radius:12px;padding:10px 14px;box-shadow:0 4px 14px rgba(13,78,49,.08)}
        .no-print span{font-size:12px;color:#3E5B4E}
        .no-print .np-btns{display:flex;gap:8px;flex-wrap:wrap}
        .no-print button{padding:8px 14px;border-radius:9px;border:1px solid #136942;background:linear-gradient(135deg,#0D4E31,#136942);color:#fff;font:700 12px inherit;cursor:pointer}
        .no-print button.ghost{background:#fff;color:#0D4E31}
        .doc{max-width:${maxW};margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 16px 40px -14px rgba(7,43,30,.22);border:1px solid #D5E6DD}
        .hero-band{background:linear-gradient(135deg,#072B1E 0%,#0D4E31 52%,#136942 100%);color:#fff;padding:${landscape?'14px 18px':'18px 22px'};position:relative;border-bottom:4px solid #D99A1E}
        .hero-band-in{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}
        .lh-brand{display:flex;align-items:center;gap:12px}
        .lh-logo{width:${landscape?'46px':'54px'};height:${landscape?'46px':'54px'};background:#fff;border-radius:12px;padding:4px;display:flex;align-items:center;justify-content:center;border:2px solid rgba(240,182,63,.65);flex:0 0 auto}
        .lh-logo img{width:100%;height:100%;object-fit:contain}
        .lh-brand h1{margin:0;font-size:${landscape?'16px':'18px'};font-weight:800;letter-spacing:.03em;color:#fff}
        .lh-brand .ar{display:block;font-family:'Amiri','Geeza Pro',serif;font-size:${landscape?'13px':'14.5px'};color:#F7D07A;font-weight:700;margin-top:1px}
        .lh-brand .tag{display:block;font-size:10px;color:rgba(255,255,255,.8);letter-spacing:.04em;text-transform:uppercase;margin-top:2px}
        .lh-meta{text-align:${dir==='rtl'?'left':'right'};font-size:11px;color:rgba(255,255,255,.92);line-height:1.5}
        .lh-meta b{color:#F7D07A}
        .title-ribbon{background:#F3F8F5;border-bottom:1px solid #D7E7DE;padding:${landscape?'10px 18px':'12px 22px'};display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
        .title-ribbon h2{margin:0;font-size:${landscape?'14px':'15.5px'};font-weight:800;color:#0D4E31;letter-spacing:.02em}
        .title-ribbon p{margin:2px 0 0;font-size:11px;color:#4E6B5E}
        .doc-badge{display:inline-flex;align-items:center;padding:4px 11px;border-radius:999px;font-size:10.5px;font-weight:800;letter-spacing:.03em;background:#0D4E31;color:#F7D07A;border:1px solid #D99A1E;white-space:nowrap}
        .doc-badge.paid{background:#065F46;color:#fff;border-color:#10B981}
        .doc-badge.unpaid{background:#FEF3C7;color:#92400E;border-color:#F59E0B}
        .doc-badge.rev{background:#EFF6FF;color:#1E40AF;border-color:#93C5FD}
        .doc-body{padding:${landscape?'12px 18px 14px':'16px 22px 18px'}}
        .meta-grid{display:grid;grid-template-columns:repeat(${landscape?'3':'2'},minmax(0,1fr));gap:8px 12px;background:#F7FBF9;border:1px solid #D8E8DF;border-radius:11px;padding:10px 12px;margin-bottom:12px}
        .meta-grid.cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}
        .meta-grid div span{display:block;font-size:9.5px;font-weight:700;color:#5B7569;text-transform:uppercase;letter-spacing:.03em}
        .meta-grid div b{display:block;font-size:11.5px;color:#0D4E31;margin-top:2px;word-break:break-word}
        .tbl-wrap{width:100%;overflow:hidden;border-radius:10px;border:1px solid #CBE0D4;margin:8px 0 12px}
        table{width:100%;border-collapse:collapse;table-layout:fixed}
        th,td{padding:${landscape?'6px 5px':'7px 9px'};border-bottom:1px solid #DFECE5;border-${dir==='rtl'?'left':'right'}:1px solid #E5F0EA;text-align:${dir==='rtl'?'right':'left'};vertical-align:middle;word-wrap:break-word;overflow-wrap:break-word}
        th:last-child,td:last-child{border-${dir==='rtl'?'left':'right'}:0}
        tbody tr:last-child td{border-bottom:0}
        thead th{background:#0D4E31;color:#fff;font-weight:700;font-size:${landscape?'9.8px':'11px'};line-height:1.3;border-bottom:2px solid #D99A1E}
        thead th small{display:block;font-weight:500;color:#F7D07A;font-size:${landscape?'8.6px':'9.8px'};margin-top:1px}
        tbody tr:nth-child(even){background:#F5FAF7}
        td.num,th.num{text-align:${dir==='rtl'?'left':'right'}}
        .pl-cell{text-align:center!important}
        .pl-sar{display:block;font-weight:800;color:#0D4E31;font-size:${landscape?'10.2px':'11px'};white-space:nowrap}
        .pl-idr{display:block;font-size:${landscape?'8.6px':'9.4px'};color:#587366;margin-top:1px;white-space:nowrap}
        .pl-route{font-weight:700;color:#102A1E;font-size:${landscape?'10px':'11px'};line-height:1.3}
        .totals-wrap{display:flex;justify-content:flex-end;margin:6px 0 12px}
        .totals{width:330px;max-width:100%;border:1px solid #C6DDD0;border-radius:11px;overflow:hidden}
        .totals-row{display:flex;justify-content:space-between;gap:10px;padding:7px 12px;border-bottom:1px solid #E4EFE9;font-size:11.5px;background:#fff}
        .totals-row.grand{background:linear-gradient(135deg,#0D4E31,#136942);color:#fff;font-weight:800;font-size:13px;border-bottom:0}
        .totals-row.dp{background:#FEF7E6;color:#7C5006;font-weight:700;border-bottom:0}
        .totals-row.diff{background:#EFF6FF;color:#1E40AF;font-weight:700}
        .two-boxes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:10px}
        .box{background:#F7FBF9;border:1px solid #D8E8DF;border-${dir==='rtl'?'right':'left'}:3.5px solid #136942;border-radius:10px;padding:9px 12px;font-size:11px}
        .box.gold{background:#FFFDF6;border-color:#F0DFB8;border-${dir==='rtl'?'right':'left'}-color:#D99A1E}
        .box b{display:block;color:#0D4E31;font-size:10.5px;margin-bottom:3px;text-transform:uppercase;letter-spacing:.02em}
        .box.gold b{color:#8A5B00}
        .sign-grid{margin-top:16px;display:flex;justify-content:space-between;align-items:flex-end;gap:18px;flex-wrap:wrap;page-break-inside:avoid}
        .sign-grid.right-only{justify-content:flex-end}
        .sign-box{text-align:center;min-width:200px;font-size:11px}
        .sign-line{height:44px;border-bottom:1.5px solid #9EB5A9;margin-bottom:5px}
        .sign-box b{display:block;color:#0D4E31;font-size:12px}
        .sign-box small{color:#587366;font-size:10px}
        .doc-foot{background:#F3F8F5;border-top:1px solid #D7E7DE;padding:8px 18px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:9.8px;color:#4E6B5E}
        @page{size:${pageRule};margin:${pageMargin}}
        @media print{
          html,body{background:#fff!important}
          .sheet-wrap{padding:0}
          .no-print{display:none!important}
          .doc{max-width:none;border-radius:0;box-shadow:none;border:0}
          tr, .box, .totals, .sign-grid{page-break-inside:avoid}
        }
      </style></head><body>
      <div class="sheet-wrap">
        <div class="no-print">
          <span><b>Siap Cetak / Simpan PDF</b> (${landscape?'A4 Landscape — Semua kolom pas di kertas':'A4 Portrait'}) · Pastikan opsi <i>Background graphics</i> aktif saat Save as PDF.</span>
          <div class="np-btns">
            <button type="button" onclick="window.print()">Cetak / Simpan PDF</button>
            <button type="button" class="ghost" onclick="window.close()">Tutup</button>
          </div>
        </div>
        <div class="doc">
          ${o.bodyHtml||''}
          <div class="doc-foot">
            <span>${esc(footerLeft)}</span>
            <span>ufuqalmanasik.id · Connecting People, Delivering Excellence</span>
          </div>
        </div>
      </div></body></html>`);
    w.document.close();
    setTimeout(()=>{try{w.focus();w.print();}catch(_e){}},320);
  }

  /* ===== 1. INVOICE RESMI (SETELAH PESANAN DISETUJUI — SEMUA PIC BIDANG) ===== */
  function buildInvoiceWaText(o){
    const inv=normalizeInvoice(o);
    const sisa=Math.max(0,inv.total-inv.paid);
    const contact=siteContact();
    const trackLink=(location.origin||'').replace(/\/$/,'')+'/#/lacak';
    const lines=[
      '*INVOICE RESMI — UFUQ ALMANASIK*',
      'شركة أفق المناسك للخدمات التجارية',
      '',
      'Kepada Yth.: *'+(o.name||'Pemesan')+'*',
      'No. Pesanan: '+o.id,
      'No. Invoice: *'+inv.no+'*',
      'Bidang: '+divisionLabel(o.division),
      'Layanan: '+(o.service||'—')+(o.pkg&&o.pkg!=='—'?' ('+o.pkg+')':''),
      'Jemaah: '+(o.pax||1)+' pax · Target: '+(o.date||'—'),
      '',
      'Total Tagihan: *'+fmtMoney(inv.total,inv.currency)+'*',
      'Sudah Dibayar: '+fmtMoney(inv.paid,inv.currency),
      'Sisa Tagihan: *'+fmtMoney(sisa,inv.currency)+'*',
      'Status: '+invoiceStatusLabel(inv.status),
      'Jatuh Tempo: '+(inv.due?fmtDate(inv.due):'—')
    ];
    if(inv.notes){lines.push('');lines.push('Catatan Pembayaran: '+inv.notes);}
    lines.push('');
    lines.push('Pantau status & cetak invoice melalui: '+trackLink);
    lines.push('Kontak Resmi: '+contact.whatsapp);
    return lines.join('\n');
  }

  function printOfficialInvoicePdf(orderId){
    const o=(orders||[]).find(x=>x.id===orderId);
    if(!o){toast('Order tidak ditemukan.');return;}
    const inv=normalizeInvoice(o);
    const sisa=Math.max(0,inv.total-inv.paid);
    const contact=siteContact();
    const logoUrl=location.origin+'/assets/img/brand-logo.webp';
    const badgeCls=inv.status==='paid'?'paid':(inv.status==='unpaid'||inv.status==='partial'?'unpaid':'');
    const items=(inv.items&&inv.items.length)?inv.items:[{label:o.service||'Layanan Ufuq Almanasik',qty:1,unitPrice:inv.total,total:inv.total}];
    const rows=items.map((it,i)=>`<tr>
      <td style="width:7%;text-align:center">${i+1}</td>
      <td style="width:45%"><b>${esc(it.label||o.service||'Layanan')}</b></td>
      <td class="num" style="width:10%">${esc(String(it.qty||1))}</td>
      <td class="num" style="width:19%">${esc(fmtMoney(it.unitPrice||0,inv.currency))}</td>
      <td class="num" style="width:19%"><b>${esc(fmtMoney(it.total||0,inv.currency))}</b></td>
    </tr>`).join('');
    const u=authUser();
    const signer=u?(u.name+' — '+(u.division?'PIC '+divisionLabel(u.division):'Super Admin')):'PIC '+divisionLabel(o.division);
    const bodyHtml=`
      <div class="hero-band"><div class="hero-band-in">
        <div class="lh-brand">
          <div class="lh-logo"><img src="${esc(logoUrl)}" alt="Ufuq Almanasik"></div>
          <div><h1>UFUQ ALMANASIK</h1><span class="ar">شركة أفق المناسك للخدمات التجارية</span><span class="tag">Layanan Haji · Umroh · Tanah Suci</span></div>
        </div>
        <div class="lh-meta">
          <div><b>No. Invoice:</b> ${esc(inv.no)}</div>
          <div><b>Tanggal Terbit:</b> ${esc(fmtDate(inv.issued||nowISO()))}</div>
          <div><b>Jatuh Tempo:</b> ${inv.due?esc(fmtDate(inv.due)):'—'}</div>
          <div>WA: ${esc(contact.whatsapp)} · ${esc(contact.email)}</div>
        </div>
      </div></div>
      <div class="title-ribbon">
        <div><h2>INVOICE RESMI PEMESANAN</h2><p>Dokumen tagihan resmi yang diterbitkan setelah verifikasi &amp; persetujuan PIC Ufuq Almanasik</p></div>
        <span class="doc-badge ${badgeCls}">${esc(invoiceStatusLabel(inv.status))}</span>
      </div>
      <div class="doc-body">
        <div class="meta-grid">
          <div><span>Kepada Yth. (Pemesan)</span><b>${esc(o.name||'—')}${o.company?' · '+esc(o.company):''}</b></div>
          <div><span>No. WhatsApp / Kota</span><b>${esc(o.phone||'—')} · ${esc(o.city||'—')}</b></div>
          <div><span>Nomor Pesanan</span><b>${esc(o.id)}</b></div>
          <div><span>Bidang PIC Penanggung Jawab</span><b>${esc(divisionLabel(o.division))}</b></div>
          <div><span>Layanan &amp; Paket</span><b>${esc(o.service||'—')}${o.pkg&&o.pkg!=='—'?' · '+esc(o.pkg):''}</b></div>
          <div><span>Jumlah Jemaah &amp; Target</span><b>${esc(String(o.pax||1))} pax (${o.kind==='grup'?'Grup':'Individu'}) · ${esc(o.date||'—')}</b></div>
        </div>
        <div class="tbl-wrap"><table>
          <thead><tr><th style="width:7%;text-align:center">#</th><th style="width:45%">Deskripsi Layanan</th><th class="num" style="width:10%">Qty</th><th class="num" style="width:19%">Harga Satuan</th><th class="num" style="width:19%">Subtotal</th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>
        <div class="totals-wrap"><div class="totals">
          <div class="totals-row"><span>Subtotal</span><b>${esc(fmtMoney(inv.subtotal||inv.total,inv.currency))}</b></div>
          ${inv.discount>0?`<div class="totals-row"><span>Diskon</span><b>-${esc(fmtMoney(inv.discount,inv.currency))}</b></div>`:''}
          <div class="totals-row grand"><span>TOTAL TAGIHAN</span><span>${esc(fmtMoney(inv.total,inv.currency))}</span></div>
          <div class="totals-row"><span>Sudah Dibayar</span><b>${esc(fmtMoney(inv.paid,inv.currency))}</b></div>
          <div class="totals-row dp"><span>SISA PELUNASAN</span><span>${esc(fmtMoney(sisa,inv.currency))}</span></div>
        </div></div>
        <div class="two-boxes">
          <div class="box"><b>Catatan &amp; Instruksi Pembayaran</b><div>${esc(inv.notes||'Pembayaran dilakukan ke rekening resmi Ufuq Almanasik. Mohon cantumkan nomor invoice pada berita transfer dan kirimkan bukti bayar ke PIC terkait.')}</div></div>
          <div class="box gold"><b>Verifikasi &amp; Pelacakan Online</b><div>Status pembayaran dan perkembangan layanan dapat dipantau kapan saja di <b>ufuqalmanasik.id/#/lacak</b> menggunakan kode pesanan <b>${esc(o.id)}</b>.</div></div>
        </div>
        <div class="sign-grid right-only">
          <div class="sign-box"><div>Disetujui &amp; Diterbitkan oleh,</div><div class="sign-line"></div><b>${esc(signer)}</b><small>Ufuq Almanasik · ${esc(contact.whatsapp)}</small></div>
        </div>
      </div>`;
    ufuqOpenPdfDoc({title:'Invoice '+inv.no+' — Ufuq Almanasik',bodyHtml,dir:'ltr',landscape:false});
  }

  async function sendInvoiceWa(orderId){
    const o=(orders||[]).find(x=>x.id===orderId);
    if(!o||!canOperateOrder(o)){toast('Anda tidak berwenang mengirim invoice order ini.');return;}
    const inv=normalizeInvoice(o);
    addOrderEvent(o,'invoice','Invoice '+inv.no+' ('+fmtMoney(inv.total,inv.currency)+') dikirim ke pemesan via WhatsApp.',authUser()?authUser().name:'PIC');
    await saveOrders();
    window.open(waUrl(o.phone,buildInvoiceWaText(o)),'_blank','noopener');
    renderAdmin();
    toast('Invoice '+inv.no+' dibuka di WhatsApp & dicatat pada riwayat order.');
  }

  /* ===== MODAL COMPOSER BERSAMA (REVISI PENAWARAN & SURAT PENUGASAN) ===== */
  function ensureDocModal(){
    let back=document.getElementById('ufuqDocModal');
    if(back)return back;
    back=document.createElement('div');
    back.id='ufuqDocModal';
    back.className='modal-back';
    back.innerHTML=`<div class="modal ufuq-doc-modal" role="dialog" aria-modal="true" aria-labelledby="ufuqDocModalTitle">
      <div class="modal-head">
        <h2 id="ufuqDocModalTitle">Dokumen Operasional</h2>
        <button type="button" class="icon-btn" data-doc-close aria-label="Tutup">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <div id="ufuqDocModalBody"></div>
    </div>`;
    document.body.appendChild(back);
    back.addEventListener('click',e=>{if(e.target===back||e.target.closest('[data-doc-close]'))closeDocModal();});
    return back;
  }
  function closeDocModal(){
    const back=document.getElementById('ufuqDocModal');
    if(back)back.classList.remove('open');
    document.documentElement.classList.remove('modal-open');
  }

  /* ===== 2. PENAWARAN / REVISI HARGA SEBELUM PERSETUJUAN (SEMUA PIC BIDANG) ===== */
  function openPriceRevisionModal(orderId){
    const o=(orders||[]).find(x=>x.id===orderId);
    if(!o||!canOperateOrder(o)){toast('Anda tidak berwenang membuat penawaran revisi untuk order ini.');return;}
    const inv=normalizeInvoice(o);
    const prev=o.priceRevision||{};
    const origAmt=Number(prev.originalAmount||inv.total||o.amount||0);
    const newAmt=Number(prev.revisedAmount||origAmt);
    const cur=prev.currency||inv.currency||'IDR';
    const docNo=prev.docNo||makeCode('PNW');
    const back=ensureDocModal();
    document.getElementById('ufuqDocModalTitle').textContent='Penawaran & Revisi Harga — '+o.id;
    document.getElementById('ufuqDocModalBody').innerHTML=`
      <p style="font-size:12.5px;color:var(--muted);margin:0 0 12px">Gunakan formulir ini jika terdapat <b>kenaikan tarif musim ramai, perubahan kurs, upgrade layanan, atau selisih harga</b> sebelum pesanan disetujui. Pemesan akan menerima surat penawaran resmi untuk konfirmasi.</p>
      <form id="docRevForm" data-order-id="${esc(o.id)}">
        <div class="form-grid">
          <div class="field"><label>No. Surat Penawaran</label><input name="docNo" value="${esc(docNo)}" required></div>
          <div class="field"><label>Mata Uang</label><select name="currency"><option value="IDR"${cur==='IDR'?' selected':''}>IDR (Rp)</option><option value="SAR"${cur==='SAR'?' selected':''}>SAR</option></select></div>
          <div class="field"><label>Estimasi Awal</label><input name="originalAmount" type="number" min="0" inputmode="numeric" value="${origAmt}"></div>
          <div class="field"><label>Harga Penawaran Final / Revisi *</label><input name="revisedAmount" type="number" min="0" inputmode="numeric" value="${newAmt}" required></div>
          <div class="field"><label>Masa Berlaku (hari)</label><input name="validDays" type="number" min="1" max="30" value="${esc(String(prev.validDays||3))}"></div>
          <div class="field"><label>Status Konfirmasi Pemesan</label><select name="revStatus"><option value="sent"${prev.status==='sent'?' selected':''}>Menunggu Konfirmasi Pemesan</option><option value="agreed"${prev.status==='agreed'?' selected':''}>Disetujui Pemesan (Siap Approve)</option></select></div>
        </div>
        <div class="field"><label>Alasan Penyesuaian / Kenaikan Harga *</label><textarea name="reason" rows="2" required placeholder="Contoh: Penyesuaian tarif hotel/armada musim Ramadhan, perubahan kurs SAR, atau upgrade kapasitas armada sesuai jumlah koper.">${esc(prev.reason||'')}</textarea></div>
        <div class="field"><label>Rincian Tambahan / Fasilitas (opsional)</label><textarea name="details" rows="2" placeholder="Contoh: Sudah termasuk BBM, parkir, tol, dan pendampingan lapangan.">${esc(prev.details||'')}</textarea></div>
        <div class="pitch-actions">
          <button type="submit" class="btn btn-primary btn-sm" data-rev-act="save">Simpan Revisi Penawaran</button>
          <button type="submit" class="btn btn-gold btn-sm" data-rev-act="pdf">Simpan &amp; Cetak PDF</button>
          <button type="submit" class="btn btn-ghost btn-sm" data-rev-act="wa">Simpan &amp; Kirim WA Pemesan</button>
        </div>
      </form>`;
    back.classList.add('open');
    document.documentElement.classList.add('modal-open');
  }

  function buildRevisionWaText(o, rev){
    const diff=rev.revisedAmount-rev.originalAmount;
    const diffStr=(diff>=0?'+':'-')+fmtMoney(Math.abs(diff),rev.currency);
    const contact=siteContact();
    return [
      '*SURAT PENAWARAN / PENYESUAIAN HARGA — UFUQ ALMANASIK*',
      'No. Dokumen: *'+rev.docNo+'* · Ref. Order: '+o.id,
      '',
      'Kepada Yth.: *'+(o.name||'Pemesan')+'*',
      'Bidang: '+divisionLabel(o.division)+' · Layanan: '+(o.service||'—'),
      '',
      'Estimasi Awal: '+fmtMoney(rev.originalAmount,rev.currency),
      'Penawaran Terbaru: *'+fmtMoney(rev.revisedAmount,rev.currency)+'* (Selisih: '+diffStr+')',
      'Alasan Penyesuaian: '+rev.reason,
      rev.details?('Keterangan: '+rev.details):'',
      '',
      'Penawaran ini berlaku '+rev.validDays+' hari sejak diterbitkan. Mohon konfirmasi persetujuan Bapak/Ibu agar kami dapat segera menyetujui pesanan & menerbitkan invoice resmi.',
      'PIC '+divisionLabel(o.division)+' · WA: '+contact.whatsapp
    ].filter(Boolean).join('\n');
  }

  function printPriceRevisionPdf(o, rev){
    const contact=siteContact();
    const logoUrl=location.origin+'/assets/img/brand-logo.webp';
    const diff=rev.revisedAmount-rev.originalAmount;
    const diffStr=(diff>=0?'+':'-')+fmtMoney(Math.abs(diff),rev.currency);
    const validUntil=new Date(Date.now()+(Math.max(1,Number(rev.validDays)||3)*86400000)).toISOString();
    const u=authUser();
    const signer=u?(u.name+' — '+(u.division?'PIC '+divisionLabel(u.division):'Super Admin')):'PIC '+divisionLabel(o.division);
    const bodyHtml=`
      <div class="hero-band"><div class="hero-band-in">
        <div class="lh-brand">
          <div class="lh-logo"><img src="${esc(logoUrl)}" alt="Ufuq Almanasik"></div>
          <div><h1>UFUQ ALMANASIK</h1><span class="ar">شركة أفق المناسك للخدمات التجارية</span><span class="tag">Penawaran &amp; Konfirmasi Harga Resmi</span></div>
        </div>
        <div class="lh-meta">
          <div><b>No. Penawaran:</b> ${esc(rev.docNo)}</div>
          <div><b>Tanggal:</b> ${esc(fmtDate(rev.updatedAt||nowISO()))}</div>
          <div><b>Berlaku s.d.:</b> ${esc(fmtDate(validUntil))}</div>
          <div>WA: ${esc(contact.whatsapp)}</div>
        </div>
      </div></div>
      <div class="title-ribbon">
        <div><h2>SURAT PENAWARAN &amp; PENYESUAIAN HARGA</h2><p>Konfirmasi perbedaan / penyesuaian tarif sebelum persetujuan final pesanan</p></div>
        <span class="doc-badge rev">Menunggu Konfirmasi Pemesan</span>
      </div>
      <div class="doc-body">
        <div class="meta-grid">
          <div><span>Kepada Yth.</span><b>${esc(o.name||'—')}${o.company?' · '+esc(o.company):''}</b></div>
          <div><span>No. WhatsApp</span><b>${esc(o.phone||'—')}</b></div>
          <div><span>Ref. Pesanan</span><b>${esc(o.id)}</b></div>
          <div><span>Bidang PIC</span><b>${esc(divisionLabel(o.division))}</b></div>
          <div><span>Layanan &amp; Paket</span><b>${esc(o.service||'—')}${o.pkg&&o.pkg!=='—'?' · '+esc(o.pkg):''}</b></div>
          <div><span>Jemaah &amp; Jadwal</span><b>${esc(String(o.pax||1))} pax · ${esc(o.date||'—')}</b></div>
        </div>
        <div class="tbl-wrap"><table>
          <thead><tr><th style="width:58%">Komponen Penawaran</th><th class="num" style="width:42%">Nominal (${esc(rev.currency)})</th></tr></thead>
          <tbody>
            <tr><td><b>Estimasi Awal Pesanan</b></td><td class="num">${esc(fmtMoney(rev.originalAmount,rev.currency))}</td></tr>
            <tr><td><b>Selisih / Penyesuaian Tarif</b><br><small style="color:#587366">${esc(rev.reason)}</small></td><td class="num"><b>${esc(diffStr)}</b></td></tr>
          </tbody>
        </table></div>
        <div class="totals-wrap"><div class="totals">
          <div class="totals-row"><span>Estimasi Awal</span><b>${esc(fmtMoney(rev.originalAmount,rev.currency))}</b></div>
          <div class="totals-row diff"><span>Penyesuaian</span><b>${esc(diffStr)}</b></div>
          <div class="totals-row grand"><span>HARGA PENAWARAN FINAL</span><span>${esc(fmtMoney(rev.revisedAmount,rev.currency))}</span></div>
        </div></div>
        <div class="box gold"><b>Alasan Penyesuaian &amp; Keterangan</b><div>${esc(rev.reason)}${rev.details?('<br><br>'+esc(rev.details)):''}</div></div>
        <div class="box" style="margin-top:10px"><b>Konfirmasi Persetujuan</b><div>Apabila Bapak/Ibu menyetujui penawaran di atas, silakan membalas konfirmasi melalui WhatsApp resmi kami di <b>${esc(contact.whatsapp)}</b> agar PIC dapat menyetujui pesanan dan menerbitkan Invoice resmi.</div></div>
        <div class="sign-grid right-only">
          <div class="sign-box"><div>Hormat kami,</div><div class="sign-line"></div><b>${esc(signer)}</b><small>Ufuq Almanasik · ${esc(contact.email)}</small></div>
        </div>
      </div>`;
    ufuqOpenPdfDoc({title:'Penawaran Revisi '+rev.docNo+' — Ufuq Almanasik',bodyHtml,dir:'ltr',landscape:false});
  }

  /* ===== 3. SURAT PENUGASAN RESMI (SUPIR, PETUGAS CHECK-IN HOTEL, MUTHAWWIF, DLL.) ===== */
  function openAssignmentModal(orderId){
    const o=(orders||[]).find(x=>x.id===orderId);
    if(!o||!canOperateOrder(o)){toast('Anda tidak berwenang menerbitkan surat penugasan untuk order ini.');return;}
    const u=authUser();
    const divId=(u&&u.division&&u.role!=='super_admin')?u.division:o.division;
    const preset=ROLE_PRESETS[divId]||ROLE_PRESETS.customer_service;
    const th=(o.handoffs&&o.handoffs.transport)||{};
    const tb=o.transportBrief||{};
    const docNo=makeCode('ST');
    const preStaff=(divId==='transport'&&th.driverInfo)?th.driverInfo:'';
    const preLoc=tb.from&&tb.from!=='—'?(tb.from+(tb.to&&tb.to!=='—'?' → '+tb.to:'')):(tb.hotels||'Makkah / Madinah / Jeddah');
    const preAsset=(divId==='transport'&&(th.vehicleName||tb.vehName))?(th.vehicleName||tb.vehName):(o.pkg&&o.pkg!=='—'?o.pkg:'');
    const back=ensureDocModal();
    document.getElementById('ufuqDocModalTitle').textContent='Buat Surat Penugasan — '+o.id;
    document.getElementById('ufuqDocModalBody').innerHTML=`
      <p style="font-size:12.5px;color:var(--muted);margin:0 0 12px">Terbitkan <b>Surat Penugasan resmi</b> untuk petugas lapangan yang bertugas pada order ini (Supir/Armada, Petugas Check-in Hotel, Petugas Visa, Muthawwif, atau Handling Bandara).</p>
      <form id="docAssignForm" data-order-id="${esc(o.id)}">
        <div class="form-grid">
          <div class="field"><label>No. Surat Penugasan</label><input name="docNo" value="${esc(docNo)}" required></div>
          <div class="field"><label>Bidang Tugas</label><select name="division">${DIVISIONS.map(d=>`<option value="${d.id}"${d.id===divId?' selected':''}>${esc(d.label)}</option>`).join('')}</select></div>
          <div class="field"><label>Nama Petugas / Supir *</label><input name="staffName" value="${esc(preStaff)}" required placeholder="Mis. Abu Ahmad / Ust. Fauzi / Staf Hotel"></div>
          <div class="field"><label>Peran / Jabatan Tugas *</label><input name="staffRole" value="${esc(preset.role)}" required></div>
          <div class="field"><label>No. WhatsApp Petugas</label><input name="staffPhone" type="tel" placeholder="+966 5x / 08xx"></div>
          <div class="field"><label>Jadwal &amp; Jam Pelaksanaan</label><input name="schedule" value="${esc(o.date||'Sesuai jadwal konfirmasi')}" placeholder="Mis. 20 Des 2026 · 08:00 WAS"></div>
          <div class="field"><label>Lokasi / Hotel / Rute Tugas</label><input name="location" value="${esc(preLoc)}" placeholder="Mis. Bandara Jeddah T1 → Hotel Makkah"></div>
          <div class="field"><label>Unit Armada / Kode Voucher / Referensi</label><input name="assetRef" value="${esc(preAsset)}" placeholder="Mis. Hiace 2025 Plat ABC-123 / Voucher #8821"></div>
        </div>
        <div class="field"><label>Uraian Tugas Utama *</label><textarea name="instructions" rows="2" required>${esc(preset.task)}</textarea></div>
        <div class="field"><label>Checklist Standar Operasional (SOP Lapangan)</label><textarea name="checklist" rows="2">${esc(preset.checklist)}</textarea></div>
        <div class="pitch-actions">
          <button type="submit" class="btn btn-primary btn-sm" data-asg-act="pdf">Simpan &amp; Cetak PDF Surat Tugas</button>
          <button type="submit" class="btn btn-gold btn-sm" data-asg-act="wa">Simpan &amp; Kirim WA Petugas</button>
          <button type="submit" class="btn btn-ghost btn-sm" data-asg-act="save">Simpan Saja</button>
        </div>
      </form>`;
    back.classList.add('open');
    document.documentElement.classList.add('modal-open');
  }

  function buildAssignmentWaText(o, asg){
    const contact=siteContact();
    return [
      '*SURAT PENUGASAN RESMI — UFUQ ALMANASIK*',
      'No. Surat: *'+asg.docNo+'*',
      'Bidang: '+divisionLabel(asg.division),
      '',
      'Kepada Petugas: *'+asg.staffName+'* ('+asg.staffRole+')',
      'Ref. Pesanan: '+o.id,
      'Tamu / Jemaah: *'+(o.name||'—')+'* ('+(o.pax||1)+' pax · WA: '+(o.phone||'—')+')',
      'Jadwal: '+(asg.schedule||'—'),
      'Lokasi / Rute: '+(asg.location||'—'),
      asg.assetRef?('Armada / Voucher / Ref: '+asg.assetRef):'',
      '',
      '*Uraian Tugas:*',
      asg.instructions,
      asg.checklist?('\n*Checklist SOP:*\n'+asg.checklist):'',
      '',
      'Mohon konfirmasi penerimaan tugas ini dan laporkan update pelaksanaan ke PIC '+divisionLabel(asg.division)+' ('+contact.whatsapp+').'
    ].filter(Boolean).join('\n');
  }

  function printAssignmentPdf(o, asg){
    const contact=siteContact();
    const logoUrl=location.origin+'/assets/img/brand-logo.webp';
    const bodyHtml=`
      <div class="hero-band"><div class="hero-band-in">
        <div class="lh-brand">
          <div class="lh-logo"><img src="${esc(logoUrl)}" alt="Ufuq Almanasik"></div>
          <div><h1>UFUQ ALMANASIK</h1><span class="ar">شركة أفق المناسك للخدمات التجارية</span><span class="tag">Operasional Lapangan · Indonesia – Makkah – Madinah</span></div>
        </div>
        <div class="lh-meta">
          <div><b>No. Surat Tugas:</b> ${esc(asg.docNo)}</div>
          <div><b>Tanggal Terbit:</b> ${esc(fmtDate(asg.issuedAt||nowISO()))}</div>
          <div><b>Ref. Pesanan:</b> ${esc(o.id)}</div>
          <div>Hotline PIC: ${esc(contact.whatsapp)}</div>
        </div>
      </div></div>
      <div class="title-ribbon">
        <div><h2>SURAT PENUGASAN OPERASIONAL</h2><p>Perintah kerja resmi bidang ${esc(divisionLabel(asg.division))} — Ufuq Almanasik</p></div>
        <span class="doc-badge">${esc(asg.staffRole)}</span>
      </div>
      <div class="doc-body">
        <div class="meta-grid">
          <div><span>Petugas yang Ditugaskan</span><b>${esc(asg.staffName)}</b></div>
          <div><span>Jabatan / Peran Tugas</span><b>${esc(asg.staffRole)}</b></div>
          <div><span>No. WhatsApp Petugas</span><b>${esc(asg.staffPhone||'—')}</b></div>
          <div><span>Jadwal Pelaksanaan</span><b>${esc(asg.schedule||'—')}</b></div>
          <div><span>Lokasi / Hotel / Rute</span><b>${esc(asg.location||'—')}</b></div>
          <div><span>Armada / Kode Voucher / Ref.</span><b>${esc(asg.assetRef||'—')}</b></div>
        </div>
        <div class="tbl-wrap"><table>
          <thead><tr><th style="width:28%">Data Jemaah / Tamu</th><th style="width:72%">Detail Pesanan</th></tr></thead>
          <tbody>
            <tr><td><b>Nama Pemesan / Ketua Grup</b></td><td>${esc(o.name||'—')}${o.company?' ('+esc(o.company)+')':''} · WA: ${esc(o.phone||'—')}</td></tr>
            <tr><td><b>Layanan &amp; Paket</b></td><td>${esc(o.service||'—')}${o.pkg&&o.pkg!=='—'?' · '+esc(o.pkg):''}</td></tr>
            <tr><td><b>Jumlah Jemaah</b></td><td>${esc(String(o.pax||1))} orang (${o.kind==='grup'?'Rombongan Grup':'Individu'})</td></tr>
            <tr><td><b>Catatan Khusus Jemaah</b></td><td>${esc(o.note||'Tidak ada catatan khusus')}</td></tr>
          </tbody>
        </table></div>
        <div class="box"><b>Uraian Tugas &amp; Instruksi Pelaksanaan</b><div>${esc(asg.instructions)}</div></div>
        ${asg.checklist?`<div class="box gold" style="margin-top:10px"><b>Checklist SOP Lapangan Wajib</b><div>${esc(asg.checklist)}</div></div>`:''}
        <div class="sign-grid">
          <div class="sign-box"><div>Penerima Tugas,</div><div class="sign-line"></div><b>${esc(asg.staffName)}</b><small>${esc(asg.staffRole)}</small></div>
          <div class="sign-box"><div>Diterbitkan oleh,</div><div class="sign-line"></div><b>${esc(asg.issuedBy||'PIC '+divisionLabel(asg.division))}</b><small>PIC ${esc(divisionLabel(asg.division))} · Ufuq Almanasik</small></div>
        </div>
      </div>`;
    ufuqOpenPdfDoc({title:'Surat Penugasan '+asg.docNo+' — Ufuq Almanasik',bodyHtml,dir:'ltr',landscape:false});
  }

  /* ===== EVENT DELEGATION ===== */
  let pendingSubmitAction='save';
  document.addEventListener('click',e=>{
    const revBtn=e.target.closest('[data-rev-act]');
    if(revBtn)pendingSubmitAction=revBtn.dataset.revAct||'save';
    const asgBtn=e.target.closest('[data-asg-act]');
    if(asgBtn)pendingSubmitAction=asgBtn.dataset.asgAct||'save';

    const invPdf=e.target.closest('[data-doc-inv-pdf]');
    if(invPdf){printOfficialInvoicePdf(invPdf.dataset.docInvPdf);return;}
    const invWa=e.target.closest('[data-doc-inv-wa]');
    if(invWa){sendInvoiceWa(invWa.dataset.docInvWa);return;}
    const openRev=e.target.closest('[data-doc-rev-open]');
    if(openRev){openPriceRevisionModal(openRev.dataset.docRevOpen);return;}
    const openAsg=e.target.closest('[data-doc-asg-open]');
    if(openAsg){openAssignmentModal(openAsg.dataset.docAsgOpen);return;}
    const asgReprint=e.target.closest('[data-doc-asg-pdf]');
    if(asgReprint){
      const o=(orders||[]).find(x=>x.id===asgReprint.dataset.orderId);
      const asg=o&&Array.isArray(o.assignments)?o.assignments.find(a=>a.docNo===asgReprint.dataset.docAsgPdf):null;
      if(o&&asg)printAssignmentPdf(o,asg);
      return;
    }
    const asgWa=e.target.closest('[data-doc-asg-wa]');
    if(asgWa){
      const o=(orders||[]).find(x=>x.id===asgWa.dataset.orderId);
      const asg=o&&Array.isArray(o.assignments)?o.assignments.find(a=>a.docNo===asgWa.dataset.docAsgWa):null;
      if(o&&asg)window.open(waUrl(asg.staffPhone,buildAssignmentWaText(o,asg)),'_blank','noopener');
      return;
    }
  });

  document.addEventListener('change',e=>{
    if(e.target.matches('#docAssignForm select[name="division"]')){
      const form=e.target.closest('form');
      const preset=ROLE_PRESETS[e.target.value]||ROLE_PRESETS.customer_service;
      if(form){
        const rIn=form.querySelector('input[name="staffRole"]');
        const iIn=form.querySelector('textarea[name="instructions"]');
        const cIn=form.querySelector('textarea[name="checklist"]');
        if(rIn)rIn.value=preset.role;
        if(iIn)iIn.value=preset.task;
        if(cIn)cIn.value=preset.checklist;
      }
    }
  });

  document.addEventListener('submit',async e=>{
    if(e.target.id==='docRevForm'){
      e.preventDefault();
      const orderId=e.target.dataset.orderId;
      const o=(orders||[]).find(x=>x.id===orderId);
      if(!o)return;
      const fd=new FormData(e.target);
      const rev={
        docNo:String(fd.get('docNo')||'').trim()||makeCode('PNW'),
        currency:String(fd.get('currency')||'IDR')==='SAR'?'SAR':'IDR',
        originalAmount:Math.max(0,parseInt(String(fd.get('originalAmount')||'0').replace(/\D/g,''),10)||0),
        revisedAmount:Math.max(0,parseInt(String(fd.get('revisedAmount')||'0').replace(/\D/g,''),10)||0),
        validDays:Math.max(1,parseInt(String(fd.get('validDays')||'3'),10)||3),
        status:String(fd.get('revStatus')||'sent'),
        reason:String(fd.get('reason')||'').trim(),
        details:String(fd.get('details')||'').trim(),
        updatedAt:nowISO(),
        updatedBy:authUser()?authUser().name:'PIC'
      };
      if(!rev.reason){toast('Isi alasan penyesuaian / kenaikan harga.');return;}
      o.priceRevision=rev;
      if(rev.status==='agreed'&&rev.revisedAmount>0){
        o.amount=rev.revisedAmount;
        const inv=normalizeInvoice(o);
        inv.total=rev.revisedAmount;inv.subtotal=rev.revisedAmount;inv.currency=rev.currency;
        if(inv.items&&inv.items.length===1){inv.items[0].unitPrice=rev.revisedAmount;inv.items[0].total=rev.revisedAmount;}
        o.invoice=inv;
      }
      addOrderEvent(o,'update','Surat Penawaran/Revisi Harga '+rev.docNo+': '+fmtMoney(rev.originalAmount,rev.currency)+' → '+fmtMoney(rev.revisedAmount,rev.currency)+' ('+rev.reason+').',authUser()?authUser().name:'PIC');
      await saveOrders();
      closeDocModal();
      renderAdmin();
      if(pendingSubmitAction==='pdf')printPriceRevisionPdf(o,rev);
      else if(pendingSubmitAction==='wa')window.open(waUrl(o.phone,buildRevisionWaText(o,rev)),'_blank','noopener');
      toast('Penawaran revisi '+rev.docNo+' tersimpan.');
      return;
    }
    if(e.target.id==='docAssignForm'){
      e.preventDefault();
      const orderId=e.target.dataset.orderId;
      const o=(orders||[]).find(x=>x.id===orderId);
      if(!o)return;
      const fd=new FormData(e.target);
      const u=authUser();
      const asg={
        docNo:String(fd.get('docNo')||'').trim()||makeCode('ST'),
        division:String(fd.get('division')||o.division),
        staffName:String(fd.get('staffName')||'').trim(),
        staffRole:String(fd.get('staffRole')||'').trim(),
        staffPhone:String(fd.get('staffPhone')||'').trim(),
        schedule:String(fd.get('schedule')||'').trim(),
        location:String(fd.get('location')||'').trim(),
        assetRef:String(fd.get('assetRef')||'').trim(),
        instructions:String(fd.get('instructions')||'').trim(),
        checklist:String(fd.get('checklist')||'').trim(),
        issuedAt:nowISO(),
        issuedBy:u?u.name:'PIC'
      };
      if(!asg.staffName||!asg.instructions){toast('Isi nama petugas dan uraian tugas.');return;}
      o.assignments=Array.isArray(o.assignments)?o.assignments:[];
      o.assignments.unshift(asg);
      addOrderEvent(o,'coord','[Surat Penugasan '+asg.docNo+'] Ditugaskan kepada '+asg.staffName+' ('+asg.staffRole+') · '+asg.location,u?u.name:'PIC');
      o.events[o.events.length-1].visible=false;
      await saveOrders();
      closeDocModal();
      renderAdmin();
      if(pendingSubmitAction==='pdf')printAssignmentPdf(o,asg);
      else if(pendingSubmitAction==='wa')window.open(waUrl(asg.staffPhone,buildAssignmentWaText(o,asg)),'_blank','noopener');
      toast('Surat Penugasan '+asg.docNo+' diterbitkan.');
      return;
    }
  });

  window.ufuqOpenPdfDoc=ufuqOpenPdfDoc;
  window.printOfficialInvoicePdf=printOfficialInvoicePdf;
  window.openPriceRevisionModal=openPriceRevisionModal;
  window.openAssignmentModal=openAssignmentModal;
})();
