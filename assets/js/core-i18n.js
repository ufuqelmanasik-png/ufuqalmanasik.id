/* ================= HELPERS ================= */
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
/* Penyimpanan aman: Safari mode privat / cookie diblokir tidak boleh mematikan aplikasi. */
const store=(()=>{
  try{const k='__ufuq_test__';localStorage.setItem(k,'1');localStorage.removeItem(k);return localStorage;}
  catch(e){
    const mem=new Map();
    return {getItem:k=>mem.has(k)?mem.get(k):null,setItem:(k,v)=>mem.set(k,String(v)),removeItem:k=>mem.delete(k)};
  }
})();
const API_ENDPOINT='api/index.php';
let apiReady=false, apiError='', serverHasAdmin=false, stateVersions={cms:0,orders:0,drafts:0}, legacyLocal=null, syncBusy=false, usersSig='';
async function apiCall(action,payload={}){
  let res;
  try{
    res=await fetch(API_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',cache:'no-store',body:JSON.stringify(Object.assign({action},payload))});
  }catch(e){throw new Error('Database server tidak dapat dihubungi. Periksa koneksi internet atau api/config.php.');}
  let data=null;try{data=await res.json();}catch(e){}
  if(!res.ok||!data||data.ok===false){
    const err=new Error((data&&data.error)||('Kesalahan server database ('+res.status+')'));
    err.status=res.status;err.code=data&&data.code;throw err;
  }
  return data;
}
const stateSaveQueues={cms:Promise.resolve(true),orders:Promise.resolve(true),drafts:Promise.resolve(true)};
function handleStateSaveError(key,err){
  if(err&&err.status===409){
    toast('Data berubah di perangkat lain. Memuat data terbaru...');
    syncFromServer(true);
  }else if(err&&err.status===401){
    toast('Sesi login berakhir. Silakan masuk kembali.');
    clearAuth();
    if(location.hash!=='#/masuk')location.hash='#/masuk';else renderLogin();
  }else toast((key==='cms'?'Gagal menyimpan konten: ':key==='orders'?'Gagal menyimpan order: ':'Gagal menyimpan draft: ')+(err&&err.message||'kesalahan database'));
}
function saveServerState(key,data){
  const action=key==='cms'?'save_cms':key==='orders'?'save_orders':'save_drafts';
  const run=()=>apiCall(action,{data,expected_version:Number(stateVersions[key])||0})
    .then(r=>{stateVersions[key]=Number(r.version)||stateVersions[key];return true;})
    .catch(err=>{handleStateSaveError(key,err);return false;});
  stateSaveQueues[key]=stateSaveQueues[key].then(run,run);
  return stateSaveQueues[key];
}
function canAutoSync(){
  if(!apiReady||syncBusy||!authUser())return false;
  const ae=document.activeElement;
  if(ae&&ae.matches&&ae.matches('input,textarea,select'))return false;
  if(modal&&modal.classList.contains('open'))return false;
  if(chatPanel&&chatPanel.classList.contains('open'))return false;
  if(cmsEdit)return false;
  if(tReviewDraft&&!$('#tReview').hidden)return false;
  return true;
}
async function syncFromServer(force=false){
  if(!apiReady||syncBusy)return false;
  if(!force&&!canAutoSync())return false;
  syncBusy=true;
  try{
    const boot=await apiCall('bootstrap');
    const nextSig=JSON.stringify(boot.users||[]);
    const changed=nextSig!==usersSig||['cms','orders','drafts'].some(k=>Number((boot.versions||{})[k]||0)!==Number(stateVersions[k]||0))||((boot.user&&boot.user.id)||'')!==((authUser()||{}).id||'');
    if(changed){
      applyServerBootstrap(boot);
      applyLang();
      route();
      if(!force)toast('Data terbaru dimuat dari database.');
    }
    return changed;
  }catch(err){
    if(force)toast(err.message||'Gagal memuat data terbaru.');
    return false;
  }finally{syncBusy=false;}
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* 0 tetap "Rp 0"; hanya null/undefined (harga belum ada) yang memakai teks menunggu Admin. */
const fmtRp=n=>{
  if(n===null||n===undefined||n==='')return t('price.pending')||'Menunggu penawaran Admin';
  const num=typeof n==='number'?n:parseInt(String(n).replace(/[^\d-]/g,''),10)||0;
  return 'Rp '+Math.round(num).toLocaleString('id-ID');
};
const fmtSAR=n=>{
  if(n===null||n===undefined||n==='')return t('price.pending')||'Menunggu penawaran Admin';
  const num=typeof n==='number'?n:parseFloat(String(n).replace(/[^\d.-]/g,''))||0;
  return 'SAR '+Math.round(num).toLocaleString('id-ID');
};
const fmtMoney=(n,currency)=>String(currency||'IDR').toUpperCase()==='SAR'?fmtSAR(n):fmtRp(n);
function rateSourceLabel(v){const k=String(v||'').toLowerCase();if(k.includes('xe'))return t('calc.rateXe')||'XE.com';return (k.includes('bank')||k.includes('dunia'))?(t('calc.rateBank')||'Bank Dunia'):(t('calc.rateAgree')||'Kesepakatan bersama');}
function renderRateInfo(){
  const el=$('#kRateInfo');if(!el)return;
  const s=(CMS&&CMS.site)||SITE_DEFAULT;
  const rate=Number(s.rateSarIdr)||KURS_SAR;
  const tpl=t('calc.rateInfo')||'Kurs acuan: 1 SAR = Rp{rate}. Sumber: {source}. Diperbarui {date}.';
  const date=s.rateUpdated?fmtDate(s.rateUpdated):'—';
  el.innerHTML=`<b>${esc(t('calc.rateTitle')||'Info kurs')}:</b> `+esc(tpl.replace('{rate}',Number(rate).toLocaleString('id-ID')).replace('{source}',rateSourceLabel(s.rateSource)).replace('{date}',date))+' <span class="rate-note">'+esc(t('calc.rateNote')||'Nilai kalkulator dalam SAR dan dibulatkan ke SAR terdekat.')+'</span>'+(String(s.rateSource||'').toLowerCase().includes('xe')?' <a href="https://www.xe.com/currencyconverter/convert/?Amount=1&amp;From=SAR&amp;To=IDR" target="_blank" rel="noopener">XE.com ↗</a>':'');
}
const localeOf=()=>lang==='id'?'id-ID':lang==='ar'?'ar-EG':'en-GB';
const paxUnit=n=>n===1?(t('unit.paxOne')||'jemaah'):(t('unit.pax')||'jemaah');
const logoBox=()=>{const el=document.querySelector('.brand-mark img');return el?el.getAttribute('src'):'';};
const ORIG_TITLE=document.title;
const ORIG_DESC=(document.querySelector('meta[name="description"]')||{}).content||'';
let ALLPKG=[];
function refreshAllPkg(){
  ALLPKG=[...PACKAGES.individu.map(p=>({...p,kind:'individu'})),...PACKAGES.grup.map(p=>({...p,kind:'grup'}))];
}
refreshAllPkg();
const pkgById=id=>ALLPKG.find(p=>p.id===id);
const svcById=id=>SERVICES.find(s=>s.id===id);
/* ================= I18N (ID / EN / AR) ================= */
const LANGS={id:{dir:'ltr'},en:{dir:'ltr'},ar:{dir:'rtl'}};
let lang=store.getItem('ufuk_lang')||'id';
if(!LANGS[lang])lang='id';
const TR={
en:{
 'meta.title':'Ufuq Almanasik — Hajj & Umrah Services',
 'meta.desc':'Ufuq Almanasik — Hajj and Umrah services: packages, transport, hotels, visa, ziyarah, and assistance. Every request is verified and approved by Admin.',
 'a11y.skip':'Skip to main content',
 'brand.sub':'Hajj & Umrah',
 'topbar.pill':'PIC Al Ufuq Active',
 'nav.login':'Sign In','nav.account':'Account','nav.portal':'Agent/PIC Portal',
'hero.canvasTag':'Hajj · Umrah · Holy Land',
'hero.titleHtml':'Complete Hajj & Umrah <em>services</em>, from booking to guidance in the Holy Land',
'hero.descHtml':'Transport, handling, hotels, visa, and supporting services for <b>individual</b> pilgrims and <b>group tours</b>. The <b>PIC Al Ufuq team</b> routes every need to a specialized division PIC (packages, transport, hotels, visa, ziyarah, education); final pricing, content, and bookings remain subject to Admin approval.',
'hero.ctaPrimary':'Ask PIC Al Ufuq','hero.ctaGhost':'View Packages','hero.track':'Track Order','hero.invest':'Investment & Partnership',
'chip1':'Licensed & Trusted','chip2':'24/7 Assistance','chip3':'Makkah · Madinah',
'dua.note':'“Complete the Hajj and Umrah for Allah.” (Al-Baqarah: 196)',
'stat1':'Years of experience','stat2':'Pilgrims served','stat3':'Service regions','stat4':'Pilgrim reviews',
'lockup.p':'<i>Connecting People, Delivering Excellence.</i> A Hajj and Umrah bureau serving pilgrims from Indonesia, Makkah, and Madinah.',
'agents.title':'PIC Al Ufuq Team',
'agents.sub':'PIC Al Ufuq coordinates 9 specialized service divisions across our operations. Every answer, cost estimate, and content draft goes to Admin before publication or approval.',
'agents.note':'Initial consultation service by PIC Al Ufuq connected to our operations team and official WhatsApp channels. Business decisions, final pricing, and quotas are always approved by Admin.',
'agents.onDuty':'On duty',
'homeInv.eyebrow':'Phased business expansion','homeInv.title':'Investment & partnerships in Saudi Arabia','homeInv.desc':'38 CR activity codes, 5 strategic sectors, official cross-ministry data, and dedicated investor briefs per sector.','homeInv.btn':'Open investor page',
'track.title':'Track Order','track.sub':'Enter your request number and the WhatsApp number used when booking to view status, invoice, and latest updates.',
'fab.label':'PIC Al Ufuq',
'tools.title':'Pilgrim Tools','tools.sub':'Plan your budget and transportation yourself; results are forwarded to Admin for the final quote.',
'tool.calc.name':'Umrah Cost Calculator','tool.calc.desc':'Estimate per pilgrim: duration, room, handling, city tours, and DP.',
'tool.trans.name':'Book Transportation','tool.trans.desc':'Airport–hotel–ziyarah routes with vehicle choices and estimated fares.',
'go':'Open',
'services.title':'Featured Services','more.services':'All services',
'flow.title':'Booking Flow','flow.sub':'PIC Al Ufuq assists at the early stage; every offer and official confirmation awaits Admin Ufuq Almanasik approval.',
'flow.s1.h':'Consult with PIC Al Ufuq','flow.s1.p':'Ask about services, package estimates, and requirements. PIC Al Ufuq summarizes your needs into a request.',
'flow.s2.h':'Submit a Request for Quote','flow.s2.p':'Fill the form: identity, contact, service/package, number of pilgrims, and expected departure date.',
'flow.s3.h':'Verification & Admin Approval','flow.s3.p':'Admin checks quota, hotel availability, visa process, and final price. The request status changes from Pending to Approved/Rejected.',
'flow.note':'Final decision by Admin — by Ufuq Almanasik Admin',
'flow.s4.h':'Confirmation & Departure','flow.s4.p':'Approved request proof, manasik schedule, final payment, and handling assistance in the Holy Cities.',
'pkgs.title':'Popular Packages','more.pkgs':'All packages',
'promos.title':'Ongoing Promotions','more.promos':'All promos',
'testi.title':'Pilgrim Stories',
'cta.title':'Ready to plan your pilgrimage?','cta.sub':'Start consulting with PIC Al Ufuq. Our Admin will follow up on your request.','cta.btn':'Ask PIC Al Ufuq Now',
'svcView.title':'Service List','svcView.sub':'Services can be booked in packages or separately. Every request is finalized by Admin.',
'pkgView.title':'Worship Packages',
'seg.individu':'Individual Pilgrims','seg.grup':'Group Tours',
'pkg.alert':'Listed prices are <b>starting estimates</b>. Final price, quota, and departure schedule are set after verification and Admin Ufuq Almanasik approval.',
'sched.title':'Upcoming Departure Schedule',
'th.pkg':'Package','th.date':'Date','th.quota':'Quota','th.quad':'Quad','th.triple':'Triple','th.double':'Double','th.status':'Status',
'seat.avail':'Available','seat.limited':'Limited',
'sched.note':'Sample demo schedule; remaining quota and final price are confirmed by Admin upon request approval.',
'promoView.title':'Promotions & Offers','promoView.sub':'Promotions may change at any time; final terms and quota are confirmed by Admin.',
'promo.terms':'General Promo Terms',
'promo.t1':'Promotions apply to registrations through Admin-approved requests.',
'promo.t2':'Quota is limited and subject to flight and hotel availability.',
'promo.t3':'Cannot be combined with other promotions unless stated by Admin.',
'eduView.title':'Education Content','eduView.sub':'Hajj and Umrah preparation materials summarized by the Ufuq Almanasik team. Have a question? Ask PIC Al Ufuq directly.',
'faq.title':'Frequently Asked Questions',
'calc.title':'Detailed Umrah Cost Calculator','calc.sub':'Build a per-pilgrim cost plan. Figures here are unofficial estimates; the final price is validated by Admin Ufuq Almanasik.',
'calc.tripTitle':'Trip Plan','calc.pkgLabel':'Trip Duration','calc.paxLabel':'Pilgrims (adults)','calc.roomLabel':'Preferred room type (auto suggestion)','calc.handlingLabel':'Handling Package',
 'calc.flightLabel':'Estimated round-trip flight ticket / pax (SAR)','calc.hotelMLabel':'Makkah hotel','calc.hotelMdLabel':'Madinah hotel',
 'calc.roomMix':'Room mix','calc.autoRoom':'Auto-adjust','calc.roomDouble':'Double — 2 per room','calc.roomTriple':'Triple — 3 per room','calc.roomQuad':'Quad — 4 per room',
 'calc.roomsUnit':'rooms','calc.roomsUnitOne':'room','calc.roomNote':'Enter the number of rooms per type. Total capacity must cover the number of pilgrims.','calc.roomCap':'Room capacity {cap} / {pax} pilgrims','calc.roomEmpty':'No rooms selected','calc.roomShort':'Room capacity is less than the number of pilgrims','calc.hotelEmpty':'No hotel data from Admin','calc.nights':'nights','calc.perRoomNight':'per room/night','row.hotelM':'Makkah hotel','row.hotelMd':'Madinah hotel',
 'calc.transportLabel':'Group bus transport (SAR total)','calc.muthLabel':'Mutawwif / guide (SAR per day, group total)','calc.visaLabel':'Visa & documents / pax (SAR)','calc.gearLabel':'Equipment / pax (SAR)','calc.insLabel':'Insurance / pax (SAR)',
 'calc.rateTitle':'Exchange rate','calc.rateInfo':'Reference rate: 1 SAR = Rp{rate}. Source: {source}. Updated {date}.','calc.rateNote':'Calculator values are in SAR and rounded to the nearest SAR.','calc.rateBank':'World Bank','calc.rateAgree':'Mutual agreement','calc.rateXe':'XE.com',
'calc.cityTour':'Add-on City Tours','calc.totalTitle':'Estimated Total','calc.perPaxNote':'per pilgrim · group total',
'calc.dp':'Initial DP (30%)','calc.sisa':'Remaining balance before departure','calc.breakdownTitle':'Breakdown per Pilgrim',
'calc.submit':'Submit This Breakdown for a Quote','calc.note':'Click submit → Admin verifies final price, quota, and schedule before approval.',
'calc.serviceName':'Calculator — detailed Umrah budget',
'calc.pkg0':'9 Days — Makkah 4 · Madinah 3','calc.pkg1':'12 Days — Makkah 6 · Madinah 4','calc.pkg2':'16 Days — Makkah 6 · Madinah 8','calc.pkg3':'Custom — choose nights','calc.customMakkah':'Nights in Makkah','calc.customMadinah':'Nights in Madinah','calc.customTotal':'Total {nights} nights · {days} days (including 2 travel days)','calc.customMin':'Enter at least 1 night.','calc.customUnit':'nights',
'room.quad':'Quad — 4 per room','room.triple':'Triple — 3 per room','room.double':'Double — 2 per room',
'hand.none':'No dedicated handling','hand.basic':'Basic','hand.premium':'Premium','hand.vip':'VIP',
'row.flight':'Round-trip flight ticket','row.hotel':'Makkah & Madinah hotel (per pax, estimate)','row.transport':'Group bus transport (per pax)','row.muth':'Mutawwif / guide','row.handling':'Handling','row.visa':'Visa & documents','row.gear':'Equipment','row.ins':'Insurance','row.upgrade':'Room upgrade','row.tour':'City tour','row.total':'Total per pilgrim',
'trans.title':'Book Holy Land Transportation','trans.sub':'Airport, hotel, and ziyarah pick-up and drop-off. Estimates in Riyal (SAR) and Rupiah; final price confirmed by Admin.',
'trans.detailTitle':'Trip Details','trans.paxLabel':'Number of pilgrims','trans.routeLabel':'Trip route','trans.vehicleLabel':'Available vehicles',
'trans.nameLabel':'Booker’s name *','trans.phoneLabel':'WhatsApp number *','trans.timeLabel':'Pickup date & time','trans.flightLabel':'Flight number (if from airport)',
'trans.fromLabel':'Pickup point','trans.toLabel':'Destination','trans.estimateTitle':'Estimated Fare','trans.unitNote':'for one vehicle unit',
'trans.capacity':'Vehicle capacity','trans.status':'Status','trans.listTitle':'Vehicles per Route','trans.submit':'Submit to Ufuq Almanasik Admin',
'trans.note':'Vendor rates may adjust; Admin confirms vehicle, capacity, and price before booking.',
'trans.reviewStep':'Step 2 of 2','trans.reviewTitle':'Review your transport order','trans.reviewSub':'Not sent yet. Check every detail before sending to Admin.','trans.reviewConfirm':'Confirm & send to Admin','trans.reviewBack':'Back to edit','trans.reviewNotSent':'This order has not been sent.','trans.successTitle':'Transport request sent successfully','trans.successSub':'Save your request number and use Track Order to view the invoice and updates.','trans.successTrack':'Track order & view invoice','trans.successNew':'Create a new booking','trans.successInvoice':'Invoice','trans.successPending':'Awaiting Admin approval','trans.successNext':'Admin will verify route, vehicle capacity, price, and schedule before confirming.','trans.reviewPrice':'Estimated cost','trans.reviewCapacity':'Capacity','trans.reviewRoute':'Route','trans.reviewVehicle':'Vehicle','trans.reviewFrom':'Pick-up point','trans.reviewTo':'Destination','trans.reviewFlight':'Flight number','trans.reviewCompany':'Customer','trans.reviewDateTime':'Pick-up date & time','trans.reviewIdr':'Rupiah reference','trans.reviewPriceNote':'Price is an estimate; Admin confirms the final vendor rate.','trans.reviewBackHint':'Nothing is sent until you press Confirm.','trans.saving':'Sending…',
'trans.chooseRoute':'— Select a route —','trans.chooseVehicle':'— Select a vehicle —','trans.routeFirst':'— Select a route first —',
'trans.emptyList':'Vehicle list appears after a route is selected.','trans.pickFirst':'Choose route & vehicle','trans.pickVehicle':'Choose a vehicle',
 'trans.namePh':'Name as on passport','trans.flightPh':'e.g. SV 817','trans.fromPh':'Airport / hotel name','trans.toPh':'Hotel name in Makkah / Madinah','tours.group':'group','unit.pax':'pilgrims','unit.paxOne':'pilgrim','trans.servicePrefix':'Transportation',
'trans.notEnough':'Capacity short — choose a larger vehicle','trans.okCapacity':'Enough for {n} pilgrims','trans.vehHint':'{n} vehicles match {pax} pilgrims','trans.vehNone':'No vehicle is large enough for {pax} pilgrims. Reduce pilgrims or choose another route.','veh.seats':'seats',
'admin.title':'Admin Mode — Request Approval',
'admin.navApproval':'Approvals','admin.navContent':'Manage Content','admin.navSite':'View Site',
'admin.banner':'<b>Admin role:</b> PIC Al Ufuq summarizes requests, calculate estimates, and draft content. Final decisions — price, quota, booking, and content publishing — belong to Admin through this panel. Data is stored in the server database.',
'admin.pending':'Pending','admin.approved':'Approved','admin.rejected':'Rejected',
'admin.tabPending':'Pending Approval','admin.tabApproved':'Approved','admin.tabRejected':'Rejected','admin.tabDrafts':'Agent Content Drafts','admin.tabAll':'All',
'admin.seed':'Load Sample Data','admin.clear':'Clear Demo Data',
'admin.empty':'No requests in this tab. Submit a request from the Packages or Services page.',
'admin.emptyDraft':'No content drafts yet. The Education & Content Agent creates promo/article drafts via quick chat buttons.',
'status.pending':'Pending Admin Approval','status.approved':'Approved by Admin','status.rejected':'Rejected by Admin',
'orders.service':'Service','orders.pkg':'Package','orders.market':'Type','orders.target':'Target departure','orders.note':'Note:',
'order.individu':'Individual','order.grup':'Group','order.dateTbd':'Not yet determined','order.noNote':'No special requirements',
 'order.standalone':'Standalone service / as discussed','order.ticketNo':'Request number','order.sample':'sample data',
'order.approveBtn':'Approve Request','order.rejectBtn':'Reject','order.backBtn':'Return to Pending',
'draft.kindPromo':'Promotion','draft.kindArt':'Article','draft.approveDraft':'Approve & Publish','draft.backDraft':'Return to Queue',
'tabs.home':'Home','tabs.svc':'Services','tabs.pkg':'Packages','tabs.trans':'Transport','tabs.calc':'Calculator','tabs.edu':'Education','tabs.invest':'Invest',
'chat.placeholder':'Ask about services, packages, or requirements…',
'chat.foot':'PIC Al Ufuq service desk; pricing, content, and final decisions await Admin approval.',
'chat.coord':'Coordinator · routes to specialized PIC · finalized by Admin','chat.pic':'PIC',
 'chat.adminNote':'Final pricing, quota, and booking confirmation are forwarded to Ufuq Almanasik Admin for approval — agents never make the final decision.',
'modal.title':'Request a Quote',
'modal.alert':'This submission is <b>not a booking confirmation</b>. PIC Al Ufuq records your needs; Ufuq Almanasik Admin verifies price, quota, and schedule before approval.',
'modal.fName':'Full name *','modal.fPhone':'WhatsApp number *','modal.fService':'Service','modal.fPkg':'Package','modal.fKind':'Type',
'modal.individu':'Individual','modal.grup':'Group','modal.fPax':'Number of pilgrims','modal.fDate':'Target departure','modal.fCity':'Origin city',
'modal.fNote':'Special requirements (hotel, room, elderly care, etc.)','modal.submit':'Send Request to Admin',
 'modal.svcPlaceholder':'Service based on your needs','modal.pkgPlaceholder':'No specific package (a la carte services)',
 'modal.fNamePh':'Full name as on passport','modal.fCityPh':'e.g. Bandung','modal.fNotePh':'Write your special requirements here…',
'modal.doneNote':'Your request has been recorded. Ufuq Almanasik Admin will verify quota, hotels, visa, and final price before approval. Track status through Admin Mode (Demo) or await Admin WhatsApp confirmation.',
'modal.doneBtn':'Done','modal.standalone':'Standalone service / as discussed',
'price.pending':'Awaiting Admin offer','price.perPerson':'starting / person',
'btn.requestService':'Request This Service','btn.consultPic':'Consult PIC','btn.askPic':'Ask PIC Al Ufuq','btn.startConsult':'Start Consultation','btn.picCoord':'Ask PIC Al Ufuq',
'pkg.submitBtn':'Request a Quote',
'badge.ongoing':'Ongoing Promo','badge.promo':'Promo','promo.code':'Code: ','promo.valid':'Valid until',
'pic.line':'PIC: {name} · On duty',
'toast.approved':'Request approved by Admin','toast.rejected':'Request rejected','toast.back':'Request returned to the queue',
'toast.draftApproved':'Draft approved by Admin and ready to publish','toast.draftRejected':'Draft rejected','toast.draftBack':'Draft returned to the queue',
'toast.draftPromo':'Promo draft sent to Admin queue','toast.draftArt':'Education article draft entered the Admin queue',
'toast.transOk':'Transport request {id} sent to Admin','toast.transMissing':'Please fill in name and WhatsApp number','toast.transPick':'Choose route and vehicle first',
 'toast.seed':'Sample data added','toast.clear':'Demo data cleared','toast.submitted':'Request sent — awaiting Admin approval',
'footer.contact':'Contact','footer.c1':'WhatsApp: +62 812-0000-0000 (sample number)','footer.c3':'Operating hours: 08:00–20:00 WIB','footer.waLabel':'WhatsApp','footer.emailLabel':'Email','footer.hoursLabel':'Operating hours',
'footer.nav':'Navigation','nav.layanan':'Services','nav.paket':'Worship packages','nav.promo':'Promotions','nav.edu':'Pilgrim education','nav.admin':'Admin Mode (Demo)','nav.cms':'Manage Content (Admin)',
'footer.about':'Bureau of Hajj and Umrah services for individual pilgrims and groups, covering Indonesia — Makkah — Madinah. Tagline: <i>Connecting People, Delivering Excellence.</i>',
'footer.aboutUs':'About Us','footer.terms':'Terms & Conditions','footer.privacy':'Privacy Policy',
'chat.fallback':'Thank you for your question. No specific answer was found in this knowledge base. I have logged it as a question for Ufuq Almanasik Admin, or you may choose a quick topic below.'
},
ar:{
 'meta.title':'أفق المناسك — خدمات الحج والعمرة',
 'meta.desc':'أفق المناسك — خدمات الحج والعمرة: الباقات والنقل والفنادق والتأشيرات والزيارات والمرافقة. كل طلب يخضع للتحقق واعتماد المشرف.',
 'a11y.skip':'انتقل إلى المحتوى الرئيسي',
 'brand.sub':'الحج والعمرة',
 'topbar.pill':'فريق أفق المناسك متاح',
 'nav.login':'دخول','nav.account':'حسابي','nav.portal':'بوابة الوكلاء والفريق',
'hero.canvasTag':'حج · عمرة · الأرض المقدسة',
'hero.titleHtml':'خدمات الحج والعمرة <em>المتكاملة</em> من الحجز حتى المرافقة في الأرض المقدسة',
'hero.descHtml':'النقل والخدمة والفنادق والتأشيرة والخدمات المساندة للحجاج <b>أفراداً</b> و<b>مجموعات</b>. يوجّه <b>فريق أفق المناسك</b> كل احتياج إلى القسم المختص (الباقات، النقل، الفنادق، التأشيرة، الزيارات، التوعية)؛ وتبقى الأسعار والمحتوى والحجز النهائي باعتماد المشرف.',
'hero.ctaPrimary':'تواصل مع فريق أفق المناسك','hero.ctaGhost':'عرض الباقات','hero.track':'تتبع الطلب','hero.invest':'الاستثمار والشراكة',
'chip1':'مرخّص وموثوق','chip2':'مرافقة على مدار الساعة','chip3':'مكة · المدينة',
'dua.note':'«وأتموا الحج والعمرة لله» (البقرة: 196)',
'stat1':'سنوات الخبرة','stat2':'الحجاج والمعتمرون','stat3':'مناطق الخدمة','stat4':'تقييمات الضيوف',
'lockup.p':'<i>تواصل بين الناس وتميّز في الخدمة.</i> مكتب خدمات حج وعمرة لضيوف الرحمن من إندونيسيا ومكة والمدينة.',
'agents.title':'فريق أفق المناسك',
'agents.sub':'ينسّق فريق أفق المناسك 9 أقسام خدمية متخصصة وفق هيكلنا التشغيلي. كل إجابة وتقدير تكلفة ومسودة محتوى تُعرض على المشرف قبل النشر أو الاعتماد.',
'agents.note':'خدمة استشارة أولية من فريق أفق المناسك مرتبطة بفريق العمليات وقنوات واتساب الرسمية. القرارات النهائية والأسعار المعتمدة دائماً بيد المشرف.',
'agents.onDuty':'في الخدمة',
'homeInv.eyebrow':'التوسع التجاري المتدرج','homeInv.title':'الاستثمار والشراكة في المملكة العربية السعودية','homeInv.desc':'38 رمز نشاط سجل تجاري، 5 قطاعات استراتيجية، بيانات رسمية من الوزارات والهيئات، وصفحات مخصصة للمستثمرين لكل قطاع.','homeInv.btn':'افتح صفحة المستثمرين',
'track.title':'تتبع الطلب','track.sub':'أدخل رقم الطلب ورقم واتساب المستخدم عند الحجز لمتابعة الحالة والفاتورة وآخر التحديثات.',
'fab.label':'فريق أفق المناسك',
'tools.title':'أدوات مساعدة الحجاج','tools.sub':'خطط ميزانيتك وتنقلك بنفسك؛ وتُرسل النتائج إلى المشرف للعرض النهائي.',
'tool.calc.name':'حاسبة تكلفة العمرة','tool.calc.desc':'احسب نصيب الحاج: المدة والغرفة والخدمة والجولات والدفعة الأولى.',
'tool.trans.name':'حجز النقل','tool.trans.desc':'مسارات المطار–الفندق–الزيارة مع خيارات المركبات والتقديرات.',
'go':'فتح',
'services.title':'الخدمات المميزة','more.services':'جميع الخدمات',
'flow.title':'خطوات الحجز','flow.sub':'يساعد فريق أفق المناسك في المرحلة الأولى؛ وكل عرض وتأكيد رسمي ينتظر اعتماد المشرف بشركة أفق المناسك.',
'flow.s1.h':'الاستشارة مع فريق أفق المناسك','flow.s1.p':'اسأل عن الخدمات وتقديرات الباقات والشروط. يلخّص فريق أفق المناسك احتياجاتك في طلب.',
'flow.s2.h':'تقديم طلب عرض سعر','flow.s2.p':'املأ النموذج: الهوية ووسيلة التواصل والخدمة/الباقة وعدد الحجاج وتاريخ السفر المتوقع.',
'flow.s3.h':'التحقق واعتماد المشرف','flow.s3.p':'يراجع المشرف السعة وتوفر الفنادق وإجراء التأشيرة والسعر النهائي. تتغير حالة الطلب من “قيد الانتظار” إلى مقبول/مرفوض.',
'flow.note':'القرار النهائي للمشرف — وليس فريق أفق المناسك',
'flow.s4.h':'التأكيد والسفر','flow.s4.p':'إثبات الطلب المعتمد وجدول المناسك والسداد النهائي ومرافقة الخدمة في المشاعر المقدسة.',
'pkgs.title':'الباقات الأكثر رواجاً','more.pkgs':'جميع الباقات',
'promos.title':'العروض الجارية','more.promos':'جميع العروض',
'testi.title':'آراء الحجاج',
'cta.title':'هل أنت مستعد لتخطيط رحلة عبادتك؟','cta.sub':'ابدأ الاستشارة مع فريق أفق المناسك. سيتابع المشرف طلبك.','cta.btn':'اسأل فريق أفق المناسك الآن',
'svcView.title':'قائمة الخدمات','svcView.sub':'يمكن حجز الخدمات ضمن الباقات أو بشكل فردي. وكل طلب يُعتمد نهائياً من المشرف.',
'pkgView.title':'باقات العبادة',
'seg.individu':'الحجاج الأفراد','seg.grup':'المجموعات',
'pkg.alert':'الأسعار المعروضة <b>تقديرات مبدئية</b>. السعر النهائي والسعة وجدول السفر تُحدد بعد التحقق واعتماد المشرف بشركة أفق المناسك.',
'sched.title':'جدول الرحلات القادمة',
'th.pkg':'الباقة','th.date':'التاريخ','th.quota':'السعة','th.quad':'رباعي','th.triple':'ثلاثي','th.double':'ثنائي','th.status':'الحالة',
'seat.avail':'متوفر','seat.limited':'محدود',
'sched.note':'جدول تجريبي؛ تؤكد المشرف السعة المتبقية والسعر النهائي عند اعتماد الطلب.',
'promoView.title':'العروض والخصومات','promoView.sub':'العروض قابلة للتغيير في أي وقت؛ والشروط النهائية والسعة يؤكدها المشرف.',
'promo.terms':'الشروط العامة للعروض',
'promo.t1':'يسري العرض على التسجيلات عبر طلبات يعتمدها المشرف.',
'promo.t2':'السعة محدودة وتخضع لتوفر المقاعد والفنادق.',
'promo.t3':'لا يمكن الجمع مع عروض أخرى إلا إذا ذكر المشرف خلاف ذلك.',
'eduView.title':'المحتوى التثقيفي','eduView.sub':'مواد تحضير الحج والعمرة التي أعدها فريق أفق المناسك. لديك سؤال؟ اسأل فريق أفق المناسك مباشرة.',
'faq.title':'الأسئلة الشائعة',
'calc.title':'حاسبة تفاصيل تكلفة العمرة','calc.sub':'ابنِ خطة تكلفة لكل حاج. الأرقام هنا تقديرية غير رسمية؛ والسعر النهائي يعتمده المشرف.',
'calc.tripTitle':'خطة الرحلة','calc.pkgLabel':'مدة الرحلة','calc.paxLabel':'عدد الحجاج (بالغون)','calc.roomLabel':'نوع الغرفة المفضل (اقتراح تلقائي)','calc.handlingLabel':'باقة الخدمة',
 'calc.flightLabel':'تذكرة طيران ذهاب وعودة تقديرية / للشخص (ريال سعودي)','calc.hotelMLabel':'فندق مكة','calc.hotelMdLabel':'فندق المدينة',
 'calc.roomMix':'توزيع الغرف','calc.autoRoom':'ضبط تلقائي','calc.roomDouble':'ثنائي — 2 للغرفة','calc.roomTriple':'ثلاثي — 3 للغرفة','calc.roomQuad':'رباعي — 4 للغرفة',
 'calc.roomsUnit':'غرفة','calc.roomsUnitOne':'غرفة','calc.roomNote':'أدخل عدد الغرف لكل نوع. يجب أن تغطي السعة الإجمالية عدد الحجاج.','calc.roomCap':'سعة الغرف {cap} / {pax} حاجاً','calc.roomEmpty':'لم يتم اختيار غرف','calc.roomShort':'سعة الغرف أقل من عدد الحجاج','calc.hotelEmpty':'لا توجد بيانات فنادق من المشرف','calc.nights':'ليالٍ','calc.perRoomNight':'للغرفة/الليلة','row.hotelM':'فندق مكة','row.hotelMd':'فندق المدينة',
 'calc.transportLabel':'نقل حافلة المجموعة (إجمالي الريال)','calc.muthLabel':'المطوف / المرافق (ريال يومياً، إجمالي المجموعة)','calc.visaLabel':'التأشيرة والمستندات / للشخص (ريال سعودي)','calc.gearLabel':'المستلزمات / للشخص (ريال سعودي)','calc.insLabel':'التأمين / للشخص (ريال سعودي)',
 'calc.rateTitle':'معلومات سعر الصرف','calc.rateInfo':'سعر الصرف المرجعي: 1 ريال = {rate} روبية. المصدر: {source}. آخر تحديث: {date}.','calc.rateNote':'قيم الحاسبة بالريال السعودي وتُقرّب إلى أقرب ريال.','calc.rateBank':'البنك الدولي','calc.rateAgree':'اتفاق مشترك','calc.rateXe':'XE.com',
'calc.cityTour':'جولات المدينة الإضافية','calc.totalTitle':'التقدير الإجمالي','calc.perPaxNote':'للحاج الواحد · إجمالي المجموعة',
'calc.dp':'الدفعة الأولى (30%)','calc.sisa':'السداد المتبقي قبل السفر','calc.breakdownTitle':'التفصيل لكل حاج',
'calc.submit':'أرسل هذا التفصيل لطلب عرض','calc.note':'اضغط إرسال → يتحقق المشرف من السعر النهائي والسعة والجدول قبل الاعتماد.',
'calc.serviceName':'الحاسبة — ميزانية العمرة التفصيلية',
'calc.pkg0':'9 أيام — مكة 4 · المدينة 3','calc.pkg1':'12 يوماً — مكة 6 · المدينة 4','calc.pkg2':'16 يوماً — مكة 6 · المدينة 8','calc.pkg3':'مخصص — اختر الليالي','calc.customMakkah':'الليالي في مكة','calc.customMadinah':'الليالي في المدينة','calc.customTotal':'الإجمالي {nights} ليلة · {days} يوم (شامل يومَي السفر)','calc.customMin':'أدخل ليلة واحدة على الأقل.','calc.customUnit':'ليالٍ',
'room.quad':'رباعي — 4 للغرفة','room.triple':'ثلاثي — 3 للغرفة','room.double':'ثنائي — 2 للغرفة',
'hand.none':'بدون خدمة مخصصة','hand.basic':'Basic','hand.premium':'Premium','hand.vip':'VIP',
'row.flight':'تذكرة الطيران ذهاباً وإياباً','row.hotel':'فندقا مكة والمدينة (للحاج، تقدير)','row.transport':'نقل حافلة المجموعة (للحاج)','row.muth':'المطوف / المرافق','row.handling':'الخدمة','row.visa':'التأشيرة والمستندات','row.gear':'المستلزمات','row.ins':'التأمين','row.upgrade':'ترقية الغرفة','row.tour':'جولة المدينة','row.total':'الإجمالي لكل حاج',
'trans.title':'حجز النقل في المشاعر المقدسة','trans.sub':'توصيل وتنزيل المطار والفندق والزيارة. التقديرات بالريال السعودي والروبية؛ والسعر النهائي يؤكده المشرف.',
'trans.detailTitle':'تفاصيل الرحلة','trans.paxLabel':'عدد الحجاج','trans.routeLabel':'مسار الرحلة','trans.vehicleLabel':'المركبات المتاحة',
'trans.nameLabel':'اسم الحاج *','trans.phoneLabel':'رقم واتساب *','trans.timeLabel':'تاريخ ووقت الاستلام','trans.flightLabel':'رقم الرحلة (إن وُجد)',
'trans.fromLabel':'نقطة الاستلام','trans.toLabel':'وجهة الوصول','trans.estimateTitle':'التكلفة التقديرية','trans.unitNote':'لوحدة مركبة واحدة',
'trans.capacity':'سعة المركبة','trans.status':'الحالة','trans.listTitle':'المركبات حسب المسار','trans.submit':'أرسل إلى مشرف أفق المناسك',
'trans.note':'قد تتعدل أسعار الموردين؛ ويؤكد المشرف المركبة والسعة والسعر قبل الحجز.',
'trans.reviewStep':'الخطوة 2 من 2','trans.reviewTitle':'راجع طلب النقل','trans.reviewSub':'لم يُرسل بعد. تحقق من كل التفاصيل قبل الإرسال إلى المشرف.','trans.reviewConfirm':'تأكيد وإرسال إلى المشرف','trans.reviewBack':'العودة للتعديل','trans.reviewNotSent':'هذا الطلب لم يُرسل بعد.','trans.successTitle':'تم إرسال طلب النقل بنجاح','trans.successSub':'احفظ رقم الطلب واستخدم تتبع الطلب لعرض الفاتورة والتحديثات.','trans.successTrack':'تتبع الطلب وعرض الفاتورة','trans.successNew':'إنشاء حجز جديد','trans.successInvoice':'الفاتورة','trans.successPending':'بانتظار اعتماد المشرف','trans.successNext':'سيتحقق المشرف من المسار وسعة المركبة والسعر والجدول قبل التأكيد.','trans.reviewPrice':'التكلفة التقديرية','trans.reviewCapacity':'السعة','trans.reviewRoute':'المسار','trans.reviewVehicle':'المركبة','trans.reviewFrom':'نقطة الالتقاط','trans.reviewTo':'الوجهة','trans.reviewFlight':'رقم الرحلة','trans.reviewCompany':'العميل','trans.reviewDateTime':'تاريخ ووقت الالتقاط','trans.reviewIdr':'المرجع بالروبية','trans.reviewPriceNote':'السعر تقديري؛ ويؤكد المشرف سعر المورد النهائي.','trans.reviewBackHint':'لن يُرسل شيء حتى تضغط تأكيد.','trans.saving':'جارٍ الإرسال…',
'trans.chooseRoute':'— اختر المسار —','trans.chooseVehicle':'— اختر مركبة —','trans.routeFirst':'— اختر المسار أولاً —',
'trans.emptyList':'تظهر قائمة المركبات بعد اختيار المسار.','trans.pickFirst':'اختر المسار والمركبة','trans.pickVehicle':'اختر مركبة',
 'trans.namePh':'الاسم كما في الجواز','trans.flightPh':'مثال: SV 817','trans.fromPh':'المطار / اسم الفندق','trans.toPh':'اسم الفندق في مكة / المدينة','tours.group':'لمجموعة','unit.pax':'حاجاً','unit.paxOne':'حاج','trans.servicePrefix':'النقل',
'trans.notEnough':'السعة غير كافية — اختر مركبة أكبر','trans.okCapacity':'تكفي لـ {n} حاجاً','trans.vehHint':'{n} مركبات تناسب {pax} حاجاً','trans.vehNone':'لا توجد مركبة تتسع لـ {pax} حاجاً. قلّل العدد أو اختر مساراً آخر.','veh.seats':'مقعداً',
'admin.title':'وضع المشرف — اعتماد الطلبات',
'admin.navApproval':'الاعتمادات','admin.navContent':'إدارة المحتوى','admin.navSite':'عرض الموقع',
'admin.banner':'<b>دور المشرف:</b> يقوم فريق أفق المناسك والوكلاء المختصون بتلخيص الطلبات وحساب التقديرات وصياغة المسودات فقط. القرارات النهائية — السعر والسعة والحجز ونشر المحتوى — بيد المشرف عبر هذه اللوحة. البيانات محفوظة في قاعدة بيانات الخادم.',
'admin.pending':'قيد الانتظار','admin.approved':'معتمد','admin.rejected':'مرفوض',
'admin.tabPending':'بانتظار الاعتماد','admin.tabApproved':'المعتمدة','admin.tabRejected':'المرفوضة','admin.tabDrafts':'مسودات محتوى الوكلاء','admin.tabAll':'الكل',
'admin.seed':'تحميل بيانات تجريبية','admin.clear':'مسح البيانات التجريبية',
'admin.empty':'لا توجد طلبات في هذا التبويب. أرسل طلباً من صفحة الباقات أو الخدمات.',
'admin.emptyDraft':'لا توجد مسودات محتوى بعد. يعد وكيل التوعية المسودات عبر أزرار الدردشة السريعة.',
'status.pending':'بانتظار اعتماد المشرف','status.approved':'اعتمده المشرف','status.rejected':'رفضه المشرف',
'orders.service':'الخدمة','orders.pkg':'الباقة','orders.market':'الفئة','orders.target':'السفر المستهدف','orders.note':'ملاحظة:',
'order.individu':'فردي','order.grup':'مجموعة','order.dateTbd':'لم تُحدد بعد','order.noNote':'لا توجد متطلبات خاصة',
 'order.standalone':'خدمة فردية / حسب النقاش','order.ticketNo':'رقم الطلب','order.sample':'بيانات تجريبية',
'order.approveBtn':'اعتماد الطلب','order.rejectBtn':'رفض','order.backBtn':'إرجاعه إلى قيد الانتظار',
'draft.kindPromo':'عرض ترويجي','draft.kindArt':'مقال','draft.approveDraft':'اعتماد ونشر','draft.backDraft':'إرجاعه إلى القائمة',
'tabs.home':'الرئيسية','tabs.svc':'الخدمات','tabs.pkg':'الباقات','tabs.trans':'النقل','tabs.calc':'الحاسبة','tabs.edu':'التوعية','tabs.invest':'الاستثمار',
'chat.placeholder':'اسأل عن الخدمات والباقات والشروط…',
'chat.foot':'خدمة فريق أفق المناسك؛ والأسعار والمحتوى والقرارات النهائية تنتظر اعتماد المشرف.',
'chat.coord':'منسق · يوجّه إلى الوكلاء المختصين · والنهائي للمشرف','chat.pic':'الوكيل المختص',
 'chat.adminNote':'تُحال الأسعار النهائية والسعة وتأكيد الحجز إلى مشرف أفق المناسك للاعتماد — ولا يتخذ الوكلاء القرار النهائي.',
'modal.title':'طلب عرض سعر',
'modal.alert':'هذا التقديم <b>ليس تأكيداً للحجز</b>. يسجّل فريق أفق المناسك احتياجاتك؛ ويتحقق مشرف أفق المناسك من السعر والسعة والجدول قبل الاعتماد.',
'modal.fName':'الاسم الكامل *','modal.fPhone':'رقم واتساب *','modal.fService':'الخدمة','modal.fPkg':'الباقة','modal.fKind':'الفئة',
'modal.individu':'فردي','modal.grup':'مجموعة','modal.fPax':'عدد الحجاج','modal.fDate':'السفر المستهدف','modal.fCity':'مدينة الانطلاق',
'modal.fNote':'متطلبات خاصة (فندق، غرفة، عناية بكبار السن، …)','modal.submit':'إرسال الطلب إلى المشرف',
 'modal.svcPlaceholder':'الخدمة حسب الحاجة','modal.pkgPlaceholder':'بدون باقة محددة (خدمات فردية)',
 'modal.fNamePh':'الاسم الكامل كما في الجواز','modal.fCityPh':'مثال: باندونغ','modal.fNotePh':'اكتب متطلباتك الخاصة هنا…',
'modal.doneNote':'تم تسجيل طلبك. سيتحقق مشرف أفق المناسك من السعة والفنادق والتأشيرة والسعر النهائي قبل الاعتماد. تابع الحالة عبر وضع المشرف (تجريبي) أو انتظر تأكيد واتساب من المشرف.',
'modal.doneBtn':'تم','modal.standalone':'خدمة فردية / حسب النقاش',
'price.pending':'بانتظار عرض المشرف','price.perPerson':'يبدأ للشخص',
'btn.requestService':'اطلب هذه الخدمة','btn.consultPic':'استشر الفريق المختص','btn.askPic':'اسأل فريق أفق المناسك','btn.startConsult':'ابدأ الاستشارة','btn.picCoord':'تواصل مع فريق أفق المناسك',
'pkg.submitBtn':'اطلب عرض سعر',
'badge.ongoing':'عرض جارٍ','badge.promo':'عرض','promo.code':'الرمز: ','promo.valid':'ساري حتى',
'pic.line':'الوكيل: {name} · في الخدمة',
'toast.approved':'اعتمد المشرف الطلب','toast.rejected':'رُفض الطلب','toast.back':'أُعيد الطلب إلى القائمة',
'toast.draftApproved':'اعتمد المشرف المسودة وجاهزة للنشر','toast.draftRejected':'رُفضت المسودة','toast.draftBack':'أُعيدت المسودة إلى القائمة',
'toast.draftPromo':'أُرسلت مسودة العرض إلى قائمة المشرف','toast.draftArt':'دخلت مسودة المقال التثقيفي قائمة المشرف',
'toast.transOk':'أُرسل طلب النقل {id} إلى المشرف','toast.transMissing':'يرجى تعبئة الاسم ورقم واتساب','toast.transPick':'اختر المسار والمركبة أولاً',
 'toast.seed':'تمت إضافة بيانات تجريبية','toast.clear':'تم مسح البيانات التجريبية','toast.submitted':'أُرسل الطلب — بانتظار اعتماد المشرف',
'footer.contact':'تواصل','footer.c1':'واتساب: +62 812-0000-0000 (رقم تجريبي)','footer.c3':'ساعات العمل: 08:00–20:00 بتوقيت غرب إندونيسيا','footer.waLabel':'واتساب','footer.emailLabel':'البريد الإلكتروني','footer.hoursLabel':'ساعات العمل',
'footer.nav':'التنقل','nav.layanan':'الخدمات','nav.paket':'باقات العبادة','nav.promo':'العروض','nav.edu':'توعية الحجاج','nav.admin':'وضع المشرف (تجريبي)','nav.cms':'إدارة المحتوى (مشرف)',
'footer.about':'مكتب خدمات حج وعمرة للأفراد والمجموعات، يغطي إندونيسيا — مكة — المدينة. الشعار: <i>تواصل بين الناس وتميّز في الخدمة.</i>',
'footer.aboutUs':'من نحن','footer.terms':'الشروط والأحكام','footer.privacy':'سياسة الخصوصية',
'chat.fallback':'شكراً لسؤالك. لا يوجد جواب محدد في قاعدة المعرفة الحالية. سجّلته سؤالاً لمشرف أفق المناسك، أو اختر موضوعاً سريعاً بالأسفل.'
}
};
function t(k){return (TR[lang]&&TR[lang][k])||'';}
function tv(map,id,f,fb){const m=map[id];return m&&m[lang]&&m[lang][f]!==undefined?m[lang][f]:fb;}
const TR_SVC={
transportasi:{en:{name:'Transportation',tag:'Mobility in the Holy Cities',desc:'Clean, air-conditioned vehicles for individuals and groups.',items:['Jeddah / Madinah airport–hotel round-trip shuttle','Air-conditioned group bus with ample luggage space','Private / family car with flexible itinerary','Ziyarah transfers to Quba, Qiblatain, and Uhud Mosques']},ar:{name:'النقل',tag:'التنقل في المشاعر المقدسة',desc:'مركبات نظيفة مكيفة للأفراد والمجموعات.',items:['بندول مطار جدة/المدينة إلى الفندق ذهاباً وإياباً','حافلة مكيفة للمجموعات بسعة أمتعة كبيرة','سيارة خاصة / عائلية بجدول مرن','توصيلات زيارة مساجد قباء والقبلتين وأحد']}},
handling:{en:{name:'Handling & Assistance',tag:'On-site support for pilgrims',desc:'Experienced guides accompany worship from arrival to departure.',items:['Pre-departure manasik coaching with a guide','Tawaf, sa’i, and tahallul assistance','Jamrah guidance and group coordination','Sick-pilgrim monitoring and family updates']},ar:{name:'الخدمة والمرافقة',tag:'مرافقة الحجاج ميدانياً',desc:'مرافقون ذوو خبرة يرافقون العبادة من الوصول حتى المغادرة.',items:['دروس المناسك قبل السفر مع مرشد','المرافقة في الطواف والسعي والتحلل','توجيه الجمرات وتنسيق المجموعة','متابعة الحجاج المرضى وإبلاغ ذويهم']}},
hotel:{en:{name:'Hotels & Accommodation',tag:'Makkah · Madinah',desc:'Hotel distance and class options suited to your budget.',items:['Makkah hotels at chosen distances from Al-Haram','Madinah hotels near the Prophet’s Mosque','Family rooms and group room allocation','Final hotel names confirmed by Admin before payment']},ar:{name:'الفنادق والإقامة',tag:'مكة · المدينة',desc:'خيارات فنادق من حيث القربة والدرجة حسب الميزانية.',items:['فنادق مكة بمسافات مختارة من الحرم','فنادق المدينة القريبة من المسجد النبوي','غرف عائلية وتوزيع غرف للمجموعات','تأكيد أسماء الفنادق النهائية من المشرف قبل السداد']}},
visa:{en:{name:'Visa & Documents',tag:'Administrative support',desc:'Document completeness checks and worship paperwork processing.',items:['Umrah visa and Hajj document processing','Passport, photo, and biographical data check','Document status tracking by a mutawwif','Help correcting incomplete documents']},ar:{name:'التأشيرة والمستندات',tag:'دعم المعاملات الإدارية',desc:'فحص اكتمال المستندات وإنهاء أوراق العبادة.',items:['إصدار تأشيرة العمرة وأوراق الحج','فحص الجواز والصورة والبيانات الشخصية','متابعة حالة المستندات من المطوف','المساعدة في استكمال النواقص']}},
ziarah:{en:{name:'Ziyarah & Visits',tag:'Additional worship programs',desc:'Organized, safe historic visits for pilgrims.',items:['Historic sites in Makkah and Madinah','Optional extra-city stops on plus packages','Timeline prepared by the team and approved by Admin','Religious guides explaining site history']},ar:{name:'الزيارات الشرعية',tag:'برامج عبادية إضافية',desc:'زيارات تاريخية منظمة وآمنة للحجاج.',items:['المواقع التاريخية في مكة والمدينة','خيارات مدن إضافية في الباقات المميزة','برنامج يعدّه الفريق ويقره المشرف','مرشدون دينيون يشرحون تاريخ المواقع']}},
lainnya:{en:{name:'Support Services',tag:'Small essentials that matter',desc:'Complementary services for a more comfortable pilgrimage.',items:['Travel insurance for pilgrims','Trolley, ihram garments, and worship supplies','Zakat, sadaqah, and fidyah during worship','Translators, health support, and documentation']},ar:{name:'الخدمات المساندة',tag:'احتياجات صغيرة مهمة',desc:'خدمات تكميلية لرحلة عبادية أكثر راحة.',items:['تأمين سفر للحجاج','حقيبة وملابس إحرام ومستلزمات العبادة','الزكاة والصدقة والفدية أثناء العبادة','مترجمون ودعم صحي وتوثيق']}}
};
const TR_PKG={
iqro:{en:{name:'Regular Umrah Iqro',days:'9 Days · 8 Nights',badge:'Most popular',pax:'Regular quota: 12 pilgrims',includes:['Round-trip flights Jeddah / Madinah','Makkah 4* (Shabiki) & Madinah 4* hotels','Tawaf, sa’i, and basic ziyarah handling','Air-conditioned transport in the Holy Cities','Experienced mutawwif + 5 L Zamzam','Pilgrim travel insurance']},ar:{name:'عمرة منتظمة إقرو',days:'9 أيام · 8 ليالٍ',badge:'الأكثر طلباً',pax:'سعة منتظمة: 12 حاجاً',includes:['تذاكر طيران ذهاباً وإياباً جدة/المدينة','فندقا مكة والمدينة 4 نجوم','خدمة طواف وسعي وزيارة أساسية','نقل مكيف في المشاعر المقدسة','مطوف ذو خبرة + ماء زمزم 5 لتر','تأمين سفر للحجاج']}},
ziyadah:{en:{name:'Umrah Plus Ziyadah',days:'12 Days',badge:'5* Makkah hotel',pax:'Available for individuals and small families',includes:['All services of the Iqro package','5* Makkah hotel near Al-Haram','Longer ziyarah and visitation days','Optional extra-city stops after Admin approval']},ar:{name:'عمرة مع زيادات',days:'12 يوماً',badge:'فندق مكة 5 نجوم',pax:'متاح للأفراد والعائلات الصغيرة',includes:['جميع خدمات باقة إقرو','فندق مكة 5 نجوم قرب الحرم','أيام زيارة وجولات أطول','خيارات مدن إضافية بعد موافقة المشرف']}},
haji:{en:{name:'Special Hajj Assistance',days:'Official quota estimate',badge:'Per Ministry quota',pax:'Limited quota — confirm with Admin',includes:['Hajj documents processed per regulations','Manasik coaching and pilgrim preparation','Scheduled staged payments','Group coordination and handling in Saudi Arabia']},ar:{name:'مرافقة حج خاصة',days:'تقدير حسب الحصة الرسمية',badge:'حسب حصة الوزارة',pax:'سعة محدودة — تؤكد من المشرف',includes:['إنهاء مستندات الحج حسب الأنظمة','تدريب المناسك وتجهيز الحجاج','سداد مرحلي مجدول','تنسيق المجموعة والخدمة في السعودية']}},
keluarga:{en:{name:'Family Group Package',days:'9 Days · min. 10 people',badge:'Group price',pax:'Minimum 10 pilgrims',includes:['Lower per-person price for ≥10 pilgrims','Family rooms for 2–4 on request','Calm family itinerary','Exclusive group vehicle']},ar:{name:'باقة المجموعة العائلية',days:'9 أيام · 10 أشخاص كحد أدنى',badge:'سعر المجموعة',pax:'10 حجاج كحد أدنى',includes:['سعر أقل للفرد عند 10 حجاج فأكثر','غرف عائلية 2–4 حسب الطلب','برنامج عائلي هادئ','مركبة حصرية للمجموعة']}},
masjid:{en:{name:'Mosque & Community Package',days:'9–12 Days · min. 25 people',badge:'Free manasik',pax:'Minimum 25 pilgrims',includes:['Free intensive pre-departure manasik','Chartered vehicles for the group','Pilgrim coaching and task division','Activity report for management']},ar:{name:'باقة المسجد والمجتمع',days:'9–12 يوماً · 25 شخصاً كحد أدنى',badge:'مناسك مجانية',pax:'25 حاجاً كحد أدنى',includes:['مناسك مكثفة مجانية قبل السفر','مركبات مستأجرة للمجموعة','تأهيل الحجاج وتوزيع المهام','تقرير أنشطة للإدارة']}},
custom:{en:{name:'Corporate / Institution Custom',days:'Flexible per program',badge:'Per budget',pax:'For offices, schools, and communities',includes:['Duration, hotels, and flight class per budget','Scheduling by event date','Official invoice and receipt','Dedicated group assistant']},ar:{name:'باقة الشركات والمؤسسات',days:'مرنة حسب البرنامج',badge:'حسب الميزانية',pax:'للجهات والمدارس والمجتمعات',includes:['المدة والفنادق ودرجة الطيران حسب الميزانية','جدولة حسب تاريخ المناسبة','فاتورة رسمية ومستندات نظامية','مرافق مخصص للمجموعة']}}
};
const TR_PROMO=[
{en:{title:'Group Early Bird',disc:'Up to IDR 750,000 off / person',note:'For groups of ≥15 who register early. Hotel and flight quota await Admin confirmation.',period:'until 30 Nov 2026'},ar:{title:'عرض مبكر للمجموعات',disc:'خصم حتى 750.000 روبية للشخص',note:'للمجموعات من 15 حاجاً فأكثر المسجلين مبكراً. السعة الفندقية والجوازية تنتظر تأكيد المشرف.',period:'حتى 30 نوفمبر 2026'}},
{en:{title:'Free Manasik & Trolley Bonus',disc:'Free for the first 20 registrants',note:'Every approved booking receives manasik coaching and a 20-inch trolley.',period:'until 20 Dec 2026'},ar:{title:'هدية المناسك والحقيبة',disc:'مجاني لأول 20 مسجلاً',note:'كل طلب معتمد يحصل على تدريب المناسك وحقيبة 20 بوصة.',period:'حتى 20 ديسمبر 2026'}},
{en:{title:'Referral Promotion',disc:'IDR 300,000 discount',note:'Returning pilgrims who refer one friend on the same package, after both bookings are approved by Admin.',period:'Throughout registration'},ar:{title:'عرض الإحالة',disc:'خصم 300.000 روبية',note:'الحاج العائد الذي يدعو صديقاً واحداً على نفس الباقة، بعد اعتماد الطلبين من المشرف.',period:'طوال فترة التسجيل'}}
];
const TR_ART=[
{en:{tag:'Basics of Umrah',title:'Practical Umrah Sequence: Niyyah, Tawaf, Sa’i, Tahallul',body:'<ol><li>Enter <b>ihram at the miqat</b> and make the intention (niyyah) for Umrah.</li><li>Perform <b>tawaf</b>: seven counterclockwise circuits around the Kaaba.</li><li>Perform <b>sa’i</b>: seven trips between Safa and Marwah.</li><li>Men shorten or shave the hair (<b>tahallul</b>); restrictions of ihram end.</li><li>Keep adab, khushu’, and patience during crowds.</li><li>Contact the PIC agent if feeling weak or unwell.</li></ol>'},ar:{tag:'أساسيات العمرة',title:'ترتيب العمرة العملي: النية والطواف والسعي والتحلل',body:'<ol><li>الإحرام في الميقات مع نية العمرة.</li><li>أداء <b>الطواف</b>: سبعة أشواط حول الكعبة.</li><li>أداء <b>السعي</b>: سبعة أشواط بين الصفا والمروة.</li><li>التقصير أو الحلاقة (<b>التحلل</b>) وترتفع محظورات الإحرام.</li><li>الالتزام بالأدب والخشوع والصبر عند الزحام.</li><li>التواصل مع الوكيل المختص عند التعب أو المرض.</li></ol>'}},
{en:{tag:'Health',title:'Health Tips for Elderly Pilgrims & Families',body:'<ol><li>Medical check-up and required vaccinations before departure.</li><li>Carry personal medication and a medical summary.</li><li>Drink enough water and rest on arrival day.</li><li>Use a trolley, take short breaks, and avoid walking in the heat.</li><li>Report dizziness, fever, or shortness of breath to the assistant immediately.</li><li>Children and seniors stay within the group line during tawaf and sa’i.</li></ol>'},ar:{tag:'الصحة',title:'نصائح صحية لكبار السن والعائلات',body:'<ol><li>فحص طبي والتطعيمات المطلوبة قبل السفر.</li><li>حمل الأدوية الشخصية وملخصاً طبياً.</li><li>الترطيب الكافي والراحة في اليوم الأول.</li><li>استخدام العربة وأخذ فترات راحة وتجنب المشي في الحر.</li><li>إبلاغ المرافق فوراً عن الدوار أو الحمى أو ضيق التنفس.</li><li>الأطفال وكبار السن ضمن خط المجموعة أثناء الطواف والسعي.</li></ol>'}},
{en:{tag:'Preparation',title:'Document & Gear Preparation Before Departure',body:'<ol><li>Passport valid ≥6 months with at least 2 blank pages.</li><li>4×6 cm photos with white background.</li><li>Completed biodata form and valid contact details.</li><li>Health certificate for elderly pilgrims; mahram documents for women without a mahram.</li><li>Ihram garments, modest clothing, walking shoes, and small toiletries.</li><li>Proof of registration and initial payment issued by Admin Ufuq Almanasik.</li></ol>'},ar:{tag:'الاستعداد',title:'تجهيز المستندات والمستلزمات قبل السفر',body:'<ol><li>جواز سارٍ ≥6 أشهر بصفحتين فارغتين على الأقل.</li><li>صور 4×6 بخلفية بيضاء.</li><li>استمارة بيانات مكتملة ووسائل تواصل صالحة.</li><li>شهادة صحية لكبار السن؛ ومستندات محرم للنساء بدون محرم.</li><li>ملابس إحرام وملابس محتشمة وحذاء مشي ومستلزمات صغيرة.</li><li>إثبات التسجيل والدفعة الأولى الصادرة من مشرف أفق المناسك.</li></ol>'}},
{en:{tag:'Etiquette',title:'Etiquette at Al-Haram and the Prophet’s Mosque',body:'<ol><li>Keep voices low, especially in rawdah and prayer rows.</li><li>Do not push or crowd during tawaf and sa’i.</li><li>Keep prayer floors clean and avoid littering.</li><li>Be patient at jamrah, Zamzam, and crowded services.</li><li>Honor time and space for others’ worship.</li></ol>'},ar:{tag:'الآداب',title:'الآداب في الحرمين الشريفين',body:'<ol><li>خفض الصوت خاصة في الروضة والصفوف.</li><li>عدم الدفع أو التزاحم في الطواف والسعي.</li><li>المحافظة على نظافة أرضيات المصلى وعدم الإلقاء.</li><li>الصبر عند الجمرات وزمزم والخدمات المزدحمة.</li><li>احترام وقت ومساحة عبادة الآخرين.</li></ol>'}},
{en:{tag:'Services',title:'Regular Handling vs Personal Assistance',body:'<p>Regular handling serves the whole group: bus directions, jamrah schedule, and shared group timing. Personal assistance assigns a dedicated guide for elderly pilgrims, pilgrims with special needs, or families with young children, with a more flexible schedule.</p><ol><li>Both schemes are included in the request verified and approved by Admin.</li><li>Personal assistance has an additional cost confirmed by Admin.</li><li>Note your needs in the request form so the right PIC agent prepares the service.</li></ol>'},ar:{tag:'الخدمات',title:'الخدمة المنتظمة مقابل المرافقة الشخصية',body:'<p>الخدمة المنتظمة تخدم المجموعة كاملة: توجيه الحافلة وجدول الجمرات والتوقيت المشترك. أما المرافقة الشخصية فتخصص مرافقاً لكبار السن أو ذوي الاحتياجات الخاصة أو العائلات مع أطفال، بجدول أكثر مرونة.</p><ol><li>يدخل النوعان ضمن الطلب الذي يتحقق منه المشرف ويعتمده.</li><li>للمرافقة الشخصية تكلفة إضافية يؤكدها المشرف.</li><li>دوّن احتياجك في نموذج الطلب ليجهّز الوكيل المختص الخدمة.</li></ol>'}}
];
/* Selaraskan terjemahan dengan urutan ARTICLES (dokumen, manasik, etika, kesehatan, layanan). */
const TR_ART_ORDER=[2,0,3,1,4];
const TR_FAQ=[
{en:{q:'How long does the Umrah visa process take?',a:'Generally 5–15 working days after the documents are declared complete, subject to the applicable regulations. Ufuq Almanasik Admin monitors document status and shares updates with pilgrims.'},ar:{q:'كم تستغرق عملية تأشيرة العمرة؟',a:'عادةً من 5 إلى 15 يوم عمل بعد اعتبار المستندات مكتملة، وفق الأنظمة المعمول بها. يتابع مشرف أفق المناسك حالة المستندات ويشارك المستجدات مع الحجاج.'}},
{en:{q:'Can I book standalone services without a package?',a:'Yes. For example, transport only, hotel only, or visa assistance only. Submit a request through the form; Admin prepares a standalone quote based on your needs.'},ar:{q:'هل يمكن حجز خدمات منفردة دون باقة؟',a:'نعم. مثلاً النقل فقط أو الفندق فقط أو المساعدة في التأشيرة فقط. أرسل طلباً عبر النموذج؛ ويعد المشرف عرض سعر منفرداً حسب احتياجك.'}},
{en:{q:'Can payments be made in installments?',a:'Some packages allow staged payments (a down payment, then settlement a few days before departure). Installment terms for each package are confirmed by Admin after the request is approved.'},ar:{q:'هل يمكن السداد بالتقسيط؟',a:'تسمح بعض الباقات بالسداد المرحلي (دفعة أولى ثم سداد قبل السفر بأيام). ويؤكد المشرف شروط التقسيط لكل باقة بعد اعتماد الطلب.'}},
{en:{q:'Are the listed prices final?',a:'Figures on this page are starting estimates. The final price depends on the departure date, hotel class, flight seat availability, and quota, and is approved by Admin.'},ar:{q:'هل الأسعار المعروضة نهائية؟',a:'الأرقام في هذه الصفحة تقديرات مبدئية. السعر النهائي يعتمد على تاريخ السفر ودرجة الفندق وتوفر مقاعد الطيران والسعة، ويعتمده المشرف.'}},
{en:{q:'Is there an age limit for pilgrims?',a:'There is no absolute age limit, but elderly pilgrims are advised to bring a medical certificate and be accompanied by family or an assistant. The Admin team assesses readiness before approval.'},ar:{q:'هل هناك حد عمري للحجاج؟',a:'لا يوجد حد عمري مطلق، لكن يُنصح كبار السن بإحضار شهادة صحية ومرافقة من العائلة أو مساعد. ويقيّم فريق المشرف الجاهزية قبل الاعتماد.'}},
{en:{q:'What if our group has not fixed a departure date?',a:'Submit the request with an estimated departure month; Admin explores schedule and hotel options before presenting the final price for approval.'},ar:{q:'ماذا لو لم تحدد المجموعة تاريخ السفر بعد؟',a:'أرسل الطلب مع شهر سفر تقديري؛ ويستكشف المشرف خيارات الجدول والفنادق قبل تقديم السعر النهائي للاعتماد.'}}
];
const TR_TST=[
{en:{city:'Bandung — Regular Umrah pilgrim',text:'First Umrah; guided gently by the assistant during tawaf. The flow from PIC Al Ufuq chat to Admin approval was clear and organized.'},ar:{city:'باندونغ — معتمرة عمرة منتظمة',text:'أول عمرة لي؛ ساعدني المرافق بهدوء أثناء الطواف. المسار من محادثة فريق أفق المناسك حتى اعتماد المشرف كان واضحاً ومنظماً.'}},
{en:{city:'Al-Hidayah Mosque Group — 28 pilgrims',text:'Bus, hotels, and group allocation were well arranged. Admin was responsive to schedule changes. Great for community trips.'},ar:{city:'مجموعة مسجد الهداية — 28 حاجاً',text:'الحافلة والفنادق وتوزيع المجموعة منظمة جيداً. المشرف متجاوب عند تغيير الجدول. مناسب لرحلات المجتمع.'}}
];
const TR_AGENT={
pic_ufuq:{en:{name:'PIC Al Ufuq',role:'Ufuq Almanasik 9-Division Coordinator',scope:['Coordination','PIC routing','Request summary','DP reminders'],duty:'Single entry point: recognizes pilgrim needs, routes them to the right division PIC, summarizes requests, and ensures final numbers are approved by Admin.',chips:[{label:'Starting price?'},{label:'Individual vs group?'},{label:'Visa documents?'},{label:'How to book?'},{label:'Current promos?'}],replies:['Our flow: 1) consult the relevant division PIC, 2) fill the request form, 3) Admin verification and approval, 4) confirmation, manasik, and departure. I summarize this conversation into a request.','I forward this to the Education & Content PIC who prepares promotional material.']},ar:{name:'فريق أفق المناسك',role:'منسق الأقسام التسعة في أفق المناسك',scope:['التنسيق','التوجيه للقسم المختص','تلخيص الطلب','تذكير بالدفعة'],duty:'نقطة الدخول الموحدة: يحدد احتياجات الحاج، ويوجّهه إلى القسم المختص، ويلخّص الطلبات، ويضمن اعتماد الأرقام النهائية من المشرف.',chips:[{label:'كم سعر الباقة؟'},{label:'الفردي والمجموعة؟'},{label:'مستندات التأشيرة؟'},{label:'كيف أحجز؟'},{label:'ما العروض الحالية؟'}],replies:['خطواتنا: 1) الاستشارة مع القسم المختص، 2) تعبئة نموذج الطلب، 3) تحقق المشرف واعتماده، 4) التأكيد والمناسك والسفر. ألخّص محادثتك في طلب رسمي.','أحيل هذا إلى قسم التوعية والمحتوى الذي يعد مواد العرض.']}},
paket:{en:{name:'Packages & Pricing Agent',role:'PIC for worship packages & cost estimates',scope:['Individual packages','Group packages','Cost calculator','DP & installments'],duty:'Prepares individual and group package options, summarizes calculator results, and drafts budget details with DP for Admin verification.',chips:[{label:'Starting price?'},{label:'Individual vs group?'},{label:'DP / installments?'},{label:'Help me estimate'}],replies:['Estimated individual packages start at IDR 28,500,000/person (Regular Umrah Iqro, 9 days). Groups of ≥10 are cheaper per person. Use the Calculator tab for details: duration, room, handling, city tours, and 30% DP.','Individual: 1–8 pilgrims with family room options. Group: minimum 10 pilgrims (family/mosque/corporate) with charter vehicle and lower per-person pricing. Compare both under Packages.','Some packages allow staged payments (DP, then final payment a few days before departure). Exact installment terms are confirmed by Admin after approval.','Open the Calculator tab: set 9/12/16 days, pilgrim count, room type, handling tier, and city tours. Per-person total, group total, and 30% DP appear automatically, then can be submitted for an official Admin quote.']},ar:{name:'وكيل الباقات والأسعار',role:'الوكيل المختص بالباقات والتقديرات المالية',scope:['باقات الأفراد','باقات المجموعات','حاسبة التكلفة','الدفعة الأولى والتقسيط'],duty:'يعدّ خيارات الباقات للأفراد والمجموعات، ويلخّص نتائج الحاسبة، ويجهّز تفاصيل الميزانية والدفعة الأولى للتحقق من المشرف.',chips:[{label:'كم تبدأ الأسعار؟'},{label:'الفردي والمجموعة؟'},{label:'الدفعة الأولى والتقسيط؟'},{label:'ساعدني في الحساب'}],replies:['تبدأ تقديرات باقات الأفراد من 28.500.000 روبية للشخص (عمرة منتظمة إقرو، 9 أيام). المجموعات من 10 أشخاص فأرخص للفرد. استخدم تبويب الحاسبة للتفاصيل: المدة والغرفة والخدمة والجولات والدفعة الأولى 30%.','الفردي: 1–8 حجاج مع خيارات غرف عائلية. المجموعة: 10 حجاج كحد أدنى بمركبة مستأجرة وسعر أقل للفرد. قارن بينهما في تبويب الباقات.','تسمح بعض الباقات بالدفع المرحلي (دفعة أولى ثم سداد قبل السفر بأيام). شروط التقسيط تؤكد من المشرف بعد الاعتماد.','افتح تبويب الحاسبة: حدد 9/12/16 يوماً وعدد الحجاج ونوع الغرفة ومستوى الخدمة والجولات. تظهر التكلفة للشخص وللمجموعة والدفعة الأولى 30% تلقائياً، ثم يمكن إرسالها لعرض رسمي من المشرف.']}},
transport:{en:{name:'Transportation Agent',role:'PIC for logistics & Holy City vehicles',scope:['Airport shuttle','Group AC bus','Family car','Ziyarah routes'],duty:'Selects vehicles by pilgrim count and route, estimates SAR fares, and confirms capacity before submitting to Admin.',chips:[{label:'Vehicle for a group?'},{label:'Jeddah airport shuttle?'},{label:'Makkah–Madinah fare?'}],replies:['For groups, Coaster (20 seats) and Coach Bus (49 seats) are air-conditioned. The Transport tab calculates SAR fares per route; Admin confirms unit availability before booking.','Jeddah airport shuttle to Makkah hotels covers sedan, GMC, Staria, Hiace, and buses sized to your group. Fill pickup date and flight number in the Transport tab so Admin prepares the right vehicle.','Makkah–Madinah transport uses a vehicle matched to group capacity; the fare shows after route and vehicle selection. Fulltrip Jeddah–Makkah–Madinah is also available pending Admin confirmation.']},ar:{name:'وكيل النقل',role:'الوكيل المختص باللوجستيات والمركبات',scope:['بندول المطار','حافلة مكيفة للمجموعات','سيارة عائلية','مسارات الزيارة'],duty:'يختار المركبة حسب عدد الحجاج والمسار، ويقدّر الأجرة بالريال، ويؤكد السعة قبل الإرسال للمشرف.',chips:[{label:'مركبة للمجموعة؟'},{label:'بندول مطار جدة؟'},{label:'أجرة مكة–المدينة؟'}],replies:['للمجموعات تتوفر كوستر (20 مقعداً) وحافلة كبيرة (49 مقعداً) مكيفة. تبويب النقل يحسب الأجرة بالريال لكل مسار؛ ويؤكد المشرف توفّر المركبة قبل الحجز.','بندول مطار جدة إلى فنادق مكة يشمل سيدان وGMC وستاريا وهايس وحافلات حسب حجم المجموعة. اكتب تاريخ الوصول ورقم الرحلة في تبويب النقل ليجهّز المشرف المركبة المناسبة.','النقل مكة–المدينة بمركبة تتناسب مع سعة المجموعة؛ تظهر الأجرة بعد اختيار المسار والمركبة. كما تتوفر الرحلة الكاملة جدة–مكة–المدينة بانتظار تأكيد المشرف.']}},
hotel:{en:{name:'Hotel & Handling Agent',role:'PIC for accommodation & ground assistance',scope:['Makkah hotels','Madinah hotels','Regular handling','Personal assistance'],duty:'Maps room needs (quad/triple/double) and handling tiers, notes elderly/special-care requests, and forwards to Admin for confirmation.',chips:[{label:'Hotel choices & distance?'},{label:'Basic/Premium/VIP difference?'},{label:'Elderly assistance?'}],replies:['Makkah hotels (Shabiki area to 5* near Al-Haram) and Madinah hotels near the Prophet’s Mosque, with quad/triple/double allocation. Final hotel names are confirmed by Admin before final payment.','Basic handling supports the shared group; Premium adds closer assistance and schedule control; VIP gives a personal guide especially for elderly and families. Per-person cost can be calculated in the Calculator tab and finalized by Admin.','Personal assistance can be arranged for elderly pilgrims, those with special needs, or families with young children. Note this in the request form; Admin assigns a mutawwif and prepares the cost.']},ar:{name:'وكيل الفنادق والخدمة',role:'الوكيل المختص بالإقامة والمرافقة الميدانية',scope:['فنادق مكة','فنادق المدينة','الخدمة المنتظمة','المرافقة الشخصية'],duty:'يحدد احتياج الغرف ومستويات الخدمة، ويسجّل طلبات كبار السن والحالات الخاصة، ويحيلها للمشرف للتأكيد.',chips:[{label:'خيارات الفنادق وقربها؟'},{label:'ما الفرق بين Basic/Premium/VIP؟'},{label:'مرافقة لكبار السن؟'}],replies:['فنادق مكة (من منطقة الشبيكة إلى 5 نجوم قرب الحرم) وفنادق المدينة قرب المسجد النبوي، بتوزيع رباعي/ثلاثي/ثنائي. تؤكد أسماء الفنادق النهائية من المشرف قبل السداد.','الخدمة المنتظمة تخدم المجموعة؛ Premium تضيف مرافقة أقرب وضبط الجدول؛ VIP مرافق شخصي خصوصاً لكبار السن والعائلات. التكلفة للشخص تحسب في تبويب الحاسبة ويعتمدها المشرف.','يمكن ترتيب مرافق شخصي لكبار السن أو ذوي الاحتياجات الخاصة أو العائلات الصغيرة. دوّن ذلك في نموذج الطلب؛ ويكلّف المشرف مطوفاً ويعدّ التكلفة.']}},
visa:{en:{name:'Visa & Documents Agent',role:'PIC for visas, passports, and administration',scope:['Umrah visa','Passport & photo','Mahram documents','Completeness check'],duty:'Checks pilgrim document lists, reminds passport/photo requirements, and tracks file status until Admin approval.',chips:[{label:'Which documents?'},{label:'Visa processing time?'},{label:'Passport requirements?'}],replies:['Main documents: passport valid ≥6 months with at least 2 blank pages, 4×6 cm white-background photo, completed biodata form, medical certificate for elderly, and mahram documents for women without a mahram. Our team checks completeness before Admin approval.','Visa processing generally takes 5–15 working days after complete documents, subject to prevailing regulations. Admin tracks status and shares updates with pilgrims.','Ensure your passport remains valid at least 6 months after return and has at least 2 blank pages. Renew early to avoid delaying the schedule.']},ar:{name:'وكيل التأشيرات والمستندات',role:'الوكيل المختص بالتأشيرات والجوازات',scope:['تأشيرة العمرة','الجواز والصورة','مستندات المحرم','فحص الاكتمال'],duty:'يفحص قوائم المستندات، ويذكّر بمتطلبات الجواز والصورة، ويتابع حالة الملف حتى الاعتماد.',chips:[{label:'ما المستندات المطلوبة؟'},{label:'كم مدة إصدار التأشيرة؟'},{label:'شروط الجواز؟'}],replies:['أهم المستندات: جواز ساري 6 أشهر على الأقل بعد العودة وبصفحتين فارغتين، صورة 4×6 بخلفية بيضاء، استمارة بيانات كاملة، شهادة صحية لكبار السن، ومستندات المحرم للمرأة بدون محرم. يفحص فريقنا الاكتمال قبل اعتماد المشرف.','تستغرق تأشيرة العمرة عادة 5–15 يوم عمل بعد اكتمال المستندات وفق الأنظمة. يتابع المشرف الحالة وينقل التطورات للحجاج.','تأكد من بقاء صلاحية الجواز 6 أشهر على الأقل بعد العودة ووجود صفحتين فارغتين. جدّد مبكراً حتى لا يتأخر الجدول.']}},
ziarah:{en:{name:'Ziyarah Agent',role:'PIC for visits and extra-city programs',scope:['Makkah sites','Madinah sites','City tours','Ziyarah itinerary'],duty:'Prepares historic visit options and adjusts itineraries with Admin-approved packages.',chips:[{label:'Popular ziyarah sites?'},{label:'Extra city tours?'},{label:'Can I add a city?'}],replies:['Regular ziyarah includes Quba Mosque, Qiblatain Mosque, and Uhud Mountain in Madinah; Makkah has Hudaibiyah and historic sites around Al-Haram. The itinerary is prepared by the team and approved by Admin.','City tour options: Magnet Hill Madinah, the Quran Printing Complex, Jeddah City Tour, and Taif. Group cost can be ticked in the Calculator tab; final availability and price are confirmed by Admin.','Extra cities such as Al Ula and Taif can be scheduled on plus packages depending on duration and budget. State your interest in the request; Admin prepares the itinerary and extra cost.']},ar:{name:'وكيل الزيارات',role:'الوكيل المختص بالزيارات والمدن الإضافية',scope:['مواقع مكة','مواقع المدينة','جولات المدينة','برنامج الزيارة'],duty:'يعدّ خيارات الزيارات التاريخية ويضبط البرامج مع الباقات المعتمدة من المشرف.',chips:[{label:'أهم مواقع الزيارة؟'},{label:'جولات إضافية؟'},{label:'هل يمكن إضافة مدينة؟'}],replies:['الزيارة المنتظمة تشمل مسجد قباء ومسجد القبلتين وجبل أحد في المدينة؛ وفي مكة الحديبية ومواقع تاريخية حول الحرم. البرنامج يعده الفريق ويعتمده المشرف.','خيارات الجولات: جبل المغناطيس بالمدينة، مجمع طباعة المصحف، جولة جدة، والطائف. تكلفة المجموعة تُحدّد في تبويب الحاسبة؛ ويؤكد المشرف التوفر والسعر النهائي.','يمكن جدولة مدن إضافية مثل العلا والطائف في الباقات المميزة حسب المدة والميزانية. اذكر اهتمامك في الطلب؛ ويعدّ المشرف البرنامج والتكلفة الإضافية.']}},
edukasi:{en:{name:'Education & Content Agent',role:'PIC for education articles and promotional content',scope:['Manasik articles','Worship etiquette','Health tips','Draft promos'],duty:'Prepares education material and promotional drafts; every text waits for Admin approval before publication.',chips:[{label:'Umrah pillars guide'},{label:'Elderly health tips'},{label:'Draft a promo'},{label:'Draft an article'}],replies:['Umrah sequence: niyyah/ifram at miqat → tawaf 7 rounds → sa’i between Safa and Marwah 7 rounds → tahallul (cut hair); then ihram restrictions end. Full material under Education.','Key etiquette: keep voices low, avoid crowding in tawaf areas, keep prayer floors clean, and be patient at jamrah, Zamzam, and Rawdah. The Education tab covers full etiquette articles.','Health tips: medical check before departure, carry personal medication, stay hydrated, rest on arrival day, and inform the assistant if you feel unwell. Details in the health article under Education.','I prepare promotional material. Use the “Draft a promo” quick button; the text enters the Admin queue and goes live only after approval. Current promos: UFUQ-GRUP, UMROH-DEKAT, and BALIK-SANTAI.']},ar:{name:'وكيل التوعية والمحتوى',role:'الوكيل المختص بالمقالات التثقيفية ومواد العرض',scope:['مقالات المناسك','آداب العبادة','نصائح صحية','مسودات العروض'],duty:'يعدّ المواد التثقيفية ومسودات العروض؛ وكل نص ينتظر اعتماد المشرف قبل النشر.',chips:[{label:'شرح أركان العمرة'},{label:'نصائح صحة كبار السن'},{label:'أعد مسودة عرض'},{label:'أعد مقالاً'}],replies:['ترتيب العمرة: النية والإحرام في الميقات ← الطواف سبعة أشواط ← السعي بين الصفا والمروة سبعة أشواط ← التحلل؛ ثم تنتهي محظورات الإحرام. المادة الكاملة في تبويب التوعية.','من الآداب: خفض الصوت وعدم التزاحم في الطواف، والحفاظ على نظافة المصلى، والصبر عند الجمرات وزمزم والروضة. التفاصيل في مقالات التوعية.','نصائح صحية: فحص طبي قبل السفر، وحمل الأدوية الشخصية، والترطيب، والراحة في اليوم الأول، وإبلاغ المرافق عند أي عارض. التفاصيل في مقال الصحة.','أنا أعد مواد العرض. استخدم زر “أعد مسودة عرض”؛ تدخل المسودة قائمة المشرف ولا تُنشر إلا بعد الاعتماد. العروض الحالية: UFUQ-GRUP وUMROH-DEKAT وBALIK-SANTAI.']}}
};
const TR_ROUTE={
R01:{en:{name:'Jeddah Airport — Makkah Hotel (RT)'},ar:{name:'مطار جدة — فندق مكة (ذهاب وعودة)'}},
R02:{en:{name:'Madinah Airport — Madinah Hotel (RT)'},ar:{name:'مطار المدينة — فندق المدينة (ذهاب وعودة)'}},
R03:{en:{name:'Jeddah Airport — Madinah Hotel (RT)'},ar:{name:'مطار جدة — فندق المدينة (ذهاب وعودة)'}},
R05:{en:{name:'Makkah Hotel — Madinah Hotel'},ar:{name:'فندق مكة — فندق المدينة'}},
R06:{en:{name:'Makkah Ziyarah / City Tour'},ar:{name:'زيارات مكة / جولة مدينة'}},
R07:{en:{name:'Madinah Ziyarah / City Tour'},ar:{name:'زيارات المدينة / جولة مدينة'}},
R08:{en:{name:'Makkah — Taif (RT)'},ar:{name:'مكة — الطائف (ذهاب وعودة)'}},
R09:{en:{name:'Madinah — Al Ula (RT)'},ar:{name:'المدينة — العلا (ذهاب وعودة)'}},
R20:{en:{name:'Extra-Hour Vehicle Rental'},ar:{name:'استئجار مركبة بالساعة الإضافية'}},
R21:{en:{name:'Fulltrip Jeddah–Makkah–Madinah (ends Madinah)'},ar:{name:'رحلة كاملة جدة–مكة–المدينة (نهاية المدينة)'}}
};
const TR_TOUR={
alula:{en:{name:'Al Ula (Madinah)'},ar:{name:'العلا (المدينة)'}},
magnet:{en:{name:'Magnet Hill (Madinah)'},ar:{name:'جبل المغناطيس (المدينة)'}},
quran:{en:{name:'Quran Printing Complex (Madinah)'},ar:{name:'مجمع طباعة المصحف (المدينة)'}},
taif:{en:{name:'Taif (Makkah)'},ar:{name:'الطائف (مكة)'}},
hudaibiyah:{en:{name:'Hudaibiyah (Makkah)'},ar:{name:'الحديبية (مكة)'}},
jeddah:{en:{name:'Jeddah City Tour'},ar:{name:'جولة مدينة جدة'}}
};
const TR_SCHEDULE=[
 {en:{pkg:'Regular Umrah Iqro (9 Days)',date:'12 Dec 2026'},ar:{pkg:'عمرة إقرو المنتظمة (9 أيام)',date:'12 ديسمبر 2026'}},
 {en:{pkg:'Umrah Plus Ziyadah (12 Days)',date:'05 Jan 2027'},ar:{pkg:'عمرة مع زيادات (12 يوماً)',date:'05 يناير 2027'}},
 {en:{pkg:'Family Group (group)',date:'18 Feb 2027'},ar:{pkg:'مجموعة عائلية (مجموعة)',date:'18 فبراير 2027'}}
];

/* Terjemahan berbasis ID (bukan urutan) agar aman saat CMS menambah/menghapus item. */
const mapByIdx=(arr,tr)=>{const m={};arr.forEach((x,i)=>{if(x&&x.id)m[x.id]=tr[i];});return m;};
const TR_PROMO_MAP=mapByIdx(PROMOS,TR_PROMO);
const TR_FAQ_MAP=mapByIdx(FAQS,TR_FAQ);
const TR_TST_MAP=mapByIdx(TESTIS,TR_TST);
const TR_SCHEDULE_MAP=mapByIdx(SCHEDULE,TR_SCHEDULE);
const TR_ART_MAP={};
ARTICLES.forEach((a,i)=>{TR_ART_MAP[a.id]=TR_ART[TR_ART_ORDER[i]];});
/* Item yang diubah lewat CMS bertanda _custom; hasil translit otomatis ada di _i18n. */
function contentText(item,field,fallback){
  const tr=item&&item._i18n&&item._i18n[lang];
  return tr&&tr[field]!==undefined?tr[field]:fallback;
}
function trMap(map,item,field,fallback){
  if(item&&item._i18n&&item._i18n[lang]&&item._i18n[lang][field]!==undefined)return item._i18n[lang][field];
  if(!item||item._custom)return fallback;
  const m=map&&map[item.id];
  return m&&m[lang]&&m[lang][field]!==undefined?m[lang][field]:fallback;
}
function trObj(map,item,field,fallback){
  if(item&&item._i18n&&item._i18n[lang]&&item._i18n[lang][field]!==undefined)return item._i18n[lang][field];
  if(!item||item._custom)return fallback;
  const m=map&&map[item.id];
  return m&&m[lang]&&m[lang][field]!==undefined?m[lang][field]:fallback;
}

