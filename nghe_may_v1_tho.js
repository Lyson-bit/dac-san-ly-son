/* Bộ nghe trong máy, chạy ở luồng riêng. Lõi: tinyasr của Telegram (Apache-2.0, github.com/dkaraush/tinyasr), xem nghe/GIAY_PHEP.txt.
   Lõi WebAssembly chỉ được cho một hàm đồng hồ: không có đường ra mạng, không đọc được trang. */
'use strict';
var X=null,M={},LID=0,er=0,UV=0,F=512,SR=16000;
var b=[],n=0,sach=0,KH='en',MA={zh:'zh-Hans'},KY={vi:4,en:4,zh:4},VB=null,noi=false,im=0,co=0,nen=-60,truoc=[],L=null,ep=null,p=0,hoi=0,giai=0,ton=0,kq=null,nghi=true,hen=0,cuoiTieng=0,amCuoi=null,nTieng=0,gan=null;
function mem(){return new Uint8Array(X.memory.buffer);}
function dat(u){var q=X.tinyasr_alloc(u.length);mem().set(u,q);return q;}
function chu(q){var m=mem(),e=q;while(m[e])e++;return new TextDecoder().decode(m.slice(q,e));}
function cs(s){return new TextEncoder().encode(s+'\0');}
function datAm(a){var q=X.tinyasr_alloc(a.length*4);new Float32Array(X.memory.buffer,q,a.length).set(a);return q;}
async function bung(buf){return new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());}
/* giải cả đoạn một lượt: đúng hơn và nhẹ hơn chế độ vừa nghe vừa giải (đã đo 02/01/2027) */
function giaiMa(a,l,ky){var c=cs(MA[l]||l),z=dat(c),f=X.tinyasr_file_new(M[l],z,ky&&KY[l]||1,er,512);X.tinyasr_dealloc(z,c.length);if(!f)throw new Error(chu(er));
  /* gợi trước tên riêng của đảo; chỉ có tác dụng khi dò kỹ (đo 02/01/2027: 24 lên 26/28 tên, không chèn nhầm) */if(ky&&l==='vi'){var tc=cs(TEN),tz=dat(tc);X.tinyasr_file_set_context(f,tz,0,0,1.5);X.tinyasr_dealloc(tz,tc.length);}
  var q=datAm(a),s='',r;X.tinyasr_file_push(f,q,a.length);X.tinyasr_dealloc(q,a.length*4);X.tinyasr_file_finish(f);
  while((r=X.tinyasr_file_next(f)))JSON.parse(chu(r)).forEach(function(w){s+=(w.join?'':' ')+w.text;});X.tinyasr_file_free(f);return s.trim();}
function doanTieng(a){var c=cs('vi,'+KH),z=dat(c),q=datAm(a),g=X.tinyasr_alloc(32),o=X.tinyasr_alloc(4),r=X.tinylid_detect(LID,q,a.length,z,g,32,o),k=r===1?{l:chu(g),p:new Float32Array(X.memory.buffer,o,1)[0]}:null;
  X.tinyasr_dealloc(z,c.length);X.tinyasr_dealloc(q,a.length*4);X.tinyasr_dealloc(g,32);X.tinyasr_dealloc(o,4);return k;}
/* dò kỹ (đúng hơn chút, chậm hơn 30 %) chỉ khi máy đủ sức giải cả câu trong 0,8 giây; máy yếu thì giữ cho nhanh */
var TEN='Lý Sơn, Sa Kỳ, Thới Lới, Chùa Hang, Hang Câu, Cổng Tò Vò, Đảo Bé, Đảo Lớn, tỏi cô đơn, hành tím, gỏi rong biển, An Hải, An Vĩnh, Quảng Ngãi, cù lao Ré';
var tocDo=0;function duSuc(k){return KY[L]&&tocDo&&k/SR*tocDo*1.35<800;}
function gop(){var a=new Float32Array(n),i=0;b.forEach(function(x){a.set(x,i);i+=x.length;});return a;}
function xoa(){b=[];n=0;noi=false;im=0;co=0;L=ep;p=0;hoi=0;giai=0;kq=null;gan=null;nTieng=0;}
function db(x){var s=0;for(var i=0;i<x.length;i++)s+=x[i]*x[i];return 10*Math.log10(s/x.length+1e-10);}
function nhan(a){if(nghi)return;
  for(var i=0;i+F<=a.length;i+=F){var x=a.slice(i,i+F),d=db(x),ng=Math.max(nen+9,-57),to=d>ng;
    /* mức ồn nền: tụt thì theo nhanh, tăng thì theo chậm, không học theo tiếng nói */
    nen+=d<nen?(d-nen)*.3:(to?.0015:.03)*(d-nen);nen=Math.max(-75,Math.min(-28,nen));
    if(!noi){truoc.push(x);if(truoc.length>12)truoc.shift();co=to?co+1:Math.max(0,co-1);if(co>=3){noi=true;b=truoc.slice();n=b.length*F;truoc=[];im=0;sach=co*F;cuoiTieng=performance.now();postMessage({t:'noi'});}continue;}
    b.push(x);n+=F;if(to){im=0;nTieng=n;cuoiTieng=performance.now();sach+=F;if(kq&&kq.n<n)kq=null;}else im+=F;}
  if(noi&&!hen){hen=1;setTimeout(lam,0);}}
function dinhTieng(a,cuoi){if(ep){L=ep;return;}var k=doanTieng(a);hoi=n;if(!k)return;if(!L||k.p>=.6||cuoi){if(L&&L!==k.l)giai=0;L=k.l;p=k.p;}}
function lam(){hen=0;if(!noi||nghi)return;var g=im/SR*1000,a,t,s;
  try{
    /* lặng 0,25 giây: giải luôn cả câu (lượt giải vừa xong đã phủ hết tiếng nói thì dùng lại, khỏi giải lần hai); lặng đủ 0,65 giây mà không nói tiếp thì chốt bằng kết quả đó */
    if(g>=250||n>=SR*14){if(!kq&&gan&&!duSuc(n)&&gan.l===L&&gan.n>=nTieng+F*3&&p>=.8){kq={s:gan.s,n:n,ms:gan.ms};postMessage({t:'tam',s:gan.s,l:L,x:1});}if(!kq){a=gop();dinhTieng(a.length>SR*12?a.subarray(0,SR*12):a,true);if(!L){if(g>=650)het('');return;}var k4=duSuc(a.length);t=performance.now();s=giaiMa(a,L,k4);ton=performance.now()-t;tocDo=ton/(a.length/SR)/(k4?1.35:1);kq={s:s,n:n,ms:ton};if(s)postMessage({t:'tam',s:s,l:L,x:1});}
      /* câu đã có dấu kết thì chờ 0,45 giây, chưa rõ thì 0,65 giây */if(g>=(/[^.][.?!]$/.test(kq.s)?450:650)||n>=SR*14)het(kq.s);return;}
    /* đang nói: máy rảnh thì giải phần đã có để hiện chữ dần; máy chậm thì tự giãn ra */
    if(g>=96)return;/* vừa ngưng: để dành sức giải cả câu */if(sach<SR*.7)return;if(!L||(p<.9&&!ep&&n-hoi>SR))dinhTieng(gop());if(!L)return;
    if(n-giai<Math.max(SR*.45,ton/1000*SR*1.3))return;a=gop();t=performance.now();s=giaiMa(a,L);ton=performance.now()-t;tocDo=ton/(a.length/SR);giai=n;gan={s:s,n:n,l:L,ms:ton};if(s)postMessage({t:'tam',s:s,l:L});
  }catch(e){postMessage({t:'loi',s:String(e&&e.message||e)});xoa();}}
function het(s){if(s)amCuoi=gop();var o={t:'cau',s:s,l:L,p:p,ms:Math.round(kq?kq.ms:0),giay:Math.round(n/SR*10)/10,tre:Math.round(performance.now()-cuoiTieng)};xoa();if(s){nghi=true;postMessage(o);}else postMessage({t:'trong'});}
onmessage=async function(e){var m=e.data;try{
  if(m.t==='am'){nhan(m.x);return;}
  if(m.t==='chay'){KH=m.k||'en';ep=m.l||null;xoa();truoc=[];nghi=false;return;}
  if(m.t==='nghi'){nghi=true;xoa();return;}
  /* đoán nhầm tiếng ở câu quá ngắn: giải lại đúng đoạn vừa rồi bằng tiếng kia */
  if(m.t==='doi'){if(!amCuoi)return;var ts=performance.now(),ds=giaiMa(amCuoi,m.l,1);postMessage({t:'doi',s:ds,l:m.l,p:1,ms:Math.round(performance.now()-ts)});return;}
  if(m.t==='mo'){var w=null;if(m.nhanh&&WebAssembly.validate(m.nhanh))w=m.nhanh;X=(await WebAssembly.instantiate(w||m.thuong,{env:{now:function(){return performance.now()/1000;}}})).instance.exports;er=X.tinyasr_alloc(512);
    var v=await bung(m.vad),g=await bung(m.lid),q=X.tinylid_alloc(g.length);mem().set(g,q);LID=X.tinylid_load(q,g.length);X.tinylid_dealloc(q,g.length);if(!LID)throw new Error('tinylid');q=dat(v);X.tinylid_set_vad(LID,q,v.length);X.tinyasr_dealloc(q,v.length);
    VB=v;
    postMessage({t:'san',nhanh:!!w,mb:Math.round(X.memory.buffer.byteLength/1048576)});return;}
  /* mỗi lúc chỉ giữ tiếng Việt và một tiếng kia trong bộ nhớ */
  if(m.t==='them'){if(m.ma[0]!=='vi'){var da={};for(var o in M)if(o!=='vi'&&m.ma.indexOf(o)<0){if(!da[M[o]]){da[M[o]]=1;X.tinyasr_free(M[o]);}delete M[o];}}
    var u=await bung(m.buf);m.buf=null;var z=dat(u),y=dat(VB);mem()[er]=0;var mo=X.tinyasr_load(z,u.length,y,VB.length,er,512);X.tinyasr_dealloc(z,u.length);X.tinyasr_dealloc(y,VB.length);if(!mo)throw new Error(chu(er));m.ma.forEach(function(k){M[k]=mo;});postMessage({t:'themxong',g:m.g});return;}
  if(m.t==='thu'){KH=m.k||'en';var k=doanTieng(m.x),t=performance.now(),s=giaiMa(m.x,m.l);postMessage({t:'thu',s:s,l:k&&k.l,ms:Math.round(performance.now()-t),giay:m.x.length/SR});}
}catch(x){postMessage({t:'hong',s:String(x&&x.message||x)});}};
