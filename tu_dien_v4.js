/* TỪ ĐIỂN – file sinh tự động bởi nhap/tu_dien/dung_tu_dien.js, không sửa tay */
(function(){'use strict';
var T=[],D={tap:0,chuong:[]},st={noi:{}},panEl=null,kpiEl=null;
function luu(){}function dau(){}function dieuKhien(){}function veKpi(){}
var EMO_OK=(function(){try{var c=document.createElement('canvas');c.width=c.height=32;var x=c.getContext('2d');x.textBaseline='top';x.font='24px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';x.fillText('\ud83e\uddf8',2,2);var d=x.getImageData(0,0,32,32).data;for(var i=0;i<d.length;i+=4)if(d[i+3]>60&&(Math.abs(d[i]-d[i+1])>25||Math.abs(d[i+1]-d[i+2])>25))return true;return false;}catch(e){return true;}})();
if(!EMO_OK)document.documentElement.classList.add('ko-emo');
var RE_EMO=/[\ud83c-\ud83e][\udc00-\udfff]|[\ufe0f\u200d]/g;
function boEmo(s){return typeof s==='string'?s.replace(RE_EMO,'').replace(/^\s+/,''):s;}
function bieu(e,thay){return EMO_OK?e:(thay==null?'':String(thay).charAt(0).toUpperCase());}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=EMO_OK?x:boEmo(x);return e;}
function pad(n){return ('00'+n).slice(-3);}
function slug(t){return String(t).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');}
function esc(s){return String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function tron(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
/* ---------- âm thanh ---------- */
var canSay='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
function giongMay(){if(!canSay)return null;return speechSynthesis.getVoices().filter(function(x){return /^en(-|_)/i.test(x.lang)&&x.localService;}).sort(function(a,b){return (/US/i.test(b.lang)?1:0)-(/US/i.test(a.lang)?1:0);})[0]||null;}
function giongEN(){if(!canSay)return null;/* mạng yếu: giọng "online" cũng phải tải nên bị giật → lấy giọng cài sẵn */if((YEU||navigator.onLine===false)&&giongMay())return giongMay();var v=speechSynthesis.getVoices();return v.filter(function(x){return /^en(-|_)US/i.test(x.lang)&&/natural|online|google/i.test(x.name);})[0]||v.filter(function(x){return /^en(-|_)US/i.test(x.lang);})[0]||null;}
/* câu tiếng Anh: ưu tiên file đọc sẵn giọng Kokoro của tập (theo skill /el – bai/am_NNN.json), không có mới dùng giọng trình duyệt */
var AMB={},IPAF={};
function dungAm(){LUOT++;if(HOP)baoMang('');if(window._src)try{window._src.onended=null;window._src.stop();}catch(e){}window._src=null;if(canSay)try{speechSynthesis.cancel();}catch(e){}}
function doc(t,xong){var f=AMB[String(t).trim()];if(f){dungAm();phatUrl('videos/el/bai/am/'+f,xong,function(){docTTS(t,xong);});return;}docTTS(t,xong);}
function docTTS(t,xong){LUOT++;if(!canSay){if(xong)xong();return;}try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.9*TOC;var v=giongEN();if(v)u.voice=v;if(xong){u.onend=xong;u.onerror=xong;}speechSynthesis.speak(u);}catch(e){if(xong)xong();}}
if(canSay)try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=function(){};}catch(e){}
var KHO='lyson-img-1',DANG={},YEU=false,LUOT=0,HOP=null;
function khoMo(){try{return window.caches?caches.open(KHO).catch(function(){return null;}):Promise.resolve(null);}catch(e){return Promise.resolve(null);}}
function nghi(ms){return new Promise(function(ok){setTimeout(ok,ms);});}
/* tải trọn 1 file: mỗi lần chờ tối đa 8 s, thử 3 lần; 404 thì thôi ngay */
function taiDu(u,lan){lan=lan||0;var c=window.AbortController?new AbortController():null,h=setTimeout(function(){if(c)c.abort();},8000),t0=Date.now();
  return fetch(u,c?{signal:c.signal}:{}).then(function(r){if(!r.ok){var e=new Error('http');e.het=true;throw e;}return r.arrayBuffer();}).then(function(b){clearTimeout(h);YEU=Date.now()-t0>2500;return b;},function(e){clearTimeout(h);if(e.het)throw e;YEU=true;if(lan>=2)throw e;return nghi(lan?1500:500).then(function(){return taiDu(u,lan+1);});});}
function cat(k,u,b){if(!k)return;return k.put(u,new Response(b.slice(0),{headers:{'Content-Type':'audio/mpeg','x-luc':String(Date.now())}})).catch(function(){});}
/* lấy file giọng: có trên máy thì dùng ngay, chưa có mới tải. Nhiều chỗ gọi cùng lúc chỉ tải 1 lần */
function layAm(u){if(!DANG[u]){var p=khoMo().then(function(k){return (k?k.match(u).catch(function(){}):Promise.resolve()).then(function(r){
    if(r){/* bản cũ quá 14 ngày: vẫn phát ngay, làm mới ngầm */if(Date.now()-(+r.headers.get('x-luc')||0)>12096e5&&navigator.onLine!==false)setTimeout(function(){taiDu(u,2).then(function(b){cat(k,u,b);}).catch(function(){});},4000);return r.arrayBuffer();}
    return taiDu(u).then(function(b){cat(k,u,b);return b;});});});DANG[u]=p;p.then(function(){delete DANG[u];},function(){delete DANG[u];});}
  return DANG[u].then(function(b){return b.slice(0);});}
function giaiMa(u,lai){if(BUF[u])return Promise.resolve(BUF[u]);moAC();if(!AC)return Promise.reject();return layAm(u).then(function(b){return new Promise(function(ok,ko){AC.decodeAudioData(b,ok,ko);}).then(function(x){BUF[u]=x;return x;},function(e){/* file lưu bị hỏng: bỏ, tải lại 1 lần */if(lai)throw e;return khoMo().then(function(k){return k&&k.delete(u);}).then(function(){return giaiMa(u,true);});});});}
function baoMang(s){if(!HOP){HOP=el('div','mang');HOP.setAttribute('role','status');document.body.appendChild(HOP);}HOP.textContent=s||'';HOP.hidden=!s;}
/* tải ngầm cả bài (~2 MB), 2 file một lúc, nhường khi đang tải giọng anh bấm nghe */
function taiTruoc(){var cn=navigator.connection||{},ds=T.map(function(w){return 'videos/el/am/'+slug(w.tu)+'.mp3';}),co={};Object.keys(AMB).forEach(function(k){if(k!=='__ipa'&&typeof AMB[k]==='string')ds.push('videos/el/bai/am/'+AMB[k]);});ds=ds.filter(function(u){return co[u]?false:(co[u]=1);});
  var o=el('p','giu mut sm'),xong=0,hong=[],chay=false;panEl.parentNode.appendChild(o);
  function ve(){o.textContent=xong>=ds.length?'Giọng bài này đã lưu trên máy, mạng yếu vẫn nghe rõ.':hong.length&&!chay?'Đã lưu '+xong+' / '+ds.length+' giọng. Có mạng lại trang sẽ tải nốt.':'Đang lưu giọng bài này: '+xong+' / '+ds.length;}
  if(cn.saveData){o.textContent='Máy đang bật tiết kiệm dữ liệu nên giọng chỉ tải khi bấm nghe.';return;}
  khoMo().then(function(k){if(!k){o.remove();return;}
    function dot(L){chay=true;hong=[];var i=0;ve();function mot(){if(i>=L.length)return Promise.resolve();var u=L[i++];return k.match(u).then(function(r){if(r)return;return (function cho(){return Object.keys(DANG).some(function(x){return DANG[x].uu;})?nghi(200).then(cho):layAm(u);})();}).then(function(){xong++;},function(e){if(e&&e.het)xong++;else hong.push(u);}).then(function(){if(xong%5===0||xong>=ds.length)ve();return mot();});}
      Promise.all([mot(),mot()]).then(function(){chay=false;ve();});}
    dot(ds);window.addEventListener('online',function(){YEU=false;if(!chay&&hong.length)dot(hong.slice());});});}
var AC=null,AG=null,BUF={},TOC=1;/* TOC: tốc độ phát (1.08 khi nghe lần 2 – cam_hung_lai, từ tập 17) */
function noi(w){dungAm();phatUrl('videos/el/am/'+slug(w)+'.mp3',null,function(){docTTS(w);});}
function moAC(){
  try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C){AC=new C();AG=AC.createGain();AG.gain.value=2;var cp=AC.createDynamicsCompressor();cp.threshold.value=-6;cp.knee.value=0;cp.ratio.value=20;cp.attack.value=.002;cp.release.value=.1;AG.connect(cp);cp.connect(AC.destination);}}}catch(e){AC=null;}}
function phatUrl(url,xong,loi){var s=url;
  moAC();
  if(!AC){try{var a=new Audio(url);a.playbackRate=TOC;if(xong)a.onended=xong;var p=a.play();if(p&&p.catch)p.catch(function(){loi();});}catch(e){loi();}return;}
  try{if(AC.state==='suspended')AC.resume();}catch(e){}
  var lt=++LUOT,bao=setTimeout(function(){if(lt===LUOT)baoMang('Mạng yếu, đang tải giọng mẫu…');},500);
  function phat(b){clearTimeout(bao);if(lt!==LUOT)return;baoMang('');try{var src=AC.createBufferSource();src.buffer=b;try{src.playbackRate.value=TOC;}catch(e){}src.connect(AG);if(xong)src.onended=function(){if(window._src===src){window._src=null;xong();}};window._src=src;src.start(0);}catch(e){loi();}}
  if(BUF[s]){phat(BUF[s]);return;}
  /* quá 5 s chưa có file: tạm đọc bằng giọng cài sẵn trong máy (không cần mạng), file vẫn tải tiếp để lần sau dùng */
  var qua=setTimeout(function(){if(lt!==LUOT||!giongMay())return;tam();},5000);
  function tam(){clearTimeout(bao);YEU=true;loi();baoMang('Mạng yếu, tạm đọc bằng giọng của máy.');var l2=LUOT;setTimeout(function(){if(l2===LUOT)baoMang('');},2600);}
  var p=giaiMa(url);if(DANG[url])DANG[url].uu=true;
  p.then(function(b){clearTimeout(qua);phat(b);}).catch(function(e){clearTimeout(qua);clearTimeout(bao);if(lt!==LUOT)return;if(e&&e.het){loi();return;}tam();});}
function nutLoa(w,cau){var b=el('button','say',EMO_OK?'🔊':'▶');b.type='button';b.title='Nghe đọc';b.setAttribute('aria-label','Nghe đọc '+w);b.addEventListener('click',function(e){e.stopPropagation();cau?doc(w):noi(w);});return b;}
/* tô từ mới trong câu */
function to(cha,txt,ds,lop){ds=(ds||[]).filter(Boolean);if(!ds.length){cha.appendChild(document.createTextNode(txt));return;}
  var re=new RegExp('\\b('+ds.map(function(w){return esc(w.replace(/-/g,'[- ]?'));}).join('|')+')(\\w*)','gi'),i=0,m;
  while((m=re.exec(txt))){cha.appendChild(document.createTextNode(txt.slice(i,m.index)));cha.appendChild(el('mark',lop||null,m[0]));i=m.index+m[0].length;}
  cha.appendChild(document.createTextNode(txt.slice(i)));}
/* mạng trước, quá 7 s hoặc mất mạng thì dùng bản đã lưu trên máy */
function taiDL(u){return khoMo().then(function(k){var m=fetch(u,{cache:'no-cache'}).then(function(r){if(r.ok&&k)k.put(u,r.clone()).catch(function(){});return r;});if(!k)return m;function cu(){return k.match(u);}
  return Promise.race([m,nghi(7000).then(cu).then(function(r){return r||m;})]).catch(function(e){return cu().then(function(r){if(r)return r;throw e;});});});}
function docJ(k,m){try{return JSON.parse(localStorage.getItem(k)||'null')||m;}catch(e){return m;}}
function ghiLog(k,tap,w,ok,r,p){var a=docJ('el_log',[]);a.push([Math.round(Date.now()/1000),k,tap||0,String(w||'').slice(0,40),ok?1:0,r==null?-1:Math.round(r*100),p==null?-1:p]);if(a.length>3000)a=a.slice(-3000);try{localStorage.setItem('el_log',JSON.stringify(a));}catch(e){}}
document.addEventListener('click',function(){var t=docJ('el_tg',{}),h=ngay(),g=Math.round(Date.now()/1000),o=t[h]||(t[h]={a:g,b:g,s:0});o.s+=Math.min(90,Math.max(0,g-o.b));o.b=g;var ks=Object.keys(t).sort();while(ks.length>150)delete t[ks.shift()];try{localStorage.setItem('el_tg',JSON.stringify(t));}catch(e){}},true);
function svgE(t,a,x){var e=document.createElementNS('http://www.w3.org/2000/svg',t);for(var k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e;}
function ngay(d){d=d||new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function cong(n){return ngay(new Date(Date.now()+n*864e5));}
function lienNgay(d){return d===cong(-1)||(new Date().getDay()===1&&d===cong(-2));}
function laDT(){return !!(window.matchMedia&&(matchMedia('(max-width:640px)').matches||matchMedia('(pointer:coarse) and (max-width:900px)').matches));}
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,rec=null;
function dungNghe(){if(rec)try{rec.abort();}catch(e){}rec=null;}
/* ---------- CHẤM PHÁT ÂM (anh yêu cầu 09/12: điểm phát âm, biết lỗi, theo dõi tiến bộ) ----------
   Trình duyệt nhận giọng nói → so từng từ với câu mẫu (gióng hàng LCS): từ nào máy nghe đúng / sai / nghe thành gì.
   Điểm = 80 % tỉ lệ từ đúng + 20 % độ chắc chắn của máy nhận giọng. Là điểm ƯỚC LƯỢNG theo từ (không chấm từng âm như phần mềm chuyên dụng).
   Mỗi lần nói lưu trên máy khách (localStorage el_noi: ngày, tập, câu/từ, điểm, từ sai) để vẽ tiến bộ – không lưu giọng nói. */
function tach(s){return String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' -]+/g,' ').replace(/-/g,' ').split(/\s+/).filter(Boolean);}
function giong(x,y){return x===y||x.replace(/'s$|s$/,'')===y.replace(/'s$|s$/,'');}
function chamChiTiet(goc,nghe,conf){var a=tach(goc),b=tach(nghe),n=a.length,m=b.length,L=[],i,j;
  for(i=0;i<=n;i++){L.push([]);for(j=0;j<=m;j++)L[i][j]=0;}
  for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)L[i][j]=giong(a[i],b[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  var out=[],du=[];i=0;j=0;
  while(i<n){if(j<m&&giong(a[i],b[j])){if(du.length&&out.length){for(var k=out.length-1;k>=0&&!out[k].ok;k--){}}out.push({w:a[i],ok:true});i++;j++;du=[];}
    else if(j<m&&L[i][j+1]>=L[i+1][j]){du.push(b[j]);j++;}
    else{out.push({w:a[i],ok:false,nghe:du.length?du.join(' '):''});du=[];i++;}}
  var dung=out.filter(function(x){return x.ok;}).length,acc=n?dung/n:0,c=(typeof conf==='number'&&conf>0)?conf:acc;
  return {diem:Math.round(100*(.8*acc+.2*Math.min(1,c))),tu:out,dung:dung,tong:n};}
function sNoi(){try{return JSON.parse(localStorage.getItem('el_noi')||'[]')||[];}catch(e){return [];}}
function ghiNoi(loai,s,diem,sai){var a=sNoi();a.push({d:ngay(),t:D.tap,k:loai,s:s,p:diem,x:sai||[]});if(a.length>600)a=a.slice(-600);try{localStorage.setItem('el_noi',JSON.stringify(a));}catch(e){}if(kpiEl)veKpi();}
function diemTB(ngayLui){var tu=cong(-(ngayLui||7)),a=sNoi().filter(function(x){return x.d>tu;});if(!a.length)return null;return Math.round(a.reduce(function(s,x){return s+x.p;},0)/a.length);}
function tim(tu){tu=String(tu).toLowerCase();for(var i=0;i<T.length;i++)if(T[i].tu.toLowerCase()===tu||giong(T[i].tu.toLowerCase(),tu))return T[i];return null;}
/* đoán NGUYÊN NHÂN lỗi: so từ mẫu với từ máy nghe được – các lỗi người Việt hay gặp */
function nguyenNhan(goc,ng,w){goc=String(goc).toLowerCase();ng=String(ng||'').toLowerCase().split(' ')[0]||'';
  if(!ng)return 'Thiếu từ: máy không nghe thấy – có thể nói lướt, nói nhỏ hoặc bỏ sót từ này.';
  function cuoi(s){return s.replace(/[aeiouy]+$/,'').slice(-1);}
  if(goc===ng+'s'||goc===ng+'es')return 'Thiếu âm /s/ cuối (số nhiều / ngôi 3): bật hơi “x” nhẹ ở cuối từ.';
  if(/th/.test(goc)&&ng.replace(/[td]/g,'th')===goc)return 'Âm “th” /θ/ /ð/ đọc thành t/d: đặt đầu lưỡi giữa hai răng rồi thổi hơi.';
  /* nuốt âm cuối: cùng phần đầu (≥ 2 chữ), từ mẫu kết thúc bằng phụ âm mà máy nghe ra từ kết thúc bằng nguyên âm / ngắn hơn */
  var cd=0;while(cd<goc.length&&cd<ng.length&&goc[cd]===ng[cd])cd++;
  var amCuoi=w&&w.ipa?String(w.ipa).replace(/[\/\s.ˈˌː]/g,'').slice(-1):'';
  if(cd>=2&&ng.length<=goc.length&&/[aeiouy]$/.test(ng)&&!/[aeiouy]$/.test(goc.replace(/e$/,'')))return 'Nuốt âm cuối'+(amCuoi&&!/[aeiouəɪʊɚɝ]/.test(amCuoi)?' /'+amCuoi+'/':'')+': người Việt hay bỏ phụ âm cuối – giữ và bật rõ âm cuối của “'+goc+'”.';
  if(goc.slice(0,-1)===ng.slice(0,-1)||(goc.length>3&&goc.indexOf(ng)===0))return 'Sai / nuốt âm cuối “'+goc.slice(ng.length&&goc.indexOf(ng)===0?ng.length:-1)+'”: người Việt hay bỏ phụ âm cuối – đọc rõ và giữ âm cuối.';
  if(goc.replace(/r/g,'l')===ng.replace(/r/g,'l'))return 'Lẫn âm r / l: âm /r/ cong lưỡi ra sau, không chạm vòm miệng.';
  if(goc.replace(/v/g,'b')===ng.replace(/v/g,'b'))return 'Lẫn âm v / b: âm /v/ răng trên chạm môi dưới, rung.';
  if(goc.replace(/sh/g,'s')===ng.replace(/sh/g,'s')||goc.replace(/z/g,'s')===ng.replace(/z/g,'s'))return 'Lẫn âm s / sh / z: chú ý khẩu hình (sh tròn môi, z có rung).';
  if(goc[0]===ng[0]&&cuoi(goc)===cuoi(ng))return 'Sai nguyên âm giữa từ: nghe mẫu và bắt chước độ dài, độ mở miệng của nguyên âm'+(w&&w.ipa?' '+w.ipa:'')+'.';
  if(w&&w.am&&w.am.length>1)return 'Có thể sai trọng âm: nhấn mạnh âm '+((w.nhan||0)+1)+' “'+String(w.am[w.nhan||0]).toUpperCase()+'”, các âm còn lại đọc nhẹ.';
  return 'Máy nghe thành từ khác: nói chậm, rõ từng âm theo phiên âm'+(w&&w.ipa?' '+w.ipa:'')+'.';}
function mauDiem(p){return p>=85?'var(--gr)':p>=60?'var(--or)':'var(--red3)';}
function nhanDiem(p){return p>=85?'Chuẩn':p>=60?'Khá – sửa vài từ':'Cần luyện thêm';}
/* nghe 1 lượt: trả về các phương án máy nghe được + độ chắc chắn */
function nghe(btn,out,soPA,xong){dungNghe();if(!SR){out.textContent='Trình duyệt này chưa nhận giọng nói (dùng Chrome hoặc Safari mới).';return;}
  try{rec=new SR();rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=soPA||4;btn.classList.add('nghe');out.innerHTML='';out.appendChild(el('span','mut','Đang nghe… nói to, rõ'));
    rec.onresult=function(e){var r=e.results[0],pa=[];for(var i=0;i<r.length;i++)pa.push({t:r[i].transcript,c:r[i].confidence});xong(pa);};
    rec.onerror=function(e){out.textContent=e.error==='not-allowed'||e.error==='service-not-allowed'?'Bạn chưa cho phép micro (bấm biểu tượng ổ khóa cạnh địa chỉ trang → Micro → Cho phép).':e.error==='no-speech'?'Chưa nghe thấy tiếng, bấm 🎤 nói lại nhé.':e.error==='network'?'Mạng yếu, máy không nhận được từ. Bấm nghe mẫu rồi tự nói theo, có mạng lại thì chấm.':'Chưa nghe rõ, bấm 🎤 thử lại.';};
    rec.onend=function(){btn.classList.remove('nghe');};rec.start();}catch(e){btn.classList.remove('nghe');out.textContent='Không mở được micro.';}}
/* hiện kết quả chấm 1 câu */
function veKQ(out,goc,pa,loai){var best=null;pa.forEach(function(x){var k=chamNoi(goc,x.t);if(!best||k.diem>best.diem){best=k;best.t=x.t;}});
  out.innerHTML='';var h=el('div');h.style.cssText='display:flex;align-items:baseline;gap:8px;flex-wrap:wrap';var so=el('b',null,best.diem+'/100');so.style.cssText='font:700 1.3rem var(--m);color:'+mauDiem(best.diem);h.appendChild(so);var nSai=best.tong-best.dung;h.appendChild(el('span',null,(nSai?(best.diem>=60?'Khá – sửa '+nSai+' từ':'Cần luyện thêm'):nhanDiem(best.diem))+' · '+best.dung+'/'+best.tong+' từ đúng'));out.appendChild(h);
  var p=el('div');p.style.cssText='margin:6px 0 2px;line-height:2';best.tu.forEach(function(x){var s=el('span',null,x.w);s.style.cssText='display:inline-block;margin:0 3px 0 0;padding:0 6px;border-radius:6px;font-weight:700;background:'+(x.ok?'var(--tea2)':'var(--red2)');if(!x.ok&&x.nghe)s.title='Máy nghe thành: '+x.nghe;p.appendChild(s);});out.appendChild(p);
  out.appendChild(el('div','mut sm','Máy nghe được: “'+best.t+'”'));
  var sai=best.tu.filter(function(x){return !x.ok;});
  if(sai.length){var bx=el('div','box');bx.appendChild(el('div','lb','Lỗi · nguyên nhân · cách sửa'));sai.slice(0,5).forEach(function(x){var r=el('div');r.style.cssText='display:flex;align-items:flex-start;gap:8px;margin-top:8px';r.appendChild(nutLoa(x.w));var w=tim(x.w);var tx=el('div');var d1=el('div');d1.appendChild(el('b',null,x.w));if(w&&w.ipa)d1.appendChild(el('span','ipa',' '+w.ipa));d1.appendChild(el('span','ko sm',x.nghe?' → máy nghe thành “'+x.nghe+'”':' → máy không nghe thấy'));tx.appendChild(d1);tx.appendChild(el('div','sm mut',nguyenNhan(x.w,x.nghe,w)));r.appendChild(tx);bx.appendChild(r);});out.appendChild(bx);}
  ghiNoi(loai,goc,best.diem,sai.map(function(x){return x.w;}));}
/* ---------- PHÒNG LUYỆN NÓI ----------
   Mỗi lúc 1 câu: nghe mẫu → nói → 3 điểm → sửa 1 lỗi → nói lại. Bậc 2 "Che chữ": chỉ còn chữ cái đầu (tự nhớ ra câu).
   Rõ từ: trình duyệt nhận giọng (như trước). Nhịp + Lên xuống giọng: so sóng âm bản ghi với file giọng mẫu NGAY TRÊN MÁY, bản ghi không gửi đi, đóng trang là mất.
   Điện thoại không cho vừa nhận giọng vừa ghi âm → tách 2 nút; máy tính làm cả hai trong 1 lần nói. Cả 3 điểm đều là ước lượng. */
/* 1 đoạn âm → độ dài nói, chỗ ngắt, đường to–nhỏ (rms), đường cao–thấp (nửa cung so với giọng giữa của chính người đó) */
function phanTich(buf){
  var x=buf.getChannelData(0),k=Math.max(1,Math.round(buf.sampleRate/12000)),sr=buf.sampleRate/k,n=Math.floor(x.length/k),y=new Float32Array(n),i,j,tb=0;
  for(i=0;i<n;i++){var s=0;for(j=0;j<k;j++)s+=x[i*k+j];y[i]=s/k;tb+=y[i];}tb/=n||1;for(i=0;i<n;i++)y[i]-=tb;
  var hop=Math.round(sr*.01),win=Math.round(sr*.04),F=Math.floor((n-win)/hop);if(F<20)return null;
  var rms=[];for(i=0;i<F;i++){s=0;for(j=0;j<win;j++)s+=y[i*hop+j]*y[i*hop+j];rms.push(Math.sqrt(s/win));}
  var xep=rms.slice().sort(function(a,b){return a-b;}),dinh=xep[Math.floor(F*.95)],nen=xep[Math.floor(F*.08)];if(dinh<.004)return null;
  var ng=Math.min(dinh*.35,Math.max(dinh*.08,nen*2.5)),a=-1,b=-1;
  for(i=0;i+5<F;i++){if(rms.slice(i,i+5).every(function(v){return v>ng;})){if(a<0)a=i;b=i+5;}}if(a<0||b-a<25)return null;
  var ngat=[],im=0;for(i=a;i<=b;i++){if(rms[i]<=ng)im++;else{if(im>=22)ngat.push([i-im-a,i-a]);im=0;}}
  var f=[],l1=Math.floor(sr/400),l2=Math.ceil(sr/60);
  for(i=a;i<=b;i++){if(rms[i]<=ng){f.push(null);continue;}var o=i*hop,mx=0,r=[],l;
    for(l=l1;l<=l2;l++){var c=0,e1=0,e2=0,m=win;if(o+l+m>n)break;for(j=0;j<m;j+=2){var p=y[o+j],q=y[o+l+j];c+=p*q;e1+=p*p;e2+=q*q;}c/=Math.sqrt(e1*e2)||1;r.push(c);if(c>mx)mx=c;}
    if(mx<.55){f.push(null);continue;}var cho=-1;for(j=1;j<r.length-1;j++)if(r[j]>=.88*mx&&r[j]>=r[j-1]&&r[j]>=r[j+1]){cho=j;break;}f.push(cho<0?null:sr/(cho+l1));}
  var co=f.filter(function(v){return v;}).sort(function(p,q){return p-q;});if(co.length<15)return {dai:(b-a)*.01,ngat:ngat,rms:rms.slice(a,b+1),st:null,bd:a*.01,song:dangSong(y,a*hop,Math.min(n,b*hop+win))};
  var giua=co[Math.floor(co.length/2)],st=f.map(function(v){if(!v)return null;var t=12*Math.log(v/giua)/Math.LN2;return Math.abs(t)>11?null:t;});
  st=st.map(function(v,i){if(v==null)return null;var w=st.slice(Math.max(0,i-3),i+4).filter(function(u){return u!=null;}).sort(function(p,q){return p-q;});return w.length<3?null:w[Math.floor(w.length/2)];});
  return {dai:(b-a)*.01,ngat:ngat,rms:rms.slice(a,b+1),st:st,bd:a*.01,song:dangSong(y,a*hop,Math.min(n,b*hop+win))};}
/* đường cao–thấp rút về N điểm theo tỷ lệ thời gian, chỗ vô thanh nối thẳng */
function rutDuong(st,N){var v=[],i,idx=[];st.forEach(function(x,i){if(x!=null)idx.push(i);});if(idx.length<10)return null;
  for(i=0;i<N;i++){var p=i*(st.length-1)/(N-1),k=0;while(k<idx.length&&idx[k]<p)k++;if(k===0)v.push(st[idx[0]]);else if(k===idx.length)v.push(st[idx[k-1]]);else{var a=idx[k-1],b=idx[k];v.push(st[a]+(st[b]-st[a])*(b===a?0:(p-a)/(b-a)));}}
  return v.map(function(x,i){var w=v.slice(Math.max(0,i-1),i+2);return w.reduce(function(s,u){return s+u;},0)/w.length;});}
/* so bạn với mẫu: nhịp = chênh tốc độ + chỗ ngắt thừa; lên xuống = biên độ cao–thấp của bạn chia cho của mẫu */
function soGiong(M,U,cau){function nghi(A){return A.ngat.reduce(function(s,p){return s+(p[1]-p[0])*.01;},0);}var kep=function(x){return Math.max(0,Math.min(100,Math.round(x)));},o={ty:(U.dai-nghi(U))/(M.dai-nghi(M))},dc=(String(cau||'').trim().slice(0,-1).match(/[.!?,;:]/g)||[]).length,th=Math.max(0,U.ngat.length-Math.max(M.ngat.length,dc)),ll=Math.log(o.ty);
  o.nhip=kep(100-130*Math.max(0,Math.abs(ll)-.1)-25*th);o.ngat=th;
  o.nhipL=th>=1&&o.ty>1.1?'Ngắt thừa '+th+' chỗ: nói liền một hơi theo cụm từ.':o.ty>1.2?'Chậm hơn mẫu '+Math.round(100*(o.ty-1))+'%: nói lướt các từ nhỏ (to, a, of, the).':o.ty<.82?'Nhanh hơn mẫu '+Math.round(100*(1-o.ty))+'%: giữ đủ độ dài ở từ chính.':th?'Đúng tốc độ, còn ngắt thừa '+th+' chỗ.':'Khớp nhịp mẫu.';
  o.nhipN=th?'ngắt thừa '+th+' chỗ':o.ty>1.1?'chậm hơn '+Math.round(100*(o.ty-1))+'%':o.ty<.9?'nhanh hơn '+Math.round(100*(1-o.ty))+'%':'khớp mẫu';
  var N=50,lien=function(A){return A.st&&A.st.filter(function(v,i){return !A.ngat.some(function(p){return i>=p[0]&&i<p[1];});});},a=M.st&&rutDuong(lien(M),N),b=U.st&&rutDuong(lien(U),N);if(!a||!b){o.dieu=null;o.dieuL='Chưa đo được cao độ: nói to hơn, gần micro hơn.';return o;}
  o.a=a;o.b=b;function bien(v){var s=v.slice().sort(function(x,y){return x-y;});return s[Math.floor(N*.9)]-s[Math.floor(N*.1)];}function cuoi(v){var t=function(i,j){return v.slice(i,j).reduce(function(s,x){return s+x;},0)/(j-i);};return t(N-5,N)-t(N-16,N-9);}
  /* đã thử 12/12/2026: điểm "giống giai điệu" (tương quan 2 đường) không phân biệt được đọc sai câu → chỉ dùng độ lên xuống đo thẳng */
  var g=bien(b)/Math.max(1,bien(a)),ca=cuoi(a),cb=cuoi(b),nguoc=ca*cb<0&&Math.abs(ca)>2&&Math.abs(cb)>2;o.bien=g;o.dieu=kep(100*g);
  o.dieuL=g<.4?'Giọng còn phẳng: lên cao hơn ở từ quan trọng, hạ xuống ở từ nhỏ.':nguoc?'Cuối câu mẫu '+(ca>0?'lên':'xuống')+' giọng, bạn '+(cb>0?'lên':'xuống')+' giọng.':'Giọng lên xuống đủ rõ.';
  return o;}
/* CHẤM TỪ KHI NÓI (khác chamChiTiet dùng cho bài viết). Điểm = % từ đúng − từ nói thừa (cách tính WER), KHÔNG trộn độ tự tin của trình duyệt vì Chrome / Safari trả khác nhau.
   Không trừ oan: số viết bằng chữ số (50 = fifty), từ đồng âm (to / two), dạng rút gọn (it's = it is). Thiếu /s/ cuối thì tính sai – lỗi người Việt hay gặp nhất. */
var SO_CHU='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),CHUC=',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
var DONG_AM={};'to two too|there their|for four|one won|by buy bye|know no|right write|hear here|see sea|son sun|week weak|meet meat|new knew|our hour|wear where|which witch|would wood|piece peace|whole hole|ate eight|be bee|role roll|sale sail|read red|break brake|plain plane|wait weight|way weigh|fair fare|flour flower|mail male|principal principle|site sight cite|steal steel|tail tale|ok okay|counsel council|complement compliment|course coarse|higher hire|passed past|allowed aloud|waste waist|board bored|scent cent sent'.split('|').forEach(function(n,i){n.split(' ').forEach(function(w){DONG_AM[w]=i+1;});});
function dungAm2(x,y){return x===y||x.replace(/'s$/,'s')===y.replace(/'s$/,'s')||!!(DONG_AM[x]&&DONG_AM[x]===DONG_AM[y]);}
function chuanNghe(goc,nghe){var G=' '+tach(goc).join(' ')+' ',s=' '+tach(nghe).map(function(w){if(/^\d{1,2}$/.test(w)){w=+w;return w<20?SO_CHU[w]:CHUC[Math.floor(w/10)]+(w%10?' '+SO_CHU[w%10]:'');}return {'100':'one hundred','1000':'one thousand','1st':'first','2nd':'second','3rd':'third'}[w]||w;}).join(' ')+' ';
  function rong(w){var m=/^(.+)'(ll|re|ve|m|s|d)$/.exec(w),r=[];if(m)({ll:['will'],re:['are'],ve:['have'],m:['am'],s:['is','has'],d:['would','had']}[m[2]]).forEach(function(x){r.push(m[1]+' '+x);});m={"won't":'will not',"can't":'can not',"cannot":'can not'}[w]||(/n't$/.test(w)?w.slice(0,-3)+' not':'');if(m)r.push(m);return r;}
  tach(goc).forEach(function(g){rong(g).forEach(function(e){s=s.split(' '+e+' ').join(' '+g+' ');});});
  tach(s).forEach(function(h){if(G.indexOf(' '+h+' ')<0)rong(h).forEach(function(e){if(G.indexOf(' '+e+' ')>=0)s=s.split(' '+h+' ').join(' '+e+' ');});});return s;}
function chamNoi(goc,nghe){var a=tach(goc),b=tach(chuanNghe(goc,nghe)),n=a.length,m=b.length,L=[],i,j,out=[],du=[],thua=0;
  for(i=0;i<=n;i++){L.push([]);for(j=0;j<=m;j++)L[i][j]=0;}for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)L[i][j]=dungAm2(a[i],b[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  i=j=0;while(i<n){if(j<m&&dungAm2(a[i],b[j])){thua+=du.length;du=[];out.push({w:a[i],ok:true});i++;j++;}else if(j<m&&L[i][j+1]>=L[i+1][j])du.push(b[j++]);else{out.push({w:a[i],ok:false,nghe:du.join(' ')});du=[];i++;}}
  thua+=m-j;var dung=out.filter(function(x){return x.ok;}).length;return {diem:n?Math.max(0,Math.round(100*(dung-thua)/n)):0,tu:out,dung:dung,tong:n,thua:thua};}
function layMau(s){var f=AMB[String(s).trim()];if(!f)return Promise.reject();var u='videos/el/bai/am/'+f;moAC();if(!AC)return Promise.reject();return giaiMa(u);}
function phatBuf(b,xong){dungAm();moAC();try{if(AC.state==='suspended')AC.resume();}catch(e){}var s=AC.createBufferSource();s.buffer=b;s.connect(AG);window._src=s;s.onended=function(){if(window._src===s){window._src=null;if(xong)xong();}};s.start(0);}
/* nghe chậm giữ nguyên cao độ (thẻ audio), khác playbackRate của AudioBuffer làm trầm giọng */
var AU=null,BL={};function dungCham(){if(AU){AU.pause();AU=null;}}
function sanCham(s){var f=AMB[String(s).trim()],u='videos/el/bai/am/'+f;if(!f)return Promise.reject();if(BL[u])return Promise.resolve(BL[u]);return layAm(u).then(function(b){return BL[u]=BL[u]||URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}));});}
function ngheCham(s){dungAm();dungCham();var f=AMB[String(s).trim()];if(!f){doc(s);return;}var lt=++LUOT,bao=setTimeout(function(){if(lt===LUOT)baoMang('Mạng yếu, đang tải giọng mẫu…');},500);
  function chay(x){clearTimeout(bao);if(lt!==LUOT)return;baoMang('');AU=new Audio(x);AU.preservesPitch=true;AU.playbackRate=.75;AU.play().catch(function(){if(lt===LUOT)doc(s);});}
  /* đã tải sẵn thì phát ngay trong cú chạm (iPhone đòi vậy) */var san=BL['videos/el/bai/am/'+f];if(san){chay(san);return;}
  sanCham(s).then(chay).catch(function(){clearTimeout(bao);if(lt===LUOT)doc(s);});}
/* ghi âm: tự dừng khi im 1,1 s sau khi đã nói, hoặc hết giờ */
var GHI=null;function dungGhi(){if(GHI){try{GHI.dung();}catch(e){}GHI=null;}}
function coGhi(){return !!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder&&(window.AudioContext||window.webkitAudioContext));}
var DAIM=1e9;
function ghiAm(giay,muc,tuDung,song){moAC();return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}).then(function(sm){return new Promise(function(ok,ko){
  var mr=new MediaRecorder(sm),manh=[],an=AC.createAnalyser(),src=AC.createMediaStreamSource(sm),d=new Float32Array(1024),t0=Date.now(),noi=0,im=0,xong=false,nen=.01;an.fftSize=1024;src.connect(an);
  if(song){var a2=AC.createAnalyser(),b2=new Float32Array(4096),cu=0;a2.fftSize=4096;src.connect(a2);(function lap(g){if(xong)return;requestAnimationFrame(lap);g=g||performance.now();if(g-cu<30)return;cu=g;a2.getFloatTimeDomainData(b2);song(b2,AC.sampleRate,g/1000);})();}
  var imMax=tuDung?1100:1900;function dung(){if(xong)return;xong=true;clearInterval(h);try{mr.stop();}catch(e){}}
  var h=setInterval(function(){an.getFloatTimeDomainData(d);var s=0;for(var i=0;i<d.length;i++)s+=d[i]*d[i];s=Math.sqrt(s/d.length);if(Date.now()-t0<250)nen=Math.max(.006,Math.min(.03,s));muc(s);if(s>nen*2.2){noi+=50;im=0;}else im+=50;if((noi>300&&im>(noi>DAIM*650?Math.min(imMax,700):imMax))||Date.now()-t0>giay*1000)dung();},50);
  mr.ondataavailable=function(e){if(e.data&&e.data.size)manh.push(e.data);};mr.onerror=ko;
  mr.onstop=function(){clearInterval(h);sm.getTracks().forEach(function(t){t.stop();});try{src.disconnect();}catch(e){}if(!manh.length){ko();return;}new Blob(manh,{type:mr.mimeType}).arrayBuffer().then(function(b){AC.decodeAudioData(b,ok,ko);}).catch(ko);};
  GHI={dung:dung};if(AC.state==='suspended')AC.resume();mr.start();});});}
/* cao độ của ~80 ms âm cuối cùng (tự tương quan như phanTich); null = vô thanh */
function caoDo(d,sr0){var k=Math.max(1,Math.round(sr0/12000)),sr=sr0/k,n=Math.floor(d.length/k),y=new Float32Array(n),i,j,l,tb=0;for(i=0;i<n;i++){var s=0;for(j=0;j<k;j++)s+=d[i*k+j];y[i]=s/k;tb+=y[i];}tb/=n;for(i=0;i<n;i++)y[i]-=tb;
  var win=Math.round(sr*.04),l1=Math.floor(sr/400),l2=Math.ceil(sr/60),o=n-win-l2,r=[],mx=0;if(o<0)return null;
  for(l=l1;l<=l2;l++){var c=0,a=0,b=0;for(j=0;j<win;j+=2){var p=y[o+j],q=y[o+l+j];c+=p*q;a+=p*p;b+=q*q;}c/=Math.sqrt(a*b)||1;r.push(c);if(c>mx)mx=c;}
  if(mx<.6)return null;for(j=1;j<r.length-1;j++)if(r[j]>=.88*mx&&r[j]>=r[j-1]&&r[j]>=r[j+1])return sr/(j+l1);return null;}
/* vẽ giọng mẫu sẵn (xanh), giọng bạn (cam) chạy theo từng 30 ms. Mốc 0 = lúc bạn cất tiếng. Mũi tên nhìn trước 0,3 s của mẫu để kịp chỉnh */
function songTrucTiep(cha,M){cha.innerHTML='';var nh=el('div','ln-nhac','Nói đi, đường cam chạy theo giọng bạn');nh.setAttribute('aria-hidden','true');cha.appendChild(nh);var v=el('div','ln-ve'),cv=document.createElement('canvas');v.appendChild(cv);cha.appendChild(v);
  var W=Math.max(260,v.clientWidth),H=142,dp=Math.min(2,window.devicePixelRatio||1);cv.width=W*dp;cv.height=H*dp;cv.style.height=H+'px';var x=cv.getContext('2d');x.scale(dp,dp);
  var N=90,A=M.st&&rutDuong(M.st,N),L=44,y0=62,h0=74,T=Math.max(1.2,M.dai*1.5),S=[],F=[],t0=0,t1=0,nen=0,dau=0,co=0,doiLuc=0,nghe=0,dinhM=Math.max.apply(null,M.rms),dinhU=.02;
  var giua=0;try{giua=+localStorage.getItem('el_giua')||0;}catch(e){}var coSan=giua;
  var lo=A?Math.min.apply(null,A)-3:-6,hi=A?Math.max.apply(null,A)+3:6;
  function X(t){return L+(W-L-8)*Math.min(1,t/T);}function Y(s){return y0+h0*(1-(Math.max(lo,Math.min(hi,s))-lo)/(hi-lo));}
  function mau(t){if(!A||t<0||t>M.dai)return null;var p=t/M.dai*(N-1),i=Math.floor(p);return i>=N-1?A[N-1]:A[i]+(A[i+1]-A[i])*(p-i);}
  function bar(ds,dai,dinh,y,c){x.fillStyle=c;var n=Math.max(8,Math.floor((X(dai)-L)/4));x.strokeStyle=c;x.lineWidth=1.8;x.lineCap='round';for(var i=0;i<n;i++){var p=ds.slice(Math.floor(i*ds.length/n),Math.max(Math.floor(i*ds.length/n)+1,Math.floor((i+1)*ds.length/n))),m=p.length?Math.max.apply(null,p)/dinh:0,hh=Math.max(.1,Math.pow(Math.min(1,m),1.25)*9-.9),bx=L+1+i*(X(dai)-L)/n;x.globalAlpha=m<.1?.3:.95;x.beginPath();x.moveTo(bx,y-hh);x.lineTo(bx,y+hh);x.stroke();}x.lineCap='butt';x.globalAlpha=1;}
  function ve(t){x.clearRect(0,0,W,H);x.font='600 12px "JetBrains Mono",Consolas,monospace';x.fillStyle='#3EC7D4';x.fillText('Mẫu',0,16);x.fillStyle='#F08C4B';x.fillText('Bạn',0,41);bar(M.rms,M.dai,dinhM,12,'#3EC7D4');if(S.length)bar(S,Math.min(T,t),dinhU,37,'#F08C4B');
    x.font='500 11.5px "JetBrains Mono",Consolas,monospace';x.fillStyle='#9A9BA3';x.fillText('Cao',0,y0+12);x.fillText('Thấp',0,y0+h0);x.strokeStyle='#34353A';x.lineWidth=1;[0,.5,1].forEach(function(q){x.beginPath();x.moveTo(L,y0+h0*q);x.lineTo(W-8,y0+h0*q);x.stroke();});
    x.lineJoin=x.lineCap='round';if(A){x.strokeStyle='#3EC7D4';x.globalAlpha=.8;x.lineWidth=2;x.beginPath();A.forEach(function(s,i){var a=X(i/(N-1)*M.dai),b=Y(s);i?x.lineTo(a,b):x.moveTo(a,b);});x.stroke();x.globalAlpha=1;}
    x.strokeStyle='#F08C4B';x.lineWidth=2.5;x.beginPath();var tr=null;F.forEach(function(p){var s=12*Math.log(p.f/giua)/Math.LN2;if(Math.abs(s)>11){return;}var a=X(p.t),b=Y(s);if(tr!=null&&p.t-tr<.16)x.lineTo(a,b);else x.moveTo(a,b);tr=p.t;});x.stroke();
    if(t>0){x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1;x.beginPath();x.moveTo(X(t),0);x.lineTo(X(t),y0+h0);x.stroke();var m=mau(t);if(m!=null){x.fillStyle='#3EC7D4';x.beginPath();x.arc(X(t),Y(m),3.5,0,7);x.fill();}var c=F[F.length-1];if(c&&t-c.t<.2){x.fillStyle='#F08C4B';x.beginPath();x.arc(X(c.t),Y(12*Math.log(c.f/giua)/Math.LN2),4.5,0,7);x.fill();}}}
  function nhac(t){if(t-doiLuc<.28)return;var l='',s='',m=mau(t),n=mau(Math.min(M.dai,t+.3));
    if(t>.4&&t-nghe>.45&&t<M.dai*2){s='Đừng ngừng, nói tiếp liền mạch';l='phang';}else if(t>M.dai*1.2){s='Chậm hơn mẫu, nói liền mạch hơn';}
    else if(A&&m!=null){var gan=F.filter(function(p){return t-p.t<.8;}).map(function(p){return 12*Math.log(p.f/giua)/Math.LN2;}),bU=gan.length>8?Math.max.apply(null,gan)-Math.min.apply(null,gan):9,bM=0,a,b;a=mau(Math.max(0,t-.8));for(var i=0,mi=99,mx=-99;i<=8;i++){b=mau(Math.max(0,t-.8+i*.1));if(b!=null){mi=Math.min(mi,b);mx=Math.max(mx,b);}}bM=mx-mi;
      if(t>.8&&bU<1.5&&bM>3){s='Giọng đang phẳng, đẩy cao thấp rõ hơn';l='phang';}else if(n-m>1.2){s='Lên giọng ↗︎';l='len';}else if(n-m<-1.2){s='Hạ giọng ↘︎';l='ha';}else s='Giữ đều →';}
    if(s&&s!==nh.textContent){nh.textContent=s;nh.className='ln-nhac'+(l?' '+l:'');doiLuc=t;}}
  ve(0);
  return function(d,sr,g){var n=Math.round(sr*.03),s=0;for(var i=d.length-n;i<d.length;i++)s+=d[i]*d[i];s=Math.sqrt(s/n);if(!dau){dau=g;nen=s;}if(g-dau<.25)nen=Math.max(.004,Math.min(.03,(nen+s)/2));
    var to=s>nen*2.2;if(!t0){co=to?co+1:0;if(co<2)return;t0=g-.06;}var t=g-t0;if(t>T)T=Math.min(20,t*1.25);S.push(s);if(to)nghe=t;dinhU=Math.max(dinhU,s);t1=t;
    var f=to?caoDo(d,sr):null;if(f){F.push({t:Math.max(0,t-.04),f:f});var q=F.map(function(p){return p.f;}).sort(function(a,b){return a-b;}),m=q[Math.floor(q.length/2)];/* lần đầu chưa biết giọng giữa của người nói: lấy dần theo những gì vừa nghe, lần sau dùng số đã nhớ */giua=coSan?coSan*Math.max(0,1-q.length/60)+m*Math.min(1,q.length/60):m;if(q.length>40)try{localStorage.setItem('el_giua',String(Math.round(m)));}catch(e){}}
    ve(t);nhac(t);};}
var MIC_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
function kNoi(f){
  var c=D.chuong[f.c],L=c.noi,i=0,bac=f.bac||1,U=null;st.noi=st.noi||{};dau('C'+(f.c+1)+' · Phòng luyện nói',L.length+' câu');
  var loi={};(c.loi||[]).forEach(function(l){loi[String(l.en).trim()]=l.vi;});var vung=el('div');panEl.appendChild(vung);dieuKhien();
  function diem(j){return st.noi[f.c+'-'+j]||[];}
  function mot(){dungGhi();dungNghe();dungCham();U=null;vung.innerHTML='';var s=L[i],tep=!!AMB[String(s).trim()],ghiDuoc=coGhi()&&tep,tach2=laDT()||!SR;
    /* đầu: chọn câu (điểm cao nhất) + bậc */
    var hd=el('div','ln-dau'),ds=el('div','ln-cham');L.forEach(function(x,j){var d=diem(j),b=el('button',j===i?'on':null,d.length?String(Math.max.apply(null,d)):(f.nhan?f.nhan[j]:String(j+1)));b.type='button';b.setAttribute('aria-label','Câu '+(j+1)+(d.length?', điểm cao nhất '+Math.max.apply(null,d):''));if(d.length)b.style.color=mauDiem(Math.max.apply(null,d));b.addEventListener('click',function(){i=j;mot();});ds.appendChild(b);});hd.appendChild(ds);
    var bc=el('div','ln-bac');[['Đọc theo',1],['Che chữ',2]].forEach(function(x){var b=el('button',bac===x[1]?'on':null,x[0]);b.type='button';b.setAttribute('aria-pressed',bac===x[1]);b.addEventListener('click',function(){bac=x[1];mot();});bc.appendChild(b);});hd.appendChild(bc);vung.appendChild(hd);
    /* câu */
    var cau=el('div','ln-cau'+(bac===2?' che':'')),tu=s.split(/\s+/),nut=[];tu.forEach(function(t){var b=el('button',null,bac===2?t.replace(/([A-Za-z])([A-Za-z'’]*)/g,function(m,a,z){return a+z.replace(/[A-Za-z]/g,'_');}):t);b.type='button';b.title='Nghe từ này';b.addEventListener('click',function(){dungCham();doc(t.replace(/[^A-Za-z'’-]/g,''));});cau.appendChild(b);nut.push(b);});vung.appendChild(cau);
    if(bac===1&&IPAF[s])vung.appendChild(el('p','ln-phu ipa sm',IPAF[s]));if(loi[s.trim()])vung.appendChild(el('p','ln-phu mut sm',loi[s.trim()]));
    if(bac===2)vung.appendChild(el('p','ln-phu mut sm','Nhớ lại cả câu từ chữ cái đầu rồi nói to.'));
    /* điều khiển */
    var dk=el('div','ln-dk'),b1=el('button','btn','Nghe mẫu'),mic=el('button','ln-mic'),b2=el('button','btn','Nghe chậm');b1.type=mic.type=b2.type='button';mic.innerHTML=MIC_SVG;mic.setAttribute('aria-label','Nói câu này');dk.appendChild(b1);dk.appendChild(mic);dk.appendChild(b2);vung.appendChild(dk);
    b1.addEventListener('click',function(){dungCham();TOC=1;doc(s);});b2.addEventListener('click',function(){ngheCham(s);});
    var tb=el('p','ln-tb mut sm',SR?'Nghe một lần, rồi bấm micro và nói.':ghiDuoc?'Bấm micro rồi nói. Trình duyệt này chấm được nhịp và độ lên xuống, không chấm được từng từ.':'Trình duyệt này không dùng được micro. Nghe rồi nói theo.');tb.setAttribute('aria-live','polite');vung.appendChild(tb);
    var kq=el('div'),hinh=el('div'),duoi=el('div'),R={tu:null,g:null},b3=null;vung.appendChild(kq);vung.appendChild(hinh);vung.appendChild(duoi);if(!SR&&!ghiDuoc)mic.disabled=true;
    var b4=null;
    function muc(v){mic.style.boxShadow='0 0 0 '+Math.round(8+Math.min(26,v*220))+'px rgba(224,100,79,.2)';}
    function het(){kq.style.display=duoi.style.display='';if(b4)b4.hidden=!R.g&&!!R.tu;mic.classList.remove('nghe');mic.style.boxShadow='';mic.setAttribute('aria-label','Nói câu này');}
    function ve(){kq.innerHTML='';var g=R.g,w=R.tu;if(b4)b4.hidden=!g;if(!g&&!w)return;/* chưa nói đúng câu thì so nhịp, giọng không có nghĩa */var sai0=!!(w&&w.diem<60);if(sai0)g=null;
      var d3=el('div','ln-d3');[['Rõ từ',w?w.diem:null,'',85,w?w.dung+'/'+w.tong+' từ'+(w.thua?', thừa '+w.thua:''):''],['Nhịp',g?g.nhip:null,'',80,g?g.nhipN:sai0?'đúng câu đã':''],['Lên xuống',g?g.dieu:null,'%',40,g?(g.dieu==null?'nói to hơn':'so với mẫu'):sai0?'đúng câu đã':'']].slice(0,!g&&b3&&!sai0?1:3).forEach(function(x){var o=el('div');o.appendChild(el('span','lb',x[0]));var b=el('b',null,x[1]==null?'–':x[1]+(x[2]||''));var dat=x[3],mu=x[1]>=dat?'var(--gr)':x[1]>=dat*.7?'var(--or)':'var(--red3)';if(x[1]!=null)b.style.color=mu;o.appendChild(b);o.appendChild(el('small',null,x[4]));var v=el('div','ln-vach'),t=el('i'),mt=el('u');t.style.cssText='width:'+(x[1]||0)+'%;background:'+mu;mt.style.left=dat+'%';mt.title='Mục tiêu '+dat;v.appendChild(t);v.appendChild(mt);o.appendChild(v);d3.appendChild(o);});if(!g&&b3&&!sai0)d3.appendChild(b3);kq.appendChild(d3);
      /* chỉ nêu 1 lỗi đáng sửa nhất: từ sai → mục thấp nhất */
      var sai=w?w.tu.filter(function(x){return !x.ok;}):[],bx=el('div','ln-sua'),t=el('div','s');
      if(sai.length){var x=sai.slice().sort(function(a,b){return (tim(b.w)?1:0)-(tim(a.w)?1:0);})[0],tw=tim(x.w);bx.appendChild(nutLoa(x.w));var h=el('div');h.appendChild(el('b',null,x.w));if(tw&&tw.ipa)h.appendChild(el('span','ipa',' '+tw.ipa));h.appendChild(el('span','ko sm',x.nghe?' → “'+x.nghe+'”':' → không nghe thấy'));t.appendChild(h);t.appendChild(el('div','sm mut',nguyenNhan(x.w,x.nghe,tw)));if(sai.length>1)t.appendChild(el('div','sm mut','Còn '+(sai.length-1)+' từ gạch đỏ: chạm vào từ để nghe.'));}
      else if(g&&(g.nhip<80||(g.dieu!=null&&g.dieu<40))){var nhL=g.nhip<80&&!(g.dieu!=null&&g.dieu<40);t.appendChild(el('b',null,nhL?'Sửa nhịp trước':'Giọng lên xuống nhiều hơn'));t.appendChild(el('div','sm mut',nhL?g.nhipL:g.dieuL));}
      else if(!w){bx.className='ln-sua tot';t.appendChild(el('b',null,'Nhịp và giọng ổn'));t.appendChild(el('div','sm mut','Chưa chấm từng từ. Bấm micro để chấm, phần đó cần mạng.'));}
      else{bx.className='ln-sua tot';t.appendChild(el('b',null,bac===1?'Ổn rồi':'Bạn đã nói được từ trí nhớ'));t.appendChild(el('div','sm mut',g&&g.dieu==null?g.dieuL:bac===1?'Thử “Che chữ” để nói từ trí nhớ.':'Tra tiếp từ khác nhé.'));}
      bx.appendChild(t);kq.appendChild(bx);
      var ls=diem(i),ln=null;if(ls.length>1){ln=el('div','ln-lan');ln.appendChild(el('span',null,'Các lần nói'));ls.slice(-6).forEach(function(p,j,a){var b=el('b',null,String(p));b.style.color=mauDiem(p);ln.appendChild(b);if(j<a.length-1)ln.appendChild(el('span',null,'→'));});}
      var r=el('div','ln-nut');if(U){var ab=el('button','btn','Nghe so sánh');ab.type='button';ab.addEventListener('click',function(){dungCham();layMau(s).then(function(m){phatBuf(m,function(){setTimeout(function(){if(U)phatBuf(U);},250);});});});r.appendChild(ab);}
      if(i<L.length-1){var sau=el('button','btn'+(!sai.length?' pri':''),'Câu sau ›');sau.type='button';sau.addEventListener('click',function(){i++;mot();});r.appendChild(sau);}if(r.childNodes.length)kq.appendChild(r);duoi.innerHTML='';if(ln)duoi.appendChild(ln);keo();}
    /* điện thoại: kéo câu lên sát thanh tab để câu, micro, điểm, lỗi, sóng âm nằm gọn một màn hình */
    function keo(){if(laDT()&&vung.getBoundingClientRect().bottom>innerHeight-66)window.scrollBy({top:hd.getBoundingClientRect().top-58,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});}
    function sangTu(pa){if(!kq.isConnected)return;var best=null;pa.forEach(function(x){var k=chamNoi(s,x.t);if(!best||k.dung>best.dung)best=k;});var p=0;nut.forEach(function(b,j){var n=tach(tu[j]).length,d=n>0;for(var q=0;q<n;q++,p++)if(!best.tu[p]||!best.tu[p].ok)d=false;if(d){b.className='ok';b.textContent=tu[j];}});tb.textContent='Đang nghe: “'+pa[0].t+'”';tb.classList.add('mot');}
    function xongTu(pa){if(!kq.isConnected)return;var best=null;pa.forEach(function(x){var k=chamNoi(s,x.t);if(!best||k.diem>best.diem){best=k;best.t=x.t;}});R.tu=best;if(bac===2){cau.classList.remove('che');nut.forEach(function(b,j){b.textContent=tu[j];});}
      /* tô từng từ: một cụm hiển thị có thể gồm nhiều từ (vd "one-day") */
      var p=0;nut.forEach(function(b,j){var n=tach(tu[j]).length,dung=true;for(var q=0;q<n;q++,p++)if(best.tu[p]&&!best.tu[p].ok)dung=false;b.className=n?(dung?'ok':'ko'):'';});
      var key=f.c+'-'+i;(st.noi[key]=diem(i)).push(best.diem);if(st.noi[key].length>12)st.noi[key]=st.noi[key].slice(-12);luu();ds.children[i].textContent=Math.max.apply(null,st.noi[key]);ds.children[i].style.color=mauDiem(Math.max.apply(null,st.noi[key]));
      ghiNoi(bac===2?'nho':'cau',s,best.diem,best.tu.filter(function(x){return !x.ok;}).map(function(x){return x.w;}));if(R.g){var nk=sNoi(),cu=nk[nk.length-1];cu.n=R.g.nhip;if(R.g.dieu!=null)cu.g=R.g.dieu;try{localStorage.setItem('el_noi',JSON.stringify(nk));}catch(e){}}tb.textContent='Máy nghe: “'+best.t+'”';tb.classList.add('mot');ve();}
    function xongGhi(b){if(!kq.isConnected)return;U=b;return layMau(s).then(function(m){var M=MP||(MP=phanTich(m)),V=phanTich(b);if(!M||!V){tb.textContent='Bản ghi quá nhỏ hoặc quá ngắn, nói lại gần micro hơn.';return;}R.g=soGiong(M,V,s);var nk=sNoi(),cu=nk[nk.length-1];if(R.tu&&cu&&cu.s===s&&cu.d===ngay()){cu.n=R.g.nhip;if(R.g.dieu!=null)cu.g=R.g.dieu;try{localStorage.setItem('el_noi',JSON.stringify(nk));}catch(e){}}if(typeof ghiLog==='function')ghiLog('dieu',D.tap,s,(R.g.dieu||0)>=40,null,R.g.dieu==null?null:Math.round((R.g.nhip+R.g.dieu)/2));ve();veGiong(hinh,M,V,R.g,s);keo();}).catch(function(){tb.textContent='Giọng mẫu chưa tải được nên chưa so được. Có mạng lại rồi bấm micro nói lại nhé.';});}
    var MP=null;function moSong(m){if(!MP&&m)MP=phanTich(m);if(!MP)return null;DAIM=MP.dai;kq.style.display=duoi.style.display='none';if(b4)b4.hidden=true;var f=songTrucTiep(hinh,MP);keo();return f;}
    /* mẫu chưa tải xong thì vẫn ghi âm, tải xong giữa chừng thì hiện đường mẫu ngay */
    function songCho(){var f=moSong(BUF['videos/el/bai/am/'+AMB[String(s).trim()]]);if(f)return f;hinh.innerHTML='';setTimeout(function(){if(!f&&hinh.isConnected&&!hinh.firstChild&&mic.classList.contains('nghe'))hinh.appendChild(el('p','mut sm c','Mạng yếu, giọng mẫu đang tải. Cứ nói, máy vẫn ghi.'));},450);layMau(s).then(function(m){if(hinh.isConnected&&mic.classList.contains('nghe')){f=moSong(m);}}).catch(function(){});return function(d,sr,g){if(f)f(d,sr,g);};}
    function giay(){var b=BUF['videos/el/bai/am/'+AMB[String(s).trim()]];return Math.min(20,(b?b.duration:4)*2+4);}
    function loiMic(e){het();tb.textContent=e&&(e.name==='NotAllowedError'||e.name==='SecurityError')?'Bạn chưa cho phép micro: bấm biểu tượng cạnh địa chỉ trang, chọn Micro, Cho phép.':'Không ghi âm được, kiểm tra micro rồi thử lại.';}
    var LM=0,MANG='Mạng yếu, chưa nhận được từ. Nhịp và lên xuống giọng vẫn chấm được ngay trên máy.';
    function nhanGiong(kem){dungNghe();var co=false,mangLoi=false;try{rec=new SR();}catch(e){loiMic();return;}rec.lang='en-US';rec.interimResults=true;rec.maxAlternatives=4;var tam=null,me=rec,lm=LM;
      rec.onresult=function(e){if(co||rec!==me)return;var n=e.results.length,r=e.results[n-1],dau='',pa=[];for(var i=0;i<n-1;i++)dau+=e.results[i][0].transcript+' ';for(var j=0;j<r.length;j++)pa.push({t:(dau+r[j].transcript).trim(),c:r[j].confidence});
        /* Chrome Android báo isFinal cả khi đang nói dở, nhận ra nhờ độ chắc = 0 → coi là tạm, chốt ở onend */
        if(r.isFinal===false||(r.isFinal&&r[0].confidence===0)){tam=pa;sangTu(pa);return;}co=true;if(kem)setTimeout(function(){if(lm===LM)dungGhi();},250);xongTu(pa);};
      rec.onerror=function(e){if(e.error==='aborted')return;if(e.error==='network'){mangLoi=true;tb.textContent=kem?'Mạng yếu, không nhận được từ. Cứ nói tiếp, máy vẫn chấm nhịp và giọng.':ghiDuoc?'Mạng yếu, không nhận được từ. Bấm “Luyện đường giọng”, phần đó không cần mạng.':'Mạng yếu, không nhận được từ. Có mạng lại rồi thử tiếp nhé.';return;}tb.textContent=e.error==='not-allowed'||e.error==='service-not-allowed'?'Bạn chưa cho phép micro: bấm biểu tượng cạnh địa chỉ trang, chọn Micro, Cho phép.':e.error==='no-speech'?'Chưa nghe thấy tiếng, bấm micro nói lại.':'Chưa nghe rõ, bấm micro thử lại.';};
      rec.onend=function(){if(rec!==me)return;rec=null;if(!co&&tam){co=true;xongTu(tam);}if(kem){/* lỗi mạng thì để bản ghi tự dừng khi im tiếng */if(!mangLoi)setTimeout(function(){if(lm===LM)dungGhi();},co?0:400);}else het();};try{rec.start();}catch(e){loiMic();}}
    function bat(){LM++;DAIM=MP?MP.dai:1e9;dungAm();dungCham();mic.classList.add('nghe');mic.setAttribute('aria-label','Dừng');tb.classList.remove('mot');tb.textContent='Đang nghe, nói to và rõ.';}
    mic.addEventListener('click',function(){if(mic.classList.contains('nghe')){dungGhi();if(rec)try{rec.stop();}catch(e){}return;}
      R={tu:null,g:null};U=null;hinh.innerHTML='';kq.innerHTML='';duoi.innerHTML='';nut.forEach(function(b){b.className='';});bat();
      if(tach2&&SR){nhanGiong(false);return;}
      if(!ghiDuoc){nhanGiong(false);return;}
      Promise.resolve().then(function(){var p=ghiAm(giay(),muc,!SR,songCho());if(SR)nhanGiong(true);return p;}).then(function(b){het();choTu();return xongGhi(b);}).catch(function(e){if(SR&&R.tu){het();return;}loiMic(e);});});
    /* ghi xong mà máy nhận từ chưa trả lời: cho xem nhịp + đường giọng trước, chờ tối đa 6 s */
    function choTu(){if(!rec||R.tu)return;var r0=rec;tb.classList.remove('mot');tb.textContent='Đang chờ máy nhận từ…';try{rec.stop();}catch(e){}setTimeout(function(){if(rec===r0&&!R.tu&&kq.isConnected){dungNghe();tb.textContent=MANG;}},6000);}
    if(tach2&&SR&&ghiDuoc){b3=el('button','ln-gop');b3.type='button';b3.appendChild(el('b',null,'Luyện đường giọng'));b3.appendChild(el('span','sm mut','Thấy ngay lúc đang nói'));b4=el('div','ln-luyen');var b5=el('button','btn sm','Luyện đường giọng, thấy ngay lúc nói');b5.type='button';b5.addEventListener('click',function(){b3.click();});b4.appendChild(b5);vung.insertBefore(b4,kq);
      b3.addEventListener('click',function(){if(mic.classList.contains('nghe')){dungGhi();return;}hinh.innerHTML='';bat();ghiAm(giay(),muc,true,songCho()).then(function(b){het();tb.textContent='';return xongGhi(b);}).catch(loiMic);});}
    /* phân tích giọng mẫu sẵn để bấm micro là chạy ngay */
    layMau(s).then(function(m){setTimeout(function(){if(vung.contains(hinh)&&!MP)MP=phanTich(m);},300);}).catch(function(){});sanCham(s).catch(function(){});if(L[i+1])sanCham(L[i+1]).catch(function(){});}
  mot();
  var rt=el('details');rt.style.marginTop='14px';rt.appendChild(el('summary','mut sm','Điểm được tính thế nào, giọng nói đi đâu?'));rt.appendChild(el('p','mut sm','Rõ từ: phần trăm từ đúng, trừ từ nói thừa; trình duyệt nhận giọng rồi so từng từ (Chrome gửi âm thanh tới Google, Safari tới Apple). Vạch trắng trên mỗi thanh là mục tiêu: 85, 80 và 40%. Nhịp và lên xuống giọng: so bản ghi với giọng mẫu ngay trên máy bạn, bản ghi không gửi đi và mất khi đóng trang. Lên xuống 100% là lên bổng xuống trầm bằng mẫu. Cả ba là số ước lượng để thấy mình tiến bộ, không thay giáo viên. Đường cam lúc đang nói chậm hơn giọng bạn khoảng một phần mười giây. Trên điện thoại, máy không cho vừa nhận từ vừa vẽ đường giọng nên tách làm hai nút.'));
  rt.appendChild(el('p','mut sm','Khi chấm Nhớ / Quên, trang đếm ẩn danh số lượt từng từ (không tên, không thiết bị) để tập sau ôn đúng từ khó.'));panEl.appendChild(rt);}
/* hình: 2 làn sóng cùng thước thời gian (mẫu trên, bạn dưới, vạch cam = ngắt thừa) + đường lên xuống giọng chồng nhau */
function veGiong(cha, M, V, g, cau) {
  cha.innerHTML = ''; var v = el('div', 'ln-ve'); cha.appendChild(v);
  var w = Math.max(260, v.clientWidth), L = 42, pw = w - L - 40, co = !!(M.st && V.st && g.a), tu = String(cau || '').trim().split(/\s+/), mo = (typeof MOC === 'object' && MOC[String(cau || '').trim()]) || [];
  if (mo.length !== tu.length || !co) mo = [];
  mo = mo.map(function (p, i) { return { w: tu[i].replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, ''), a: Math.max(0, Math.min(1, (p[0] - M.bd) / M.dai)), b: Math.max(0, Math.min(1, (p[1] - M.bd) / M.dai)) }; });
  /* mốc của Whisper trễ vài phần trăm giây: dời vạch về chỗ im nhất gần đó, ngay trước khi từ bắt đầu */
  var R = M.rms, rm = Math.max.apply(null, R); mo.forEach(function (m, i) { if (!i) { m.a = 0; return; } var c = Math.round(m.a * R.length), x = Math.max(1, c - 11, Math.round(mo[i - 1].a * R.length) + 7), z = Math.max(x + 1, Math.min(R.length - 1, c + 6)), q = R.slice(x, z), th = Math.max(Math.min.apply(null, q) * 1.5, rm * .05), k; for (k = q.length - 1; k >= 0; k--) if (q[k] <= th) { m.a = (x + k) / R.length; break; } });
  /* từ kéo dài tới sát từ sau, bỏ phần im ở cuối */
  mo.forEach(function (m, i) { var k = Math.round((i < mo.length - 1 ? mo[i + 1].a : 1) * R.length) - 1, d = Math.round(m.a * R.length) + 3; while (k > d && R[k] <= rm * .06) k--; m.b = Math.min(1, (k + 1) / R.length); });
  var y0 = 62, H = 58, h = !co ? 52 : mo.length ? y0 + H + 22 : y0 + H + 4;
  var s = svgE('svg', { viewBox: '0 0 ' + w + ' ' + h, height: h, role: 'img', 'aria-label': 'Mẫu dài ' + M.dai.toFixed(1) + ' giây, bạn ' + V.dai.toFixed(1) + ' giây. ' + g.nhipL + ' ' + g.dieuL });
  function X(p) { return L + pw * p; } function chu(x, y, c, t, k) { var o = { x: x, y: y, style: c }; if (k) o['text-anchor'] = k; s.appendChild(svgE('text', o, t)); } function net(x1, y1, x2, y2, c) { s.appendChild(svgE('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c, 'stroke-width': 1 })); }
  /* cao thấp: trung vị từng khoảng, khoảng không có giọng để trống */
  var N = 72, lech = null, cao = function (A) { var r = [], i; for (i = 0; i < N; i++) { var q = A.st.slice(Math.floor(i * A.st.length / N), Math.max(Math.floor(i * A.st.length / N) + 1, Math.floor((i + 1) * A.st.length / N))).filter(function (x) { return x != null; }).sort(function (a, b) { return a - b; }); r.push(q.length ? q[q.length >> 1] : null); } return r.map(function (x, k) { if (x == null) return null; var z = r.slice(Math.max(0, k - 1), k + 2).filter(function (u) { return u != null; }); return z.reduce(function (a, b) { return a + b; }, 0) / z.length; }); };
  var a = co ? cao(M) : [], b = co ? cao(V) : [];
  /* từ nhỏ (to, a, the…) vốn phải nói nhẹ nên không nhắc; chỉ xét từ mang nghĩa và từ cuối câu */
  var NHO = /^(a|an|the|to|of|and|or|in|on|at|is|are|am|was|were|be|do|does|did|i|you|he|she|it|we|they|me|my|your|our|for|with|from|by|can|could|would|will|have|has|had|i'm|i'd|i'll|i've|it's)$/i, kh = 0, nk = 0; a.forEach(function (x, i) { if (x != null && b[i] != null) { kh += Math.abs(x - b[i]); nk++; } }); kh = nk ? kh / nk : 9;
  if (mo.length) { mo.forEach(function (m, q) { if (q < mo.length - 1 && NHO.test(m.w)) return; var d = [], i; for (i = Math.floor(m.a * N); i < m.b * N; i++) if (a[i] != null && b[i] != null) d.push(b[i] - a[i]); if (d.length < Math.max(4, .4 * N * (m.b - m.a))) return; var tb = d.reduce(function (x, y) { return x + y; }, 0) / d.length; if (Math.abs(tb) >= 2 && (!lech || Math.abs(tb) > Math.abs(lech.d))) lech = { m: m, d: tb }; }); }
  if (lech) s.appendChild(svgE('rect', { x: X(lech.m.a), y: 0, width: Math.max(8, pw * (lech.m.b - lech.m.a)), height: y0 + H, rx: 4, fill: '#F08C4B', opacity: .13 }));
  mo.forEach(function (m, i) { if (i) net(X(m.a), 2, X(m.a), y0 + H, '#3A3B41'); });
  [[M, '#3EC7D4', 'Mẫu', 13], [V, '#F08C4B', 'Bạn', 39]].forEach(function (q) {
    var A = q[0], y = q[3], k = Math.min(A.song.length, Math.floor(pw / 1.5)), d = '', i, dinh = A.song.reduce(function (m, p) { return Math.max(m, -p[0], p[1]); }, 1e-6);
    for (i = 0; i < k; i++) { var u = A.song.slice(Math.floor(i * A.song.length / k), Math.floor((i + 1) * A.song.length / k)), lo = 0, hi = 0; u.forEach(function (p) { lo = Math.min(lo, p[0]); hi = Math.max(hi, p[1]); }); d += 'M' + X((i + .5) / k).toFixed(1) + ' ' + (y - Math.max(.5, hi / dinh * 11)).toFixed(1) + 'V' + (y + Math.max(.5, -lo / dinh * 11)).toFixed(1); }
    s.appendChild(svgE('path', { d: d, stroke: q[1], 'stroke-width': 1, fill: 'none' }));
    chu(0, y + 4, 'fill:' + q[1] + ';font-weight:600;font-size:12px', q[2]); chu(w, y + 4, 'font-size:11px', A.dai.toFixed(1) + ' s', 'end');
  });
  if (g.ngat > 0) V.ngat.forEach(function (p) { s.appendChild(svgE('rect', { x: X(p[0] / V.rms.length), y: 52, width: Math.max(4, pw * (p[1] - p[0]) / V.rms.length), height: 2, rx: 1, fill: '#E0644F' })); });
  if (co) {
    var all = a.concat(b).filter(function (x) { return x != null; }), lo = Math.min.apply(null, all) - 1, hi = Math.max.apply(null, all) + 1, Y = function (x) { return y0 + H * (1 - (x - lo) / (hi - lo)); };
    net(L, y0, L + pw, y0, '#34353A'); net(L, y0 + H, L + pw, y0 + H, '#34353A'); chu(0, y0 + 10, 'font-size:11px', 'Cao'); chu(0, y0 + H, 'font-size:11px', 'Thấp');
    [[a, '#3EC7D4'], [b, '#F08C4B']].forEach(function (q) {
      var lien = '', cham = '', tr = -1; q[0].forEach(function (x, i) { if (x == null) return; var p = X((i + .5) / N).toFixed(1) + ' ' + Y(x).toFixed(1); if (tr === i - 1 && tr >= 0) lien += 'L' + p; else { if (tr >= 0) cham += 'M' + X((tr + .5) / N).toFixed(1) + ' ' + Y(q[0][tr]).toFixed(1) + 'L' + p; lien += 'M' + p; } tr = i; });
      if (cham) s.appendChild(svgE('path', { d: cham, fill: 'none', stroke: q[1], 'stroke-width': 1.2, 'stroke-dasharray': '1 4', 'stroke-linecap': 'round', opacity: .7 }));
      s.appendChild(svgE('path', { d: lien, fill: 'none', stroke: q[1], 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
    });
    /* tên từ: từ lệch nhất ghi trước, rồi từ dài; chỗ chật thì bỏ bớt, không cho đè nhau */
    var cho = []; mo.slice().sort(function (x, y) { return (lech && y === lech.m) - (lech && x === lech.m) || (y.b - y.a) - (x.b - x.a); }).forEach(function (m) { var c = X((m.a + m.b) / 2), n = m.w.length * 3.3 + 3, l = Math.max(L, Math.min(c - n, L + pw - 2 * n)), r = l + 2 * n; if (cho.some(function (z) { return l < z[1] && r > z[0]; })) return; cho.push([l, r]); chu((l + r) / 2, y0 + H + 16, 'font-size:11px;' + (lech && lech.m === m ? 'fill:#F08C4B;font-weight:700' : ''), m.w, 'middle'); });
  }
  v.appendChild(s);
  if (co) { var p = el('p', 'ln-doc sm'); p.style.cssText = 'margin:8px 0 0;text-align:center;color:var(--mu)'; if (lech) { p.appendChild(document.createTextNode('Lệch mẫu nhất ở ')); var lb = el('b', null, lech.m.w); lb.style.color = '#F08C4B'; p.appendChild(lb); p.appendChild(document.createTextNode(lech.d > 0 ? ': giọng mẫu thấp hơn. Hạ giọng ở từ này.' : ': giọng mẫu cao hơn. Lên giọng ở từ này.')); } else if (kh < 1.3) p.textContent = 'Đường giọng đi sát mẫu.'; else if (mo.length) p.textContent = 'Đường cam còn khác đường xanh ở vài chỗ. Nghe mẫu rồi nói lại.'; else p.textContent = 'Nét chấm là chỗ máy không đo được cao độ.'; v.appendChild(p); }
}
function dangSong(y, a, b) { var n = 900, r = [], i, j; for (i = 0; i < n; i++) { var p = a + Math.floor(i * (b - a) / n), q = Math.max(p + 1, a + Math.floor((i + 1) * (b - a) / n)), lo = 0, hi = 0; for (j = p; j < q; j++) { if (y[j] < lo) lo = y[j]; if (y[j] > hi) hi = y[j]; } r.push([lo, hi]); } return r; }
var MOC={};/* mốc từng từ trong giọng mẫu: {câu: [[đầu, cuối] giây]}, có thì ghi tên từ và chỉ ra từ lệch nhất */
/* ---------- HÔM NAY (anh yêu cầu 15/12/2026: phương pháp học hay hơn, trình bày gọn hơn) ----------
   Một buổi ~15 phút, 3 việc: nhớ lại từ sắp quên → khoảng 10 từ mới (1 buổi = 1 phần của tập) → nói 3 câu từ trí nhớ.
   Phanh từ mới: hơn 40 từ đến hạn thì hôm đó chỉ ôn (45 từ), chưa học từ mới. Mô phỏng 180 ngày (mo_phong_lich_on.js), cùng ~14 phút mỗi ngày:
   có phanh ≈ 895 từ nhớ chắc, dồn 36 từ; không phanh (10 từ mới, ôn 20) ≈ 555 từ nhớ chắc, dồn 839 từ.
   Chủ nhật: xem trọn phim của tập đã học hết từ (nghe hiểu cả chuyện, không học thêm).
   Đọc tiến độ có sẵn trên máy (el_srs, el_log, el_noi, el_hoc_NNN), không gửi đi đâu. */
/* chia tập thành buổi: gộp chương liền nhau tới tối đa 12 từ; tập từ 3 chương có thêm 1 buổi chơi và nói. Trang Học trực tiếp dùng đúng hàm này. */
function chiaBuoi(d){var B=[],g=null,tg=(d.chuong||[]).reduce(function(a,c){return a+(c.the||[]).length;},0)||1,tran=Math.min(12,Math.ceil(tg/Math.ceil(tg/12))+3);(d.chuong||[]).forEach(function(c,i){var n=(c.the||[]).length;if(!g||g.n+n>tran){g={c:[],n:0};B.push(g);}g.c.push(i);g.n+=n;});var choi=['do','mixup'].some(function(k){return (d[k]||[]).length;})||!!(d.re_nhanh||d.ke_lai||d.doan_nguoi||d.chuyen);if(choi){if((d.chuong||[]).length>=3)B.push({c:[],n:0,choi:1});else if(B.length)B[B.length-1].choi=1;}return B;}
/* tiếng Anh che chữ: giữ chữ cái đầu và độ rộng từng chữ, chạm thì hiện lần lượt */
function cheChu(p,x){p.textContent='';var n=0;String(x).split(/(\s+)/).forEach(function(w){if(!w.trim()){p.appendChild(document.createTextNode(' '));return;}var g=el('span','cc-t');w.split('').forEach(function(c,i){if(i&&/[A-Za-z0-9]/.test(c)){var e=el('i',null,c);e.style.setProperty('--n',n++);g.appendChild(e);}else g.appendChild(document.createTextNode(c));});p.appendChild(g);});p.classList.add('che');return p;}
window.HomNay=function(cha,tapDS){
  var hom=ngay(),panL=null,mo3=false;
  function dem(){var S=docJ('el_srs',{}),LG=docJ('el_log',[]),r={han:[],hoc:0,moi:{},onTu:{},noi:{},ganDay:[]};for(var k in S){r.hoc++;if(S[k].due&&S[k].due<=hom)r.han.push(k);}
    LG.forEach(function(x){var n=ngay(new Date(x[0]*1000));if(x[1]==='moi'){r.ganDay.push(x[3]);if(n===hom)r.moi[x[3]]=1;}if(x[1]==='on'&&n===hom)r.onTu[x[3]]=1;});sNoi().forEach(function(x){if(x.d===hom&&/\s/.test(x.s))r.noi[x.s]=1;});r.nMoi=Object.keys(r.moi).length;r.on=Object.keys(r.onTu).length;r.nang=r.han.length+r.on>40;r.nNoi=Object.keys(r.noi).length;return r;}
  function daHoc(t){return docJ('el_hoc_'+pad(t.tap),{});}
  function xongTap(t){var s=daHoc(t),n=t.tu.length;return !n||((s.hoc||[]).length>=n&&(!s.xb||!!s.xong));}
  /* tập đang dở (mới đụng tới nhất) → tập kế tiếp chưa học */
  function tapToi(){var L=tapDS.filter(function(t){return t.tu.length;}),d=L.filter(function(t){var s=daHoc(t);return (s.hoc||[]).length&&!xongTap(t);});if(d.length)return d.sort(function(a,b){return (daHoc(b).luc||0)-(daHoc(a).luc||0)||b.tap-a.tap;})[0];return L.filter(function(t){return !xongTap(t);})[0]||null;}
  /* 3 câu để nói: câu từng nói dưới 75 điểm trước, rồi câu của từ vừa học gần nhất */
  function cauNoi(r){var yeu={},ra=[],co={};sNoi().forEach(function(x){yeu[x.s]=x.p;});function tu(w){for(var i=0;i<T.length;i++)if(T[i].tu===w)return T[i];return null;}
    function them(w){/* câu đáng nói: 4–12 từ, không phải câu liệt kê */var sl=w&&w.vd_en?w.vd_en.trim().split(/\s+/).length:0;if(sl<4||sl>12||/,[^,]*,/.test(w.vd_en)||co[w.vd_en]||ra.length>=3)return;co[w.vd_en]=1;ra.push(w);}
    T.forEach(function(w){var p=yeu[(w.vd_en||'').trim()];if(p!=null&&p<75&&!r.noi[w.vd_en.trim()])them(w);});r.ganDay.slice(-30).reverse().forEach(function(x){them(tu(x));});if(ra.length<3){var S=docJ('el_srs',{});Object.keys(S).sort(function(a,b){return S[a].due<S[b].due?-1:1;}).forEach(function(x){them(tu(x));});}return ra;}
  function moNoi(L){mo3=true;if(window._dongTD)window._dongTD();Promise.all(L.map(function(w){return taiDL('videos/el/bai/am_'+pad(w._t)+'.json').then(function(x){return x.ok?x.json():{};}).catch(function(){return {};});})).then(function(M){
    L.forEach(function(w,i){var s=w.vd_en.trim();if(M[i][s])AMB[s]=M[i][s];if(M[i].__ipa&&M[i].__ipa[s])IPAF[s]=M[i].__ipa[s];});panL.innerHTML='';panL.hidden=false;cha.classList.add('dn');panEl=panL;D={tap:L[0]._t,chuong:[{noi:L.map(function(w){return w.vd_en.trim();}),loi:L.map(function(w){return {en:w.vd_en.trim(),vi:w.vd_vn};})}]};st={noi:{}};kNoi({c:0,bac:2});cha.scrollIntoView({block:'start'});window.scrollBy(0,-70);});}
  function ve(){if(mo3&&panL&&!panL.hidden){capNhat();return;}var r=dem(),t=tapToi(),B=null;cha.innerHTML='';
    (t?taiDL('videos/el/bai/tap_'+pad(t.tap)+'.json').then(function(x){return x.ok?x.json():null;}).catch(function(){return null;}):Promise.resolve(null)).then(function(d){
      var s=t?daHoc(t):{},k=0;if(d){B=chiaBuoi(d);for(k=0;k<B.length;k++){var het=B[k].c.length&&B[k].c.every(function(c){return d.chuong[c].the.every(function(w){return (s.hoc||[]).indexOf(w.tu)>=0;});});if(!(het||(s.xb||{})[k+1]))break;}if(k>=B.length)k=B.length-1;/* buổi đang dở: chỉ đếm từ còn lại */var bk=B[k];if(bk.c.length){var con=0;bk.c.forEach(function(c){d.chuong[c].the.forEach(function(w){if((s.hoc||[]).indexOf(w.tu)<0)con++;});});bk.con=con||bk.n;bk.c.some(function(c){return d.chuong[c].the.some(function(w){if((s.hoc||[]).indexOf(w.tu)<0){bk.dau=w;return true;}});});}}
      khung(r,t,B,k);});}
  /* xem quá nửa phim mới tính là xong */
  function moPhim(x){window._td[2](tapDS.indexOf(x));var v=document.querySelector('.player video');if(!v)return;function dat(){if(v.duration&&v.currentTime>v.duration/2){v.removeEventListener('timeupdate',dat);try{localStorage.setItem('el_phim',JSON.stringify(hom));}catch(e){}ve();}}v.addEventListener('timeupdate',dat);var p=v.play();if(p&&p.catch)p.catch(function(){});}
  var VIEC=null,moRoi=/^#tap-/.test(window._tdHash||'');
  function khung(r,t,B,k){/* khung phim mở đúng tập đang học, trừ khi vào bằng link của một tập */if(!moRoi&&t){moRoi=true;window._td[2](tapDS.indexOf(t),true);}cha.innerHTML='';var b=B&&B[k],L=cauNoi(r),hn=docJ('el_hn',{}),nOn=Math.max(0,Math.min((r.nang?45:25)-r.on,r.han.length)),V=[];
    V.push({t:nOn?'Nhớ lại '+nOn+' từ sắp quên':r.on?'Đã ôn '+r.on+' từ':'Chưa có từ nào cần ôn',p:nOn?'Thấy nghĩa, tự nói ra từ tiếng Anh':'',m:nOn?Math.max(1,Math.round(nOn*20/60)):0,x:!nOn,h:'hoc_truc_tiep.html?on=1&so='+nOn,n:'Ôn '+nOn+' từ'});
    if(t)V.push({t:b&&b.c.length?(b.con<b.n?'Còn '+b.con+' từ của buổi đang học':b.n+' từ mới'):b?'Chơi và nói với từ đã học':t.tu.length+' từ mới',p:'Tập '+t.tap+(B&&B.length>1?', buổi '+(k+1)+' trên '+B.length:'')+': '+t.tieu_de,m:b&&!b.c.length?7:Math.max(4,Math.round((b?b.con:t.tu.length)*.8)),x:hn.d===hom&&!!hn.moi||r.nMoi>=8,h:'hoc_truc_tiep.html?tap='+t.tap+(B?'&buoi='+(k+1):''),n:b&&!b.c.length?'Chơi buổi '+(k+1):b&&b.con<b.n?'Học nốt '+b.con+' từ':'Học '+(b?b.n:t.tu.length)+' từ mới'});
    if(t&&V[1].x){V[1].t=r.nMoi?'Đã học '+r.nMoi+' từ mới':'Đã học xong 1 buổi';V[1].p='Buổi sau: tập '+t.tap+(B&&B.length>1?', buổi '+(k+1):'');}
    if(t&&r.nang&&!V[1].x)V[1]={t:'Hôm nay nghỉ từ mới',p:'Đang có nhiều từ đến hạn. Ôn chắc từ cũ trước, mai học tiếp',m:0,x:false,k:true};
    if(!t)V.push({t:'Đã học hết '+tapDS.length+' tập',p:'Tập mới lên hằng ngày, từ thứ Hai đến thứ Bảy',m:0,x:true});
    var xg=new Date().getDay()===0?tapDS.filter(function(x){return x.tu.length&&xongTap(x);}).pop():null;if(xg)V[1]={t:'Xem phim tập '+xg.tap,p:'Bạn đã học hết từ của tập này. Nghe trọn câu chuyện, không dừng lại tra từ',m:Math.round((xg.giay||600)/60),x:docJ('el_phim','')===hom,f:function(){moPhim(xg);},n:'Xem phim tập '+xg.tap};
    V.push({t:'Nói '+(L.length||3)+' câu từ trí nhớ',p:L.length?'Che chữ, nhìn nghĩa rồi nói, so giọng với mẫu':'Mở ra sau khi bạn học những từ đầu tiên',m:L.length?3:0,x:!!L.length&&r.nNoi>=Math.min(3,L.length),k:!L.length,f:function(){moNoi(L);},n:'Nói '+L.length+' câu'});
    var CU=docJ('el_cau',{}),hc=Object.keys(CU).filter(function(k){return CU[k]&&CU[k].due<=hom;}).length;if(hc&&!V[2].x)V[2]={t:'Nói lại '+Math.min(hc,10)+' câu của bạn',p:'Câu bạn đã luyện ở trang Phiên dịch, nói từ trí nhớ',m:Math.max(2,Math.min(hc,10)),x:false,h:'phien_dich.html#luyen',n:'Nói lại '+Math.min(hc,10)+' câu'};
    VIEC=V;var toi=-1;V.forEach(function(v,i){if(toi<0&&!v.x&&!v.k)toi=i;});
    /* câu mồi của từng việc */
    var S=docJ('el_srs',{}),hq=r.han.filter(function(k){return S[k].n;}),h0=hq[Math.floor(Math.random()*hq.length)];
    if(h0&&!V[0].x){var cach=S[h0].last?Math.round((new Date(hom)-new Date(S[h0].last))/864e5):0;V[0].q={hoi:cach>0?'Bạn gặp từ này '+cach+' ngày trước. Còn nhớ không?':'Từ này sắp quên. Bạn còn nhớ không?',vi:S[h0].n,en:h0,ipa:S[h0].i};}
    if(t&&b&&b.dau&&V[1].h&&!V[1].x){var w0=b.dau;V[1].q=w0.doan?{hoi:'Đoán xem, từ gạch chân nghĩa là gì?',cau:w0.doan,tu:w0.tu,dap:w0.nghia}:{hoi:'Từ mới đầu tiên. Bạn đoán được nghĩa không?',cau:w0.tu,tu:w0.tu,dap:w0.nghia};}
    if(xg)V[1].q={hoi:'Bạn đã học hết từ của tập này. Giờ nghe trọn câu chuyện',lon:xg.tieu_de};
    if(!V[2].x&&!V[2].k){var cu=hc?Object.keys(CU).filter(function(k){return CU[k]&&CU[k].due<=hom;})[0]:null;V[2].q={hoi:'Bạn nói câu này bằng tiếng Anh thế nào?',vi:cu?CU[cu].vi:L[0].vd_vn,en:cu||L[0].vd_en.trim(),giu:1};}
    var tb=el('div','hn-tb');tb.setAttribute('role','tablist');tb.setAttribute('aria-label','Việc hôm nay');V.forEach(function(v,i){var n=el('button','hn-t'+(v.x?' xong':'')+(v.k?' khoa':'')+(i===toi?' toi':''));n.type='button';n.setAttribute('role','tab');n.setAttribute('aria-label',v.t+(v.p?'. '+v.p:''));n.appendChild(el('span',null,(v.x?'✓ ':'')+['Nhớ lại',xg?'Xem phim':'Từ mới','Nói'][i]));n.addEventListener('click',function(){hienViec(i);});tb.appendChild(n);});cha.appendChild(tb);
    var than=el('div','hn-than');cha.appendChild(than);
    function hienViec(i){if(window._dongHN)window._dongHN();var v=V[i];tb.querySelectorAll('.hn-t').forEach(function(x,j){x.setAttribute('aria-selected',j===i);});than.innerHTML='';than.classList.remove('vao');void than.offsetWidth;than.classList.add('vao');
      if(i<0){var mai=0,m1=cong(1);for(var z in S)if(S[z]&&S[z].due&&S[z].due<=m1)mai++;than.appendChild(el('p','hn-q','Xong việc hôm nay'));than.appendChild(el('p','hn-v',mai?'Mai có '+mai+' từ chờ bạn':'Mai gặp lại bạn'));if(t&&B){var a=el('a','hn-phu','Học thêm 1 buổi ›');a.href='hoc_truc_tiep.html?tap='+t.tap+'&buoi='+(k+1);than.appendChild(a);}return;}
      var q=v.q;if(!q||v.x||v.k){than.appendChild(el('p','hn-q',v.k||v.x?(v.p||'Việc này xong rồi'):v.p));than.appendChild(el('p','hn-v',v.t));}
      else{than.appendChild(el('p','hn-q',q.hoi));if(q.lon)than.appendChild(el('p','hn-v',q.lon));
        else if(q.cau){var c=el('p','hn-e');c.lang='en';to(c,q.cau,[q.tu]);than.appendChild(c);var d=el('button','hn-mo');d.type='button';d.appendChild(el('span',null,'Chạm xem nghĩa'));d.addEventListener('click',function(){d.textContent=q.dap;d.classList.add('ro');d.disabled=true;});than.appendChild(d);}
        else{than.appendChild(el('p','hn-v'+(q.vi.length>34?' dai':''),q.vi));var e=el(q.giu?'p':'button','hn-e hn-c');if(!q.giu)e.type='button';e.lang='en';cheChu(e,q.en);than.appendChild(e);
          if(!q.giu){e.setAttribute('aria-label','Chạm xem đáp án');var g=el('p','hn-g','Nói to trước, rồi chạm vào chữ');than.appendChild(g);e.addEventListener('click',function(){e.classList.remove('che');e.setAttribute('aria-label',q.en);g.textContent=q.ipa||'';g.className='hn-g ipa';AMB[q.en]=AMB[q.en]||'../../am/'+slug(q.en)+'.mp3';noi(q.en);});}}}
      if(!v.x&&!v.k){if(i===1&&!xg)than.appendChild(el('p','hn-g',v.p));var n=el(v.h?'a':'button','hn-go');n.appendChild(el('span',null,v.n));n.appendChild(el('small',null,v.m+' phút'));if(v.h)n.href=v.h;else{n.type='button';n.addEventListener('click',v.f);}than.appendChild(n);}}
    panL=el('div','td td-noi');panL.hidden=true;cha.appendChild(panL);hienViec(toi);
    var ch=docJ('el_chuoi',{}),ngl=ch.d===hom||lienNgay(ch.d)?ch.n||0:0,ft=el('div','hn-f'),th=el('div','hn-th'),ti=el('i');ti.style.width=Math.max(r.hoc?2:0,100*r.hoc/T.length)+'%';th.appendChild(ti);ft.appendChild(th);ft.appendChild(el('span','hn-so',r.hoc+' / '+T.length+' từ'+(ngl>1?', '+ngl+' ngày liền':'')));var bt=el('a','hn-phu','Bảng tiến bộ ›');bt.href='hoc_truc_tiep.html?tb=1';ft.appendChild(bt);cha.appendChild(ft);}
  /* đang mở phần nói: chỉ cập nhật dấu ✓, không đóng phần đang luyện */
  function capNhat(){var r=dem(),n=cha.querySelectorAll('.hn-t')[2];if(n&&VIEC&&r.nNoi>=3&&!n.classList.contains('xong')){n.classList.add('xong');n.classList.remove('toi');n.firstChild.textContent='✓ Nói';VIEC[2].x=true;}}
  window._dongHN=function(){if(mo3){mo3=false;panL.innerHTML='';panL.hidden=true;cha.classList.remove('dn');}};
  addEventListener('pageshow',function(e){if(e.persisted){hom=ngay();ve();}});document.addEventListener('visibilitychange',function(){if(!document.hidden){hom=ngay();ve();}});cha.addEventListener('click',function(){if(mo3)setTimeout(capNhat,400);});ve();};
/* ---------- TỪ ĐIỂN CỦA BẠN (anh yêu cầu 15/12/2026): gõ hoặc nói tiếng Việt / tiếng Anh → ra từ → luyện phát âm có sóng âm + đường giọng ----------
   File này được dung_tu_dien.js ghép sau phần lõi trích từ hoc_truc_tiep.html (âm thanh, nhận giọng, Phòng luyện nói). Không sửa trực tiếp file web/tu_dien_v*.js. */
var LOAI={verb:'động từ',noun:'danh từ',adjective:'tính từ',adverb:'trạng từ',preposition:'giới từ',conjunction:'liên từ',pronoun:'đại từ'};
function boDau(s){return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');}
function gon(s){return String(s).toLowerCase().normalize('NFC').replace(/[“”"?!.,;:()\/]+/g,' ').replace(/\s+/g,' ').trim();}
/* bỏ phần hỏi: "nghĩa của từ bench là gì", "cái gương tiếng Anh là gì" */
/* chữ đứng trước danh từ / tính từ, có hay không đều là cùng nghĩa: cái gương = gương, sự lo lắng = lo lắng */
var LOAI_TU=/^(cái|con|chiếc|quả|trái|cây|sự|việc|người|một|những|các|bị|được|rất|tính)\s+/;function boLoai(s){var r=s.replace(LOAI_TU,'').replace(LOAI_TU,'');return r||s;}
function locHoi(s){var q=gon(s),r=q.replace(/^(nghĩa của từ|nghĩa của|tra từ|tìm từ|từ)\s+/,'').replace(/\s+((trong )?tiếng anh( (là|nói|đọc) (gì|sao|thế nào|như thế nào))?|nghĩa (là|tiếng việt là) gì|(có )?nghĩa là gì|là gì)$/,'').trim();return r||q;}
function lev(a,b,tran){if(Math.abs(a.length-b.length)>tran)return 99;var t=[],i,j;for(j=0;j<=b.length;j++)t[j]=j;for(i=1;i<=a.length;i++){var c=t[0];t[0]=i;for(j=1;j<=b.length;j++){var k=t[j];t[j]=Math.min(t[j]+1,t[j-1]+1,c+(a[i-1]===b[j-1]?0:1));c=k;}}return t[b.length];}
/* dạng gốc của từ tiếng Anh: agreed → agree, benches → bench, studies → study */
function goc(q){var r=[];if(/ies$/.test(q))r.push(q.slice(0,-3)+'y');if(/es$/.test(q))r.push(q.slice(0,-2));if(/s$/.test(q))r.push(q.slice(0,-1));if(/ied$/.test(q))r.push(q.slice(0,-3)+'y');if(/ed$/.test(q)){r.push(q.slice(0,-2),q.slice(0,-1));if(/(.)\1ed$/.test(q))r.push(q.slice(0,-3));}if(/ing$/.test(q)){r.push(q.slice(0,-3),q.slice(0,-3)+'e');if(/(.)\1ing$/.test(q))r.push(q.slice(0,-4));}if(/ly$/.test(q))r.push(q.slice(0,-2));return r.filter(function(x){return x.length>2;});}
function chuanBi(w){if(w._e)return;w._e=w.tu.toLowerCase();w._n=String(w.nghia||'').split(/[,;\/()]/).map(gon).filter(Boolean);w._k=w._n.map(boDau);w._v=' '+gon(w.vd_vn||'')+' ';w._d=' '+gon(w.vd_en||'')+' ';}
/* điểm khớp 1 từ với câu tìm. 100 = đúng từ, 95 = đúng nghĩa, … < 40 = gần giống */
function khop(w,q,G){chuanBi(w);var e=w._e,qs=' '+q+' ',i,m=0;if(e===q)return 100;
  var q2=boLoai(q);for(i=0;i<w._n.length;i++){if(w._n[i]===q)return 95;if(boLoai(w._n[i])===q2)m=Math.max(m,92);if((' '+w._n[i]+' ').indexOf(qs)>=0)m=Math.max(m,80-Math.min(10,(w._n[i].length-q.length)/3));else if(q.length>1&&(' '+w._n[i]).indexOf(' '+q)>=0)m=Math.max(m,62);}
  if(G.indexOf(e)>=0)return 90;if(e.indexOf(q)===0)m=Math.max(m,q.length>1?86:70);else if(q.length>2&&e.indexOf(q)>0)m=Math.max(m,64);
  if(m)return m;var kd=boDau(q)===q;if(kd&&q.length>1)for(i=0;i<w._k.length;i++){if(w._k[i]===q)return 60;if((' '+w._k[i]+' ').indexOf(qs)>=0)m=Math.max(m,56);}if(m)return m;
  /* nói cả câu: lấy ra các từ đã học nằm trong câu đó */
  if(q.indexOf(' ')>0){if(qs.indexOf(' '+e+' ')>=0)return 52;for(i=0;i<w._n.length;i++)if(w._n[i].length>2&&qs.indexOf(' '+w._n[i]+' ')>=0)return 50+Math.min(5,w._n[i].length/4);}
  if(q.length>2&&(w._v.indexOf(qs)>=0||w._d.indexOf(qs)>=0))return 42;
  if(kd&&q.length>3&&q.indexOf(' ')<0){var l=lev(e,q,q.length>6?2:1);if(l<=(q.length>6?2:1))return 38-l;}return 0;}
function timTu(s){var q=locHoi(s);if(!q)return {q:q,ds:[]};var G=goc(q),ds=[];T.forEach(function(w){var d=khop(w,q,G);if(d)ds.push({w:w,d:d});});ds.sort(function(a,b){return b.d-a.d||a.w._e.length-b.w._e.length||(a.w._e<b.w._e?-1:1);});return {q:q,ds:ds};}

window.TuDien=function(cha,tapDS,moTap){
  T=[];tapDS.forEach(function(t,i){t.tu.forEach(function(w){var x=Object.assign({},w);x._i=i;x._t=t.tap;T.push(x);});});
  cha.innerHTML='';var dau1=el('div','td-h');dau1.appendChild(el('h2',null,'Từ điển của bạn'));dau1.appendChild(el('span','lb',T.length+' từ'));cha.appendChild(dau1);
  var hop=el('div','td-o'),o=el('input','td-i');o.type='search';o.placeholder='Gõ tiếng Việt hoặc tiếng Anh…';o.setAttribute('aria-label','Tra từ: gõ tiếng Việt hoặc tiếng Anh');o.autocomplete='off';o.spellcheck=false;o.maxLength=80;o.setAttribute('enterkeyhint','search');hop.appendChild(o);cha.appendChild(hop);
  var tb=el('p','td-tb mut sm'),kq=el('div','td-kq'),the=el('div');tb.setAttribute('aria-live','polite');
  if(SR){var hm=el('div','td-m');[['vi-VN','Việt'],['en-US','Anh']].forEach(function(x){var b=el('button','btn td-mb');b.type='button';b.innerHTML=MIC_SVG;b.setAttribute('aria-label','Tìm bằng giọng nói tiếng '+x[1]);b.appendChild(el('span',null,x[1]));b.addEventListener('click',function(){noiTim(b,x[0]);});hm.appendChild(b);});hop.appendChild(hm);}
  cha.appendChild(tb);cha.appendChild(the);cha.appendChild(kq);
  var az=el('details','td-az'),as=el('summary',null,'Tất cả '+T.length+' từ'),al=null;az.appendChild(as);az.addEventListener('toggle',function(){if(!az.open||al)return;al=el('div','td-azl');T.slice().sort(function(a,b){return a.tu.localeCompare(b.tu);}).forEach(function(w){var b=el('button',null,w.tu);b.type='button';b.appendChild(el('small',null,w.nghia));b.addEventListener('click',function(){mo(w);});al.appendChild(b);});az.appendChild(al);});cha.appendChild(az);
  function lichSu(){var a=docJ('el_tra',[]);return Array.isArray(a)?a.filter(function(x){return typeof x==='string';}):[];}
  function nho(t){var a=lichSu().filter(function(x){return x!==t;});a.unshift(t);try{localStorage.setItem('el_tra',JSON.stringify(a.slice(0,30)));}catch(e){}}
  function coTu(t){t=String(t).toLowerCase();for(var i=0;i<T.length;i++)if(T[i].tu.toLowerCase()===t)return T[i];return null;}
  /* chưa gõ gì: từ vừa tra, không có thì 6 từ của tập mới nhất */
  function trong(){kq.innerHTML='';var L=lichSu().map(coTu).filter(Boolean).slice(0,5);if(!L.length)return;var p=el('div','pills');L.forEach(function(w){var b=el('button','td-c',w.tu);b.type='button';b.addEventListener('click',function(){mo(w);});p.appendChild(b);});kq.appendChild(p);}
  function hang(x){var w=x.w,b=el('button','td-r');b.type='button';var a=el('span','td-ra');var t=el('b',null,w.tu);a.appendChild(t);if(w.ipa)a.appendChild(el('span','ipa sm',w.ipa));b.appendChild(a);b.appendChild(el('span','td-rn',w.nghia));if(x.d<=42)b.appendChild(el('span','sm mut',x.d<40?'gần giống':'có trong câu ví dụ'));b.addEventListener('click',function(){mo(w);});return b;}
  function tra(s,moNgay){the.innerHTML='';dungNghe();dungGhi();dungAm();var r=timTu(s);if(!r.q){trong();return r;}
    kq.innerHTML='';var chinh=r.ds.filter(function(x){return x.d>=40;}),L=chinh.length?chinh:r.ds;
    if(!chinh.length)ngoai(r);
    if(L.length){if(!chinh.length)kq.appendChild(el('div','lb td-l','Có phải bạn tìm'));L.slice(0,8).forEach(function(x){kq.appendChild(hang(x));});if(L.length>8)kq.appendChild(el('p','mut sm c','Còn '+(L.length-8)+' từ, gõ thêm để lọc.'));}
    /* nói: mở luôn khi chỉ có 1 từ khớp rõ, nhiều từ cùng nghĩa thì để người học chọn */if(moNgay&&L[0]&&(L[0].d>=90?(!L[1]||L[1].d<90):(L.length===1&&L[0].d>=50)))mo(L[0].w,true);return r;}
  /* từ ngoài kho: vẫn nghe đọc, luyện nói được; nghĩa thì mở từ điển ngoài (người học tự bấm) */
  function ngoai(r){var bx=el('div','box'),en=/^[a-z][a-z' -]*$/.test(r.q)&&boDau(r.q)===r.q;bx.appendChild(el('b',null,'“'+r.q+'” chưa có trong '+T.length+' từ của kênh.'));
    var p=el('div','pills');if(en){var n=el('button','btn sm','Nghe đọc');n.type='button';n.addEventListener('click',function(){dungAm();docTTS(r.q);});p.appendChild(n);if(SR){var l=el('button','btn sm','Luyện nói');l.type='button';l.addEventListener('click',function(){the.innerHTML='';var c=el('div','td-t');the.appendChild(c);c.appendChild(el('h3','td-w',r.q));c.appendChild(el('p','mut sm c','Từ này chưa có giọng mẫu nên máy chỉ chấm rõ từ.'));luyen(c,{tu:r.q,_t:0},[r.q]);});p.appendChild(l);}}
    [['Google Dịch','https://translate.google.com/?sl='+(en?'en&tl=vi':'vi&tl=en')+'&op=translate&text='+encodeURIComponent(r.q)]].concat(en?[['Cambridge','https://dictionary.cambridge.org/dictionary/english/'+encodeURIComponent(r.q.replace(/ /g,'-'))]]:[]).forEach(function(x){var a=el('a','btn sm td-a','Nghĩa ở '+x[0]+' ↗');a.href=x[1];a.target='_blank';a.rel='noopener noreferrer';p.appendChild(a);});bx.appendChild(p);kq.appendChild(bx);}
  function luyen(c,w,L,vi){if(window._dongHN)window._dongHN();var b=el('div','td-luyen');c.appendChild(b);panEl=b;D={tap:w._t||0,chuong:[{noi:L,loi:vi?[{en:L[1],vi:vi}]:[]}]};st={noi:{}};kNoi({c:0,nhan:['Từ','Câu']});}
  function mo(w,giu){dungNghe();dungGhi();dungAm();nho(w.tu);the.innerHTML='';kq.innerHTML='';if(!giu){o.value=w.tu;tb.textContent='';}
    var c=el('div','td-t');the.appendChild(c);var h=el('div','td-th');var t=el('div');t.appendChild(el('h3','td-w',w.tu));var p=el('p','td-p');if(w.ipa)p.appendChild(el('span','ipa',w.ipa));if(w.loai)p.appendChild(el('span','mut sm',LOAI[w.loai]||w.loai));t.appendChild(p);h.appendChild(t);h.appendChild(nutLoa(w.tu));c.appendChild(h);
    c.appendChild(el('p','td-n',w.nghia));
    if(w.vd_en){var v=el('div','td-v');var en=el('p');to(en,w.vd_en,[w.tu]);v.appendChild(en);v.appendChild(el('p','mut sm',w.vd_vn||''));c.appendChild(v);}
    var r=el('div','pills'),S=docJ('el_srs',{}),e=S[w.tu],on=el('button','btn sm');on.type='button';
    function veOn(){if(e&&e.due){on.disabled=true;on.textContent=e.due<=ngay()?'Đang chờ ôn hôm nay':'Ôn lại ngày '+e.due.slice(8)+'/'+e.due.slice(5,7);}else on.textContent='＋ Thêm vào lịch ôn';}veOn();
    on.addEventListener('click',function(){S=docJ('el_srs',{});if(!S[w.tu])S[w.tu]={t:w._t,lv:0,due:cong(1),n:w.nghia,i:w.ipa||''};e=S[w.tu];try{localStorage.setItem('el_srs',JSON.stringify(S));}catch(x){}ghiLog('moi',w._t,w.tu,1);veOn();});r.appendChild(on);
    var xe=el('button','btn sm','Xem trong tập '+w._t);xe.type='button';xe.addEventListener('click',function(){dungAm();moTap(w._i);});r.appendChild(xe);var bh=el('a','btn sm td-a','Học bài '+w._t);bh.href='hoc_truc_tiep.html?tap='+w._t;r.appendChild(bh);c.appendChild(r);
    /* giọng mẫu: từ dùng file am/<từ>.mp3, câu ví dụ tra trong bảng giọng của tập */
    AMB[w.tu]='../../am/'+slug(w.tu)+'.mp3';if(w.ipa)IPAF[w.tu]=w.ipa;
    c.appendChild(el('div','lb td-l','Luyện phát âm và so với mẫu'));var cho=el('div');c.appendChild(cho);var mk=w;luyen(cho,w,[w.tu]);
    if(w.vd_en&&w._t)taiDL('videos/el/bai/am_'+pad(w._t)+'.json').then(function(x){return x.ok?x.json():{};}).then(function(m){if(!the.contains(cho)||mk!==w)return;var f=m[w.vd_en.trim()];if(!f)return;AMB[w.vd_en.trim()]=f;if(m.__ipa&&m.__ipa[w.vd_en])IPAF[w.vd_en]=m.__ipa[w.vd_en];if(cho.querySelector('.ln-mic.nghe')||cho.querySelector('.ln-d3'))return;cho.innerHTML='';luyen(cho,w,[w.tu,w.vd_en.trim()],w.vd_vn);}).catch(function(){});
    if(!giu){var y=cha.getBoundingClientRect().top;if(y<0||y>innerHeight*.5)window.scrollBy({top:y-70,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});}}
  function noiTim(b,lang){if(b.classList.contains('nghe')){if(rec)try{rec.stop();}catch(e){}return;}dungAm();dungGhi();dungNghe();the.innerHTML='';kq.innerHTML='';cha.querySelectorAll('.td-mb').forEach(function(x){x.classList.remove('nghe');});
    var me,co=false,loi=false;try{me=rec=new SR();}catch(e){tb.textContent='Không mở được micro.';return;}me.lang=lang;me.interimResults=true;me.maxAlternatives=5;b.classList.add('nghe');tb.textContent=lang==='vi-VN'?'Đang nghe, ví dụ: “cái gương”':'Đang nghe, ví dụ: “mirror”';
    function chot(pa){co=true;/* nhiều phương án nghe: lấy phương án khớp từ điển nhất */var tot=pa[0],d=-1;pa.forEach(function(x,i){var r=timTu(x),k=(r.ds[0]?r.ds[0].d:0)-i*.5;if(k>d){d=k;tot=x;}});o.value=tot;tb.textContent='Máy nghe: “'+tot+'”';var g=rec;rec=null;tra(tot,true);rec=g===me?null:g;}
    var tam=null;me.onresult=function(e){if(co||rec!==me)return;var r=e.results[e.results.length-1],dau='',pa=[];for(var i=0;i<e.results.length-1;i++)dau+=e.results[i][0].transcript+' ';for(var j=0;j<r.length;j++)pa.push((dau+r[j].transcript).trim());if(r.isFinal===false||(r.isFinal&&r[0].confidence===0)){tam=pa;o.value=pa[0];return;}chot(pa);};
    me.onerror=function(e){if(e.error==='aborted')return;loi=true;tb.textContent=e.error==='not-allowed'||e.error==='service-not-allowed'?(/; wv\)|Zalo|FBAN|FBAV/i.test(navigator.userAgent)?'Ứng dụng này chặn micro. Bạn mở trang bằng Chrome để nói nhé.':'Bạn chưa cho phép micro: bấm biểu tượng cạnh địa chỉ trang, chọn Micro, Cho phép.'):e.error==='network'?'Mạng yếu, chưa nhận được giọng. Bạn gõ chữ vào ô tìm nhé.':e.error==='no-speech'?'Chưa nghe thấy tiếng, bấm lại rồi nói gần micro hơn.':'Chưa nghe rõ, bấm nói lại.';};
    me.onend=function(){b.classList.remove('nghe');if(rec===me&&!co&&tam)chot(tam);else if(!co&&!loi)tb.textContent='Chưa nghe rõ, bấm nói lại.';if(rec===me)rec=null;};
    var canh=setTimeout(function(){if(rec===me&&!me._mo){loi=true;try{me.abort();}catch(x){}rec=null;b.classList.remove('nghe');tb.textContent='Trình duyệt này không mở được micro. Bạn gõ chữ, hoặc mở trang bằng Chrome.';}},4000);me.onstart=me.onaudiostart=function(){me._mo=true;clearTimeout(canh);};
    try{me.start();}catch(e){clearTimeout(canh);b.classList.remove('nghe');tb.textContent='Không mở được micro.';}}
  o.addEventListener('input',function(){tb.textContent='';tra(o.value);});
  o.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();var r=tra(o.value);if(r.ds[0]&&r.ds[0].d>=60)mo(r.ds[0].w,true);o.blur();}});
  trong();window._dongTD=function(){the.innerHTML='';};
  /* từ trang Phiên dịch bấm "Luyện nói câu này" → hoc_tieng_anh.html#luyen=<câu> */
  var hs=/^#luyen=(.+)$/.exec(window._tdHash||'');if(hs){var cauL='';try{cauL=decodeURIComponent(hs[1]).replace(/\s+/g,' ').trim().slice(0,160);}catch(e){}if(cauL){var cl=el('div','td-t');the.appendChild(cl);cl.appendChild(el('div','lb td-l','Luyện nói câu vừa dịch'));cl.appendChild(el('p','mut sm','Câu này chưa có giọng mẫu thu sẵn nên máy chỉ chấm rõ từ.'));luyen(cl,{tu:cauL,_t:0},[cauL]);cha.scrollIntoView({block:'start'});window.scrollBy(0,-70);}}
  window.TuDien.tra=function(s){o.value=s;return tra(s);};window.TuDien._tim=timTu;};
function khoiDong(){window.TuDien(window._td[0],window._td[1],window._td[2]);var h=document.getElementById('homnay');if(h)window.HomNay(h,window._td[1]);}
window._tdChay=khoiDong;if(window._td)khoiDong();
})();
