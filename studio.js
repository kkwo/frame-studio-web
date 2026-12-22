'use strict'
;(async()=>{
const catalog={
  "apimodels": {
    "name": "APIMODELS",
    "adapter": "apimodels",
    "base": "https://api.apimodels.app/v1/",
    "console": "https://apimodels.app/zh/console/records",
    "keys": "https://apimodels.app/zh/console/api-keys",
    "models": {
      "wan-3.0-spicy": {
        "name": "Wan 3.0 Spicy · 标准版",
        "prices": {
          "480P": 0.06,
          "720P": 0.12,
          "1080P": 0.24
        },
        "inputCap": 15,
        "service": "ref2v",
        "mode": "standard"
      },
      "wan-3.0-spicy:prime": {
        "name": "Wan 3.0 Spicy · Prime",
        "prices": {
          "480P": 0.096,
          "720P": 0.196,
          "1080P": 0.392
        },
        "inputCap": 15,
        "service": "ref2v",
        "mode": "prime",
        "apiModel": "wan-3.0-spicy"
      }
    }
  },
  "siray": {
    "name": "Siray AI",
    "adapter": "siray",
    "base": "https://api.siray.ai/v1/",
    "console": "https://console.siray.ai/",
    "keys": "https://console.siray.ai/",
    "models": {
      "alibaba/wan-3.0-ref2v-spicy": {
        "name": "Wan 3.0 Ref2V Spicy · 标准版",
        "prices": {
          "480P": 0.067,
          "720P": 0.1345,
          "1080P": 0.2685
        },
        "inputCap": 5,
        "service": "ref2v",
        "promo": {
          "480P": 0.0405,
          "720P": 0.0805,
          "1080P": 0.161
        },
        "expires": "2027-01-05T00:00:00Z"
      },
      "alibaba/wan-3.0-ref2v-prime-spicy": {
        "name": "Wan 3.0 Ref2V Spicy · Prime",
        "prices": {
          "480P": 0.075,
          "720P": 0.15,
          "1080P": 0.3
        },
        "inputCap": 5,
        "service": "ref2v",
        "promo": {
          "480P": 0.0525,
          "720P": 0.105,
          "1080P": 0.21
        },
        "expires": "2027-01-05T00:00:00Z"
      },
      "alibaba/happywan-video-edit-spicy-pro": {
        "name": "HappyWan Video Edit Spicy · AI 视频编辑",
        "service": "ref2v",
        "happy": "edit",
        "headline": true,
        "prices": {
          "default": 0.06
        },
        "promo": {
          "default": 0.057
        },
        "expires": "2027-01-05T00:00:00Z"
      },
      "alibaba/happywan-reference-to-video-spicy-pro": {
        "name": "HappyWan Ref2V Spicy · 全能参考",
        "service": "ref2v",
        "happy": "reference",
        "prices": {
          "480P": 0.06,
          "720P": 0.12,
          "1080P": 0.24
        },
        "promo": {
          "480P": 0.057,
          "720P": 0.114,
          "1080P": 0.228
        },
        "expires": "2027-01-05T00:00:00Z"
      }
    }
  },
  "gengen": {
    "name": "GENGEN",
    "adapter": "gengen",
    "base": "https://gengen.farm/api/gengen/v1/",
    "console": "https://gengen.farm/dashboard",
    "keys": "https://gengen.farm/dashboard?section=apiKeys",
    "models": {
      "wan-3.0-spicy": {
        "name": "Wan 3.0 Spicy",
        "prices": {
          "480P": 0.035035,
          "720P": 0.07007,
          "1080P": 0.14014
        },
        "inputCap": 15,
        "service": "ref2v"
      },
      "wan-3.0-prime-spicy": {
        "name": "Wan 3.0 Prime Spicy",
        "prices": {
          "480P": 0.0544544,
          "720P": 0.112112,
          "1080P": 0.224224
        },
        "inputCap": 15,
        "service": "ref2v"
      },
      "wan-3.0-pro-spicy": {
        "name": "Wan 3.0 Pro Spicy",
        "prices": {
          "1080P": 0.126126,
          "2K": 0.14014,
          "4K": 0.161161
        },
        "inputCap": 15,
        "service": "ref2v"
      },
      "wan-3.0-prime-pro-spicy": {
        "name": "Wan 3.0 Prime Pro Spicy",
        "prices": {
          "1080P": 0.208208,
          "2K": 0.224224,
          "4K": 0.248248
        },
        "inputCap": 15,
        "service": "ref2v"
      }
    }
  }
}
// These selectors belong to the reference-video editor only.
const serviceId='ref2v'
const serviceModels=p=>Object.entries(p.models).filter(([,m])=>m.service===serviceId)
const providerBox=document.getElementById('provider'), modelBox=document.getElementById('model')
const routeOf=j=>({provider:j.provider||'apimodels',model:j.model||'wan-3.0-spicy'})
const current=()=>({provider:providerBox.value,model:modelBox.value})
const spec=r=>catalog[r.provider].models[r.model]
const sameRoute=(a,b)=>a.provider===b.provider&&a.model===b.model
const routeName=r=>catalog[r.provider].name+' · '+spec(r).name
const happy=(r=current())=>spec(r).happy
const editing=(r=current())=>happy(r)==='edit'
const qualities=['480P','720P','1080P']
const rates=m=>m.live&&Date.now()<m.until?m.live:Date.now()<Date.parse(m.expires)?m.promo:m.prices
const unitPrice=(r,q)=>rates(spec(r))[q]??rates(spec(r)).default
const billed=(seconds,r=current())=>happy(r)||r.provider==="gengen"?seconds:Math.min(r.provider==="siray"?seconds:Math.round(seconds),spec(r).inputCap)
const estimate=(i,o,q,r=current())=>(billed(i,r)+(editing(r)?o:Math.round(o)))*unitPrice(r,q)
for(const [id,p] of Object.entries(catalog))if(serviceModels(p).length)providerBox.add(new Option(p.name,id))
function loadModels(){
 const p=catalog[providerBox.value]
 modelBox.replaceChildren(...serviceModels(p).map(([id,m])=>new Option(m.name,id)))
 document.querySelector('#dlg h2').textContent=p.name+' · API 密钥'
 document.querySelector('#dlg a').href=p.keys
 document.getElementById('records').href=p.console
}
function describeModel(){
 const r=current(),m=spec(r)
 modelBox.title=(m.apiModel||r.model)+(m.mode?' · mode='+m.mode:'')
 document.getElementById('pricing').textContent=(m.expires?(Date.now()<Date.parse(m.expires)?'活动至 2027/1/4 UTC · ':'活动已结束 · ')+(rates(m)===m.live?'官方接口 · ':'本地参考 · '):'')+Object.entries(rates(m)).map(([q,v])=>(q==='default'?'默认':q)+' $'+v+'/秒').join(' · ')+ (happy(r)?' · 输入与输出合计计费'+(rates(m).default?' · 分档价未公布，默认价仅作示例':''):r.provider==='gengen'?' · 按实测输入与输出总时长计费 · 素材链接 24 小时有效':catalog[r.provider].adapter==='siray'?' · 参考最多计费 '+m.inputCap+' 秒':' · 输入与输出合计计费')
 window.dispatchEvent(new Event('modelchange'))
}
// Only explicit editor choices change the default. Legacy jobs still use routeOf().
const preferenceKey='frame-studio:'+location.pathname.replace(/index\.html$/,'')+':'+serviceId+':model'
let preferredRoute={provider:'siray',model:'alibaba/wan-3.0-ref2v-spicy'}
try{
 const saved=JSON.parse(localStorage.getItem(preferenceKey))
 if(saved&&catalog[saved.provider]?.models?.[saved.model]?.service===serviceId)
  preferredRoute={provider:saved.provider,model:saved.model}
}catch{}
function rememberModel(){
 preferredRoute=current()
 try{localStorage.setItem(preferenceKey,JSON.stringify(preferredRoute))}catch{}
}
providerBox.value=preferredRoute.provider
loadModels()
modelBox.value=preferredRoute.model
describeModel()
modelBox.onchange=()=>{describeModel();rememberModel()}

function syncQuality(box){
 const options=editing()?qualities:Object.keys(spec(current()).prices)
 const previous=box.value
 if([...box.options].map(o=>o.value).join()!==options.join()){
  box.replaceChildren(...options.map(q=>new Option(q,q)))
  if(options.includes(previous))box.value=previous
 }
}
function validTask(id,r){
 if(typeof id!=='string')return false
 if(r.provider==='gengen')return /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,199}$/.test(id)&&(!id.includes(':')||id.startsWith(r.model+':'))
 return /^[a-zA-Z0-9_-]{1,150}$/.test(id)
}

const now=()=>Date.now()/1000,uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('')
const db=await new Promise((resolve,reject)=>{
 const r=indexedDB.open('studio-'+location.pathname.replace(/index\.html$/,''),1)
 r.onupgradeneeded=()=>r.result.createObjectStore('store')
 r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
})
function transaction(fn,write=false){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('store',write?'readwrite':'readonly')
  const request=fn(tx.objectStore('store'))
  tx.oncomplete=()=>resolve(request?.result)
  tx.onabort=()=>reject(Error('本地存储失败，请检查设备空间。'))
 })
}
// WebKit private sessions can reject Blob values in IndexedDB. Store byte buffers.
async function packFile(file){
 return {bytes:await file.arrayBuffer(),type:file.type,name:file.name||'clip.mp4'}
}
async function packSource(source){
 return {...source,clip:source.clip&&await packFile(source.clip),extra:await Promise.all((source.extra||[]).map(packFile)),audios:await Promise.all((source.audios||[]).map(packFile)),images:await Promise.all((source.images||[]).map(packFile))}
}
function unpack(f){return f?.bytes instanceof ArrayBuffer?new File([f.bytes],f.name,{type:f.type}):f}
async function get(k){
 const v=await transaction(s=>s.get(k))
 if(k.startsWith('src:')&&v){v.clip=unpack(v.clip);v.extra=(v.extra||[]).map(unpack);v.audios=(v.audios||[]).map(unpack);v.images=(v.images||[]).map(unpack)}
 return unpack(v)
}
async function put(k,v){
 if(v instanceof Blob)v=await packFile(v)
 else if(k.startsWith('src:')&&v)v=await packSource(v)
 return transaction(s=>v===undefined?s.delete(k):s.put(v,k),true)
}
const emptyDefaults=()=>({tasks:['','',''],more:''})
let defaults=await get('defaults')||emptyDefaults(),hasPhoto=!!await get('photo'),key=''
const keys={}
const vaultId=p=>p==='apimodels'?'vault':'vault:'+p
async function saveKey(value){
 const p=current().provider
 if(value){
  if(Object.entries(keys).some(([name,v])=>name!==p&&value===v))throw Error('该密钥已用于其他供应商，请核对。')
  if(!crypto.subtle)throw Error('此浏览器未提供安全存储，请使用可信 HTTPS 页面。')
  const aes=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
  const iv=crypto.getRandomValues(new Uint8Array(12))
  const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},aes,new TextEncoder().encode(value))
  await put(vaultId(p),{aes,iv,cipher})
 }else await put(vaultId(p),undefined)
 keys[p]=value
 if(p===current().provider)key=value
}
for(const p of Object.keys(catalog)){
const stored=await get(vaultId(p))
if(stored)try{keys[p]=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:stored.iv},stored.aes,stored.cipher))}catch{}
}
key=keys[current().provider]||''
async function jpeg(file){
 const im=new Image(),url=URL.createObjectURL(file)
 try{
  im.src=url;await im.decode()
  const c=document.createElement('canvas'),ratio=Math.min(1,3000/Math.max(im.width,im.height))
  c.width=Math.round(im.width*ratio);c.height=Math.round(im.height*ratio)
  c.getContext('2d').drawImage(im,0,0,c.width,c.height)
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.94))
  if(!blob||blob.size>1e7)throw Error()
  return new File([blob],'photo.jpg',{type:'image/jpeg'})
 }catch{throw Error('无法读取照片，请换用 10 MB 内的 JPG 或 PNG。')}
 finally{URL.revokeObjectURL(url)}
}
function configure(){
 const status=()=>{
  $('photoState').textContent=hasPhoto?'已设置本机默认照片':'未设置默认照片'
  $('moreWords').defaultValue=defaults.more
 }
 status()
 const dlg=$('pairdlg'),notice=$('prefMsg')
 const inputs=[0,1,2].map(i=>$('pref'+i))
 let saving=false
 const changed=()=>inputs.map((el,i)=>i).filter(i=>inputs[i].value!==defaults.tasks[i].replace(/\r\n?/g,'\n'))
 function refresh(){
  inputs.forEach((el,i)=>{$('len'+i).textContent=el.value.length+' / 8000';el.readOnly=saving})
  $('savePref').disabled=$('undoPref').disabled=saving||!changed().length
  notice.textContent=changed().length?'修改后请点击保存。':'仅保存在当前浏览器，保存时只更新改动过的任务。'
 }
 function reset(){
  inputs.forEach((el,i)=>{el.value=defaults.tasks[i];el.scrollTop=0})
  refresh()
 }
 inputs.forEach(el=>el.oninput=refresh)
 $('pairing').onclick=()=>{reset();dlg.showModal();dlg.scrollTop=0}
 $('undoPref').onclick=reset
 function canClose(){return !saving&&(!changed().length||confirm('还有未保存的默认提示词，放弃修改吗？'))}
 $('closePrefs').onclick=()=>{if(canClose())dlg.close()}
 dlg.oncancel=e=>{if(!canClose())e.preventDefault()}
 $('savePref').onclick=async()=>{
  const ids=changed()
  if(!ids.length||saving)return
  const cleared=ids.filter(i=>!inputs[i].value.trim())
  if(cleared.length&&!confirm('清除任务 '+cleared.map(i=>'0'+(i+1)).join('、')+' 的默认提示词？'))return
  saving=true;refresh()
  let result
  try{
   const next=await get('defaults')||emptyDefaults()
   for(const i of ids)next.tasks[i]=cleared.includes(i)?'':inputs[i].value
   await put('defaults',next)
   let kept=false
   for(const i of ids){
    const el=$('s'+i+'words'),unchanged=el.value===el.defaultValue
    inputs[i].value=defaults.tasks[i]=el.defaultValue=next.tasks[i]
    if(unchanged)el.value=el.defaultValue
    else if(el.value!==el.defaultValue)kept=true
    el.oninput()
   }
   result='任务 '+ids.map(i=>'0'+(i+1)).join('、')+' 的默认提示词已保存。'+(kept?'已保留生成页草稿，点「恢复默认」可应用新词。':'')
  }catch{result='保存失败，请检查浏览器存储空间后重试。'}
  finally{saving=false;refresh();notice.textContent=result}
 }
 $('setPhoto').onclick=()=>$('localPhoto').click()
 async function photo(f){
  await put('photo',f);hasPhoto=!!f;status()
  await Promise.all(panels.map(p=>p.resetPhoto()))
 }
 $('localPhoto').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return
  try{await photo(await jpeg(f))}catch(e){$('photoState').textContent=e.message}
 }
 $('forgetPhoto').onclick=()=>photo()
}
function inspect(file){
 return new Promise((resolve,reject)=>{
  const v=document.createElement('video'),url=URL.createObjectURL(file)
  v.preload='metadata';v.muted=true;v.playsInline=true
  const done=()=>{
   URL.revokeObjectURL(url)
   if(!v.videoWidth||!Number.isFinite(v.duration)||!v.duration)return reject(Error('无法读取视频时长，请检查是否为有效 MP4。'))
   resolve({w:v.videoWidth&~1,h:v.videoHeight&~1,d:v.duration})
  }
  v.onerror=v.onloadedmetadata=done;v.src=url
 })
}
let mediaQueue=Promise.resolve(),runtime
async function components(){
 const load=async n=>{const r=await fetch('./'+n,{credentials:'omit',redirect:'error'});if(!r.ok)throw Error('请重新载入视频组件');return r}
 const [a,b]=await Promise.all([load('engine.js?v=20261222a'),fetch('https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd/ffmpeg-core.wasm',{credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',integrity:'sha256-n1eUelvVMNjwDFs/LLKjSS+qfl2CMxU0LWqGVtCmt7c='})])
 if(!b.ok)throw Error('视频组件下载失败，请检查网络。')
 const wasm=new Uint8Array(await b.arrayBuffer())
 if(btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',wasm))))!=='n1eUelvVMNjwDFs/LLKjSS+qfl2CMxU0LWqGVtCmt7c=')throw Error('视频组件完整性检查失败，已停止处理。')
 return {url:URL.createObjectURL(await a.blob()),wasm}
}
function processVideo(mode,files,len,inp){
 const job=mediaQueue.then(async()=>{
  if(!runtime)runtime=components().catch(e=>{runtime=null;throw e})
  const {url,wasm}=await runtime
  const {d,w,h}=await inspect(files[0])
  const e=files[1]?(await inspect(files[1])).d:0
  const worker=new Worker(url)
  try{return await new Promise((resolve,reject)=>{
   worker.onerror=()=>reject(Error('视频组件加载失败，请检查网络或设备内存。'))
   worker.onmessage=({data})=>{
    if(data.ready)return worker.postMessage({mode,files,w,h,d,e:mode==='join'?len:e,len,inp})
    if(data.error)return reject(Error(data.error))
    resolve({file:new Blob([data.bytes],{type:'video/mp4'}),note:data.note})
   }
   worker.postMessage({wasm})
  })}finally{worker.terminate()}
 })
 mediaQueue=job.catch(()=>{});return job
}

function transferMedia(url,file){
 return new Promise((resolve,reject)=>{
  const worker=new Worker('transfer.js?v=20261221g')
  const timer=setTimeout(fail,180000)
  function stop(){clearTimeout(timer);worker.terminate()}
  function fail(){
   stop()
   reject(Error(file?'GENGEN 上传失败，请检查临时地址跨域权限或网络。未提交生成。':'无法直接下载，请打开云端视频或刷新链接。'))
  }
  worker.onerror=fail
  worker.onmessage=({data})=>{if(data.failed)return fail();stop();resolve(data)}
  worker.postMessage({url,file})
 })
}
// A storage PUT can succeed even when CORS hides its response. Check the
// unique session link against the local file before admitting a paid task.
async function confirmMaterial(url,file){
 const video=file.type.startsWith('video/')
 const read=src=>new Promise((resolve,reject)=>{
  const el=document.createElement(video?'video':'img')
  const timer=setTimeout(()=>finish(),20000)
  function finish(value){
   clearTimeout(timer)
   el.onerror=el.onload=el.onloadedmetadata=null
   el.removeAttribute('src')
   if(video)el.load()
   if(value?.w&&value.h&&Number.isFinite(value.d))resolve(value)
   else reject(Error('无法确认 GENGEN 素材是否已上传，未提交生成。'))
  }
  el.onerror=()=>finish()
  if(video){
   el.preload='metadata';el.muted=true;el.playsInline=true
   el.onloadedmetadata=()=>finish({w:el.videoWidth,h:el.videoHeight,d:el.duration})
  }else el.onload=()=>finish({w:el.naturalWidth,h:el.naturalHeight,d:0})
  el.src=src
 })
 const local=URL.createObjectURL(file)
 try{
  const [a,b]=await Promise.all([read(local),read(url)])
  if(a.w!==b.w||a.h!==b.h||Math.abs(a.d-b.d)>.05||video&&!b.d)throw Error('云端素材尺寸或时长不符，未提交生成。')
 }finally{URL.revokeObjectURL(local)}
}
const adapters={
 gengen:{
  online:true,
  async balance(){
   const d=await cloud('credits/balance')
   return {balance:d.wallets?.[0]?.availableCredits}
  },
  async media(file,label,j,token){
   const ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','video/mp4':'mp4','video/quicktime':'mov'}[file.type]
   if(!ext||!file.size||file.size>(file.type.startsWith('video/')?1e8:2e7))throw Error('素材类型或大小不符合 GENGEN 要求')
   const r=routeOf(j)
   j.detail='申请上传 · '+label
   const s=await cloud('uploads',{filename:'input.'+ext,contentType:file.type},token,r)
   if(!validMedia(s.uploadUrl))throw Error('未取得安全上传地址')
   j.detail='上传中 · '+label
   let result
   try{result=await transferMedia(s.uploadUrl,file)}
   catch(e){
    const link=validMedia(s.url)
    if(!link||new URL(link).hostname!=='gengen.farm')throw e
    j.detail='核对云端素材 · '+label
    await confirmMaterial(link,file)
    return link
   }
   const url=validMedia(result.url||s.url)
   if(!url)throw Error('上传未返回有效素材链接')
   return url
  },
  async submit(r,token,p){
   const assets={referenceVideos:p.reference_video_urls}
   if(p.reference_image_urls?.length)assets.referenceImages=p.reference_image_urls
   const controls={resolution:p.resolution.toLowerCase(),ratio:p.ratio,duration:p.duration,generateAudio:true,promptExtend:false}
   const d=await cloud('contents/generations/tasks',{model:r.model,mode:'reference_to_video',prompt:p.prompt,assets,controls},token,r)
   return {taskId:d.id}
  },
  async query(r,token,id){
   if(!validTask(id,r))throw Error('任务编号与模型不匹配')
   const d=await cloud('contents/generations/tasks/'+id,null,token,r)
   if(d.model&&d.model!==r.model)throw Error('请切换到原任务模型')
   const state={pending:'queued',processing:'running',retrying:'running',succeeded:'completed',failed:'failed',cancelled:'failed',canceled:'failed'}[d.status]
   if(!state)throw Error('无法识别任务状态')
   return {state,resultUrls:d.outputs?.videos,failMsg:d.error?.message||d.error?.upstreamCode,usage:d.usage}
  }
 },

 apimodels:{
  balance:()=>cloud('balance'),
  media:upload,
  submit(r,token,p){
   const variant=spec(r)
   return cloud(endpoint,{...p,model:variant.apiModel||r.model,mode:variant.mode},token,r)
  },
  query:(r,token,id)=>cloud(endpoint+'?task_id='+encodeURIComponent(id),null,token,r),
  accepts:host=>host==='r2.apimodels.app',
  records:true
 },
 siray:{
  online:true,
  async balance(){
   const data=await cloud('account/balance')
   if(!Number.isFinite(data.available_balance))throw Error('未返回可用余额')
   return {balance:data.available_balance}
  },
  media(file,label,j){
   if(!file||file.size>(file.type.startsWith('video/')?1e8:1e7))throw Error('素材过大')
   j.detail='本地编码 · '+label
   return new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result)
    reader.onerror=()=>reject(Error('无法读取本地文件'))
    reader.readAsDataURL(file)
   })
  },
  async submit(r,token,p){
   const body=happy(r)?happyBody(r,p):{model:p.model,prompt:p.prompt,size:p.resolution.toLowerCase(),duration:p.duration,
    aspect_ratio:p.ratio,audio_enable:true,prompt_expansion_enable:false,videos:p.reference_video_urls,images:p.reference_image_urls}
   const result=await cloud(endpoint,body,token,r)
   return {taskId:result.task_id}
  },
  async query(r,token,id){
   const d=await cloud(endpoint+'/'+encodeURIComponent(id),null,token,r)
   if(d.model&&d.model!==r.model)throw Error('任务模型不一致，请切换至原模型')
   const state={SUCCESS:'completed',FAILURE:'failed',IN_PROGRESS:'running',NOT_START:'queued',QUEUED:'queued',SUBMITTED:'queued'}[d.status]
   if(!state)throw Error('无法识别任务状态')
   return {state,cost:d.cost_usd,usage:d.usage,resultUrls:d.outputs,failMsg:d.fail_reason,failCode:d.fail_code,costTime:d.finish_time>d.start_time?(d.finish_time-d.start_time)*1000:0}
  },
  accepts:host=>host.endsWith('.siray.ai')
 }
}
const adapter=r=>adapters[catalog[r.provider].adapter]
function requireCurrent(j){
 const r=routeOf(j)
 if(!sameRoute(r,current()))throw Error('请先选择原任务的 '+routeName(r))
}

const endpoint='video/generations'
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const jobs=await transaction(s=>s.getAll(IDBKeyRange.bound('job:','job:~')))
jobs.sort((a,b)=>b.created-a.created)
let fx=await get('fx')||{rate:6.707307,date:'参考汇率'}
const urls=new Map(),urlOf=id=>urls.get(id)
const find=id=>jobs.find(j=>j.id===id)
async function cloud(route,body,token=key,r=current()){
 if(!token)throw Error('请先设置 API 密钥')
 const headers={Authorization:'Bearer '+token}
 if(body){headers['Content-Type']='application/json';body=JSON.stringify(body)}
 const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),120000)
 try{
  const res=await fetch(catalog[r.provider].base+route,{method:body?'POST':'GET',headers,body,signal:ac.signal,redirect:'error',credentials:'omit'})
  if(r.provider==='siray'&&[401,402,413,429].includes(res.status))throw Object.assign(Error(({401:'请核对 Siray 密钥',402:'余额不足，请核对平台余额',413:'素材过大，请缩小视频或改用已有链接',429:'请求过于频繁，请稍后查询'})[res.status]),{rejected:true})
  const json=await res.json()
  if(r.provider==='gengen'){
   if(!res.ok)throw Object.assign(Error(String(json.error?.message||json.message||'GENGEN 请求失败 '+res.status).replaceAll(token,'***').slice(0,180)),{rejected:res.status>=400&&res.status<500&&res.status!==408})
   return json
  }
  const siraySubmit=catalog[r.provider].adapter==='siray'&&route===endpoint&&body
  if(res.ok&&siraySubmit&&json.task_id)return {task_id:json.task_id}
  if(!res.ok||!json.data)throw Object.assign(Error(String(json.error?.message||json.msg||json.message||'平台请求失败 '+res.status).replaceAll(token,'***').slice(0,180)),{rejected:siraySubmit?(res.status>=400&&res.status<500&&res.status!==408)||!!json.fail_code:res.status<500})
  return json.data
 }catch(e){
  if(r.provider==='siray'&&(e.name==='AbortError'||e instanceof TypeError))throw Error('网络中断或跨域受限，请检查连接')
  if(happy(r)&&e.rejected){
   if(/moderation|sensitive|policy|审核/i.test(e.message))e.message='审核拒绝，请核对素材及指令'
   else if(/insufficient|balance|credit/i.test(e.message))e.message='余额不足，请核对平台余额'
   else if(/video|base64|url|format/i.test(e.message))e.message='素材格式或链接被拒绝，请检查编码或使用已有 HTTPS 链接。'
  }
  throw e
 }finally{clearTimeout(timer)}
}
async function upload(file,label,j,token){
 if(!file||file.size>(file.type.startsWith('video')?1e8:1e7))throw Error('上传素材过大')
 const ext={'video/quicktime':'mov','video/mp4':'mp4','image/jpeg':'jpg','image/webp':'webp','image/png':'png'}[file.type]
 if(!ext)throw Error('文件格式不受支持')
 j.detail=label;j.sent=0;j.total=file.size
 for(let attempt=0;attempt<3;attempt++){
  try{return await new Promise((resolve,reject)=>{
   const form=new FormData();form.append('file',file,'input.'+ext)
   const x=new XMLHttpRequest();x.open('POST',catalog[routeOf(j).provider].base+'files')
   x.setRequestHeader('Authorization','Bearer '+token);x.timeout=180000;x.responseType='json'
   x.upload.onprogress=e=>{if(e.lengthComputable){j.sent=e.loaded;j.total=e.total}}
   x.onload=()=>{
    const u=x.response?.data?.publicUrl
    if(x.status>=200&&x.status<300&&u?.startsWith('https://'))resolve(u)
    else reject(Object.assign(Error('上传失败 '+x.status+'，请核对密钥、文件及余额。'),{stop:x.status<500}))
   }
   x.onerror=x.ontimeout=()=>reject(Error('上传中断，请检查网络及平台跨域访问。'))
   x.send(form)
  })}catch(e){if(e.stop||attempt===2)throw e;await sleep(1500*(attempt+1))}
 }
}
async function update(j,fields={}){
 Object.assign(j,fields)
 await put('job:'+j.id,j)
}
async function stage(j,state,detail=''){
 await update(j,{state,detail})
 sync()
}
function free(slot){
 const taken=jobs.filter(j=>!j.end).map(j=>j.slot)
 const result=[slot,0,1,2].find(i=>!taken.includes(i))
 if(result==null)throw Error('三个任务均在执行，请稍候')
 return result
}
async function createJob(fields,source){
 if(!key)throw Error('请先设置 API 密钥')
 const j={...current(),id:uid(),task:'',created:now(),state:'等待中',start:now(),end:null,cached:!!source,...fields}
 j.slot=free(j.slot)
 if(!j.task&&happy(routeOf(j))){j.unit=unitPrice(routeOf(j),j.quality);j.headline=!!rates(spec(routeOf(j))).default}
 if(!j.task)j.estimate=estimate(j.inputSeconds,j.seconds,j.quality,routeOf(j))
 jobs.unshift(j)
 try{if(source)source=await packSource(source);await transaction(s=>{s.put(j,'job:'+j.id);if(source)s.put(source,'src:'+j.id)},true)}
 catch(e){jobs.splice(jobs.indexOf(j),1);throw e}
 launch(j)
 return j
}
async function enqueue(f){
 const slot=+f.get('slot'),task=f.get('task'),clip=f.get('clip'),trial=!!f.get('trial')
 const d=+f.get('seconds'),inp=+f.get('inputSeconds'),out=+f.get('outputSeconds'),quality=f.get('quality')||'480P'
 if(task){
  if(!validTask(task,current()))throw Error('编号格式错误')
  const old=jobs.find(x=>x.task===task&&sameRoute(routeOf(x),current()))
  if(old){
   if(!old.end||old.state==='已完成')throw Error('任务已存在，请在进度或历史中查看。')
   if(old.state==='生成失败')throw Error('请从待处理列表确认是否重新付费。')
   requireCurrent(old)
   if(clip&&!old.cached){await put('src:'+old.id,{clip});old.cached=true}
   return retryJob(old,slot,false)
  }
  return createJob({slot,task,name:'历史任务',seconds:d,quality:current().provider==='gengen'?quality:'',inputSeconds:d},clip?{clip}:null)
 }
 const files={clip,images:f.getAll('photo'),prompt:f.get('prompt'),ratio:f.get('ratio')}
 if(!clip||!files.images.length||inp<2||inp>15||inp>d+.001||out<2||inp+Math.round(out)>30.001)throw Error('请检查输入、输出时长及素材')
 return createJob({slot,name:clip.name,trial,seconds:trial?2:out,inputSeconds:trial?2:inp,sourceSeconds:d,quality,
   fullInput:inp,fullSeconds:out,fullEstimate:estimate(inp,out,quality)},files)
}
async function retryJob(j,slot,confirmed){
 if(!j||!j.end||j.state==='已完成')throw Error('请检查密钥及任务状态')
 if(!j.task||!await get('raw:'+j.id)){requireCurrent(j);if(!key)throw Error('请先设置 API 密钥')}
 if((j.uncertain||j.state==='生成失败')&&!confirmed)throw Error('请核对平台记录后再试')
 j.slot=free(slot)
 if(j.state==='生成失败'){j.task='';delete j.cost;delete j.cloudStart}
 await update(j,{state:'等待中',end:null,start:now(),error:'',uncertain:false})
 launch(j)
}
function validMedia(value,provider='gengen'){
 try{
  const u=new URL(value)
  if(u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&(provider==='gengen'||(provider==='siray'&&adapters.siray.accepts(u.hostname))))return u.href
 }catch{}
}
async function finishOnline(j,url){
 const cloudUrl=validMedia(url,j.provider)
 if(!cloudUrl)throw Error('云端播放地址不可用，请按原任务编号刷新')
 const done={...j,cloudUrl,state:'已完成',end:j.end||now(),error:'',detail:'',uncertain:false}
 delete done.manual
 await put('job:'+j.id,done)
 delete j.manual
 Object.assign(j,done)
}
// Upgrade only confirmed Siray outputs. Leave local files and other providers untouched.
for(const j of jobs){
 if(j.end&&j.task&&j.manual&&adapter(routeOf(j)).online&&validMedia(j.manual,j.provider)&&
    ['云端已完成 · 待导入','下载失败'].includes(j.state)&&!await get('out:'+j.id))await finishOnline(j,j.manual)
}
async function refreshMovie(j){
 const r=routeOf(j),token=keys[r.provider]
 if(!token)throw Error('请先设置原供应商密钥')
 const data=await adapter(r).query(r,token,j.task)
 const url=validMedia(data.resultUrls?.[0],r.provider)
 if(data.state!=='completed'||!url)throw Error('原任务暂无可用成片，请检查平台记录。')
 if(find(j.id)===j)await update(j,{cloudUrl:url})
 return url
}
const converting=new Set()
async function saveLocal(j,file,mix){
 if(!j.cloudUrl||!j.task||converting.has(j.id))return
 converting.add(j.id)
 try{
  const info=await inspect(file)
  const hw=happy(routeOf(j))
  if(j.seconds&&Math.abs(info.d-(hw?j.seconds:Math.round(j.seconds)))>1.1)throw Error('视频时长不匹配，请选择这条任务下载的成片。')
  const duration=j.seconds||info.d
  let result=file,note='已保存到本机 · 云端音轨'
  if(j.audioMode==='mute'){
   const processed=await processVideo('mute',[file],info.d)
   result=processed.file;note=processed.note
   await inspect(result)
  }else if(mix){
   const source=await get('src:'+j.id)
   if(!source?.clip)throw Error('本机没有原始素材，无法合成。')
   const processed=await processVideo(j.continuedFrom?'join':hw?'original':'mix',[source.clip,file],duration,hw?(j.sourceSeconds||duration):j.inputSeconds||duration)
   result=processed.file;note=processed.note||'已在本机合成原声'
   await inspect(result)
  }
  const bytes=await packFile(result)
  if(find(j.id)!==j)return
  const done={...j,localCopy:true,seconds:duration,audioNote:note}
  if(hw){
   done.actualOutput=info.d
   if(j.unit&&!j.billable)done.estimate=(j.inputSeconds+info.d)*j.unit
   delete done.localPending
  }
  await transaction(s=>{s.put(bytes,'out:'+j.id);s.put(done,'job:'+j.id)},true)
  delete j.localPending;Object.assign(j,done)
  if(urls.has(j.id))URL.revokeObjectURL(urls.get(j.id))
  urls.set(j.id,URL.createObjectURL(result))
  if(cacheId===j.id)cacheId=''
  await sync()
 }finally{converting.delete(j.id)}
}

async function manualFile(id,file){
 const j=find(id);if(!j?.manual||!j.task||!j.end||j.state==='生成失败')throw Error('任务状态已改变')
 await inspect(file);await put('raw:'+id,file)
 await retryJob(j,j.slot,false)
}
async function settle(j){
 const r=routeOf(j);if(!adapter(r).records)return
 for(const ms of [0,20000,60000,180000]){
  if(ms)await sleep(ms)
  if(!j.task||!keys[r.provider]||j.cost!=null||!find(j.id))return
  try{
   const rec=await cloud('records/'+encodeURIComponent(j.task),null,keys[r.provider],r)
   if(rec.settled&&rec.credits!=null&&find(j.id)){await update(j,{cost:+rec.credits});sync();return}
  }catch{}
 }
}
async function fetchMedia(url,service){
 const u=new URL(url)
 if(u.protocol!=='https:'||!service.accepts(u.hostname))throw Error('成片来源需要手动确认')
 const r=await fetch(u,{credentials:'omit',referrerPolicy:'no-referrer'})
 if(!r.ok)throw Error('下载失败')
 return r.blob()
}
async function executeJob(j){
 const r=routeOf(j),service=adapter(r),token=keys[r.provider],files=await get('src:'+j.id)
 let raw=await get('raw:'+j.id)
 if(!j.task){
  if(!files)throw Error('本机缺少原始素材。')
  const more=!!j.continuedFrom
  let clip=files.clip
  if(more||j.trial||j.inputSeconds<j.sourceSeconds-.0005){
   await stage(j,'截取视频',more?'提取成片末 2 秒':'截取前 '+j.inputSeconds+' 秒')
   clip=(await processVideo(more?'tail':'trim',[clip],j.inputSeconds)).file
  }
  await stage(j,'上传素材')
  const images=[]
  for(const image of files.images)images.push(await service.media(image,'照片 '+(images.length+1)+'/'+files.images.length,j,token))
  const url=files.link||(clip?await service.media(clip,more?'成片末 2 秒':'参考视频',j,token):null)
  const audio=more||j.inputSeconds<j.seconds
  const payload={model:r.model,prompt:files.prompt,resolution:j.quality,duration:Math.round(j.seconds),ratio:files.ratio,audio,prompt_extend:false,reference_video_urls:[url]}
  if(!more)payload.reference_image_urls=images
  if(happy(r)){
   payload.audio=j.audioMode==='ai'
   payload.reference_video_urls=url?[url]:[]
   payload.audios=[]
   for(const file of files.extra||[])payload.reference_video_urls.push(await service.media(file,'参考视频',j,token))
   for(const file of files.audios||[])payload.audios.push(await service.media(file,'参考音频',j,token))
  }else if(audio&&!more)payload.prompt+='\nContinue the original audio naturally after '+j.inputSeconds+' seconds, matching ambience, rhythm and voice. No new dialogue.'
  if(keys[r.provider]!==token)throw Error('密钥已更改，任务未提交')
  await stage(j,'提交生成')
  const result=await service.submit(r,token,payload)
  if(typeof result.taskId!=='string'||!validTask(result.taskId,r))throw Error('未取得任务编号')
  await update(j,{task:result.taskId,cloudStart:now(),state:'云端生成'})
 }
 if(!raw){
  await stage(j,'云端生成')
  let failures=0
  for(;;){
   let data
   try{data=await service.query(r,token,j.task);failures=0}
   catch(e){if(++failures>=4)throw e;j.detail='查询重试 '+failures+'/3';await sleep(8000);continue}
   if(data.state==='failed'){
    const reason=String(data.failMsg||data.failCode||'平台生成失败').slice(0,180)
    await update(j,{state:/审核|违规|moderation|sensitive|policy/i.test(reason)?'审核拒绝':'生成失败',error:reason,end:now()});return
   }
   if(data.state!=='completed'){j.detail=data.state==='queued'?'排队中':'生成中';await sleep(10000);continue}
   if(data.costTime)j.cloud=+data.costTime/1000
   const url=data.resultUrls?.[0]
   if(r.provider==='gengen'&&data.usage){
    const q=String(data.usage.resolution).toUpperCase(),price=spec(r).prices[q]
    if(price){
     j.quality=q
     if(Number.isFinite(data.usage.billableSeconds))j.estimate=price*data.usage.billableSeconds
     if(!j.seconds)j.seconds=+data.usage.outputDurationSeconds||0
    }
   }
   if(happy(r)){
    if(Number.isFinite(data.cost)&&data.cost>=0)j.cost=data.cost
    if(j.unit&&Number.isFinite(data.usage?.billable_seconds)&&data.usage.billable_seconds>0){
     j.billable=data.usage.billable_seconds;j.estimate=j.billable*j.unit
    }
    const local=j.audioMode&&j.audioMode!=='ai'
    if(local)j.localPending='本机音轨尚未处理完成。若自动处理未完成，请导入云端成片。'
    await finishOnline(j,url)
    if(local){
     try{
      const media=await fetchMedia(j.cloudUrl,service)
      if(!j.localCopy&&find(j.id)===j)await saveLocal(j,media,j.audioMode==='original')
     }
     catch{if(find(j.id)===j&&!j.localCopy)await update(j,{localPending:'尚未处理音轨。请打开云端视频存到文件，再导入成片。无需重新付费。'})}
    }
    return
   }
   if(service.online)return await finishOnline(j,url)
   await stage(j,'下载成片')
   try{raw=await fetchMedia(url,service);await inspect(raw)}
   catch{
    if(typeof url==='string'&&/^https:\/\//.test(url))j.manual=url
    throw Error('请打开云端成片，通过分享菜单存储到「文件」，再回到这里导入。原声合成在本机完成，无需重新生成。')
   }
   await put('raw:'+j.id,raw);break
  }
 }
 await stage(j,'合成原声')
 delete j.manual
 if(!j.seconds)j.seconds=(await inspect(raw)).d
 let result=raw
 if(files?.clip){
  const processed=await processVideo(j.continuedFrom?'join':'mix',[files.clip,raw],j.seconds,j.inputSeconds||j.seconds)
  result=processed.file;j.audioNote=processed.note
 }else j.audioNote='导入云端成片 · 未回填本地原声'
 await inspect(result)
 const done={...j,state:'已完成',end:now(),detail:'',error:''}
 const bytes=await packFile(result)
 await transaction(s=>{s.put(bytes,'out:'+j.id);s.delete('raw:'+j.id);s.put(done,'job:'+j.id)},true)
 Object.assign(j,done)
}
const live=new Set()
async function launch(j){
 if(live.has(j.id))return
 live.add(j.id)
 try{await executeJob(j)}
 catch(e){
  const uncertain=j.state==='提交生成'&&!j.task&&!e.rejected
  const state=uncertain?'提交结果未知':/审核拒绝/.test(e.message)?'审核拒绝':({'上传素材':'上传失败','提交生成':'提交失败','下载成片':j.manual?'云端已完成 · 待导入':'下载失败','合成原声':'合成失败','云端生成':'查询中断'}[j.state]||'准备失败')
  await update(j,{state,end:now(),uncertain,error:String(e.message)+(uncertain?' · 请先核对平台记录，避免重复付费。':'')})
 }finally{live.delete(j.id);if(j.task)settle(j);sync()}
}
async function resume(){
 for(const j of jobs){
  if(j.end){if(j.task&&j.cost==null&&j.end>now()-86400)settle(j);continue}
  if(j.task&&keys[routeOf(j).provider])launch(j)
  else await update(j,{end:now(),uncertain:j.state==='提交生成',state:'服务中断',error:'页面关闭前任务中断，请核对平台记录后恢复。'})
 }
 sync()
 fetch('https://open.er-api.com/v6/latest/USD',{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.json()).then(r=>{
  if(r.rates?.CNY>0){fx={rate:r.rates.CNY,date:new Date(r.time_last_update_unix*1000).toLocaleDateString()};return put('fx',fx)}
 }).catch(()=>{})
}
async function api(route,body){
 if(route==='balance'){if(!key)throw Error('请设置密钥');return adapter(current()).balance()}
 if(route==='history'){
  const done=jobs.filter(j=>j.state==='已完成').sort((a,b)=>b.end-a.end)
  if(firstId&&done[0]?.id!==firstId&&done.some(j=>j.id===firstId))page=1
  const n=Math.min(page,Math.ceil(done.length/10)||1)
  const visible=done.slice((n-1)*10,n*10)
  for(const [id,url] of urls)if(id!==playing&&!visible.some(j=>j.id===id)){URL.revokeObjectURL(url);urls.delete(id)}
  for(const j of visible)if((!j.cloudUrl||j.localCopy)&&!urls.has(j.id)){const f=await get('out:'+j.id);if(f)urls.set(j.id,URL.createObjectURL(f))}
  return {jobs,now:now(),...fx}
 }
 if(route==='file')return get('out:'+body)
 if(route==='delete'){
  const j=find(body);if(!j?.end)throw Error('任务未结束')
  await transaction(s=>{for(const pre of ['job:','src:','raw:','out:'])s.delete(pre+body)},true)
  jobs.splice(jobs.indexOf(j),1);return
 }
 if(!key)throw Error('请先设置 API 密钥')
 const obj=JSON.parse(body),parent=find(obj.id)
 if(!parent)throw Error('本机没有找到该任务')
 requireCurrent(parent)
 if(route==='retry')return retryJob(parent,obj.slot,obj.confirmed)
 if(route==='promote'){
  const source=await get('src:'+obj.id)
  if(!source||jobs.some(x=>x.parent===obj.id))throw Error('已提交或原始素材不存在')
  return createJob({...routeOf(parent),slot:obj.slot,parent:obj.id,name:parent.name,quality:parent.quality,seconds:parent.fullSeconds,inputSeconds:parent.fullInput,sourceSeconds:parent.sourceSeconds},source)
 }
 if(route==='continue'){
  if(happy(routeOf(parent)))throw Error('此模型不支持续拍')
  const clip=await get('out:'+obj.id),prompt=obj.prompt.trim()||defaults.more
  if(!prompt)throw Error('请输入续拍提示词。')
  if(!clip||jobs.some(x=>!x.end&&x.continuedFrom===obj.id))throw Error('成片不可用或正在续拍')
  return createJob({...routeOf(parent),slot:obj.slot,continuedFrom:obj.id,quality:parent.quality||'480P',seconds:obj.duration,inputSeconds:2,totalSeconds:+((parent.totalSeconds||parent.seconds)+obj.duration).toFixed(3),name:'续拍 · '+parent.name.replace(/^续拍 · /,'')},{clip,prompt,ratio:'adaptive',images:[]})
 }
 throw Error('未知操作')
}

// Siray routes have different media contracts. Never forward Wan 3 controls.
function happyBody(r,p){
 const body={model:r.model,prompt:p.prompt,size:p.resolution.toLowerCase(),audio_enable:p.audio}
 const videos=p.reference_video_urls,images=p.reference_image_urls||[]
 if(images.length>7||videos.length>10||p.audios.length>10)throw Error('参考素材数量超限')
 if(images.length)body.images=images
 if(p.audios.length)body.audios=p.audios
 if(editing(r)){
  if(videos.length!==1)throw Error('编辑需要一条原视频')
  return {...body,video:videos[0],duration:-1,aspect_ratio:'adaptive'}
 }
 if(videos.length)body.videos=videos
 return {...body,duration:p.duration,aspect_ratio:p.ratio}
}
const priceChecks=new Map()
async function refreshPrices(){
 const r=current(),m=spec(r)
 if(!keys.siray||r.provider!=='siray'||Date.now()<(priceChecks.get(r.model)||0))return
 priceChecks.set(r.model,Date.now()+300000)
 try{
  const data=await cloud('models/pricing/'+r.model,null,keys.siray,r)
  const prices={}
  // Use a ten-second row to avoid rounding a two-second price twice.
  for(const row of data.catalog.pricing_options){
   const args=Object.fromEntries(row.parameters.map(a=>[a.key,a.value]))
   const match=/^([0-9.]+)\s*\+\s*\$([0-9.]+) each input video second$/.exec(row.cost)
   if(!match||args.duration!=='10 seconds'||row.parameters.length!==2)continue
   const n=+(+match[1]/10).toFixed(6)
   if(n>0&&Math.abs(n-Number(match[2]))<.00051)prices[args.size.toUpperCase()]=n
  }
  if(qualities.every(q=>prices[q])){
   m.live=prices;m.until=Math.min(Date.now()+300000,Date.parse(m.expires)>Date.now()?Date.parse(m.expires):Infinity)
   if(sameRoute(current(),r))describeModel()
  }
 }catch{} // Local schedule remains available offline.
}
const instructions={
 '人物替换':'将视频1中的主要人物替换为图1中的人物。严格参考图1人物的面部特征、五官比例、脸型、发型及身份特征，保持人物身份一致性。人物与环境自然融合，保持真实皮肤质感，避免面部闪烁、身份漂移、五官变形、肢体异常及不自然的边缘。除指定人物之外，其他内容尽可能保持不变。',
 '服装替换':'将视频1中主要人物的服装替换为图1中的服装。准确还原服装的颜色、材质、款式和纹理。保持人物原有面部特征、身份、发型、身体比例。服装随人物动作自然运动，符合真实布料物理规律。',
 '背景替换':'将视频1中的背景替换为图1中的场景。保持原始人物的身份与外貌，根据新环境自然调整人物光照和地面阴影，确保人物与背景真实融合。',
 '商品替换':'将视频1中的指定商品替换为图1中的商品。尽可能准确保持参考商品的外观、包装、颜色、比例、品牌标识及文字特征。保持手部接触关系、商品运动轨迹、光影及透视关系。其他场景和人物内容保持不变。',
 '物体移除':'移除视频1中指定的物体。根据周围环境自然补全被遮挡的背景，保持背景纹理、光照、阴影及透视关系一致。保持其他物体不变。',
 '自由编辑':'','全能参考':''
}
const keeps=[
 ['原始动作','身体动作、姿态、运动轨迹及动作节奏'],
 ['人物表情','表情变化和视线方向'],
 ['原始服装','原始服装'],['背景场景','场景与背景'],
 ['镜头运镜','构图、镜头运动、景深与时间节奏'],
 ['光照及阴影','光照及阴影'],['其他人物','其他人物']
]
const personalized=await get('happyDefaults')||{}
function happyPanel($,slot,msg){
 const kind=$('kind'),words=$('instruction'),sound=$('sound'),duration=$('duration')
 const images=[],drafts=new Map()
 let videos=[],seconds=[],busy=0,revision=0,mode='',type='',auto=''
 for(const name of Object.keys(instructions).slice(0,6))kind.add(new Option(name,name))
 for(let i=2;i<=15;i++)duration.add(new Option('输出 '+i+' 秒',i))
 duration.value='5'
 const checks=keeps.map(([label])=>{
  const box=node($('keep'),'label',''),check=node(box,'input','')
  check.type='checkbox';box.append('保留'+label);check.onchange=append
  return check
 })
 function append(){
  const list=checks.flatMap((c,i)=>!c.parentElement.hidden&&c.checked?[keeps[i][1]]:[])
  return $('appendix').textContent=mode==='edit'&&list.length?'保持原视频的'+list.join('、')+'不变。':''
 }
 function template(){
  let value=personalized[type]??instructions[type]
  if(!images.length)value=value.replaceAll('图1中的服装','所描述的新服装').replaceAll('图1中的场景','所描述的新场景').replaceAll('图1中的人物','目标人物').replaceAll('图1人物','目标人物')
  return value.replace(/图(\d+)/g,(s,n)=>+n>images.length?'参考素材':s)
 }
 function restore(){words.value=auto=template()}
 function change(){
  if(type)drafts.set(type,{text:words.value,auto,checks:checks.map(c=>c.checked)})
  type=mode==='edit'?kind.value:'全能参考'
  const draft=drafts.get(type)
  restore()
  if(draft&&draft.text!==draft.auto)words.value=draft.text
  checks.forEach((c,i)=>{
   c.parentElement.hidden=type==='服装替换'&&i===2||type==='背景替换'&&[3,5].includes(i)
   c.checked=!c.parentElement.hidden&&(draft?.checks[i]??(type!=='自由编辑'&&type!=='全能参考'))
  })
  $('need').textContent=required()?'需目标参考图':type==='全能参考'?'至少一种参考素材':'可仅用文字描述修改内容'
  append();msg('')
 }
 function required(){return ['人物替换','商品替换'].includes(type)}
 kind.onchange=change
 $('restoreHW').onclick=restore
 $('saveHW').onclick=async()=>{
  const next={...personalized,[type]:words.value}
  try{await put('happyDefaults',next);Object.assign(personalized,next);auto=words.value;msg(type+'默认指令已保存在本机。')}
  catch(e){msg(e.message)}
 }
 function paint(){
  $('refList').replaceChildren()
  images.forEach(({url},i)=>{
   const b=node($('refList'),'button','');b.className='thumb'
   node(b,'img','').src=url;node(b,'span','图'+(i+1)+' ×')
   b.onclick=()=>{URL.revokeObjectURL(url);images.splice(i,1);paint()}
  })
  if(words.value===auto)restore()
 }
 $('refs').onchange=async e=>{
  const files=[...e.target.files];e.target.value=''
  if($('refs').dataset.loading||files.length+images.length>7)return msg('请等待素材处理完成，最多 7 张图片。')
  $('refs').dataset.loading='1';busy++;msg('')
  try{
   for(let f of files){
    if(f.size>1e7||!f.size)throw Error('请选择 10 MB 内的图片')
    if(/hei[cf]/i.test(f.type+f.name))f=await jpeg(f)
    if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>1e7)throw Error('请使用 JPG、PNG 或 WebP 图片')
    const im=new Image();im.src=URL.createObjectURL(f)
    try{await im.decode()}catch{URL.revokeObjectURL(im.src);throw Error('图片无法解码')}
    images.push({url:im.src,file:f});paint()
   }
  }catch(e){msg(e.message)}finally{busy--;delete $('refs').dataset.loading}
 }
 function clearVideo(){
  revision++;videos=[];seconds=[]
  const v=$('sample')
  if(v.src)URL.revokeObjectURL(v.src)
  v.removeAttribute('src');v.hidden=true;$('sourceInfo').textContent=''
 }
 $('clearAssets').onclick=()=>{clearVideo();$('original').value=$('tracks').value=$('sourceLink').value='';update()}
 $('original').onchange=async e=>{
  const files=[...e.target.files];if(videos.length)$('sourceLink').value='';clearVideo()
  const token=revision
  busy++;msg('')
  try{
   if(files.length>(mode==='edit'?1:10))throw Error('视频数量超限')
   const lengths=[]
   for(const f of files){
    if(!['video/mp4','video/quicktime'].includes(f.type)||!f.size||f.size>1e8)throw Error('仅支持 100 MB 以内的 MP4 或 MOV')
    lengths.push((await inspect(f)).d)
   }
   if(token!==revision||!files.length)return
   videos=files;seconds=lengths
   $('sourceInfo').textContent=lengths.map((d,i)=>'视频'+(i+1)+' · '+d.toFixed(2)+' 秒').join(' / ')
   $('sample').src=URL.createObjectURL(videos[0]);$('sample').hidden=false
  }catch(e){if(token===revision){$('original').value='';msg(e.message)}}
  finally{busy--;update()}
 }
 function values(){
  const input=seconds.reduce((a,b)=>a+b,0)
  return [input,mode==='edit'?input:+duration.value]
 }
 function update(){
  if(!mode||slot!==selected)return
  const [i,o]=values(),q=$('quality').value,cost=estimate(i,o,q)
  $('time').textContent=mode==='edit'?'时长与画幅自动适配':'输入 '+ +i.toFixed(3)+' 秒'
  const sample=!!rates(spec(current())).default
  $('price').textContent=o?(sample?'默认价示例 ':'预计 ')+'$'+ +cost.toFixed(4)+' · '+money(cost):'预计 ¥ —'
  $('note').textContent=(mode==='edit'?'按输出与原片等长估算。':'按全部视频输入与输出合计估算。')+(sample?'当前分辨率未单独报价，实际费用可能更高。':'')+'实扣以平台账单为准。'
  $('hwHint').textContent=sound.value==='ai'?'使用平台生成的音轨。':'本机尝试自动处理。若浏览器限制下载，请从历史记录导入云端成片。'
 }
 duration.onchange=sound.onchange=update
 function show(){
  const next=happy()||'',edit=next==='edit'
  if(next===mode){update();return}
  mode=next
  $('hw').hidden=!mode
  for(const id of ['legacy','timing','trial','trialHint'])$(id).hidden=!!mode
  $('ratio').hidden=edit
  $('go').textContent=edit?'开始编辑 ↑':mode?'全能参考生成 ↑':'正式生成 ↑'
  if(!mode){$('sample').pause();return}
  if(!edit)$('sourceLink').value=''
  if(edit&&videos.length>1){clearVideo();$('original').value=''}
  $('original').multiple=!edit
  $('kind').hidden=$('preserve').hidden=$('linkBlock').hidden=!edit
  duration.hidden=edit
  $('mode').textContent=edit?'AI 视频编辑':'全能参考'
  $('sourceLabel').textContent=edit?'原始视频 · 必选':'参考视频 · 最多 10 条'
  $('promptLabel').textContent=edit?'编辑指令':'生成指令'
  sound.value=edit?'original':'ai'
  change();update()
 }
 function submit(task,lookup){
  const r=current(),edit=editing(r),quality=$('quality').value
  const [inputSeconds,output]=values(),clip=videos[0]
  if(busy)throw Error('请等待素材读取完成')
  if(task){
   const f=new FormData()
   f.set('slot',slot);f.set('task',task)
   if(!lookup){if(!clip)throw Error('请添加原片');f.set('clip',clip);f.set('seconds',seconds[0])}
   return enqueue(f)
  }
  if(edit&&videos.length!==1)throw Error('请选择一条原始视频')
  if(required()&&!images.length)throw Error('请添加目标参考图')
  const audios=[...$('tracks').files]
  if(!clip&&!images.length&&!audios.length)throw Error('请添加参考素材')
  if(!clip&&sound.value==='original')throw Error('保留原声需要第一条参考视频')
  if(audios.length&&sound.value!=='ai')throw Error('使用参考音频时请选择 AI 生成音频')
  if(audios.length>10||audios.some(a=>!/^audio\/(mpeg|x-wav|wav|mp4|x-m4a)$/.test(a.type)||!a.size||a.size>1e7))throw Error('最多 10 段音频，单段 MP3、WAV 或 M4A 不超过 10 MB')
  if([...videos,...audios,...images.map(x=>x.file)].reduce((a,f)=>a+f.size,0)>1e8)throw Error('本机素材合计请控制在 100 MB 内')
  const text=words.value.trim()
  if(!text)throw Error('请填写具体指令')
  if([...text.matchAll(/图(\d+)/g)].some(m=>+m[1]>images.length))throw Error('指令中引用的图片不存在，请核对编号')
  if((['服装替换','背景替换'].includes(type)&&!images.length||type==='物体移除')&&text===instructions[type].replace('图1中的服装','所描述的新服装').replace('图1中的场景','所描述的新场景'))throw Error('请在指令中补充要移除的物体或替换后的具体内容')
  const link=edit?$('sourceLink').value.trim():''
  if(link&&!validMedia(link))throw Error('请填写有效的 HTTPS 直链')
  if(link&&!confirm('本次将使用填写的 HTTPS 链接作为编辑对象。本机原片仅用于计时、合成与对比。确认内容一致并付费编辑？'))throw Error('已取消提交。')
  const prompt=[text,append()].filter(Boolean).join('\n')
  const fields={...r,slot,name:type+' · '+(clip?.name||'参考素材'),quality,seconds:output,inputSeconds,sourceSeconds:seconds[0]||0,audioMode:sound.value,editType:type}
  return createJob(fields,{clip,extra:videos.slice(1),link,images:images.map(x=>x.file),audios,prompt,ratio:edit?'adaptive':$('ratio').value})
 }
 return {show,submit}
}
function compareJob(j){
 const box=$('compare'),[a,b]=box.querySelectorAll('video'),pair=box.querySelector('.pair')
 const seek=$('seek'),toggle=$('togglePlay'),status=$('compareStatus'),file=$('compareFile')
 document.querySelectorAll('video').forEach(v=>v.pause())
 let frame,view=0,loadId=0,active=false,src='',out=''
 function pause(){
  active=false;cancelAnimationFrame(frame);a.pause();b.pause();toggle.textContent='同步播放'
 }
 function step(){
  if(!active)return
  if(a.ended||b.ended)return pause()
  if(Math.abs(a.currentTime-b.currentTime)>.08&&!a.seeking)a.currentTime=Math.min(a.duration,b.currentTime)
  seek.value=b.currentTime
  $('position').textContent=b.currentTime.toFixed(1)+' / '+Number(seek.max).toFixed(1)+' 秒'
  frame=requestAnimationFrame(step)
 }
 function ready(){
  const max=Math.min(a.duration,b.duration)
  seek.disabled=toggle.disabled=!(max>0&&Number.isFinite(max))
  if(!toggle.disabled){seek.max=max;seek.step='0.001';status.textContent='仅成片发声 · 同步到较短视频结尾'}
 }
 function original(f){
  pause();loadId++
  if(src)URL.revokeObjectURL(src)
  if(!f){status.textContent='无原片缓存，请重选原片。';return}
  a.src=src=URL.createObjectURL(f);b.currentTime=seek.value=0;toggle.disabled=seek.disabled=true
 }
 a.muted=true;b.muted=false
 a.onloadedmetadata=b.onloadedmetadata=ready
 a.onended=b.onended=pause
 a.onerror=b.onerror=()=>{pause();status.textContent='无法播放，请重选原片或在历史中刷新链接、导入成片。'}
 toggle.onclick=async()=>{
  if(active)return pause()
  if(b.currentTime>=Number(seek.max)-.03)b.currentTime=0
  a.currentTime=b.currentTime;active=true;toggle.textContent='同步暂停'
  try{await Promise.all([a.play(),b.play()]);step()}catch{pause();status.textContent='无法同步播放，请检查网络，或先导入本机成片。'}
 }
 seek.oninput=()=>{a.currentTime=b.currentTime=+seek.value;$('position').textContent=(+seek.value).toFixed(2)+' 秒'}
 $('toggleView').onclick=()=>{
  view=(view+1)%3
  a.parentElement.hidden=view===2;b.parentElement.hidden=view===1
  pair.classList.toggle('solo',!!view)
  $('toggleView').textContent=['只看原片','只看成片','并排对比'][view]
 }
 $('full').onclick=async()=>{
  if(document.fullscreenElement)return document.exitFullscreen()
  try{await box.requestFullscreen()}catch{box.classList.toggle('wide')}
 }
 $('pickSource').onclick=()=>file.click()
 file.onchange=()=>{if(file.files[0])original(file.files[0]);file.value=''}
 $('closeCompare').onclick=()=>box.close()
 box.onclose=()=>{
  pause();loadId++;box.classList.remove('wide');pair.classList.remove('solo')
  for(const v of [a,b]){v.onerror=v.onloadedmetadata=v.onended=null;v.parentElement.hidden=false;v.removeAttribute('src');v.load()}
  for(const url of [src,out])if(url)URL.revokeObjectURL(url)
  file.onchange=null
 }
 seek.value=0;toggle.disabled=seek.disabled=true;status.textContent='正在读取本机缓存…'
 $('toggleView').textContent='只看原片';$('position').textContent=''
 box.showModal()
 if(remoteOnly(j))b.src=j.cloudUrl
 else get('out:'+j.id).then(f=>{if(box.open&&box.onclose===closeHandler&&f)b.src=out=URL.createObjectURL(f)})
 const closeHandler=box.onclose
 get('src:'+j.id).then(s=>{if(!loadId)original(s?.clip)}).catch(()=>{if(!loadId)original()})
}


const mobile=false

const $=id=>document.getElementById(id), msg=s=>$('status').textContent=s
let out
$('settings').onclick=()=>$('dlg').showModal()
$('settings').hidden=mobile
$('pairing').hidden=mobile

function displayKey(ready){
 $('settings').textContent=ready?'✓ 密钥已保存':'⚙ API 密钥'
 $('remove').hidden=!ready
}
$('cancel').onclick=()=>$('dlg').close()
$('dlg').onclose=()=>{$('secret').value='';$('warning').textContent=''}
async function changeKey(remove){
 if(remove&&!confirm('删除本机密钥？此操作不会注销平台密钥。'))return
 let value=remove?'':$('secret').value.trim()
 if(!remove&&!value){$('warning').textContent='请填写密钥，或点击取消。';return}
 try{
 await saveKey(value)
 displayKey(!remove);balance=null;refreshBalance();$('dlg').close();msg(remove?'本机密钥已删除。':'密钥已保存到当前浏览器。')
 }catch(e){$('warning').textContent=e.message}
}
$('ok').onclick=()=>changeKey(false)
$('remove').onclick=()=>changeKey(true)
displayKey(!!key)
window.addEventListener('modelchange',()=>{refreshPrices();document.querySelector('header h1').textContent=editing()?'映像 · AI 视频编辑':happy()?'映像 · 全能参考':'映像 · 人物替换'})
let rate=6.707307,balance,historyData=[],last='',syncing=false,playing=''
const money=n=>'¥'+(Math.round(Number((n*rate*100).toFixed(8)))/100).toFixed(2)
let balanceVersion=0
const balanceText=()=> current().provider==='gengen'?'优先钱包 '+balance.toFixed(2)+' 积分 ↻':'可用余额 $'+balance.toFixed(2)+' · '+money(balance)+' ↻'
async function refreshBalance(){
 refreshPrices()
 const ticket=++balanceVersion
 const target=current().provider
 const button=$('bal')
 button.title=catalog[target].name+' · 刷新余额'
 button.onclick=refreshBalance
 try{
  const ready=!!key
  if(ticket!==balanceVersion)return
  displayKey(ready)
  if(!ready){
   balance=null
   button.textContent=mobile?'请在 Mac 设置密钥':'设置密钥查看余额'
   if(!mobile)button.onclick=()=>$('dlg').showModal()
   return
  }
  const result=await api('balance')
  if(ticket!==balanceVersion)return
  if(!Number.isFinite(result.balance))throw Error('无余额数据')
  balance=result.balance
  button.textContent=balanceText()
 }catch(e){
  if(ticket!==balanceVersion)return
  balance=null;button.textContent='余额未获取 ↻';button.title=e.message
 }
}
function activateProvider(r){
 providerBox.value=r.provider
 loadModels()
 if(r.model)modelBox.value=r.model
 describeModel()
 balance=null;$('bal').textContent='余额查询中…'
 key=keys[current().provider]||'';displayKey(!!key)
 refreshBalance()
}
providerBox.onchange=()=>{activateProvider({provider:providerBox.value});rememberModel()}
function forecast(seconds,quality,r=current()){
 const duration=Math.round(seconds)
 if(!duration)return null
 const groups=new Map()
 for(const j of historyData){
  const n=Math.round(j.seconds)
  if(!sameRoute(routeOf(j),r)||j.state!=='已完成'||!(j.cloud>0)||!n||j.quality!==quality)continue
  if(!groups.has(n))groups.set(n,[])
  if(groups.get(n).length<10)groups.get(n).push(j.cloud)
 }
 const median=a=>{let v=[...a].sort((a,b)=>a-b);return (v[Math.floor(v.length/2)]+v[Math.floor((v.length-1)/2)])/2}
 const points=[...groups].map(([d,g])=>({d,t:median(g),n:g.length})).sort((a,b)=>a.d-b.d)
 if(!points.length)return null
 const hit=points.find(p=>p.d===duration)
 if(hit)return {time:Math.round(hit.t),count:hit.n,kind:'同秒数实测'}
 const hi=points.findIndex(p=>p.d>duration)
 if(hi>0){
  const a=points[hi-1],b=points[hi]
  return {time:Math.round(a.t+(b.t-a.t)*(duration-a.d)/(b.d-a.d)),count:a.n+b.n,kind:'相邻时长插值'}
 }
 if(points.length===1)return null
 const slopes=[]
 for(let i=0;i<points.length;i++)for(let b of points.slice(i+1))slopes.push((b.t-points[i].t)/(b.d-points[i].d))
 const anchor=hi===0?points[0]:points[points.length-1]
 const slope=Math.max(0,Math.min(median(slopes),anchor.t/anchor.d))
 return {time:Math.round(anchor.t+(duration-anchor.d)*slope),count:points.reduce((a,p)=>a+p.n,0),kind:'区间外推，仅供参考'}
}
function cloudEta(j,now){
 const e=forecast(j.seconds,j.quality,routeOf(j))
 const id='cloud-start-'+j.id
 if(!localStorage.getItem(id))localStorage.setItem(id,now)
 const start=j.cloudStart||Number(localStorage.getItem(id))
 const used=Math.max(0,now-start)
 const timing=(j.cloudStart?'云端已用 ':'本页已观察 ')+fmt(used)
 if(!e)return timing+' · 样本不足'
 const left=Math.round(e.time-used)
 return timing+' · '+(left>0?'预计还需 '+fmt(left):'已超预估，等待平台结果')+' · '+e.count+' 条'+e.kind
}
const fmt=t=>Math.floor(t/60)+'分'+String(Math.floor(t%60)).padStart(2,'0')+'秒'
const node=(p,tag,text)=>{let x=document.createElement(tag);x.textContent=text;p.append(x);return x}
$('exitPreview').onclick=()=>$('done').close()
$('done').onclick=e=>{if(e.target===$('done')){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}}
$('done').onclose=()=>{
 playing='';let v=$('result');v.pause();v.removeAttribute('src');v.load();$('share').onclick=null
}
const ios=mobile||/iPad|iPhone/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
$('iosHint').hidden=!ios
let cacheId='',pendingFile
function prepare(j){
 if(j.id!==cacheId){
 cacheId=j.id
 pendingFile=api('file',j.id).then(blob=>new File([blob],'video-'+j.id+'.mp4',{type:'video/mp4'})).catch(()=>{if(cacheId===j.id)cacheId='';return null})
 }
 return pendingFile
}
const sheet=$('photoDialog')
$('photoClose').onclick=()=>sheet.close()
sheet.onclose=()=>{$('retryShare').onclick=null}
function guide(text,retry){
 $('photoText').textContent=text
 $('retryShare').hidden=!retry
 $('retryShare').onclick=retry||null
 if(!sheet.open)sheet.showModal()
}
async function photos(j,button){
 if(button.dataset.loading)return
 $('fileInstead').href=urlOf(j.id)
 const fallback='当前浏览器无法直接分享此视频。可先存到“文件”，再打开视频，点分享 → 存储视频。'
 if(!navigator.share||!navigator.canShare)return guide(fallback)
 let original=button.textContent;button.dataset.loading='1';button.textContent='准备中…'
 try{
 const file=await prepare(j)
 if(!file)return guide('读取视频失败，请检查本机存储后重试。')
 if(!navigator.canShare({files:[file]}))return guide(fallback)
 async function openShare(retry){
 try{await navigator.share({files:[file]});if(sheet.open)sheet.close()}
 catch(e){
 if(e.name==='AbortError'){if(sheet.open)sheet.close();return}
 if(!retry&&e.name==='NotAllowedError')guide('视频已准备好。请打开系统分享菜单，选择“存储视频”。',()=>openShare(true))
 else guide(fallback)
 }
 }
 await openShare(false)
 }catch{guide(fallback)}finally{button.textContent=original;delete button.dataset.loading}
}
const galleryFlag='frame-studio:photos-shortcut-v1'
const galleryHelp=$('galleryHelp')
$('galleryClose').onclick=()=>galleryHelp.close()
$('runPhotos').onclick=()=>{
 try{localStorage.setItem(galleryFlag,'1')}catch{}
 galleryHelp.close()
}
async function downloadGengen(j){
 if(converting.has(j.id))return
 converting.add(j.id)
 try{
  msg('正在获取 GENGEN 成片…')
  const {blob}=await transferMedia(j.cloudUrl)
  const file=new File([blob],'GENGEN-'+j.id+'.mp4',{type:'video/mp4'})
  const url=URL.createObjectURL(file)
  setTimeout(()=>URL.revokeObjectURL(url),300000)
  $('fileInstead').href=url
  const share=navigator.canShare?.({files:[file]})
  guide(share?'视频已准备好，点分享后选择「存储视频」。':'视频已准备好，请存到「文件」。',share?()=>navigator.share({files:[file]}).then(()=>sheet.close()).catch(()=>{}):null)
 }catch(e){alert(e.message)}finally{converting.delete(j.id)}
}
function saveCloudPhoto(j,setup=false){
 if(j.provider==='gengen')return downloadGengen(j)
 const url=validMedia(j.cloudUrl,j.provider)
 if(!url)return alert('请先刷新云端链接。')
 const target='shortcuts://run-shortcut?name=Frame%20Photos&input=text&text='+encodeURIComponent(url)
 let used=false
 try{used=localStorage.getItem(galleryFlag)==='1'}catch{}
 if(used&&!setup){location.href=target;return}
 $('runPhotos').href=target
 galleryHelp.showModal()
}
function cloudActions(card,j,v){
 const c=node(card,'details','')
 c.className='cloudMore'
 const summary=node(c,'summary','更多操作')
 const tools=node(c,'div','');tools.className='cloudTools'
 if(j.localCopy){
  const original=node(tools,'button','保存云端版本到照片')
  original.className='gallery'
  original.onclick=()=>saveCloudPhoto(j)
 }
 const link=node(tools,'a','打开云端视频')
 link.href=j.cloudUrl;link.target='_blank';link.rel='noopener noreferrer'
 const refresh=node(tools,'button','刷新链接')
 const info=node(c,'small','云端链接可能过期，请及时保存。')
 const setup=node(c,'button','快捷指令设置')
 if(j.provider==='gengen')setup.remove()
 setup.className='flat'
 setup.onclick=()=>saveCloudPhoto(j,true)
 if(!j.localCopy){
  v.onerror=()=>{summary.textContent='更多操作 · 播放异常，请刷新链接';info.textContent='云端视频暂时无法播放，请刷新链接或打开云端成片。'}
 }
 refresh.onclick=async()=>{
  refresh.disabled=true
  try{
   const url=await refreshMovie(j)
   link.href=url
   summary.textContent='更多操作'
   if(!j.localCopy){v.src=url;v.load()}
   info.textContent='已重新查询原任务，不会重复生成。'
  }catch(e){info.textContent=e.message}finally{refresh.disabled=false}
 }
 function addImport(label,mix){
  const button=node(tools,'button',label)
  const input=node(c,'input','');input.type='file';input.accept='video/*';input.hidden=true
  button.onclick=()=>input.click()
  input.onchange=async()=>{
   const file=input.files[0];input.value=''
   if(!file||converting.has(j.id))return
   if(j.localCopy&&!confirm('替换这条记录的本机版本？云端成片不受影响。'))return
   info.textContent=mix?'正在本机处理，请保持页面打开…':'正在存入本机…'
   try{await saveLocal(j,file,mix)}catch(e){info.textContent=e.message}
  }
 }
 if(happy(routeOf(j))){
  const mix=j.audioMode==='original'
  if(j.localPending)c.open=true
  addImport(mix?'导入成片并合成原声':j.audioMode==='mute'?'导入成片并静音':'导入到本机',mix)
  if(j.cached&&!mix&&!j.audioMode)addImport('本地合成原声',true)
  info.textContent=j.localPending||'可从「打开云端视频」保存成片后导入。'
  return
 }
 if(!j.localCopy&&!j.continuedFrom)addImport('导入到本机',false)
 if(j.cached)addImport(j.continuedFrom?'导入并拼接续拍': '本地合成原声',true)
 node(c,'small',j.continuedFrom?'云端为新增片段。选择下载的片段，在本机与原成片拼接。':'本地合成时请选择已下载的云端成片，原声取自本机缓存。')
}

const remoteOnly=j=>!!j.cloudUrl&&!j.localCopy
const videoSource=j=>remoteOnly(j)?j.cloudUrl:urlOf(j.id)
async function play(j){
 playing=j.id
 document.querySelectorAll('article video').forEach(v=>v.pause())
 $('previewName').textContent=j.name
 const online=remoteOnly(j)
 $('save').href=videoSource(j)
 $('save').target=online?'_blank':'_self'
 $('save').rel='noreferrer'
 $('save').textContent=online?'打开云端成片':'下载 MP4 ↓'
 if(online)$('save').removeAttribute('download')
 else $('save').download='人物替换.mp4'
 $('save').hidden=ios&&!online
 $('share').hidden=!online&&!ios&&!navigator.canShare
 $('share').textContent=online?(j.provider==='gengen'?'下载 / 分享':'保存到照片'):ios?'保存到照片':'分享 / 存储视频'
 $('share').onclick=()=>online?saveCloudPhoto(j):photos(j,$('share'))
 $('previewCompare').hidden=!editing(routeOf(j))
 $('previewCompare').onclick=()=>{$('done').close();compareJob(j)}
 $('result').src=videoSource(j)
 $('done').showModal()
 $('result').play().catch(()=>{})
 if(!online&&ios&&navigator.canShare)prepare(j)
}
let page=1,stamp='',selected=0,latest,firstId='',panels=[]
function select(i){
 if(panels[selected])panels[selected].routing=current()
 selected=i
 const group=$('providerGroup')
 panels[i].root.querySelector('footer').prepend(group)
 group.hidden=false
 activateProvider(panels[i].routing||preferredRoute)
 panels.forEach((p,k)=>{p.root.hidden=i!==k;p.btn.setAttribute('aria-selected',i===k)})
}
function render(x){
 latest=x;rate=x.rate
 if(balance!=null)$('bal').textContent=balanceText()
 panels.forEach((p,k)=>p.draw(x.jobs.find(j=>j.slot===k&&!j.end),x))
 let done=x.jobs.filter(j=>j.end).sort((a,b)=>b.end-a.end)
 let pending=done.filter(j=>j.state!=='已完成')
 done=done.filter(j=>j.state==='已完成')
 const imports=pending.filter(j=>j.manual).map(j=>j.id).join(',')
 if(imports&&$('pendingBox').dataset.imports!==imports)$('pendingBox').open=true
 $('pendingBox').dataset.imports=imports
 $('pendingBox').hidden=!pending.length
 $('pendingTitle').textContent='待处理 '+pending.length+' 条 · 可直接恢复或重试 '+pending.filter(j=>j.state!=='审核拒绝'&&(j.cached||j.task&&j.state!=='生成失败')).length+' 条'
 $('sum').textContent=feeSummary(done)
 $('fx').textContent=x.date+' · 1 美元 ≈ '+rate.toFixed(4)+' 元 · 平台按美元结算'
 $('basis').textContent='云端耗时优先参考同分辨率、同秒数的成功记录，没有同秒数记录时参考相邻时长。上传、下载和原声处理另计。'
 
 firstId=done[0]?.id
 let max=Math.max(1,Math.ceil(done.length/10));page=Math.min(max,Math.max(1,page))
 $('prev').disabled=page===1;$('next').disabled=page===max;$('num').textContent=page+' / '+max
 let shown=done.slice((page-1)*10,page*10),sig=JSON.stringify([page,shown,rate,x.jobs.filter(v=>v.parent).map(v=>[v.parent,v.state])])
 let ps=JSON.stringify([pending,rate])
 if($('pendingList').dataset.key!==ps){
 $('pendingList').dataset.key=ps
 $('pendingList').replaceChildren()
 cards($('pendingList'),pending)
 }
 if(stamp===sig)return;stamp=sig
 let list=$('list');list.replaceChildren()
 if(!done.length)node(list,'p','任务结束后会自动出现在这里。')
 cards(list,shown)
}
for(let n=2;n<=28;n++)$('moreTime').add(new Option(n+' 秒',String(n)))
function showContinue(j){
 $('joinHint').textContent=adapter(routeOf(j)).online?'云端先播放新增片段，下载后选择「导入并拼接续拍」。':'只上传本条成片的最后 2 秒作为参考。续拍完成后自动拼接并另存，原成片保留。'
 const box=$('continueDlg'),duration=$('moreTime'),words=$('moreWords'),submit=$('moreSubmit')
 const q=j.quality||Object.keys(spec(routeOf(j)).prices)[0],seconds=j.totalSeconds||j.seconds
 $('moreName').textContent=j.name+' · '+q+' · '+seconds+' 秒'
 $('moreReset').onclick=()=>{words.value=words.defaultValue}
 $('cancelMore').onclick=()=>box.close()
 duration.value='5'
 words.value=words.defaultValue
 duration.onchange=()=>{
  const d=+duration.value,cost=estimate(2,d,q,routeOf(j))
  $('moreCost').textContent='合成后 '+ +(seconds+d).toFixed(3)+' 秒 · 预计 '+money(cost)+'（参考 2 秒 + 新增 '+d+' 秒）'
 }
 duration.onchange()
 submit.disabled=false
 submit.onclick=async()=>{
  submit.disabled=true
  try{
   await api('continue',JSON.stringify({id:j.id,slot:selected,duration:+duration.value,prompt:words.value}))
   box.close();await sync();$('progressArea').scrollIntoView({block:'center'})
  }catch(e){alert(e.message)}finally{submit.disabled=false}
 }
 box.showModal()
}

// Keep the original quote separate from a provider-confirmed debit.
function feeInfo(j){
 if(Number.isFinite(j.cost))return ['实扣',j.cost]
 if(j.uncertain)return ['待核对','未知']
 if(j.state==='上传失败')return ['费用','未提交']
 if(routeOf(j).provider==='apimodels')return ['费用',j.task?'待核账':'—']
 if(j.state!=='已完成'&&!j.raw)return ['费用','—']
 if(Number.isFinite(j.estimate)&&j.estimate>0)return ['预估费用',j.estimate]
 const r=routeOf(j)
 if(j.inputSeconds>0&&j.seconds>0&&spec(r)?.prices?.[j.quality]){
  const value=estimate(j.inputSeconds,j.seconds,j.quality,r)
  if(Number.isFinite(value)&&value>0)return ['预估费用',value]
 }
 return ['费用','暂无数据']
}
function feeSummary(done){
 const parts=[done.length+' 条']
 const fees=done.map(feeInfo)
 for(const [kind,title] of [['实扣','已结算'],['预估费用','预估']]){
  const group=fees.filter(([label])=>label===kind)
  if(group.length)parts.push(title+' '+money(group.reduce((sum,[,value])=>sum+value,0)))
 }
 const waiting=fees.filter(([,value])=>value==='待核账').length
 const missing=fees.filter(([,value])=>typeof value!=='number').length-waiting
 if(waiting)parts.push('待核账 '+waiting+' 条')
 if(missing)parts.push('暂无费用 '+missing+' 条')
 return parts.join(' · ')
}
function cards(list,shown){
 for(let j of shown){
 let c=node(list,'article',''),ok=j.state==='已完成'||j.raw
 if(ok){
 let v=node(c,'video','');v.controls=true;v.playsInline=true;v.preload='metadata';v.src=videoSource(j)+'#t=0.01'
 }
 if(j.trial||j.parent)node(c,'div',j.trial?'测试片 · 前 2 秒':'正式成片').className='typeTag'
 if(remoteOnly(j))node(c,'small',j.continuedFrom?'云端播放 · 续拍片段':'云端播放 · 云端音轨').className='typeTag'
 if(j.audioNote)node(c,'small',j.audioNote)
 if(j.continuedFrom)node(c,'small','末 2 秒参考 · 新增 '+j.seconds+' 秒')
 else if(j.inputSeconds)node(c,'small','输入 '+ +j.inputSeconds.toFixed(3)+' 秒 → '+(editing(routeOf(j))&&!j.actualOutput?'自动适配':'输出 '+ +(j.actualOutput||j.seconds).toFixed(3)+' 秒'))
 const [feeLabel,feeValue]=feeInfo(j)
 let title=node(c,'strong',j.name);title.title=j.name;node(c,'small',routeName(routeOf(j))+(feeLabel!=='预估费用'&&j.cost==null&&j.estimate!=null?' · 预估 '+money(j.estimate):''))
 node(c,'small',new Date(j.created*1000).toLocaleString()+' · '+j.state)
 if(ok&&j.estimate&&j.end>j.start&&j.cloud&&j.end-j.start>=j.cloud)node(c,'small','总耗时 '+fmt(Math.round(j.end-j.start))+' · 其中云端 '+fmt(Math.round(j.cloud)))
 let m=node(c,'div','');m.className='metrics'
 for(let [name,value] of [['时长',j.seconds?+(j.raw||remoteOnly(j)?j.seconds:(j.totalSeconds||j.seconds)).toFixed(3)+' 秒':'—'],[j.cloud?'生成耗时':'处理耗时',j.cloud?fmt(Math.round(j.cloud)):j.start?fmt(j.end-j.start):'—'],[feeLabel,typeof feeValue==='number'?money(feeValue):feeValue]]){
 let cell=node(m,'div','');node(cell,'small',name);node(cell,'div',value)
 }
 let r=node(c,'div','');r.className='actions'
 let view=node(r,'button','预览'),save=node(r,'a','下载'),del=node(r,'button','删除')
 view.disabled=!ok;del.className='danger'
 if(ok){
 view.onclick=()=>{c.querySelector('video').pause();play(j)}
 if(remoteOnly(j)){
  const gallery=document.createElement('button')
  gallery.className='gallery'
  gallery.textContent=j.provider==='gengen'?'下载 / 分享':'存到照片'
  gallery.onclick=()=>saveCloudPhoto(j)
  save.replaceWith(gallery)
 }else{
 if(ios){
 save.textContent='存到照片';save.style.color='#66e6d8'
 save.onpointerdown=()=>{if(navigator.canShare)prepare(j)}
 save.onclick=e=>{e.preventDefault();photos(j,save)}
 }
 save.href=urlOf(j.id);save.download=j.name.replace(/\.[^.]+$/,'')+'-成片.mp4'
 }
 }else {save.remove();view.remove()}
 if(ok&&editing(routeOf(j)))node(c,'button','前后对比').onclick=()=>compareJob(j)
 if(j.headline&&j.cost==null)node(c,'small','费用按默认秒价示例估算，分档价待核。')
 if(j.cloudUrl)cloudActions(c,j,c.querySelector('video'))
 del.onclick=async()=>{
 if(converting.has(j.id))return alert('请等待本机处理完成')
 if(!confirm('删除「'+j.name+'」？将永久删除此设备上的记录、视频和该任务的原始素材，不影响云端。'))return
 try{await api('delete',j.id);if(cacheId===j.id){cacheId='';pendingFile=null;}if(localStorage.lastTask===j.task)localStorage.removeItem('lastTask');if(playing===j.id){$('done').close()}await sync()}catch(e){alert(e.message)}
 }
 if(!happy(routeOf(j))&&!j.trial&&j.state==='已完成'&&!remoteOnly(j)){
  const more=node(c,'button','延长生成')
  more.className='promote'
  more.onclick=()=>{c.querySelector('video').pause();showContinue(j)}
 }
 if(j.trial&&j.state==='已完成'){
  const child=historyData.find(x=>x.parent===j.id)
  const btn=node(c,'button',child?'正式版 · '+child.state:j.cached?'正式生成 · '+(j.fullInput||j.fullSeconds)+' → '+Number(j.fullSeconds.toFixed(2))+' 秒 · 预计 '+money(j.fullEstimate):'完整素材已清理')
  btn.className='promote';btn.disabled=!!child||!j.cached
  btn.onclick=async()=>{
    btn.disabled=true
    try{
     let res=await api('promote',JSON.stringify({id:j.id,slot:selected}))
     btn.textContent='正式版已提交';await sync();$('progressArea').scrollIntoView({block:'center'})
    }catch(e){btn.disabled=false;alert(e.message)}
  }
 }
 if(j.manual){
 const saveCloud=node(c,'a','打开云端成片');saveCloud.href=j.manual;saveCloud.target='_blank';saveCloud.rel='noreferrer'
 const attach=node(c,'button','导入已下载的成片');const pick=node(c,'input','');pick.type='file';pick.accept='video/*';pick.hidden=true
 attach.onclick=()=>pick.click();pick.onchange=async()=>{try{if(pick.files[0])await manualFile(j.id,pick.files[0])}catch(e){alert(e.message)}}
 }
 if(j.error)node(c,'small',j.error)
 if(!ok||j.raw){
  const reissue=j.state==='生成失败',known=j.task&&!reissue
  if(j.state!=='审核拒绝'&&(known||j.cached)){
   let retry=node(c,'button',known?(j.manual?'重新获取下载链接':'恢复原任务'):j.uncertain?'核对后重试':reissue?'重新生成':'重试上传')
   retry.className='retry'
   retry.onclick=async()=>{
    const confirmed=!!(reissue||j.uncertain)
    if(confirmed&&!confirm('请确认平台没有仍在执行或已成功的任务。继续会重新提交付费生成，可能重复扣费。'))return
    retry.disabled=true
    try{await api('retry',JSON.stringify({id:j.id,slot:selected,confirmed}));await sync();$('progressArea').scrollIntoView({block:'center'})}
    catch(e){alert(e.message);retry.disabled=false}
   }
  }
  if(j.cached)node(c,'small','本机已保留原始素材和参数。');else if(!j.task)node(c,'small','无素材缓存，需重新选择文件。')
 }
 if(j.task){let details=node(c,'details','');node(details,'summary',(j.quality||'视频')+' · 任务编号');node(details,'small',j.task)
 if(feeLabel==='预估费用')node(details,'small','预估 $'+Number(feeValue.toFixed(6))+' · 平台未返回单笔实扣，以供应商账单为准。')
 if(j.state!=='已完成'&&!j.trial&&!j.continuedFrom)node(details,'button','恢复到当前页签').onclick=()=>{activateProvider(routeOf(j));panels[selected].recover(j.task)}}
 }
}
$('prev').onclick=()=>{page--;sync()}
$('next').onclick=()=>{page++;sync()}
$('refresh').onclick=()=>sync()
async function sync(){
 if(syncing)return;syncing=true
 try{
 let x=await api('history'),k=JSON.stringify(x.jobs.map(j=>[j.id,j.state,j.cost]))
 if(k!==last){if(last)refreshBalance();last=k}
 historyData=x.jobs;render(x)
 }catch(e){$('basis').textContent=e.message}finally{syncing=false}
}

function setup(slot){
 const root=document.createElement('div'),btn=node(document.getElementById('tabs'),'button','')
 btn.setAttribute('role','tab');btn.onclick=()=>select(slot)
 node(btn,'strong','任务 0'+(slot+1));let meter=node(document.getElementById('meters'),'div','');meter.className='meter'
 let head=node(meter,'div','');head.className='row';node(head,'strong','任务 0'+(slot+1))
 let label=node(head,'b','空闲'),bar=node(meter,'progress',''),fileName=node(meter,'small',''),eta=node(meter,'small','等待提交');eta.className='eta';bar.max=100;bar.value=0
 btn.id='tab'+slot;root.id='panel'+slot;root.setAttribute('role','tabpanel');root.setAttribute('aria-labelledby',btn.id);btn.setAttribute('aria-controls',root.id)
 root.append(document.getElementById('editor').content.cloneNode(true))
 document.getElementById('panels').append(root)
 const $=id=>document.getElementById('s'+slot+id)
 for(let el of root.querySelectorAll('[id]'))el.id='s'+slot+el.id
 for(let el of root.querySelectorAll('label[for]'))el.htmlFor='s'+slot+el.htmlFor
 const w=$('words'),msg=x=>$('feedback').textContent=x
 const hw=happyPanel($,slot,msg)
 w.defaultValue=w.value=defaults.tasks[slot]
 let d=0,video,running=false,sending=false
w.oninput=()=>$('count').textContent=w.value.length+' / 8000';w.oninput()
$('reset').onclick=()=>{w.value=w.defaultValue;w.oninput()}
$('expand').onclick=e=>{w.style.height=w.style.height?'':'62vh';e.target.textContent=w.style.height?'收起':'⤢ 展开'}
function timeOptions(id,max,value){
 const box=$(id)
 box.replaceChildren()
 if(!d){box.add(new Option('跟随原片',''));return}
 const original=Math.min(15,+d.toFixed(3))
 const values=Array.from({length:Math.floor(max)-1},(_,n)=>n+2)
 if(original<=max&&!values.includes(original))values.push(original)
 values.sort((a,b)=>a-b)
 for(const n of values)box.add(new Option(n+' 秒',String(n)))
 box.value=String(values.includes(value)?value:values[values.length-1])
}
function resetTime(){
 const value=Math.min(15,+d.toFixed(3))
 timeOptions('ins',value,value)
 timeOptions('outs',30-Math.ceil(value),value)
 update()
}
function invalidTime(){
 let i=+$('ins').value,o=+$('outs').value
 return !(i>=2&&i<=Math.min(15,d+.0005)&&o>=2&&o<=28&&i+Math.round(o)<=30.001)
}
$('restoreTime').onclick=resetTime
$('ins').onchange=()=>{
 timeOptions('outs',30-Math.ceil(+$('ins').value),+$('outs').value)
 update()
}
$('outs').onchange=update
function update(){
 if(slot!==selected)return
 syncQuality($('quality'));hw.show();if(happy())return
 const i=+$('ins').value,o=+$('outs').value,bad=!d||invalidTime()
 $('time').textContent=d?'原片 '+Number(d.toFixed(3))+' 秒':'跟随原片'
 $('price').textContent=bad?'预计 ¥ —':'正式预计 '+money(estimate(i,o,$('quality').value))
 $('tip').style.color=d&&bad?'#ffa58e':''
 $('tip').textContent=!d?'选择原片后可调整时长。':bad?'请检查时长，输入与整秒输出合计最多 30 秒。':(i<d-.0005?'本机仅将前 '+i+' 秒上传云端。':'上传完整原片。')+'输出最长 '+(30-Math.ceil(i))+' 秒。测试固定取前 2 秒，转正式时沿用上方设置。'
 const prediction=bad?null:forecast(o,$('quality').value)
 $('note').textContent=bad?'选择原片并设置有效时长后显示费用。':(prediction?'预计云端耗时 '+fmt(prediction.time)+' · ':'')+'计费约 '+billed(i)+' 秒输入 + '+Math.round(o)+' 秒输出。'+(adapter(current()).online?'完成后直接播放云端音轨，可下载后在本机合成原声。':o>i?'智能延续原声 · 前 '+i+' 秒保留原声，后 '+ +(o-i).toFixed(3)+' 秒使用 AI 音轨。':'保留原声 · 按输出时长截取。')
}
window.addEventListener('modelchange',()=>{if(slot===selected)update()})
$('quality').onchange=update
let images=[],loading=0,seq=0
async function useDefault(){
 if(loading||images.length>=3)return
 loading=1
 try{
 const file=await get('photo')
 if(!file){paint();return}
 images.unshift({file,url:URL.createObjectURL(file),preset:true})
 paint()
 }catch{msg('默认照片暂不可用，请手动选择。')}
 finally{loading=0}
}
$('preset').onclick=useDefault
useDefault()
function paint(){
 $('thumbs').replaceChildren()
 images.forEach((f,i)=>{
 let b=node($('thumbs'),'button','');b.className='thumb';b.title='移除图 '+(i+1)
 let im=node(b,'img','');im.src=f.url;node(b,'span',f.preset?'默认 ×':'图 '+(i+1)+' ×')
 b.onclick=()=>{URL.revokeObjectURL(f.url);images.splice(i,1);paint()}
 })
 $('preset').hidden=!hasPhoto||images.some(f=>f.preset)||images.length>=3
 $('pbox').hidden=images.length>=3
 $('nimg').textContent=images.length+' / 3'
}
async function add(files){
 if(images.length+loading+files.length>3)return msg('每条任务最多选 3 张图片')
 if(loading)return msg('照片处理中，请稍候')
 msg('');loading=files.length
 for(let f of files){
 try{
 if(f.size>1e7)throw Error('每张照片不能超过 10 MB')
 if(/hei[cf]/i.test(f.type)||/\.hei[cf]$/i.test(f.name)){
 f=await jpeg(f)
 }
 if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>1e7)throw Error('照片格式或大小不符合要求')
 let im=new Image();im.src=URL.createObjectURL(f);await im.decode()
 images.push({file:f,url:im.src});paint()
 }catch(e){msg(e.message)}finally{loading--}
 }
}
function clip(f){
 if(!f)return
 let token=++seq;d=0;video=null;resetTime();msg('')
 let box=$('vbox'),old=box.querySelector('video')
 if(old)URL.revokeObjectURL(old.src)
 box.innerHTML='<span>＋</span>原始视频'
 $('info').textContent='请选择视频';$('meta').textContent='1–3 张照片 · 1 条原片'
 if(f.size>1e8||!['video/mp4','video/quicktime'].includes(f.type))return msg('仅支持 100 MB 以内的 MP4 或 MOV')
 let v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='metadata'
 v.onerror=()=>{if(token===seq)msg('无法读取视频')}
 v.onloadedmetadata=()=>{
 if(token!==seq)return
 if(!(Number.isFinite(v.duration)&&v.duration>=2&&v.videoWidth))return msg('请选择至少 2 秒的视频')
 d=v.duration;video=f;v.currentTime=.1;$('info').textContent=f.name.slice(0,35);$('meta').textContent=v.videoWidth+' × '+v.videoHeight+' · '+(f.size/1e6).toFixed(2)+' MB';resetTime()
 }
 box.replaceChildren(v);v.src=URL.createObjectURL(f)
}
for(let [id,area] of [['photo','pbox'],['clip','vbox']]){
 let accept=fs=>id==='photo'?add([...fs]):fs.length>1?msg('只能选择一条视频'):clip(fs[0])
 $(id).onchange=e=>{accept(e.target.files);e.target.value=''}
 $(area).ondragover=e=>e.preventDefault();$(area).ondrop=e=>{e.preventDefault();accept(e.dataTransfer.files)}
}
async function run(create,lookup=false,trial=false){
 if(sending||running)return
 if(!happy()&&!lookup&&(!video||!d))return msg('请添加有效原片。')
 if(!happy()&&create&&invalidTime())return msg($('tip').textContent)
 if(!happy()&&create&&(loading||!images.length||!w.value.trim()))return msg('请添加人物照片和提示词。')
 let task=create?'':$('task').value.trim()
 if(!create&&!task)return msg('请填写任务编号。')
 let f=new FormData();if(trial)f.append('trial','1');f.append('slot',slot);f.append('task',task)
 if(!happy()&&!lookup){f.append('clip',video);f.append('seconds',d)}
 if(!happy()&&create){f.append('inputSeconds',$('ins').value);f.append('outputSeconds',$('outs').value);images.forEach(x=>f.append('photo',x.file));f.append('prompt',w.value);for(let id of ['quality','ratio'])f.append(id,$(id).value)}
 sending=true;$('trial').disabled=$('go').disabled=true;label.textContent='正在提交';eta.textContent='正在传输素材'
 try{
 if(!key)return document.getElementById('dlg').showModal()
 await (happy()?hw.submit(task,lookup):enqueue(f));running=true;msg('任务已提交，可切换页签继续添加。');await sync()
 }catch(e){msg(e.message)}finally{sending=false;$('trial').disabled=$('go').disabled=running;if(!running){label.textContent='空闲';eta.textContent='等待提交'}}
}
$('trial').onclick=()=>run(true,false,true);$('go').onclick=()=>run(true);$('check').onclick=()=>run(false);$('import').onclick=()=>run(false,true)

 function draw(j,x){
 update()
 if(running&&!j)msg(x.jobs.find(t=>t.slot===slot)?.state==='已完成'?'已完成，请到我的视频查看。':'请展开下方「待处理」查看原因。')
 running=!!j
 for(let el of root.querySelectorAll('input,button,textarea,select'))el.disabled=running||sending
 fileName.textContent=j?.name||''
 if(!j&&sending)return
 if(!j){label.textContent=sending?'正在提交':'空闲';eta.textContent=sending?'正在传输素材':'等待提交';bar.value=0;return}
 let elapsed=Math.max(0,x.now-(j.start||x.now))
 const upload=j.state==='上传素材'
 const pct=upload&&j.total?Math.floor(j.sent/j.total*100):null
 if(pct===null)bar.removeAttribute('value');else bar.value=pct
 label.textContent=j.state+(pct===null?'':' · '+pct+'%')
 fileName.textContent=catalog[routeOf(j).provider].name+' · '+(j.trial?'测试 · ':j.parent?'正式 · ':'')+(j.detail||j.name);fileName.title=j.name
 const pred=forecast(j.seconds,j.quality,routeOf(j))
 eta.textContent='累计已用 '+fmt(elapsed)+' · '+(j.state==='云端生成'?cloudEta(j,x.now):upload&&pct===100?'等待平台确认':j.cloud?'云端实际 '+fmt(j.cloud):pred?'预计云端另需 '+fmt(pred.time):'等待平台状态')
 }
 function recover(id){$('task').value=id;$('resume').open=true;$('resume').scrollIntoView()}
 panels.push({root,btn,draw,recover,resetPhoto:async()=>{
 for(const im of images.filter(i=>i.preset))URL.revokeObjectURL(im.url)
 images=images.filter(i=>!i.preset);paint()
 if(!images.length&&hasPhoto)await useDefault()
}})
}
for(let i=0;i<3;i++)setup(i)
configure();select(0);await sync();resume()
setInterval(()=>{if(!document.hidden)sync()},3000);setInterval(()=>{if(!document.hidden)refreshBalance()},60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden){sync();refreshBalance()}})

})().catch(e=>{document.getElementById('status').textContent='初始化失败，请检查浏览器存储权限。'+e.message})
