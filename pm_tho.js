/* Khởi động luồng riêng cho phần mềm mở từ SAVE. File này chỉ chạy đúng một khối mã có mã băm ghi dưới đây; khác 1 byte là từ chối. */
'use strict';
var CHO='d7dc54f17808359abb1cb5f2585e6caee5070c95b9b40afa9f131ccf0a8eb051';
onmessage=async function(e){var m=e.data;if(!m||m.t!=='ma'||typeof m.ma!=='string')return;onmessage=null;
  try{var h=Array.prototype.map.call(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(m.ma))),function(x){return('0'+x.toString(16)).slice(-2);}).join('');
    if(h!==CHO)throw new Error('sai-ma-bam');importScripts(URL.createObjectURL(new Blob([m.ma],{type:'text/javascript'})));postMessage({t:'ma-xong'});
  }catch(x){postMessage({t:'hong',s:String(x&&x.message||x)});}};
