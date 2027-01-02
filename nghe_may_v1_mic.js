/* Lấy âm micro, hạ về 16 kHz một kênh, gửi từng mẩu 64 ms. */
class NgheMic extends AudioWorkletProcessor{constructor(){super();this.r=sampleRate/16000;this.a=0;this.n=0;this.t=0;this.o=new Float32Array(1024);this.k=0;}
process(v){const c=v[0][0];if(!c)return true;for(let i=0;i<c.length;i++){this.a+=c[i];this.n++;this.t+=1;if(this.t>=this.r){this.t-=this.r;this.o[this.k++]=this.a/this.n;this.a=0;this.n=0;if(this.k===1024){this.port.postMessage(this.o,[this.o.buffer]);this.o=new Float32Array(1024);this.k=0;}}}return true;}}
registerProcessor('nghe-mic',NgheMic);
