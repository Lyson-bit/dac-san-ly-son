/* Lấy âm micro, hạ về 16 kHz một kênh (trung bình từng nhóm mẫu), gửi từng mẩu 0,128 giây. Chạy trong máy, không ghi ra đâu. */
class NgheBe extends AudioWorkletProcessor{constructor(){super();this.r=sampleRate/16000;this.a=0;this.n=0;this.t=0;this.o=new Float32Array(2048);this.k=0;}
process(v){const c=v[0][0];if(!c)return true;for(let i=0;i<c.length;i++){this.a+=c[i];this.n++;this.t+=1;if(this.t>=this.r){this.t-=this.r;this.o[this.k++]=this.a/this.n;this.a=0;this.n=0;if(this.k===2048){this.port.postMessage(this.o,[this.o.buffer]);this.o=new Float32Array(2048);this.k=0;}}}return true;}}
registerProcessor('nghe-be',NgheBe);
