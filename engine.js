'use strict';
const modes = {
 stereo:['立体声','headphones','原始双声道','左右两路保留各自的声音。戴好耳机，试着指出爵士乐里钢琴和萨克斯的位置。'],
 mono:['单声道','circle-dot','左右合并','左右声道各取一半，再把同一份声音送到两耳。留意原本分开的乐器怎样向中央靠拢。'],
 wide:['宽立体声','audio-lines','拉开左右距离','轻轻放大两边的差异，同时收低中央的声音。试试浪漫主义钢琴，高音与低音的距离变了吗？'],
 surround:['5.1 环绕','speaker','立体声上混','原曲分出前左、前右、中置、低频和两路环绕。中置混合左右声道，环绕声道带有延迟。点击声场图里的声道，单独测试方位。'],
 orbit:['空间环绕','orbit','双耳模拟 · 360°','合并后的音源每 12 秒绕你一圈。浏览器用头部相关传递函数（HRTF）模拟双耳接收的细微差异，建议戴耳机，听感因人而异。'],
 hall:['音乐厅','waves','立体声混响','把声音和一段模拟的房间响应叠在一起。切到古琴，听听每次拨弦之后，尾音在多大的空间里停留。']
};
const speakers = [['左前','L',-32],['右前','R',32],['中置','C',0],['低频','LFE',0],['左环绕','Ls',-115],['右环绕','Rs',115]];
class Studio {
 constructor(){
  this.id='jazz';this.mode='stereo';this.cache=new Map();this.at=0;this.vol=.72;this.serial=0;
  this.six=false;this.onchange=()=>{};this.onend=()=>{};this.onerror=()=>{};
 }
 get playing(){return !!this.src || !!this.loading}
 get duration(){return this.cache.get(this.id)?.duration || songs[this.id].seconds}
 get position(){return this.src ? Math.min(this.duration,this.ctx.currentTime-this.began) : this.at}
 open(){
  if(!this.ctx) {
   const c=this.ctx=new (window.AudioContext||window.webkitAudioContext)();
   this.input=c.createGain();this.bus=c.createGain();this.bus.gain.value=this.vol;
   this.meter=c.createAnalyser();this.meter.fftSize=2048;this.meter.smoothingTimeConstant=.8;
   this.bus.connect(this.meter);this.bus.connect(c.destination);
   this.route();
  }
  return this.ctx.resume();
 }
 async load(id){
  if(this.cache.has(id))return this.cache.get(id);
  let bytes;
  if(window.samples) bytes=Uint8Array.from(atob(window.samples[id]),s=>s.charCodeAt(0)).buffer;
  else {const res=await fetch('audio/'+id+'.mp3');if(!res.ok)throw Error('audio');bytes=await res.arrayBuffer()}
  const b=await this.ctx.decodeAudioData(bytes);
  if(this.cache.size>=4)this.cache.delete(this.cache.keys().next().value);
  this.cache.set(id,b);return b;
 }
 stop(keep=false){
  this.serial++;this.at=keep?this.position:0;this.loading=false;
  if(this.src){const old=this.src;old.onended=null;old.stop();old.disconnect();this.src=null}
  this.spin(false);
 }
 pause(){this.stop(true);this.onchange()}
 async play(id=this.id,from=id===this.id?this.position:0){
  this.stop();this.id=id;this.at=from;this.loading=true;const task=this.serial;
  try {
   const ready=this.open();this.onchange();await ready;
   if(task!==this.serial)return;
   const b=await this.load(id);
   if(task!==this.serial)return;
   const s=this.src=this.ctx.createBufferSource();
   this.loading=false;s.buffer=b;s.connect(this.input);
   if(this.at>=b.duration-.02)this.at=0;
   this.began=this.ctx.currentTime-this.at;s.start(0,this.at);this.spin(true);
   s.onended=()=>{if(s!==this.src)return;s.disconnect();this.src=null;this.at=0;this.spin(false);this.onend()};
   this.onchange();
  }catch(e){if(task===this.serial){this.loading=false;this.src=null;this.onerror('无法播放，请检查音频设备或重新加载');this.onchange()}}
 }
 toggle(id=this.id){if(this.playing && id===this.id)this.pause();else this.play(id)}
 seek(t){if(this.playing)this.play(this.id,t);else this.at=t}
 volume(n){this.vol=n;if(this.bus)this.bus.gain.setTargetAtTime(n,this.ctx.currentTime,.009)}
 set(mode){
  this.mode=mode;
  try {this.open().catch(()=>{});if(this.routed!==mode)this.route()}
  catch {this.mode='stereo';if(this.ctx)this.route();this.onerror('当前设备暂不支持该模式，已恢复立体声')}
  this.onchange();
 }
 gain(v){const g=this.ctx.createGain();g.gain.value=v;return g}
 spatial(degrees){
  const p=this.ctx.createPanner();p.panningModel='HRTF';p.rolloffFactor=0;
  const a=degrees*Math.PI/180;
  p.positionX.value=Math.sin(a);p.positionZ.value=-Math.cos(a);
  return p;
 }
 spin(on){
  if(this.motion){this.motion.stop();this.motion.disconnect();this.motion=null}
  if(!on||!this.src||this.mode!=='orbit'||!this.pan)return;
  const c=this.ctx;
  if(!this.path){
   const n=c.sampleRate*12,b=this.path=c.createBuffer(2,n,c.sampleRate);
   const x=b.getChannelData(0),z=b.getChannelData(1);
   for(let i=0;i<n;i++){x[i]=Math.sin(2*Math.PI*i/n);z[i]=-Math.cos(2*Math.PI*i/n)}
  }
  const driver=this.motion=c.createBufferSource(),split=c.createChannelSplitter(2);
  driver.buffer=this.path;driver.loop=true;driver.connect(split);
  this.pan.positionX.value=0;this.pan.positionZ.value=0;
  split.connect(this.pan.positionX,0);split.connect(this.pan.positionZ,1);driver.start(0,this.position%12);
 }
 room(){
  if(this.impulse)return this.impulse;
  const c=this.ctx,n=Math.round(c.sampleRate*2.4),b=this.impulse=c.createBuffer(2,n,c.sampleRate);
  for(let ch=0;ch<2;ch++){
   let d=b.getChannelData(ch),l=0;
   for(let i=Math.round(c.sampleRate*.028);i<n;i++){l=.68*l+.32*(Math.random()*2-1);d[i]=l*(1-i/n)**3}
  }
  return b;
 }
 route(){
  const c=this.ctx,mode=this.mode,t=c.currentTime;
  this.spin(false);this.pan=null;
  if(this.branch){
   const {input,output}=this.branch;output.gain.cancelScheduledValues(t);output.gain.setTargetAtTime(0,t,.008);
   setTimeout(()=>{this.input.disconnect(input);output.disconnect()},80);
  }
  const input=this.gain(1),output=this.gain(0);
  this.branch={input,output};this.input.connect(input);output.connect(this.bus);
  this.six=false;
  if(mode==='surround'&&c.destination.maxChannelCount>=6){
   try{c.destination.channelCount=6;this.six=c.destination.channelCount===6}catch{}
  }
  if(!this.six&&c.destination.maxChannelCount>=2)c.destination.channelCount=2;
  let volume=1;
  if(mode==='stereo')input.connect(output);
  if(mode==='mono'||mode==='orbit'){
   const center=this.gain(1);center.channelCount=1;center.channelCountMode='explicit';
   input.connect(center);
   if(mode==='mono'){
    const pair=c.createChannelMerger(2);
    center.connect(pair,0,0);center.connect(pair,0,1);pair.connect(output);
   }
   else {this.pan=this.spatial(0);center.connect(this.pan).connect(output);this.spin(true)}
  }
  if(mode==='hall'){
   const v=c.createConvolver();v.buffer=this.room();
   input.connect(this.gain(.79)).connect(output);
   input.connect(v).connect(this.gain(.62)).connect(output);
  }
  if(mode==='wide'||mode==='surround'){
   const split=c.createChannelSplitter(2);input.connect(split);
   const matrix=(l,r)=>{
    const g=this.gain(1);
    [l,r].forEach((v,i)=>{if(v){const a=this.gain(v);split.connect(a,i);a.connect(g)}});
    return g;
   };
   if(mode==='wide'){
    const merge=c.createChannelMerger(2);
    matrix(1.32,-.47).connect(merge,0,0);matrix(-.47,1.32).connect(merge,0,1);merge.connect(output);
   } else {
    const lf=c.createBiquadFilter();lf.type='lowpass';lf.frequency.value=105;
    matrix(.21,.21).connect(lf);
    const back=(l,r,d)=>{const a=c.createDelay(.1);a.delayTime.value=d;matrix(l,r).connect(a);return a};
    this.channels=[matrix(.67,0),matrix(0,.67),matrix(.29,.29),lf,back(.43,-.28,.022),back(-.28,.43,.031)];
    if(this.six){
     const merge=c.createChannelMerger(6);
     this.channels.forEach((ch,i)=>ch.connect(merge,0,i));merge.connect(output);
    }else{
     this.channels.forEach((ch,i)=>ch.connect(i===3?this.gain(.45):this.spatial(speakers[i][2])).connect(output));
     volume=.71;
    }
   }
  }
  output.gain.linearRampToValueAtTime(volume,t+.035);this.routed=mode;
 }
 ping(i){
  if(this.mode!=='surround')return;
  this.ctx.resume();const c=this.ctx,t=c.currentTime,o=c.createOscillator(),a=this.gain(0);
  o.frequency.value=i===3?77:470;
  o.type=i===3?'sine':'triangle';
  a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(.23,t+.03);a.gain.exponentialRampToValueAtTime(.0001,t+.68);
  o.connect(a).connect(this.channels[i]);o.start();o.stop(t+.7);o.onended=()=>a.disconnect();
 }
}
