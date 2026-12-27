/* ============================================================================
   UFUQ ALMANASIK — Form Khusus & Generator PDF PAKET INFO (PIC Visa & Dokumen)
   Header "BRIGHT UMRAH COMPANY", kedua logo, dan struktur 6 tabel TERKUNCI
   sesuai standar resmi; hanya isi konten yang berubah dari form pengisian.
   ============================================================================ */
(function(){
  'use strict';

  function escH(s){
    return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function waLink(phone,text){
    let d=String(phone||'').replace(/\D/g,'');
    if(d.startsWith('0'))d='62'+d.slice(1);
    return ['https:','','wa.me',d].join('/')+'?text='+encodeURIComponent(text||'');
  }
  function formatIndoDate(d){
    try{
      return new Date(d||Date.now()).toLocaleDateString('id-ID',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
    }catch(e){return String(d||'');}
  }
  function parseFlightSnippet(str, fallbackFrom, fallbackTo){
    const s=String(str||'').trim();
    const row={from:fallbackFrom||'',to:fallbackTo||'',date:'',etd:'',eta:'',carrier:'',flightNo:'',remarks:''};
    if(!s)return row;
    const rt=s.match(/\b([A-Z]{3})\s*[-–—>\/]\s*([A-Z]{3})\b/);
    if(rt){row.from=rt[1];row.to=rt[2];}
    const fn=s.match(/\b([A-Z]{2})\s*[-]?\s*(\d{2,4})\b/);
    if(fn){row.flightNo=fn[1]+' '+fn[2];}
    const tm=s.match(/(\d{1,2}[:.]\d{2})\s*[-–—]\s*(\d{1,2}[:.]\d{2})/);
    if(tm){row.etd=tm[1].replace('.',':');row.eta=tm[2].replace('.',':');}
    const dt=s.match(/(\d{1,2}[-\s][A-Za-z]{3,}[-\s]\d{2,4}|\d{4}-\d{2}-\d{2})/);
    if(dt){row.date=dt[1];}
    const carr=s.match(/\b(SAUDIA|GARUDA|LION|ETIHAD|EMIRATES|QATAR|OMAN|SCOOT|INDIGO|BATIK|CITILINK|TURKISH|ROYAL\s+JORDANIAN|MALAYSIA)\b/i);
    if(carr){row.carrier=carr[1].toUpperCase();}
    if(!row.carrier&&!row.flightNo){row.remarks=s;}
    return row;
  }

  function defaultData(o){
    const existing=(o&&o.handoffs&&o.handoffs.visa&&o.handoffs.visa.paketInfo)||null;
    if(existing&&typeof existing==='object'){
      const copy=JSON.parse(JSON.stringify(existing));
      while((copy.flights||[]).length<3)(copy.flights=copy.flights||[]).push({from:'',to:'',date:'',etd:'',eta:'',carrier:'',flightNo:'',remarks:''});
      while((copy.transports||[]).length<5)(copy.transports=copy.transports||[]).push({date:'',from:'',to:'',time:'',totalBus:'0',busCompany:''});
      while((copy.trains||[]).length<2)(copy.trains=copy.trains||[]).push({date:'',from:'',to:'',time:'',totalHajj:'',remarks:''});
      return copy;
    }
    const vi=(o&&o.visaInfo)||{};
    const hh=(o&&o.handoffs&&o.handoffs.hotel)||{};
    const tb=(o&&o.transportBrief)||{};
    const isGroup=(vi.visaType==='grup')||(o&&o.kind==='grup')||(o&&Number(o.pax||0)>=10);
    const paxAdult=o?Math.max(1,Number(o.pax)||1):1;
    const dep=parseFlightSnippet(vi.depFlight,'CGK','JED');
    const ret=parseFlightSnippet(vi.retFlight,'JED','CGK');
    let madinahHotel=vi.hotelMadinah||hh.hotelMadinah||'';
    let makkahHotel=vi.hotelMakkah||hh.hotelMakkah||'';
    if((!madinahHotel||!makkahHotel)&&tb.hotels){
      const parts=String(tb.hotels).split('+').map(x=>x.trim());
      if(!makkahHotel&&parts[0])makkahHotel=parts[0];
      if(!madinahHotel&&parts[1])madinahHotel=parts[1];
    }
    return {
      season:'UMRAH SEASON 1447 H',
      docDate:formatIndoDate(new Date()),
      visaType:isGroup?'grup':'privat',
      groupNo:o?(isGroup?o.id:('PRIVAT-'+o.id)):'',
      subAgent:vi.subAgent||'UFUQ ALMANASIK',
      adult:String(paxAdult),
      child:'0',
      tourLeader:o?(o.name||''):'',
      phoneNo:o?(o.phone||''):'',
      groupNote2:'',
      flights:[
        dep,
        ret,
        {from:'',to:'',date:'',etd:'',eta:'',carrier:'',flightNo:'',remarks:''}
      ],
      hotels:[
        {city:'MADINAH',hotel:madinahHotel,dateIn:'',dateOut:'',dbl:'',trpl:'',quad:'',quint:'',resvNo:''},
        {city:'MAKKAH',hotel:makkahHotel,dateIn:'',dateOut:'',dbl:'',trpl:'',quad:'',quint:'',resvNo:''}
      ],
      transports:[
        {date:'',from:'JEDDAH AIRPORT',to:'HOTEL MADINAH',time:'',totalBus:'0',busCompany:''},
        {date:'',from:'HOTEL MADINAH',to:'CITY TOUR MADINAH',time:'',totalBus:'0',busCompany:''},
        {date:'',from:'HOTEL MADINAH',to:'HOTEL MAKKAH',time:'',totalBus:'0',busCompany:''},
        {date:'',from:'HOTEL MAKKAH',to:'CITY TOUR MAKKAH',time:'',totalBus:'0',busCompany:''},
        {date:'',from:'HOTEL MAKKAH',to:'JEDDAH AIRPORT',time:'',totalBus:'0',busCompany:''}
      ],
      trains:[
        {date:'',from:'',to:'',time:'',totalHajj:'',remarks:''},
        {date:'',from:'',to:'',time:'',totalHajj:'',remarks:''}
      ],
      rawdah:[
        {gender:'MEN',date:'',time:''},
        {gender:'WOMEN',date:'',time:''}
      ]
    };
  }

  function renderLockedPdfHtml(d){
    const origin=location.origin||'';
    const logoUrl=origin+'/assets/img/bright-umrah-logo.png';
    const flights=(d.flights||[]).slice(0,3);
    while(flights.length<3)flights.push({from:'',to:'',date:'',etd:'',eta:'',carrier:'',flightNo:'',remarks:''});
    const hotels=(d.hotels||[]).slice(0,2);
    if(hotels.length<1)hotels.push({city:'MADINAH',hotel:'',dateIn:'',dateOut:'',dbl:'',trpl:'',quad:'',quint:'',resvNo:''});
    if(hotels.length<2)hotels.push({city:'MAKKAH',hotel:'',dateIn:'',dateOut:'',dbl:'',trpl:'',quad:'',quint:'',resvNo:''});
    const transports=(d.transports||[]).slice(0,5);
    while(transports.length<5)transports.push({date:'',from:'',to:'',time:'',totalBus:'0',busCompany:''});
    const trains=(d.trains||[]).slice(0,2);
    while(trains.length<2)trains.push({date:'',from:'',to:'',time:'',totalHajj:'',remarks:''});
    const rawdah=(d.rawdah||[]).slice(0,2);
    if(rawdah.length<1)rawdah.push({gender:'MEN',date:'',time:''});
    if(rawdah.length<2)rawdah.push({gender:'WOMEN',date:'',time:''});

    const flightRows=flights.map((f,i)=>`<tr${i===1?' class="alt"':''}>
      <td>${escH(f.from)}</td><td>${escH(f.to)}</td><td>${escH(f.date)}</td><td>${escH(f.etd)}</td><td>${escH(f.eta)}</td><td>${escH(f.carrier)}</td><td>${escH(f.flightNo)}</td><td>${escH(f.remarks)}</td>
    </tr>`).join('');

    const hotelRows=hotels.map((h,i)=>`<tr${i===1?' class="alt"':''}>
      <td class="city-cell">${escH(h.city||(i===0?'MADINAH':'MAKKAH'))}</td>
      <td class="left">${escH(h.hotel)}</td>
      <td>${escH(h.dateIn)}</td>
      <td>${escH(h.dateOut)}</td>
      <td>${escH(h.dbl)}</td>
      <td>${escH(h.trpl)}</td>
      <td>${escH(h.quad)}</td>
      <td>${escH(h.quint)}</td>
      <td>${escH(h.resvNo)}</td>
    </tr>`).join('');

    const transRows=transports.map((t,i)=>`<tr${i%2===1?' class="alt"':''}>
      <td>${escH(t.date)}</td>
      <td>${escH(t.from)}</td>
      <td>${escH(t.to)}</td>
      <td>${escH(t.time)}</td>
      <td>${escH(t.totalBus===''?'0':t.totalBus)}</td>
      <td>${escH(t.busCompany)}</td>
    </tr>`).join('');

    const trainRows=trains.map((t,i)=>`<tr${i===1?' class="alt"':''}>
      <td>${escH(t.date)}</td><td>${escH(t.from)}</td><td>${escH(t.to)}</td><td>${escH(t.time)}</td><td>${escH(t.totalHajj)}</td><td>${escH(t.remarks)}</td>
    </tr>`).join('');

    const rawdahRows=rawdah.map((r,i)=>`<tr${i===1?' class="raw-alt"':''}>
      <td class="bold">${escH(r.gender||(i===0?'MEN':'WOMEN'))}</td>
      <td>${escH(r.date)}</td>
      <td>${escH(r.time)}</td>
    </tr>`).join('');

    const titleText='PAKET INFO — BRIGHT UMRAH COMPANY'+(d.groupNo?' ('+d.groupNo+')':'');
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escH(titleText)}</title>
<style>
  @page{size:A4 portrait;margin:8mm}
  *{box-sizing:border-box}
  body{margin:0;padding:0;background:#EAECE8;font-family:Calibri,'Segoe UI',Arial,sans-serif;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .toolbar{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 18px;background:#0D4E31;color:#fff;font-size:13px}
  .toolbar .btns{display:flex;gap:8px}
  .toolbar button{border:0;border-radius:8px;padding:8px 14px;font-weight:700;font-size:12.5px;cursor:pointer}
  .btn-print{background:#D99A1E;color:#fff}
  .btn-close{background:rgba(255,255,255,.15);color:#fff}
  .sheet{width:210mm;min-height:281mm;margin:12px auto 24px;background:#fff;padding:9mm 10mm;border:2px solid #222;box-shadow:0 12px 34px rgba(0,0,0,.14)}
  .bu-header{display:grid;grid-template-columns:86px 1fr 86px;align-items:center;gap:10px;margin-bottom:14px}
  .bu-logo{display:flex;justify-content:center;align-items:center}
  .bu-logo img{width:68px;height:auto;max-height:94px;object-fit:contain;display:block}
  .bu-title-col{text-align:center}
  .bu-company{font-family:Georgia,'Times New Roman',serif;font-size:25px;font-weight:700;color:#433622;letter-spacing:.6px;margin:2px 0 12px}
  .bu-season-bar{display:grid;grid-template-columns:1.2fr .55fr 1.25fr;align-items:center;background:#B9B28A;color:#111;font-size:11.5px;font-weight:700;padding:5px 10px;border:1px solid #9D966E}
  .bu-season-bar span:nth-child(2){text-align:center}
  .bu-season-bar span:nth-child(3){text-align:center}
  table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:11.5px}
  th,td{border:1px solid #2D2D2D;padding:5px 6px;text-align:center;vertical-align:middle;word-wrap:break-word;height:24px}
  .left{text-align:left}
  .bold,.city-cell{font-weight:700}
  .alt{background:#F4F2E9}
  .raw-alt{background:#EBF1E4}
  .tbl-group{margin-bottom:14px}
  .tbl-group thead th{background:#44611F;color:#fff;font-weight:700;font-size:11px;letter-spacing:.3px;padding:4px 5px}
  .tbl-group td{height:26px;font-weight:700}
  .sec-wrap{margin-bottom:13px}
  .sec-banner{width:66%;margin:0 auto;background:#9B1C1C;color:#fff;text-align:center;font-weight:700;font-size:12px;letter-spacing:.5px;padding:4px 10px;border:1px solid #2D2D2D;border-bottom:0}
  .sec-banner.rawdah{background:#5B802A}
  .tbl-khaki thead th{background:#B9B28A;color:#111;font-weight:700;font-size:11px;padding:4px 5px}
  .tbl-rawdah thead th{background:#44611F;color:#fff;font-weight:700;font-size:11px;padding:5px 6px}
  @media print{
    body{background:#fff}
    .toolbar{display:none!important}
    .sheet{width:auto;min-height:0;margin:0;border:2px solid #222;box-shadow:none;padding:6mm 7mm}
  }
</style>
</head>
<body>
  <div class="toolbar">
    <div><b>PAKET INFO — BRIGHT UMRAH COMPANY</b> · Template Terkunci (${d.visaType==='privat'?'Pengajuan Privat':'Pengajuan Grup'})</div>
    <div class="btns">
      <button type="button" class="btn-print" onclick="window.print()">Cetak / Simpan PDF</button>
      <button type="button" class="btn-close" onclick="window.close()">Tutup</button>
    </div>
  </div>
  <div class="sheet">
    <div class="bu-header">
      <div class="bu-logo"><img src="${escH(logoUrl)}" alt="Bright Umrah Logo"></div>
      <div class="bu-title-col">
        <div class="bu-company">BRIGHT UMRAH COMPANY</div>
        <div class="bu-season-bar">
          <span>${escH(d.season||'UMRAH SEASON 1447 H')}</span>
          <span>DATE :</span>
          <span>${escH(d.docDate||'')}</span>
        </div>
      </div>
      <div class="bu-logo"><img src="${escH(logoUrl)}" alt="Bright Umrah Logo"></div>
    </div>

    <table class="tbl-group">
      <thead>
        <tr>
          <th rowspan="2" style="width:15%">GROUP NO</th>
          <th rowspan="2" style="width:27%">SUB AGENT NAME</th>
          <th colspan="2" style="width:22%">NUMBER OF PAX</th>
          <th rowspan="2" style="width:19%">TOUR LEADER</th>
          <th rowspan="2" style="width:17%">PHONE NO</th>
        </tr>
        <tr>
          <th style="width:11%">ADULT</th>
          <th style="width:11%">CHILD</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>${escH(d.groupNo)}</td>
          <td>${escH(d.subAgent)}</td>
          <td>${escH(d.adult)}</td>
          <td>${escH(d.child)}</td>
          <td>${escH(d.tourLeader)}</td>
          <td>${escH(d.phoneNo)}</td>
        </tr>
        <tr>
          <td>${escH(d.visaType==='privat'?'PRIVAT':'GRUP')}</td>
          <td colspan="3" style="font-weight:500">${escH(d.groupNote2||'')}</td>
          <td colspan="2"></td>
        </tr>
      </tbody>
    </table>

    <div class="sec-wrap">
      <div class="sec-banner">FLIGHT INFORMATION</div>
      <table class="tbl-khaki">
        <thead>
          <tr>
            <th style="width:11%">FROM</th>
            <th style="width:11%">TO</th>
            <th style="width:14%">DATE</th>
            <th style="width:10%">ETD</th>
            <th style="width:10%">ETA</th>
            <th style="width:15%">CARRIER</th>
            <th style="width:14%">FLIGHT NO</th>
            <th style="width:15%">REMARKS</th>
          </tr>
        </thead>
        <tbody>${flightRows}</tbody>
      </table>
    </div>

    <div class="sec-wrap">
      <div class="sec-banner">HOTEL ACCOMODATION</div>
      <table class="tbl-khaki">
        <thead>
          <tr>
            <th rowspan="2" style="width:15%">CITY</th>
            <th rowspan="2" style="width:27%">HOTEL</th>
            <th colspan="2" style="width:22%">DATE</th>
            <th colspan="4" style="width:24%">TYPE ROOM</th>
            <th rowspan="2" style="width:12%">RESV NO</th>
          </tr>
          <tr>
            <th style="width:11%">IN</th>
            <th style="width:11%">OUT</th>
            <th style="width:6%">DBL</th>
            <th style="width:6%">TRPL</th>
            <th style="width:6%">QUAD</th>
            <th style="width:6%">QUINT</th>
          </tr>
        </thead>
        <tbody>${hotelRows}</tbody>
      </table>
    </div>

    <div class="sec-wrap">
      <div class="sec-banner">TRANSPORT</div>
      <table class="tbl-khaki">
        <thead>
          <tr>
            <th style="width:14%">DATE</th>
            <th style="width:24%">FROM</th>
            <th style="width:24%">TO</th>
            <th style="width:11%">TIME</th>
            <th style="width:13%">TOTAL BUS</th>
            <th style="width:14%">BUS COMPANY</th>
          </tr>
        </thead>
        <tbody>${transRows}</tbody>
      </table>
    </div>

    <div class="sec-wrap">
      <div class="sec-banner">TRAIN RESERVATION</div>
      <table class="tbl-khaki">
        <thead>
          <tr>
            <th style="width:14%">DATE</th>
            <th style="width:22%">FROM</th>
            <th style="width:22%">TO</th>
            <th style="width:11%">TIME</th>
            <th style="width:14%">TOTAL HAJJ</th>
            <th style="width:17%">REMARKS</th>
          </tr>
        </thead>
        <tbody>${trainRows}</tbody>
      </table>
    </div>

    <div class="sec-wrap" style="margin-bottom:0">
      <div class="sec-banner rawdah">FOR RAWDAH PERMITS</div>
      <table class="tbl-rawdah">
        <thead>
          <tr>
            <th style="width:28%">GENDER</th>
            <th style="width:24%">DATE</th>
            <th style="width:48%">TIME</th>
          </tr>
        </thead>
        <tbody>${rawdahRows}</tbody>
      </table>
    </div>
  </div>
</body>
</html>`;
  }

  function printPdf(data){
    const w=window.open('','_blank');
    if(!w){if(typeof toast==='function')toast('Popup diblokir browser. Izinkan popup untuk mencetak PDF Paket Info.');return;}
    w.document.open();
    w.document.write(renderLockedPdfHtml(data));
    w.document.close();
  }

  function collectFormData(modal){
    const g=k=>{const el=modal.querySelector(`[data-pi="${k}"]`);return el?el.value.trim():'';};
    const flights=[0,1,2].map(i=>({
      from:g(`fl_${i}_from`),to:g(`fl_${i}_to`),date:g(`fl_${i}_date`),etd:g(`fl_${i}_etd`),eta:g(`fl_${i}_eta`),
      carrier:g(`fl_${i}_carrier`),flightNo:g(`fl_${i}_flightNo`),remarks:g(`fl_${i}_remarks`)
    }));
    const hotels=[0,1].map(i=>({
      city:i===0?'MADINAH':'MAKKAH',
      hotel:g(`ht_${i}_hotel`),dateIn:g(`ht_${i}_in`),dateOut:g(`ht_${i}_out`),
      dbl:g(`ht_${i}_dbl`),trpl:g(`ht_${i}_trpl`),quad:g(`ht_${i}_quad`),quint:g(`ht_${i}_quint`),resvNo:g(`ht_${i}_resv`)
    }));
    const transports=[0,1,2,3,4].map(i=>({
      date:g(`tr_${i}_date`),from:g(`tr_${i}_from`),to:g(`tr_${i}_to`),time:g(`tr_${i}_time`),totalBus:g(`tr_${i}_bus`),busCompany:g(`tr_${i}_co`)
    }));
    const trains=[0,1].map(i=>({
      date:g(`tn_${i}_date`),from:g(`tn_${i}_from`),to:g(`tn_${i}_to`),time:g(`tn_${i}_time`),totalHajj:g(`tn_${i}_hajj`),remarks:g(`tn_${i}_rem`)
    }));
    const rawdah=[
      {gender:'MEN',date:g('rw_0_date'),time:g('rw_0_time')},
      {gender:'WOMEN',date:g('rw_1_date'),time:g('rw_1_time')}
    ];
    return {
      season:g('season')||'UMRAH SEASON 1447 H',
      docDate:g('docDate'),
      visaType:g('visaType')==='privat'?'privat':'grup',
      groupNo:g('groupNo'),
      subAgent:g('subAgent'),
      adult:g('adult'),
      child:g('child'),
      tourLeader:g('tourLeader'),
      phoneNo:g('phoneNo'),
      groupNote2:g('groupNote2'),
      flights,hotels,transports,trains,rawdah
    };
  }

  function openFormModal(o, onSaved){
    const d=defaultData(o);
    let bd=document.getElementById('ufuqPaketInfoModal');
    if(bd)bd.remove();
    bd=document.createElement('div');
    bd.id='ufuqPaketInfoModal';
    bd.className='modal-backdrop open';

    const flRows=d.flights.slice(0,3).map((f,i)=>`<tr>
      <td><b>${i===0?'Berangkat':i===1?'Pulang':'Transit'}</b></td>
      <td><input data-pi="fl_${i}_from" value="${escH(f.from)}" placeholder="CGK"></td>
      <td><input data-pi="fl_${i}_to" value="${escH(f.to)}" placeholder="JED"></td>
      <td><input data-pi="fl_${i}_date" value="${escH(f.date)}" placeholder="28-Des-26"></td>
      <td><input data-pi="fl_${i}_etd" value="${escH(f.etd)}" placeholder="04:40"></td>
      <td><input data-pi="fl_${i}_eta" value="${escH(f.eta)}" placeholder="10:35"></td>
      <td><input data-pi="fl_${i}_carrier" value="${escH(f.carrier)}" placeholder="SAUDIA"></td>
      <td><input data-pi="fl_${i}_flightNo" value="${escH(f.flightNo)}" placeholder="SV 275"></td>
      <td><input data-pi="fl_${i}_remarks" value="${escH(f.remarks)}" placeholder="-"></td>
    </tr>`).join('');

    const htRows=d.hotels.slice(0,2).map((h,i)=>`<tr>
      <td><b>${i===0?'MADINAH':'MAKKAH'}</b></td>
      <td><input data-pi="ht_${i}_hotel" value="${escH(h.hotel)}" placeholder="Nama hotel sesuai program"></td>
      <td><input data-pi="ht_${i}_in" value="${escH(h.dateIn)}" placeholder="28-Des"></td>
      <td><input data-pi="ht_${i}_out" value="${escH(h.dateOut)}" placeholder="01-Jan"></td>
      <td><input data-pi="ht_${i}_dbl" value="${escH(h.dbl)}" style="width:48px"></td>
      <td><input data-pi="ht_${i}_trpl" value="${escH(h.trpl)}" style="width:48px"></td>
      <td><input data-pi="ht_${i}_quad" value="${escH(h.quad)}" style="width:48px"></td>
      <td><input data-pi="ht_${i}_quint" value="${escH(h.quint)}" style="width:48px"></td>
      <td><input data-pi="ht_${i}_resv" value="${escH(h.resvNo)}" placeholder="Resv No"></td>
    </tr>`).join('');

    const trRows=d.transports.slice(0,5).map((t,i)=>`<tr>
      <td><input data-pi="tr_${i}_date" value="${escH(t.date)}" placeholder="Tgl"></td>
      <td><input data-pi="tr_${i}_from" value="${escH(t.from)}"></td>
      <td><input data-pi="tr_${i}_to" value="${escH(t.to)}"></td>
      <td><input data-pi="tr_${i}_time" value="${escH(t.time)}" placeholder="Jam"></td>
      <td><input data-pi="tr_${i}_bus" value="${escH(t.totalBus)}" style="width:56px"></td>
      <td><input data-pi="tr_${i}_co" value="${escH(t.busCompany)}" placeholder="Perusahaan bus"></td>
    </tr>`).join('');

    const tnRows=d.trains.slice(0,2).map((t,i)=>`<tr>
      <td><input data-pi="tn_${i}_date" value="${escH(t.date)}" placeholder="Tgl"></td>
      <td><input data-pi="tn_${i}_from" value="${escH(t.from)}" placeholder="Madinah"></td>
      <td><input data-pi="tn_${i}_to" value="${escH(t.to)}" placeholder="Makkah"></td>
      <td><input data-pi="tn_${i}_time" value="${escH(t.time)}" placeholder="Jam"></td>
      <td><input data-pi="tn_${i}_hajj" value="${escH(t.totalHajj)}" style="width:64px"></td>
      <td><input data-pi="tn_${i}_rem" value="${escH(t.remarks)}" placeholder="Keterangan"></td>
    </tr>`).join('');

    bd.innerHTML=`<div class="modal pi-modal" role="dialog" aria-modal="true" aria-label="Form Paket Info Bright Umrah Company">
      <div class="modal-head">
        <div>
          <b style="color:#0D4E31;font-size:15.5px">Form Paket Info — BRIGHT UMRAH COMPANY</b>
          <div style="font-size:11.5px;color:#52685E">Header, logo <b>برايت للعمرة</b>, dan bentuk 6 tabel terkunci sesuai standar resmi — cukup isi kontennya lalu cetak PDF.</div>
        </div>
        <button type="button" class="close-x" id="piCloseBtn" aria-label="Tutup">&times;</button>
      </div>
      <div class="pi-locked-notice">
        <img src="/assets/img/bright-umrah-logo.png" alt="Logo Bright Umrah" width="32" height="44">
        <div><b>Template Terkunci: BRIGHT UMRAH COMPANY</b><small>PDF otomatis memakai kop Bright Umrah Company, kedua logo kubah, dan struktur tabel resmi (Group · Flight · Hotel · Transport · Train · Rawdah).</small></div>
      </div>

      <div class="pi-sec">
        <h4>1. Informasi Grup / Privat &amp; Jumlah Jemaah</h4>
        <div class="form-grid">
          <div class="field"><label>Jenis Pengajuan</label><select data-pi="visaType"><option value="grup"${d.visaType==='grup'?' selected':''}>Pengajuan Grup / Rombongan</option><option value="privat"${d.visaType==='privat'?' selected':''}>Pengajuan Privat / Individu</option></select></div>
          <div class="field"><label>Musim Umrah (Header Bar)</label><input data-pi="season" value="${escH(d.season)}"></div>
          <div class="field"><label>Tanggal Dokumen (DATE)</label><input data-pi="docDate" value="${escH(d.docDate)}"></div>
          <div class="field"><label>GROUP NO</label><input data-pi="groupNo" value="${escH(d.groupNo)}" placeholder="Mis. GRP-01 / UAL-..."></div>
          <div class="field"><label>SUB AGENT NAME</label><input data-pi="subAgent" value="${escH(d.subAgent)}" placeholder="UFUQ ALMANASIK"></div>
          <div class="field"><label>TOUR LEADER</label><input data-pi="tourLeader" value="${escH(d.tourLeader)}" placeholder="Nama Tour Leader / Pemesan"></div>
          <div class="field"><label>PHONE NO</label><input data-pi="phoneNo" value="${escH(d.phoneNo)}" placeholder="+628..."></div>
          <div class="field"><label>NUMBER OF PAX (ADULT)</label><input type="number" min="0" data-pi="adult" value="${escH(d.adult)}"></div>
          <div class="field"><label>NUMBER OF PAX (CHILD)</label><input type="number" min="0" data-pi="child" value="${escH(d.child)}"></div>
          <div class="field"><label>Catatan Baris 2 (Opsional)</label><input data-pi="groupNote2" value="${escH(d.groupNote2)}" placeholder="Mis. Program 9 Hari · Visa Umrah"></div>
        </div>
      </div>

      <div class="pi-sec">
        <h4>2. FLIGHT INFORMATION (Tiket Keberangkatan &amp; Kepulangan)</h4>
        <div class="ta-table-wrap"><table class="ta-matrix pi-edit-tbl">
          <thead><tr><th>Segmen</th><th>FROM</th><th>TO</th><th>DATE</th><th>ETD</th><th>ETA</th><th>CARRIER</th><th>FLIGHT NO</th><th>REMARKS</th></tr></thead>
          <tbody>${flRows}</tbody>
        </table></div>
      </div>

      <div class="pi-sec">
        <h4>3. HOTEL ACCOMODATION (Madinah &amp; Makkah)</h4>
        <div class="ta-table-wrap"><table class="ta-matrix pi-edit-tbl">
          <thead><tr><th>CITY</th><th>HOTEL</th><th>IN</th><th>OUT</th><th>DBL</th><th>TRPL</th><th>QUAD</th><th>QUINT</th><th>RESV NO</th></tr></thead>
          <tbody>${htRows}</tbody>
        </table></div>
      </div>

      <div class="pi-sec">
        <h4>4. TRANSPORT</h4>
        <div class="ta-table-wrap"><table class="ta-matrix pi-edit-tbl">
          <thead><tr><th>DATE</th><th>FROM</th><th>TO</th><th>TIME</th><th>TOTAL BUS</th><th>BUS COMPANY</th></tr></thead>
          <tbody>${trRows}</tbody>
        </table></div>
      </div>

      <div class="pi-sec">
        <h4>5. TRAIN RESERVATION (Opsional)</h4>
        <div class="ta-table-wrap"><table class="ta-matrix pi-edit-tbl">
          <thead><tr><th>DATE</th><th>FROM</th><th>TO</th><th>TIME</th><th>TOTAL HAJJ</th><th>REMARKS</th></tr></thead>
          <tbody>${tnRows}</tbody>
        </table></div>
      </div>

      <div class="pi-sec">
        <h4>6. FOR RAWDAH PERMITS</h4>
        <div class="form-grid">
          <div class="field"><label>MEN — Date</label><input data-pi="rw_0_date" value="${escH((d.rawdah[0]&&d.rawdah[0].date)||'')}" placeholder="Tanggal Rawdah Putra"></div>
          <div class="field"><label>MEN — Time</label><input data-pi="rw_0_time" value="${escH((d.rawdah[0]&&d.rawdah[0].time)||'')}" placeholder="Jam Rawdah Putra"></div>
          <div class="field"><label>WOMEN — Date</label><input data-pi="rw_1_date" value="${escH((d.rawdah[1]&&d.rawdah[1].date)||'')}" placeholder="Tanggal Rawdah Putri"></div>
          <div class="field"><label>WOMEN — Time</label><input data-pi="rw_1_time" value="${escH((d.rawdah[1]&&d.rawdah[1].time)||'')}" placeholder="Jam Rawdah Putri"></div>
        </div>
      </div>

      <div class="pitch-actions" style="margin-top:14px;padding-top:12px;border-top:1px solid #DCE7E1">
        ${o?'<button type="button" class="btn btn-primary btn-sm" id="piSaveBtn">Simpan Paket Info ke Order</button>':''}
        <button type="button" class="btn btn-gold btn-sm" id="piPrintBtn">Cetak / Download PDF (Bright Umrah)</button>
        <button type="button" class="btn btn-ghost btn-sm" id="piWaBtn">Kirim Ringkasan via WA</button>
      </div>
    </div>`;

    document.body.appendChild(bd);
    document.documentElement.classList.add('modal-open');

    const closeModal=()=>{bd.remove();document.documentElement.classList.remove('modal-open');};
    bd.addEventListener('click',e=>{if(e.target===bd)closeModal();});
    bd.querySelector('#piCloseBtn').addEventListener('click',closeModal);

    const saveToOrder=async()=>{
      if(!o)return null;
      const data=collectFormData(bd);
      o.handoffs=o.handoffs&&typeof o.handoffs==='object'?o.handoffs:{};
      const prev=o.handoffs.visa||{};
      const prevChk=prev.checks||{};
      const depStr=[data.flights[0].from&&data.flights[0].to?(data.flights[0].from+'-'+data.flights[0].to):'',data.flights[0].carrier,data.flights[0].flightNo,data.flights[0].date].filter(Boolean).join(' · ');
      const retStr=[data.flights[1].from&&data.flights[1].to?(data.flights[1].from+'-'+data.flights[1].to):'',data.flights[1].carrier,data.flights[1].flightNo,data.flights[1].date].filter(Boolean).join(' · ');
      o.visaInfo=Object.assign({},o.visaInfo||{},{
        visaType:data.visaType,
        subAgent:data.subAgent,
        depFlight:depStr||(o.visaInfo&&o.visaInfo.depFlight)||'',
        retFlight:retStr||(o.visaInfo&&o.visaInfo.retFlight)||'',
        hotelMadinah:data.hotels[0].hotel||(o.visaInfo&&o.visaInfo.hotelMadinah)||'',
        hotelMakkah:data.hotels[1].hotel||(o.visaInfo&&o.visaInfo.hotelMakkah)||''
      });
      o.handoffs.visa=Object.assign({},prev,{
        visaType:data.visaType,
        paketInfo:data,
        checks:Object.assign({},prevChk,{
          paketInfo:true,
          tiket:!!(depStr||retStr||prevChk.tiket),
          hotel:!!(data.hotels[0].hotel||data.hotels[1].hotel||prevChk.hotel)
        }),
        updatedAt:typeof nowISO==='function'?nowISO():new Date().toISOString(),
        updatedBy:(typeof authUser==='function'&&authUser())?authUser().name:'PIC Visa'
      });
      if(typeof addOrderEvent==='function'){
        addOrderEvent(o,'coord','[PIC Visa] Paket Info Bright Umrah ('+(data.visaType==='privat'?'Privat':'Grup')+') diperbarui'+(depStr?' · Berangkat: '+depStr:'')+(data.hotels[0].hotel||data.hotels[1].hotel?' · Hotel: '+(data.hotels[0].hotel||'-')+' / '+(data.hotels[1].hotel||'-'):''),(typeof authUser==='function'&&authUser())?authUser().name:'PIC Visa');
        o.events[o.events.length-1].visible=false;
      }
      if(typeof saveOrders==='function')await saveOrders();
      if(typeof onSaved==='function')onSaved(data);
      return data;
    };

    const saveBtn=bd.querySelector('#piSaveBtn');
    if(saveBtn){
      saveBtn.addEventListener('click',async()=>{
        await saveToOrder();
        if(typeof toast==='function')toast('Paket Info Bright Umrah berhasil disimpan ke order.');
      });
    }
    bd.querySelector('#piPrintBtn').addEventListener('click',async()=>{
      const data=o?(await saveToOrder()):collectFormData(bd);
      printPdf(data);
    });
    bd.querySelector('#piWaBtn').addEventListener('click',()=>{
      const data=collectFormData(bd);
      const dep=data.flights[0], ret=data.flights[1];
      const msg=[
        '*PAKET INFO — BRIGHT UMRAH COMPANY*',
        'Jenis: '+(data.visaType==='privat'?'Pengajuan Privat':'Pengajuan Grup')+' · Group No: '+(data.groupNo||'—'),
        'Sub Agent: '+(data.subAgent||'—')+' · Pax: '+(data.adult||'0')+' Adult, '+(data.child||'0')+' Child',
        'Tour Leader: '+(data.tourLeader||'—')+' ('+(data.phoneNo||'—')+')',
        '',
        '*Tiket Berangkat:* '+[dep.from&&dep.to?dep.from+'–'+dep.to:'',dep.date,dep.etd&&dep.eta?dep.etd+'–'+dep.eta:'',dep.carrier,dep.flightNo].filter(Boolean).join(' · '),
        '*Tiket Pulang:* '+[ret.from&&ret.to?ret.from+'–'+ret.to:'',ret.date,ret.etd&&ret.eta?ret.etd+'–'+ret.eta:'',ret.carrier,ret.flightNo].filter(Boolean).join(' · '),
        '*Hotel Madinah:* '+(data.hotels[0].hotel||'—')+(data.hotels[0].dateIn?' ('+data.hotels[0].dateIn+' – '+data.hotels[0].dateOut+')':''),
        '*Hotel Makkah:* '+(data.hotels[1].hotel||'—')+(data.hotels[1].dateIn?' ('+data.hotels[1].dateIn+' – '+data.hotels[1].dateOut+')':''),
        '',
        'Dokumen PDF Paket Info resmi Bright Umrah Company siap dilampirkan.'
      ].join('\n');
      window.open(waLink(data.phoneNo||(o&&o.phone)||'',msg),'_blank','noopener');
    });
  }

  window.UFUQ_VISA_PAKET_INFO={
    defaultData,
    openFormModal,
    printPdf
  };
})();
