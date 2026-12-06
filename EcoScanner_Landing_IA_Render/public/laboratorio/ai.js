// Edge Impulse classic browser WASM adapter. No image leaves the browser.
let engine, width, height, stream, busy=false;
const statusEl=$('model-status');
function fail(e){clearTimeout(timer);close();statusEl.textContent='IA indisponível: '+e.message;}
async function loadModel(){
 try {
  const url='model/edge-impulse-standalone.js';
  const res=await fetch(url,{method:'HEAD'});if(!res.ok||res.headers.get('content-type')?.includes('text/html'))throw Error('adicione os arquivos WebAssembly do ECO_SCANNER_V5');
  engine=await new Promise((resolve,reject)=>{
   const timeout=setTimeout(()=>reject(Error('tempo de inicialização excedido')),30000);
   const done=()=>{clearTimeout(timeout);resolve(window.Module)};
   window.Module={locateFile:f=>new URL('model/'+f,document.baseURI).href,onRuntimeInitialized:done,onAbort:r=>{clearTimeout(timeout);reject(Error(String(r)))}};
   const script=document.createElement('script');script.src=url;script.onerror=()=>{clearTimeout(timeout);reject(Error('falha ao carregar biblioteca'))};document.head.append(script);
  });
  const initCode=engine.init();if(typeof initCode==='number'&&initCode!==0)throw Error('inicialização falhou: '+initCode);
  const props=engine.get_properties();width=Number(props.input_width);height=Number(props.input_height);const n=Number(props.frame_sample_count);props.delete?.();
  if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width*height!==n||n>1000000)throw Error('modelo de imagem incompatível');
  statusEl.textContent='IA real pronta · ECO_SCANNER_V5';$('start-camera').disabled=false;$('photo').disabled=false;
 }catch(e){fail(e)}
}
function infer(source){
 if(!engine||!width||busy)return;busy=true;
 try{
  const sw=source.videoWidth||source.naturalWidth,sh=source.videoHeight||source.naturalHeight;if(!sw||!sh)throw Error('imagem ainda não disponível');
  const c=document.createElement('canvas');c.width=width;c.height=height;const ctx=c.getContext('2d',{willReadFrequently:true});
  const scale=Math.min(sw/width,sh/height),cw=width*scale,ch=height*scale;ctx.drawImage(source,(sw-cw)/2,(sh-ch)/2,cw,ch,0,0,width,height);
  const rgba=ctx.getImageData(0,0,width,height).data, features=new Float32Array(width*height);
  for(let i=0;i<features.length;i++)features[i]=(rgba[i*4]<<16)|(rgba[i*4+1]<<8)|rgba[i*4+2];
  const ptr=engine._malloc(features.byteLength);if(!ptr)throw Error('memória insuficiente');let ret;
  const results=[];
  try{new Float32Array(engine.HEAPU8.buffer,ptr,features.length).set(features);ret=engine.run_classifier(ptr,features.length,false);if(ret.result!==0)throw Error('classificação falhou: '+ret.result);for(let i=0;i<ret.size();i++){const r=ret.get(i);try{results.push({label:String(r.label).toLowerCase(),value:Number(r.value)})}finally{r.delete?.()}}}finally{ret?.delete?.();engine._free(ptr)}
  if(results.length!==3||new Set(results.map(r=>r.label)).size!==3||results.some(r=>!materials.some(m=>m.id===r.label)||!Number.isFinite(r.value)||r.value<0||r.value>1))throw Error('classes do modelo incompatíveis');
  results.sort((a,b)=>b.value-a.value);$('scores').replaceChildren();for(const r of results){const label=document.createElement('div');label.textContent=materials.find(m=>m.id===r.label).name+' · '+(r.value*100).toFixed(1)+'%';const bar=document.createElement('progress');bar.max=1;bar.value=r.value;$('scores').append(label,bar)}
  $('source').value='ai';run(results[0].value>=.85&&results[0].value-results[1].value>=.15?results[0].label:'unknown');
  statusEl.textContent='IA real · análise concluída';
 }catch(e){fail(e)}finally{busy=false}
}
$('start-camera').onclick=async()=>{try{if(!navigator.mediaDevices?.getUserMedia)throw Error('use HTTPS ou localhost');$('start-camera').disabled=true;stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});const v=$('camera');v.srcObject=stream;v.hidden=false;await v.play();$('capture').disabled=false;$('stop-camera').disabled=false}catch(e){stop();statusEl.textContent='Câmera indisponível: '+e.message}};
function stop(){stream?.getTracks().forEach(t=>t.stop());stream=null;$('camera').srcObject=null;$('camera').hidden=true;$('start-camera').disabled=!engine;$('capture').disabled=true;$('stop-camera').disabled=true}
$('stop-camera').onclick=stop;$('capture').onclick=()=>infer($('camera'));$('photo').addEventListener('change',()=>{if(!$('photo').files.length)return;const img=$('preview');img.decode().then(()=>infer(img)).catch(()=>fail(Error('foto inválida')))});$('reset').addEventListener('click',()=>{$('scores').replaceChildren();stop()});window.addEventListener('pagehide',stop);loadModel();
