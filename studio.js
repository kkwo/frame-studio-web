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

function syncQuality(box,r=current()){
 const options=editing(r)?qualities:Object.keys(spec(r).prices)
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
 const [a,b]=await Promise.all([load('engine.js?v=20261222v2'),fetch('https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd/ffmpeg-core.wasm',{credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',integrity:'sha256-n1eUelvVMNjwDFs/LLKjSS+qfl2CMxU0LWqGVtCmt7c='})])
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
  const siraySubmit=catalog[r.provider].adapter==='siray'&&(route===endpoint||route==='images/generations/async')&&body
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
async function createJob(fields,source,batch=null){
 const r=routeOf(fields)
 if(!keys[r.provider])throw Error('请先设置原供应商 API 密钥')
 const j={id:uid(),task:'',created:now(),state:'等待中',start:null,end:null,waiting:true,cached:!!source,...fields}
 if(!j.task&&happy(r)){j.unit=unitPrice(r,j.quality);j.headline=!!rates(spec(r)).default}
 if(!j.task)j.estimate=estimate(j.inputSeconds,j.seconds,j.quality,r)
 const packed=source&&await packSource(source)
 await atomic((w,rows,s)=>{
  reserveCard(w,rows,j,batch)
  if(j.task&&rows.some(x=>x.task===j.task&&sameRoute(routeOf(x),r)))throw Error('已有该任务，请查看历史。')
  s.put(j,'job:'+j.id);if(packed)s.put(packed,'src:'+j.id)
 })
 jobs.unshift(j)
 drain()
 return j
}
async function enqueue(f,r){
 const slot=+f.get('slot'),task=f.get('task'),clip=f.get('clip'),trial=!!f.get('trial')
 const d=+f.get('seconds'),inp=+f.get('inputSeconds'),out=+f.get('outputSeconds'),quality=f.get('quality')||'480P'
 if(task){
  if(!validTask(task,r))throw Error('编号格式错误')
  const old=jobs.find(x=>x.task===task&&sameRoute(routeOf(x),r))
  if(old){
   if(!old.end||old.state==='已完成')throw Error('任务已存在，请在进度或历史中查看。')
   if(old.state==='生成失败')throw Error('请从视频列表确认是否重新付费。')
   if(clip&&!old.cached){await put('src:'+old.id,{clip});old.cached=true}
   return retryJob(old,slot,false)
  }
  return createJob({...r,slot,task,name:'历史任务',seconds:d,quality:r.provider==='gengen'?quality:'',inputSeconds:d},clip?{clip}:null)
 }
 const files={clip,images:f.getAll('photo'),prompt:f.get('prompt'),ratio:f.get('ratio')}
 if(happy(r)){
  const editType=f.get('editType')
  Object.assign(files,{extra:f.getAll('extra'),link:f.get('link'),audios:f.getAll('audio')})
  return createJob({...r,slot,name:editType+' · '+(clip?.name||'参考素材'),quality,seconds:out,inputSeconds:inp,sourceSeconds:d,audioMode:f.get('audioMode'),editType},files,f.get('batchRevision'))
 }
 if(!clip||!files.images.length||inp<2||inp>15||inp>d+.001||out<2||inp+Math.round(out)>30.001)throw Error('请检查输入、输出时长及素材')
 return createJob({...r,slot,name:clip.name,trial,seconds:trial?2:out,inputSeconds:trial?2:inp,sourceSeconds:d,quality,
   fullInput:inp,fullSeconds:out,fullEstimate:estimate(inp,out,quality,r)},files,f.get('batchRevision'))
}
async function retryJob(j,slot,confirmed){
 if(!j?.end||['已完成','已取消'].includes(j.state))throw Error('请检查任务状态。')
 if((!j.task||!await get('raw:'+j.id))&&!keys[routeOf(j).provider])throw Error('请设置原供应商密钥')
 if((j.uncertain||j.state==='生成失败')&&!confirmed)throw Error('请核对平台记录后再试')
 const next={...j,slot,state:'等待中',waiting:true,end:null,start:null,error:'',uncertain:false}
 if(j.state==='生成失败'){next.task='';delete next.cost;delete next.cloudStart}
 await atomic((w,rows,s)=>{
  const stored=rows.find(x=>x.id===j.id)
  if(!stored||stored.end!==j.end||stored.state!==j.state)throw Error('任务状态已变化，请刷新。')
  if(!next.task){
   next.created=now()
   for(const k of ['cloudStart','cloud','sent','total','billable','cost'])next[k]=null
  }
  next.detail=''
  s.put(next,'job:'+j.id)
 })
 Object.assign(j,next);drain();return j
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
 if(find(j.id)===j){
  await transaction(s=>{
   const q=s.get('job:'+j.id)
   q.onsuccess=()=>{if(q.result?.task===j.task)s.put({...q.result,cloudUrl:url},'job:'+j.id)}
  },true)
  j.cloudUrl=url
 }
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
 await retryJob(j,destination(j),false)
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
    if(!local)movieCache.enqueue(j)
    if(local){
     try{
      const media=await fetchMedia(j.cloudUrl,service)
      if(!j.localCopy&&find(j.id)===j)await saveLocal(j,media,j.audioMode==='original')
     }
     catch{if(find(j.id)===j&&!j.localCopy)await update(j,{localPending:'尚未处理音轨。请打开云端视频存到文件，再导入成片。无需重新付费。'})}
    }
    return
   }
   if(service.online){await finishOnline(j,url);movieCache.enqueue(j);return}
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
// A task lock prevents a second tab from
// resuming an active upload. Only a platform ID can resume a submitted job.
const live=new Set(),checking=new Set()
async function claim(id,recover){
 const j=await atomic((w,rows,s)=>{
  const row=rows.find(x=>x.id===id)
  if(!row||row.end||!keys[routeOf(row).provider])return
  if(row.waiting){
   row.waiting=false;row.start=now()
  }else{
   if(!recover)return
   if(!row.task){
    row.end=now();row.uncertain=row.state==='提交生成';row.state='服务中断'
    row.error='页面关闭前任务中断，请核对平台记录后恢复。'
    s.put(row,'job:'+id);return
   }
  }
  s.put(row,'job:'+id)
  return row
 })
 if(!j)return
 const task=find(id)||j
 Object.assign(task,j)
 await launch(task)
}
function drain(recover=false){
 const candidates=jobs.filter(j=>!j.end&&(j.waiting||recover)).sort((a,b)=>a.created-b.created)
 for(const j of candidates){
  if(live.has(j.id)||checking.has(j.id))continue
  checking.add(j.id)
  const work=navigator.locks?navigator.locks.request('frame-job-'+j.id,{ifAvailable:true},lock=>lock&&claim(j.id,recover)):
   claim(j.id,false)
  work.catch(e=>msg('启动任务失败 · '+e.message)).finally(()=>checking.delete(j.id))
 }
}
async function readJobs(){
 const rows=await transaction(s=>s.getAll(jobRange))
 const list=rows.sort((a,b)=>b.created-a.created).map(row=>{
  const old=find(row.id)
  if(!old)return row
  if(!live.has(row.id)&&!converting.has(row.id))Object.assign(old,row)
  return old
 })
 jobs.splice(0,jobs.length,...list)
}
async function launch(j){
 if(live.has(j.id))return
 live.add(j.id)
 try{await executeJob(j)}
 catch(e){
  const uncertain=j.state==='提交生成'&&!j.task&&!e.rejected
  const state=uncertain?'提交结果未知':/审核拒绝/.test(e.message)?'审核拒绝':({'上传素材':'上传失败','提交生成':'提交失败','下载成片':j.manual?'云端已完成 · 待导入':'下载失败','合成原声':'合成失败','云端生成':'查询中断'}[j.state]||'准备失败')
  await update(j,{state,end:now(),uncertain,error:String(e.message)+(uncertain?' · 请先核对平台记录，避免重复付费。':'')})
 }finally{live.delete(j.id);if(j.task)settle(j);sync();drain()}
}
async function resume(){
 for(const j of jobs)if(j.end&&j.task&&j.cost==null&&j.end>now()-86400)settle(j)
 drain(true)
 fetch('https://open.er-api.com/v6/latest/USD',{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.json()).then(r=>{
  if(r.rates?.CNY>0){fx={rate:r.rates.CNY,date:new Date(r.time_last_update_unix*1000).toLocaleDateString()};return put('fx',fx)}
 }).catch(()=>{})
}
async function api(route,body,r=current()){
 if(route==='workspace')return editWorkspace(body&&JSON.parse(body))
 if(route==='ready')return {ready:!!keys[r.provider]}
 if(route==='balance'){if(!key)throw Error('请设置密钥');return adapter(current()).balance()}
 if(route==='history'){
  await readJobs()
  const done=visibleJobs(jobs)
  if(!videoPage&&firstId&&done[0]?.id!==firstId&&done.some(j=>j.id===firstId))page=1
  const n=Math.min(page,Math.ceil(done.length/pageSize)||1)
  const visible=done.slice((n-1)*pageSize,n*pageSize)
  for(const [id,url] of urls)if(id!==playing&&!visible.some(j=>j.id===id)){URL.revokeObjectURL(url);urls.delete(id)}
  for(const j of visible)if((j.state==='已完成'||j.raw)&&(!j.cloudUrl||j.localCopy)&&!urls.has(j.id)){const f=await get('out:'+j.id);if(f)urls.set(j.id,URL.createObjectURL(f))}
  await movieCache.show(visible)
  return {jobs,now:now(),...fx}
 }
 if(route==='file')return await get('out:'+body)||await get('vcdata:'+body)
 if(route==='delete'){
  const j=find(body);if(!j?.end)throw Error('任务未结束')
  await transaction(s=>{for(const pre of ['job:','src:','raw:','out:','vcmeta:','vcdata:'])s.delete(pre+body)},true)
  movieCache.release(j.id);jobs.splice(jobs.indexOf(j),1);return
 }
 const obj=JSON.parse(body),parent=find(obj.id)
 if(!parent)throw Error('本机没有找到该任务')
 if(!keys[routeOf(parent).provider])throw Error('请先设置原供应商密钥')
 if(route==='retry')return retryJob(parent,obj.slot,obj.confirmed)
 if(route==='promote'){
  const source=await get('src:'+obj.id)
  if(!source||jobs.some(x=>x.parent===obj.id))throw Error('已提交或原始素材不存在')
  return createJob({...routeOf(parent),slot:obj.slot,parent:obj.id,name:parent.name,quality:parent.quality,seconds:parent.fullSeconds,inputSeconds:parent.fullInput,sourceSeconds:parent.sourceSeconds},source)
 }
 if(route==='continue'){
  if(happy(routeOf(parent)))throw Error('此模型不支持续拍')
  const clip=await get('out:'+obj.id),prompt=obj.prompt.trim()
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
async function refreshPrices(r=current()){
 const m=spec(r)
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

// Workspace and job admission share one IndexedDB transaction across tabs.
const jobRange=IDBKeyRange.bound('job:','job:~')
function libraryDefaults(){
 const w={limit:3,revision:0,serial:3,nextSlot:109,presets:[],scenes:[1,2,3].map((id,i)=>({
  id,name:'',kind:'person',person:[100+i*3,101+i*3,102+i*3],edit:[]
 }))}
 const preset=(name,text,category='person')=>{
  if(text?.trim())w.presets.push({uid:uid(),name,text,category})
 }
 defaults.tasks?.forEach((text,i)=>preset('原任务 0'+(i+1),text))
 preset('续拍',defaults.more)
 for(const [k,v] of Object.entries(previousEdits))preset(k+' · 原预设',v,k==='人物替换'?'person':'edit')
 w.presets.push(...keepPresets)
 return w
}
const previousEdits=await get('happyDefaults')||{}
const keepPresets=[{"uid": "keep-0", "name": "保留原始动作", "category": "edit", "text": "保持原视频的身体动作、姿态、运动轨迹及动作节奏不变。"}, {"uid": "keep-1", "name": "保留人物表情", "category": "edit", "text": "保持原视频的表情变化和视线方向不变。"}, {"uid": "keep-2", "name": "保留原始服装", "category": "edit", "text": "保持原视频的原始服装不变。"}, {"uid": "keep-3", "name": "保留背景场景", "category": "edit", "text": "保持原视频的场景与背景不变。"}, {"uid": "keep-4", "name": "保留镜头运镜", "category": "edit", "text": "保持原视频的构图、镜头运动、景深与时间节奏不变。"}, {"uid": "keep-5", "name": "保留光照及阴影", "category": "edit", "text": "保持原视频的光照及阴影不变。"}, {"uid": "keep-6", "name": "保留其他人物", "category": "edit", "text": "保持原视频的其他人物不变。"}]
function atomic(fn){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('store','readwrite'),s=tx.objectStore('store')
  const data=s.get('workspace2'),rows=s.getAll(jobRange)
  let result,err
  rows.onsuccess=()=>{
   try{
    const w=data.result||libraryDefaults()
    if(!data.result)s.put(w,'workspace2')
    result=fn(w,rows.result,s)
   }catch(e){err=e;tx.abort()}
  }
  tx.oncomplete=()=>resolve(result)
  tx.onabort=()=>reject(err||Error('本机空间不足或存储失败，请检查设备空间。'))
 })
}
async function editWorkspace(op){
 if(!op){
  const w=await get('workspace2')
  if(w)return w
 }
 return atomic((w,rows,store)=>{
  if(!op)return w
  if(w.revision!==op.revision)throw Error('其他页面已修改场景，请刷新后操作。')
  const action=op.action,s=w.scenes.find(x=>x.id===op.id)
  if(s&&['add','remove','reset'].includes(action)&&['person','edit'].includes(op.view))s.kind=op.view
  const fresh=()=>[w.nextSlot++,w.nextSlot++,w.nextSlot++]
  const name=op.name?.trim()||''
  if(action==='scene')w.scenes.push({id:++w.serial,name:'',scope:op.scope,kind:op.scope==='edit'?'edit':'person',person:op.scope==='person'?fresh():[],edit:op.scope==='edit'?fresh():[]})
  else if(action==='mainPrompt'){
   const main=op.text.trim()
   if(!editTypes.slice(1).includes(name)||main.length>8000)throw Error('请检查功能名称和提示词长度')
   ;(w.mainPrompts??={})[name]=main
  }
  else if(action==='preset'){
   if(!name||!op.text.trim()||op.text.length>8000)throw Error('请输入名称和 8000 字以内的提示词。')
   const item=w.presets.find(p=>p.uid===op.uid)
   if(w.presets.some(p=>p!==item&&p.category===op.category&&p.name===name))throw Error('该分类已有同名预设')
   const values={name,text:op.text,category:op.category}
   if(item)Object.assign(item,values)
   else w.presets.push({uid:uid(),...values})
  }else if(action==='forget')w.presets=w.presets.filter(p=>p.uid!==op.uid)
  else if(action==='rename'){
   if(name&&w.scenes.some(x=>x!==s&&(!x.scope||x.scope===op.scope)&&sceneName(x,op.scope)===name))throw Error('已有同名场景')
   ;(s.names??={})[op.scope]=name
  }else if(action==='kind'){
   s.kind=op.kind
   if(!s[s.kind].length)s[s.kind]=fresh()
  }else if(action==='add'){
   s[s.kind].push(w.nextSlot++)
   const tail=new Set((op.empty||[]))
   s[s.kind].sort((a,b)=>Number(tail.has(a))-Number(tail.has(b)))
  }else if(action==='remove'){
   s[s.kind]=s[s.kind].filter(id=>id!==op.slot)
  }else if(action==='compact'){
   const ids=new Set(op.submitted)
   for(const k of ['person','edit'])s[k]=s[k].filter((id,i)=>i<3||!ids.has(id))
  }else if(action==='reset'){
   if(op.kind!==s.kind)throw Error('场景已变化或仍有执行中的任务。')
   s[s.kind]=fresh()
   if(op.clearOther)s[s.kind==='person'?'edit':'person']=[]
  }else throw Error('无效的操作')
  w.revision++;store.put(w,'workspace2')
  return w
 })
}
function reserveCard(w,rows,j,batch){
 const scene=w.scenes.find(s=>slotsOf(s).includes(j.slot))
 if(!scene)throw Error('该任务卡已更改，请刷新。')
 if(batch!==null&&(Number(batch)!==w.revision))throw Error('任务或场景已变化，请重新核对。')
 if(j.parent&&rows.some(x=>x.parent===j.parent))throw Error('已提交正式版')
 if(j.continuedFrom&&rows.some(x=>!x.end&&x.continuedFrom===j.continuedFrom))throw Error('正在续拍')
 j.sceneId=scene.id;j.sceneKind=scene.edit.includes(j.slot)?'edit':'person'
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
window.addEventListener('modelchange',()=>refreshPrices())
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
   button.textContent='设置密钥查看余额'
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
 pendingFile=api('file',j.id).then(blob=>blob?new File([blob],'video-'+j.id+'.mp4',{type:'video/mp4'}):null).catch(()=>{if(cacheId===j.id)cacheId='';return null})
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
 $('fileInstead').href=videoSource(j)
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
  const report=text=>{summary.textContent='更多操作 · '+text;info.textContent=text;link.href=j.cloudUrl}
  v.onerror=()=>{if(v.isConnected&&v.hasAttribute('src'))movieCache.repair(j,v,report)}
  v.onloadedmetadata=()=>{summary.textContent='更多操作';info.textContent=movieCache.url(j.id)?'当前播放本机缓存':'云端链接可能过期，请及时保存。'}
  if(v.error)v.onerror()
 }
 refresh.onclick=async()=>{
  refresh.disabled=true
  try{
   const url=await movieCache.renew(j,true)
   link.href=url
   summary.textContent='更多操作'
   if(!j.localCopy&&!movieCache.url(j.id)){v.src=url;v.load();movieCache.enqueue(j)}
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
const videoSource=j=>remoteOnly(j)?movieCache.url(j.id)||j.cloudUrl:urlOf(j.id)
async function play(j){
 playing=j.id
 document.querySelectorAll('article video').forEach(v=>v.pause())
 $('previewName').textContent=j.name
 const online=remoteOnly(j)&&!movieCache.url(j.id)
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
 $('result').onerror=()=>{if(playing===j.id&&remoteOnly(j))movieCache.repair(j,$('result'),text=>$('previewName').textContent=j.name+' · '+text)}
 $('result').src=videoSource(j)
 $('done').showModal()
 $('result').play().catch(()=>{})
 if(!online&&ios&&navigator.canShare)prepare(j)
}
let page=1,latest,firstId='',panels=new Map()

let pageSize=Number(localStorage.getItem('studio:pageSize'))
if(![10,20,50].includes(pageSize))pageSize=10
$('pageSize').value=String(pageSize)
$('pageSize').onchange=e=>{
 pageSize=Number(e.target.value);page=1
 try{localStorage.setItem('studio:pageSize',pageSize)}catch{}
 sync()
}
function visibleJobs(rows){
 return rows.filter(matches).sort((a,b)=>b.created-a.created)
}
// Load source blobs only near the viewport, including on 50-item pages.
const referenceObserver=new IntersectionObserver(entries=>{
 for(const {target:v,isIntersecting} of entries){
  if(!isIntersecting||!v.isConnected)continue
  referenceObserver.unobserve(v)
  get('src:'+v.dataset.job).then(source=>{
   if(!v.isConnected)return
   const file=source?.clip||source?.extra?.[0]
   if(file)v.src=URL.createObjectURL(file)+'#t=0.01'
   else v.replaceWith('暂无参考视频')
  }).catch(()=>{v.replaceWith('参考视频读取失败')})
 }
},{rootMargin:'350px'})
function removeResult(c){
 if(!c)return
 const v=c.querySelector('video[data-job]')
 if(v){
  referenceObserver.unobserve(v)
  if(v.src)URL.revokeObjectURL(v.src.split('#')[0])
 }
 c.remove()
}
function progressInfo(c,j,time){
 if(j.end)return
 const upload=j.state==='上传素材'&&j.total
 const bar=c.querySelector('.jobMeter')
 if(upload)bar.value=Math.min(100,Math.floor(100*j.sent/j.total))
 else bar.removeAttribute('value')
 const timing=j.state==='云端生成'?cloudEta(j,time):'已用 '+fmt(Math.max(0,time-(j.start||j.created)))
 c.querySelector('.jobStatus').textContent=[j.state,upload?bar.value+'%':'',j.detail,timing].filter(Boolean).join(' · ')
}
function render(x){
 latest=x;rate=x.rate
 if(balance!=null)$('bal').textContent=balanceText()
 refreshTasks(x)
 const done=visibleJobs(x.jobs)
 $('sum').textContent='共 '+done.length+' 条 · 已完成 '+feeSummary(done.filter(j=>j.state==='已完成'))
 $('fx').textContent=x.date+' · 1 美元 ≈ '+rate.toFixed(4)+' 元 · 平台按美元结算'
 $('basis').textContent='云端耗时优先参考同分辨率、同秒数的成功记录，没有同秒数记录时参考相邻时长。上传、下载和原声处理另计。'
 if(firstId&&done[0]?.id!==firstId&&done.some(j=>j.id===firstId)){
  if(videoPage&&page>1)$('newResults').hidden=false
  else page=1
 }
 firstId=done[0]?.id
 let max=Math.max(1,Math.ceil(done.length/pageSize));page=Math.min(max,Math.max(1,page))
 if(page===1)$('newResults').hidden=true; $('prev').disabled=page===1;$('next').disabled=page===max;$('num').textContent=page+' / '+max
 const shown=done.slice((page-1)*pageSize,page*pageSize)
 const list=$('list'),old=new Map([...list.children].map(c=>[c.dataset.id,c]))
 const ids=new Set(shown.map(j=>j.id))
 for(const [id,c] of old)if(!ids.has(id))removeResult(c)
 if(!shown.length)node(list,'p','提交后可在这里查看生成进度和成片。')
 shown.forEach((j,i)=>{
  const key=JSON.stringify([sceneTag(j),rate,j.end&&videoSource(j),movieCache.note(j.id),j.end?j:[j.created,j.name,j.task,j.state],j.trial&&x.jobs.find(v=>v.parent===j.id)?.state])
  let c=old.get(j.id)
  if(c?.dataset.key!==key){
   removeResult(c)
   cards(list,[j]);c=list.lastElementChild
   c.dataset.id=j.id;c.dataset.key=key
  }
  if(list.children[i]!==c)list.insertBefore(c,list.children[i])
  progressInfo(c,j,x.now)
 })
}
for(let n=2;n<=28;n++)$('moreTime').add(new Option(n+' 秒',String(n)))
function showContinue(j){
 $('joinHint').textContent=adapter(routeOf(j)).online?'云端先播放新增片段，下载后选择「导入并拼接续拍」。':'只上传本条成片的最后 2 秒作为参考。续拍完成后自动拼接并另存，原成片保留。'
 const box=$('continueDlg'),duration=$('moreTime'),words=$('moreWords'),submit=$('moreSubmit')
 const q=j.quality||Object.keys(spec(routeOf(j)).prices)[0],seconds=j.totalSeconds||j.seconds
 $('moreName').textContent=j.name+' · '+q+' · '+seconds+' 秒'
 $('moreReset').onclick=()=>{words.value=''}
 const row=$('morePresets')
 row.replaceChildren()
 for(const item of workspace.presets.filter(p=>presetCategory(p)===(j.sceneKind||'person'))){
  const button=node(row,'button',item.name)
  button.onclick=()=>{words.value=[words.value,item.text].filter(Boolean).join('\n\n')}
 }
 $('cancelMore').onclick=()=>box.close()
 duration.value='5'
 words.value=''
 duration.onchange=()=>{
  const d=+duration.value,cost=estimate(2,d,q,routeOf(j))
  $('moreCost').textContent='合成后 '+ +(seconds+d).toFixed(3)+' 秒 · 预计 '+money(cost)+'（参考 2 秒 + 新增 '+d+' 秒）'
 }
 duration.onchange()
 submit.disabled=false
 submit.onclick=async()=>{
  submit.disabled=true
  try{
   if(!words.value.trim())throw Error('请选择预设或填写续拍提示词')
   await api('continue',JSON.stringify({id:j.id,slot:destination(j),duration:+duration.value,prompt:words.value}),routeOf(j))
   box.close();await sync()
  }catch(e){alert(e.message)}finally{submit.disabled=false}
 }
 box.showModal()
}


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
 c.dataset.state=!j.end?'active':j.state==='已完成'?'done':j.state==='已取消'?'cancel':'error'
 if(!ok){
  const src=j.cached
  if(src){
   const ref=node(c,'video','');ref.controls=true;ref.playsInline=true;ref.preload='metadata';ref.dataset.job=j.id;referenceObserver.observe(ref)
   node(c,'small','参考视频')
  }else node(c,'div','暂无参考视频').className='placeholder'
 }
 node(c,'small',j.state).className='jobStatus'
 if(!j.end){const bar=node(c,'progress','');bar.className='jobMeter';bar.max=100}
 if(ok){
 let v=node(c,'video','');v.controls=true;v.playsInline=true;v.preload='metadata';v.src=videoSource(j)+'#t=0.01'
 }
 if(sceneTag(j))node(c,'button',sceneTag(j)).onclick=()=>{$('filter').value=String(j.sceneId);page=1;sync()}
 if(j.trial||j.parent)node(c,'div',j.trial?'测试片 · 前 2 秒':'正式成片').className='typeTag'
 if(remoteOnly(j))node(c,'small',movieCache.url(j.id)?'本机缓存 · 云端音轨':j.continuedFrom?'云端播放 · 续拍片段':'云端播放 · 云端音轨').className='typeTag'
 if(remoteOnly(j)&&!movieCache.url(j.id)&&movieCache.note(j.id))node(c,'small','缓存未完成 · '+movieCache.note(j.id))
 if(j.audioNote)node(c,'small',j.audioNote)
 if(j.continuedFrom)node(c,'small','末 2 秒参考 · 新增 '+j.seconds+' 秒')
 else if(j.inputSeconds)node(c,'small','输入 '+ +j.inputSeconds.toFixed(3)+' 秒 → '+(editing(routeOf(j))&&!j.actualOutput?'自动适配':'输出 '+ +(j.actualOutput||j.seconds).toFixed(3)+' 秒'))
 const [feeLabel,feeValue]=feeInfo(j)
 let title=node(c,'strong',j.name);title.title=j.name;node(c,'small',routeName(routeOf(j))+(feeLabel!=='预估费用'&&j.cost==null&&j.estimate!=null?' · 预估 '+money(j.estimate):''))
 node(c,'small','提交于 '+new Date(j.created*1000).toLocaleString())
 if(ok&&j.estimate&&j.end>j.start&&j.cloud&&j.end-j.start>=j.cloud)node(c,'small','总耗时 '+fmt(Math.round(j.end-j.start))+' · 其中云端 '+fmt(Math.round(j.cloud)))
 let m=node(c,'div','');m.className='metrics'
 for(let [name,value] of [['时长',j.seconds?+(j.raw||remoteOnly(j)?j.seconds:(j.totalSeconds||j.seconds)).toFixed(3)+' 秒':'—'],[j.cloud?'生成耗时':'处理耗时',j.cloud?fmt(Math.round(j.cloud)):j.start&&j.end?fmt(j.end-j.start):'—'],[feeLabel,typeof feeValue==='number'?money(feeValue):feeValue]]){
 let cell=node(m,'div','');node(cell,'small',name);node(cell,'div',value)
 }
 let r=node(c,'div','');r.className='actions'
 let view=node(r,'button','预览'),save=node(r,'a','下载'),del=node(r,'button','删除')
 del.hidden=!j.end;view.disabled=!ok;del.className='danger'
 if(ok){
 view.onclick=()=>{c.querySelector('video').pause();play(j)}
 if(remoteOnly(j)&&!movieCache.url(j.id)){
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
 save.href=videoSource(j);save.download=j.name.replace(/\.[^.]+$/,'')+'-成片.mp4'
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
     let res=await api('promote',JSON.stringify({id:j.id,slot:destination(j)}))
     btn.textContent='正式版已提交';await sync()
    }catch(e){btn.disabled=false;alert(e.message)}
  }
 }
 if(j.manual){
 const saveCloud=node(c,'a','打开云端成片');saveCloud.href=j.manual;saveCloud.target='_blank';saveCloud.rel='noreferrer'
 const attach=node(c,'button','导入已下载的成片');const pick=node(c,'input','');pick.type='file';pick.accept='video/*';pick.hidden=true
 attach.onclick=()=>pick.click();pick.onchange=async()=>{try{if(pick.files[0])await manualFile(j.id,pick.files[0])}catch(e){alert(e.message)}}
 }
 if(j.error)node(c,'small',j.error)
 if(j.end&&(!ok||j.raw)){
  const reissue=j.state==='生成失败',known=j.task&&!reissue
  if(j.state!=='已取消'&&j.state!=='审核拒绝'&&(known||j.cached)){
   let retry=node(c,'button',known?(j.manual?'重新获取下载链接':'恢复原任务'):j.uncertain?'核对后重试':'重新提交')
   retry.className='retry'
   retry.onclick=async()=>{
    const confirmed=!!(reissue||j.uncertain)
    if(confirmed&&!confirm('请确认平台没有仍在执行或已成功的任务。继续会重新提交付费生成，可能重复扣费。'))return
    retry.disabled=true
    try{await api('retry',JSON.stringify({id:j.id,slot:destination(j),confirmed}));await sync()}
    catch(e){alert(e.message);retry.disabled=false}
   }
  }
  if(j.cached)node(c,'small','本机已保留原始素材和参数。');else if(!j.task)node(c,'small','无素材缓存，需重新选择文件。')
 }
 if(j.task){let details=node(c,'details','');node(details,'summary',(j.quality||'视频')+' · 任务编号');node(details,'small',j.task)
 if(feeLabel==='预估费用')node(details,'small','预估 $'+Number(feeValue.toFixed(6))+' · 平台未返回单笔实扣，以供应商账单为准。')
 }
 }
}
$('prev').onclick=()=>{page--;sync()}
$('next').onclick=()=>{page++;sync()}
$('refresh').onclick=()=>sync()
async function sync(){
 if(syncing||!workspace)return;syncing=true
 try{
 let x=await api('history'),k=JSON.stringify(x.jobs.map(j=>[j.id,j.state,j.cost]))
 if(k!==last){if(last&&!videoPage)refreshBalance();last=k}
 historyData=x.jobs;render(x)
 }catch(e){$('basis').textContent=e.message}finally{syncing=false}
}


const editTypes=['人物替换','服装替换','背景替换','商品替换','物体移除','自由编辑']
function setup(slot,scene,category,ordinal){
 const root=document.createElement('div')
 root.id='panel'+slot;root.className='task'
 const head=node(root,'div','');head.className='row cardTop'
 const number=node(head,'strong','任务 '+String(ordinal+1).padStart(2,'0'))
 const label=node(head,'b','空闲'),duplicate=node(head,'button','复制任务'),remove=node(head,'button','×')
 duplicate.className='right duplicate';duplicate.title='复制设置和参考图，原视频留空';remove.title='删除任务卡片';remove.className='closeCard';remove.setAttribute('aria-label','删除任务卡片')
 const meter=node(root,'div','');meter.className='inlineProgress'
 const bar=node(meter,'progress',''),fileName=node(meter,'small',''),eta=node(meter,'small','')
 bar.max=100;meter.hidden=true
 root.append(document.getElementById('editor').content.cloneNode(true))
 const fields=Object.fromEntries([...root.querySelectorAll('[id]')].map(el=>[el.id,el]))
 const $=id=>fields[id]
 for(let el of root.querySelectorAll('[id]'))el.id='s'+slot+el.id
 for(let el of root.querySelectorAll('label[for]'))el.htmlFor='s'+slot+el.htmlFor
 const current=()=>({provider:$('supplier').value,model:$('variant').value})
 const w=$('words'),msg=x=>$('feedback').textContent=x
 let d=0,video,running=false,sending=false
w.oninput=()=>$('count').textContent=w.value.length+' / 8000';w.oninput()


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
 if(!current().model)return
 syncQuality($('quality'),current());transition()
 if(mode){
  const [i,o]=times(),cost=estimate(i,o,$('quality').value,current()),sample=!!rates(spec(current())).default
  $('time').hidden=false;$('note').hidden=false
  $('time').textContent=mode==='edit'?'原片 '+ +d.toFixed(3)+' 秒 · 自动适配':'输入 '+ +i.toFixed(3)+' 秒'
  $('price').textContent=o?(sample?'默认价示例 ':'预计 ')+'$'+ +cost.toFixed(4)+' · '+money(cost):'费用与余额 ↗'
  $('note').textContent=(sample?'分档价格未公布，暂按默认报价和原片等长估算。':'按输入和输出时长合计预估。')+'以实际账单为准。云端成片请及时保存。'
  return
 }
 const i=+$('ins').value,o=+$('outs').value,bad=!d||invalidTime()
 $('time').hidden=!d; $('tip').hidden=!d;$('note').hidden=bad
 $('time').textContent=d?'原片 '+Number(d.toFixed(3))+' 秒':'跟随原片'
 $('price').textContent=bad?'费用与余额 ↗':'正式预计 '+money(estimate(i,o,$('quality').value,current()))
 $('tip').style.color=d&&bad?'#ffa58e':''
 $('tip').textContent=!d?'选择原片后可调整时长。':bad?'请检查时长，输入与整秒输出合计最多 30 秒。':(i<d-.0005?'本机仅将前 '+i+' 秒上传云端。':'上传完整原片。')+'输出最长 '+(30-Math.ceil(i))+' 秒。测试固定取前 2 秒，转正式时沿用上方设置。'
 const prediction=bad?null:forecast(o,$('quality').value,current())
 $('note').textContent=bad?'选择原片并设置有效时长后显示费用。':(prediction?'预计云端耗时 '+fmt(prediction.time)+' · ':'')+'计费约 '+billed(i,current())+' 秒输入 + '+Math.round(o)+' 秒输出。'+(o>i?'智能延续原声 · 前 '+i+' 秒保留原声，后 '+ +(o-i).toFixed(3)+' 秒使用 AI 音轨。':'保留原声 · 按输出时长截取。')
}

$('quality').onchange=update
let images=[],loading=0,seq=0
const drafts=new Map(),kind=$('kind'),sound=$('sound')
let mode='',type='',limit=3,extras=[],personPhotos=null,groups=new Map(),reading=0,revision=0
for(const k of editTypes.slice(category==='edit'?1:0,category==='edit'?6:1))kind.add(new Option(k,k))
for(let n=2;n<=15;n++)$('duration').add(new Option('输出 '+n+' 秒',n))
$('duration').value='5'
function transition(){
 const next=happy(current())||'',edit=next==='edit',t=edit?kind.value:next?'全能参考':''
 if(t===type)return
 const was=type
 if(!restoring)stashPrompt()
 drafts.set(type,{sound:sound.value})
 const person=x=>!x||x==='人物替换'
 const group=x=>person(x)?'person':x
 if(group(type)!==group(t)){
  groups.set(group(type),images)
  images=groups.get(group(t))||[]
  personPhotos=person(t)?null:groups.get('person')
 }
 mode=next;type=t;limit=next?7:3
 const draft=drafts.get(t)
 w.value=''
 w.oninput();msg('')
 for(const id of ['timing','trial','trialHint','oldHelp'])$(id).hidden=!!mode
 for(const id of ['hw','hwAssets','sound'])$(id).hidden=!mode
 $('extraBlock').hidden=$('duration').hidden=!mode||edit
 $('ratio').hidden=edit
 $('linkBlock').hidden=kind.hidden=!edit
 kind.hidden=true;$('mode').hidden=true;$('need').hidden=true;$('hw').hidden=category==='person'
 $('mode').textContent=edit?'AI 视频编辑':'全能参考'
 $('photoName').textContent=person(t)?'人物照片':'参考图片'
 $('promptTitle').textContent=category==='edit'?'补充提示词':'生成提示词'
 $('go').textContent=edit?'开始编辑 ↑':'正式生成 ↑'
 $('need').textContent=mode?(t==='人物替换'||t==='商品替换'?'需要目标参考图':'参考图可选'):''
 sound.value=draft?.sound||(edit?'original':'ai')
 if(!video)$('meta').textContent=mode?'最多 7 张图片 · MP4 / MOV':'1–3 张人物照片 · 原片可多选'
 paint()
 if(!restoring)loadPrompt(was)
}
kind.onchange=()=>{transition();update()}
$('duration').onchange=update
$('extra').onchange=async e=>{
 const files=[...e.target.files],id=++revision
 extras=[];reading++;msg('')
 try{
  if(files.length>9)throw Error('最多再添加 9 条视频')
  const values=[]
  for(const file of files){
   if(!['video/mp4','video/quicktime'].includes(file.type)||file.size>1e8)throw Error('仅支持 100 MB 内 MP4、MOV')
   values.push({file,d:(await inspect(file)).d})
  }
  if(id===revision)extras=values
 }catch(e){if(id===revision){$('extra').value='';msg(e.message)}}
 finally{reading--;update()}
}
$('clearExtra').onclick=()=>{revision++;extras=[];$('extra').value=$('tracks').value=$('sourceLink').value='';update()}
function times(){
 return mode==='edit'?[d,d]:[d+extras.reduce((s,x)=>s+x.d,0),+$('duration').value]
}
function nativeForm(f,batch=false){
 const edit=mode==='edit',[i,o]=times(),audio=[...$('tracks').files]
 if(reading||loading)throw Error('素材读取中，请稍候')
 if(edit&&!video)throw Error('请添加原始视频')
 if(!video&&!images.length&&!audio.length&&!extras.length)throw Error('请添加参考素材')
 if(!video&&sound.value==='original')throw Error('保留原声需要添加原始视频')
 if(['人物替换','商品替换'].includes(type)&&!images.length)throw Error('请添加目标参考图')
 if(editGroup&&!mainText())throw Error('请先在提示词库设置「'+type+'」的主要提示词')
 if(!w.value.trim())throw Error('请选择预设或填写补充提示词')
 if(audio.length&&sound.value!=='ai')throw Error('请切换到 AI 生成音频或清空附加素材')
 if(audio.some(a=>!/^audio\/(mpeg|x-wav|wav|mp4|x-m4a)$/.test(a.type)||!a.size||a.size>1e7))throw Error('请使用 10 MB 内的 MP3、WAV 或 M4A')
 if(audio.length>10)throw Error('最多 10 段参考音频')
 if([...w.value.matchAll(/图(\d+)/g)].some(m=>+m[1]>images.length))throw Error('请核对图号，部分图片尚未添加')
 const link=edit?$('sourceLink').value.trim():''
 if(link&&!validMedia(link))throw Error('原片链接无效')
 if(link&&!/^https:\/\//.test(link))throw Error('原片链接须为 HTTPS')
 if(link&&!batch&&!confirm('确认将所填链接作为编辑对象、本地原片用于对比和音轨，并付费提交？'))throw Error('已取消')
 if(video)f.append('clip',video)
 if(!edit)for(const x of extras)f.append('extra',x.file)
 for(const x of images)f.append('photo',x.file)
 for(const x of audio)f.append('audio',x)
 const values={seconds:d,inputSeconds:i,outputSeconds:o,quality:$('quality').value,ratio:edit?'adaptive':$('ratio').value,editType:type,audioMode:sound.value,link,prompt:w.value.trim()}
 for(const [k,v] of Object.entries(values))f.append(k,v)
}

function useDefault(){
 if(!portrait||loading||images.length>=limit||images.some(x=>x.preset))return
 images.unshift({file:portrait,url:URL.createObjectURL(portrait),preset:true});paint()
}
$('preset').onclick=useDefault
function paint(){
 cacheMedia()
 $('thumbs').replaceChildren()
 images.forEach(photoTile)
 $('preset').hidden=!portrait||!!personPhotos||images.some(f=>f.preset)||images.length>=limit
 $('fromLibrary').hidden=$('pbox').hidden=images.length>=limit
 $('nimg').textContent=images.length+' / '+limit
 if(!restoring)compose()
}
async function add(files){
 if(images.length+loading+files.length>limit)return msg('最多选择 '+limit+' 张图片')
 if(loading)return msg('照片处理中，请稍候')
 const dest=images
 msg('');loading=files.length
 for(let f of files){
 try{
 if(f.size>1e7)throw Error('每张照片不能超过 10 MB')
 if(/hei[cf]/i.test(f.type)||/\.hei[cf]$/i.test(f.name)){
 f=await jpeg(f)
 }
 if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>1e7)throw Error('照片格式或大小不符合要求')
 let im=new Image();im.src=URL.createObjectURL(f);await im.decode()
 dest.push({file:f,url:im.src});paint()
 }catch(e){msg(e.message)}finally{loading--}
 }
}
function prepareClip(file){
 if(file.size>1e8||!['video/mp4','video/quicktime'].includes(file.type))throw Error('仅支持 100 MB 以内的 MP4 或 MOV')
 return new Promise((resolve,reject)=>{
  const v=document.createElement('video'),url=URL.createObjectURL(file)
  v.muted=true;v.playsInline=true;v.preload='metadata'
  const timer=setTimeout(()=>finish('读取视频超时'),20000)
  function finish(error){
   clearTimeout(timer);v.onerror=v.onloadedmetadata=null
   if(error){URL.revokeObjectURL(url);reject(Error(error))}
   else resolve({file,v})
  }
  v.onerror=()=>finish('无法读取视频')
  v.onloadedmetadata=()=>finish(!Number.isFinite(v.duration)||v.duration<=0||!v.videoWidth?'无法读取视频':!mode&&v.duration<2?'视频不足 2 秒':'')
  v.src=url
 })
}
const emptyVideo=$('vbox').cloneNode(true),emptyMeta=$('meta').textContent
async function clearVideo(){
 const old=$('vbox').querySelector('video')
 if(old)URL.revokeObjectURL(old.src)
 reviveTime=snapshot()
 if(+reviveTime.ins===Math.min(15,+d.toFixed(3)))reviveTime.ins=''
 if(+reviveTime.outs===Math.min(15,+d.toFixed(3)))reviveTime.outs=''
 seq++;revision++;video=null;d=0;extras=[]
 $('clip').value=$('sourceLink').value=$('extra').value=''
 $('vbox').replaceChildren(...emptyVideo.cloneNode(true).childNodes)
 $('info').textContent='点击添加或拖入素材';$('info').title='';$('meta').textContent=emptyMeta
 $('ins').replaceChildren();$('outs').replaceChildren()
 update();remember();cacheMedia();await mediaWrite
}
function installClip({file,v}){
 const box=$('vbox'),old=box.querySelector('video')
 if(old)URL.revokeObjectURL(old.src)
 $('sourceLink').value=''
 box.replaceChildren(v)
 d=v.duration;video=file;v.currentTime=.1
 $('info').textContent=file.name.slice(0,35);$('info').title=file.name
 $('meta').textContent=v.videoWidth+' × '+v.videoHeight+' · '+(file.size/1e6).toFixed(2)+' MB'
 resetTime();restoreTime();cacheMedia();remember()
 return mediaWrite
}
let clipPending=false
async function clip(file){
 if(!file)return
 const ticket=++seq
 clipPending=true;msg('')
 try{
  const prepared=await prepareClip(file)
  if(ticket!==seq||disposed){URL.revokeObjectURL(prepared.v.src);return}
  await installClip(prepared)
 }catch(e){if(ticket===seq)msg(e.message)}
 finally{if(ticket===seq)clipPending=false}
}
async function importClips(files){
 if(!files.length||running||sending||disposed)return
 if(restoring||loading||reading||clipPending)return msg('请等待当前素材读取完成。')
 if(files.length===1)return clip(files[0])
 const get=id=>document.getElementById(id)
 const dialog=get('videoBatch'),progress=get('batchProgress'),detail=get('batchDetail'),stop=get('batchStop')
 if(dialog.open)return
 const template=copyTemplate(),failures=[],warnings=[]
 let reuse=!video&&!$('sourceLink').value.trim(),count=0,created=0,stopped=false
 progress.max=files.length;progress.value=0
 stop.disabled=false
 stop.onclick=()=>{stopped=true;stop.disabled=true;detail.textContent='完成当前文件后停止'}
 dialog.oncancel=e=>{e.preventDefault();stop.click()}
 dialog.showModal()
 try{
  for(const file of files){
   if(stopped)break
   detail.textContent=(progress.value+1)+' / '+files.length+' · '+file.name
   let prepared
   try{prepared=await prepareClip(file)}
   catch(e){failures.push(file.name+'（'+e.message+'）');progress.value++;continue}
   let save
   try{
    if(reuse){
     reuse=false
     save=installClip(prepared)
    }else{
     const currentScene=sceneBy(scene.id)
     if(currentScene?.kind!==category||!currentScene[category].includes(slot))throw Error('场景已变化，请刷新后重试')
     const empty=currentScene[category].filter(id=>panels.get(id)?.blankSlot())
     if(!await modify('add',{id:scene.id,empty}))throw Error('未能新建任务')
     const id=workspace.nextSlot-1
     copies.set(id,structuredClone(template))
     showScene()
     const card=panels.get(id)
     await card.ready
     save=card.installClip(prepared)
     created++
    }
    count++
    if(!await save)warnings.push(file.name+' 未能缓存，刷新前请检查本机空间')
    progress.value++
   }catch(e){
    if(!prepared.v.isConnected)URL.revokeObjectURL(prepared.v.src)
    warnings.push(e.message);break
   }
  }
 }finally{
  dialog.close()
  const left=files.length-count-failures.length
  msg(['已导入 '+count+' / '+files.length+' 条视频，新建 '+created+' 张任务卡，未提交生成。',failures.length?'已跳过 '+failures.join('、'):'',left?'剩余 '+left+' 条未导入。':'',...warnings].filter(Boolean).join(' '))
 }
}
for(let [id,area] of [['photo','pbox'],['clip','vbox']]){
 const accept=fs=>id==='photo'?add([...fs]):importClips([...fs])
 $(id).onchange=e=>{accept(e.target.files);e.target.value=''}
 $(area).ondragover=e=>e.preventDefault();$(area).ondrop=e=>{e.preventDefault();accept(e.dataTransfer.files)}
}
function buildForm(create,lookup,trial,batch=false){
 if(sending||running||restoring||clipPending)throw Error('当前任务忙，请稍后再试')
 if(create&&w.value.trim().length>8000)throw Error('合并后的提示词超过 8000 字，请减少预设或补充内容。')
 if((!mode||!create)&&!lookup&&(!video||!d))throw Error('缺少有效原片')
 if(mode&&images.length>7)throw Error('最多 7 张参考图')
 if(!mode&&create&&images.length>3)throw Error('请将参考图减少至 3 张以内')
 if(category==='person'&&create&&!images.length)throw Error('请添加目标参考图。')
 if(!mode&&create&&invalidTime())throw Error($('tip').textContent)
 if(!mode&&create&&(loading||!images.length||!w.value.trim()))throw Error('请添加人物照片，并选择预设或填写补充提示词。')
 const task=create?'':$('task').value.trim()
 if(!create&&!task)throw Error('请填写任务编号。')
 const f=new FormData()
 if(trial)f.append('trial','1')
 f.append('slot',slot);f.append('task',task)
 if(mode&&create){
  nativeForm(f,batch)
  if([...f.values()].reduce((s,x)=>s+(x.size||0),0)>100000000)throw Error('素材合计超过 100 MB')
 }else if(!lookup){f.append('clip',video);f.append('seconds',d)}
 if(create&&!mode){
  f.append('inputSeconds',$('ins').value);f.append('outputSeconds',$('outs').value)
  images.forEach(x=>f.append('photo',x.file));f.append('prompt',w.value)
  for(const id of ['quality','ratio'])f.append(id,$(id).value)
 }
 return f
}
async function submitForm(f,routing,batch){
 sending=true;meter.hidden=false;root.inert=true;$('trial').disabled=$('go').disabled=true;label.textContent='正在提交';eta.textContent='正在传输素材'
 try{
  if(!(await api('ready',null,routing)).ready){
   if(batch)throw Error('供应商密钥不可用')
   return openKey(routing)
  }
  if(!sameRoute(current(),routing))throw Error('供应商或模型已切换，请重新提交')
  const job=await enqueue(f,routing)
  if(!f.get('task'))await clearVideo()
  msg('已提交，请在视频列表查看进度。')
  await sync()
  if(batch)await waitForReceipt(job.id)
 }finally{
  root.inert=false
  sending=false;$('trial').disabled=$('go').disabled=running
  if(!running){meter.hidden=true;label.textContent='空闲';eta.textContent='等待提交'}
 }
}
async function run(create,lookup=false,trial=false){
 if(sending||running||restoring)return
 try{await submitForm(buildForm(create,lookup,trial),current(),false)}catch(e){msg(e.message)}
}
$('trial').onclick=()=>run(true,false,true);$('go').onclick=()=>run(true);$('check').onclick=()=>run(false);$('import').onclick=()=>run(false,true)

 function draw(){
  if(!sending){meter.hidden=true;label.textContent='空闲';update()}
 }
 function recover(id){$('task').value=id;$('resume').open=true;$('resume').scrollIntoView()}
  const provider=$('supplier'),model=$('variant'),editGroup=category==='edit'
 const key='card:'+slot
 let disposed=false,restoring=true,reviveTime=null
 const editModel='alibaba/happywan-video-edit-spicy-pro'
 const models=p=>serviceModels(catalog[p]).filter(([id])=>!editGroup||id===editModel)
 for(const [id,p] of Object.entries(catalog))if(models(id).length)provider.add(new Option(p.name,id))
 function routeCard(r){
  provider.value=editGroup?'siray':r.provider
  if(!provider.value)provider.value='siray'
  model.replaceChildren(...models(provider.value).map(([id,m])=>new Option(m.name.replace(' · AI 视频编辑','').replace(' · 标准版','').replace(' · 全能参考',''),id)))
  if(models(provider.value).some(([id])=>id===r.model))model.value=r.model
  model.title=model.value
  update()
  refreshPrices(current()).then(update)
  $('price').title='查看供应商余额和价格'
 }
 // Keep the assembled value in the legacy field so both request adapters use the same text.
 let promptParts={chosen:[],extra:''}
 const promptStates=new Map()
 const mainText=()=>editGroup?workspace.mainPrompts?.[type]?.trim()||'':''
 if(editGroup){
  for(const label of editTypes.slice(1)){
   const b=node($('mainWords'),'button',label)
   b.onclick=()=>{
    if(kind.value===label||restoring||sending||running)return
    kind.value=label;kind.dispatchEvent(new Event('change',{bubbles:true}))
   }
  }
 }
 const supplement=$('supplement'),extraBox=$('extraWords')
 function inferPrompt(text){
  const hit=workspace.presets.find(p=>presetCategory(p)===category&&p.text===text)
  if(hit)return {chosen:[{...hit}],extra:''}
  return {chosen:[],extra:text||''}
 }
 function stashPrompt(){promptStates.set(type,structuredClone(promptParts))}
 function loadPrompt(was){
  let saved=promptStates.get(type)
  if(!saved&&category==='person'&&was!==undefined){
   const prior=promptStates.get(was)
   if(prior&&(prior.chosen.length||prior.extra))saved=prior
  }
  promptParts=saved?structuredClone(saved):inferPrompt(w.value)
  extraBox.hidden=true
  supplement.value=promptParts.extra
  compose();chips()
 }
 function compose(){
  const p=promptParts
  w.value=[mainText(),...p.chosen.map(x=>x.text),p.extra].filter(v=>v?.trim()).join('\n\n')
  $('assembled').textContent=w.value
  $('previewWords').hidden=!w.value
  w.oninput()
  $('count').classList.toggle('tooLong',w.value.length>8000)
  const b=$('chips').querySelector('.supplement')
  if(b)b.textContent=(extraBox.hidden?'＋ ':'－ ')+(editGroup?'自定义补充':'补充提示词')+(p.extra.trim()?' · 已填写':'')
 }
 supplement.oninput=()=>{promptParts.extra=supplement.value;compose()}
 function chips(){
  const row=$('chips'),p=promptParts
  row.replaceChildren()
  const conflict=type==='服装替换'?['keep-2']:type==='背景替换'?['keep-3','keep-5']:[]
  const available=workspace.presets.filter(item=>presetCategory(item)===category&&!conflict.includes(item.uid))
  if(editGroup){
   for(const b of $('mainWords').children)b.setAttribute('aria-pressed',String(b.textContent===type))
   $('editMain').href='#video-main-'+editTypes.indexOf(type)
   $('mainHint').textContent=mainText()||'尚未设置「'+type+'」的主要提示词'
   $('mainHint').classList.toggle('missing',!mainText())
   if(!p.known){
    p.known=p.chosen.length?available.map(x=>x.uid):[]
   }
   p.chosen=p.chosen.filter(x=>available.some(y=>y.uid===x.uid))
   for(const item of available){
    const picked=p.chosen.find(x=>x.uid===item.uid)
    if(picked&&!picked.renumbered)Object.assign(picked,item)
    if(!p.known.includes(item.uid)){p.chosen.push({...item});p.known.push(item.uid)}
   }
  }
  for(const item of available){
   const pos=p.chosen.findIndex(x=>x.uid===item.uid)
   const b=node(row,'button',item.name)
   b.title=pos>=0?p.chosen[pos].text:item.text
   b.setAttribute('aria-pressed',String(pos>=0))
   if(pos>=0)b.dataset.order=pos+1
   b.onclick=()=>{
    if(pos<0){p.chosen.push({...item})}
    else p.chosen.splice(pos,1)
    compose();chips();remember()
   }
  }
  for(const item of p.chosen.filter(x=>!available.some(y=>y.uid===x.uid))){
   const moved=workspace.presets.some(y=>y.uid===item.uid)
   const old=node(row,'button',item.name+(moved?' · 已移类 ×':' · 已删除 ×'))
   old.dataset.order=p.chosen.indexOf(item)+1
   old.title=item.text;old.setAttribute('aria-pressed','true')
   old.onclick=()=>{p.chosen=p.chosen.filter(x=>x!==item);compose();chips();remember()}
  }
  if(!available.length){
   const empty=node(row,'button','＋ 添加提示词预设')
   empty.onclick=()=>window.open('#presets-'+category,'_blank','noopener')
  }
  const add=node(row,'button',editGroup?'自定义补充':'补充提示词')
  add.className='supplement'
  add.setAttribute('aria-expanded',String(!extraBox.hidden))
  add.onclick=()=>{
   extraBox.hidden=!extraBox.hidden
   add.setAttribute('aria-expanded',String(!extraBox.hidden))
   compose()
   if(!extraBox.hidden)supplement.focus()
  }
  compose()
  if(running||sending)for(const b of row.children)b.disabled=true
 }
 // Image numbers in selected prompts refer to the files, not to fixed grid positions.
 function movePhoto(from,to){
  if(running||sending||restoring||disposed||loading||from===to||to<0||to>=images.length)return
  const before=images.slice()
  images.splice(to,0,images.splice(from,1)[0])
  const order=before.map(file=>images.indexOf(file)+1)
  const renumber=text=>text.replace(/((?:图片|图像|图|\bimage)\s*#?\s*)([1-9]\d*)(?!\d)/gi,
   (whole,prefix,n)=>order[n-1]?prefix+order[n-1]:whole)
  function remap(parts){
   for(const p of parts.chosen){const next=renumber(p.text);if(next!==p.text)p.renumbered=true;p.text=next}
   parts.extra=renumber(parts.extra||'')
  }
  remap(promptParts)
  // Wan and HappyWan person replacement share a single photo array.
  if(!type||type==='人物替换'){
   const other=promptStates.get(type?'':'人物替换')
   if(other)remap(other)
  }
  supplement.value=promptParts.extra
  chips();paint();remember()
  msg('已将图'+(from+1)+'移到图'+(to+1)+'，请核对提示词中的图号。')
 }
 function photoTile(f,i){
  const tile=node($('thumbs'),'div','')
  tile.className='thumb'
  const label='图'+(i+1),movable=images.length>1
  const drag=node(tile,'button','')
  drag.className='photoDrag'
  drag.title=label+' · '+f.file.name+(movable?' · 拖动或按方向键调整顺序':'')
  drag.setAttribute('aria-label',drag.title)
  const im=node(drag,'img','')
  im.src=f.url;im.alt='';im.draggable=false
  node(drag,'span',label+(f.preset?' 默认':''))
  const remove=node(tile,'button','×')
  remove.className='dropPhoto';remove.title='移除'+label
  remove.setAttribute('aria-label',remove.title)
  remove.onclick=()=>{URL.revokeObjectURL(f.url);images.splice(i,1);paint()}
  if(!movable)return
  drag.classList.add('movable')
  drag.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
   e.preventDefault()
   const to=i+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)
   movePhoto(i,to)
   $('thumbs').children[to]?.querySelector('.photoDrag').focus()
  }
  drag.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary||loading||running||sending||restoring)return
   const startX=e.clientX,startY=e.clientY,tiles=[...$('thumbs').children]
   let active=false,target=null
   drag.setPointerCapture(e.pointerId)
   const hit=ev=>tiles.find(t=>{
    const r=t.getBoundingClientRect()
    return ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom
   })
   function finish(){
    tile.classList.remove('dragging')
    drag.style.transform=''
    target?.classList.remove('placeHere')
    drag.onpointermove=drag.onpointerup=drag.onpointercancel=drag.onlostpointercapture=null
   }
   drag.onpointercancel=drag.onlostpointercapture=finish
   drag.onpointermove=ev=>{
    const x=ev.clientX-startX,y=ev.clientY-startY
    if(!active&&Math.hypot(x,y)<5)return
    active=true;tile.classList.add('dragging')
    drag.style.transform='translate('+x+'px,'+y+'px)'
    target?.classList.remove('placeHere')
    target=hit(ev)
    if(target!==tile)target?.classList.add('placeHere')
   }
   drag.onpointerup=ev=>{
    const to=tiles.indexOf(hit(ev))
    finish()
    if(active&&images[i]===f)movePhoto(i,to)
   }
  }
 }
 function snapshot(){
  stashPrompt()
  return {route:current(),kind:kind.value,words:w.value,prompts:[...promptStates],sound:sound.value,quality:$('quality').value,ratio:$('ratio').value,ins:$('ins').value||reviveTime?.ins,outs:$('outs').value||reviveTime?.outs,duration:$('duration').value,drafts:[...drafts]}
 }
 function copyTemplate(){
   const state=structuredClone(snapshot())
   // Only the current reference pictures travel to the new task. Never clone job or video data.
   const part=state.prompts.find(([t])=>t===type)[1]
   state.prompts=[[type,part]];state.drafts=[]
   if(d){
    const follow=Math.min(15,+d.toFixed(3))
    if(+state.ins===follow)state.ins=''
    if(+state.outs===follow)state.outs=''
   }
   const media={sets:[[!type||type==='人物替换'?'person':type,images.map(im=>im.file)]]}
   return {state,media}
 }
 duplicate.onclick=async()=>{
  if(restoring||loading||reading||disposed)return msg('请等待素材读取完成。')
  if(duplicate.disabled)return
  duplicate.disabled=true
  try{
   const {state,media}=copyTemplate()
   const empty=sceneBy(scene.id)[category].filter(id=>id!==slot&&panels.get(id)?.blankSlot()&&!priorReason(historyData,id))
   if(!await modify('add',{id:scene.id,empty}))return
   const id=workspace.nextSlot-1
   copies.set(id,{state,media})
   sceneId=scene.id
   showScene()
   const card=panels.get(id)
   card.root.scrollIntoView({block:'nearest',behavior:'smooth'})
   card.root.classList.add('copied')
   setTimeout(()=>card.root.classList.remove('copied'),1600)
  }catch(e){msg('复制失败 · '+e.message)}
  finally{duplicate.disabled=false}
 }

 $('fromLibrary').onclick=()=>{
  if(loading||restoring||running||sending)return
  const target=images
  choosePictures(limit-images.length,files=>{
   if(target===images&&!disposed&&!running&&!sending)add(files)
  },msg).catch(()=>msg('图库读取失败，请检查本机存储权限。'))
 }
 function remember(){
  if(disposed||restoring)return
  const state=snapshot()
  try{localStorage.setItem(key,JSON.stringify(state))}catch{msg('无法保存草稿，请检查本机空间。')}
 }
 let mediaWrite,mediaVersion=0
 function reviveFile(value){
  return value?.bytes instanceof ArrayBuffer?new File([value.bytes],value.name,{type:value.type,lastModified:value.lastModified}):value
 }
 async function saveFiles(data,version){
  try{await local(key,data);return true}catch{
   // Some WebKit stores reject File / Blob records but support ArrayBuffer.
   async function encode(file){
    return file?{name:file.name,type:file.type,lastModified:file.lastModified,bytes:await file.arrayBuffer()}:null
   }
   const sets=[]
   for(const [name,items] of data.sets)sets.push([name,await Promise.all(items.map(encode))])
   const encoded={sets,video:await encode(data.video)}
   if(disposed||version!==mediaVersion)return false
   await local(key,encoded)
   return true
  }
 }
 function cacheMedia(){
  if(disposed||restoring||!storage)return
  const data=new Map(groups)
  data.set(!type||type==='人物替换'?'person':type,images)
  const sets=[...data].map(([k,arr])=>[k,arr.map(x=>x.preset?null:x.file)])
  mediaWrite=saveFiles({sets,video},++mediaVersion).then(()=>true,()=>{msg('未能缓存当前素材，请检查存储空间。');return false})
 }
 async function init(){
  const copy=copies.get(slot)
  copies.delete(slot)
  let state=copy?.state,media=copy?.media
  if(!copy)try{state=JSON.parse(localStorage.getItem(key))}catch{}
  if(state?.kind&&[...kind.options].some(o=>o.value===state.kind))kind.value=state.kind
  routeCard(state?.route||preferredRoute)
  if(state){
   for(const [k,v] of state.drafts||[])drafts.set(k,v)
   for(const id of ['sound','ratio','duration','quality'])if(state[id])$(id).value=state[id]
   w.value=state.words;w.oninput()
  }
  if(!copy)try{if(storage)media=await local(key)}catch{msg('素材缓存读取失败')}
  if(disposed)return
  if(media){
   for(const [k,items] of media.sets){
    const arr=[]
    for(const item of items){
     const file=reviveFile(item)||portrait
     if(file)arr.push({file,preset:!item,url:URL.createObjectURL(file)})
    }
    groups.set(k,arr)
   }
   images=groups.get(!type||type==='人物替换'?'person':type)||[]
   personPhotos=type&&type!=='人物替换'?groups.get('person')||[]:null
   paint()
   reviveTime=state
   if(media.video)await clip(reviveFile(media.video))
  }else if(!editGroup&&(!type||type==='人物替换'))useDefault()
  paint()
  if(state){w.value=state.words;w.oninput()}
  for(const [t,p] of state?.prompts||[])promptStates.set(t,p)
  loadPrompt()
  restoring=false
  update()
  if(copy?.reset){remember();cacheMedia();return mediaWrite}
  if(copy){remember();cacheMedia();msg('已复制设置和参考图，请添加新视频。')}
 }
 function restoreTime(){
  if(!reviveTime)return
  const v=reviveTime;reviveTime=null
  if(v.ins&&[...$('ins').options].some(o=>o.value===v.ins)){
   $('ins').value=v.ins;$('ins').onchange()
  }
  if(v.outs&&[...$('outs').options].some(o=>o.value===v.outs))$('outs').value=v.outs
  update()
 }
 $('price').onclick=()=>{activateProvider(current());document.getElementById('config').click()}
 provider.onchange=()=>{routeCard({provider:provider.value});remember()}
 model.onchange=()=>{routeCard(current());remember();chips()}
 root.addEventListener('input',e=>{if(e.target===w){promptParts=inferPrompt(w.value);supplement.value=promptParts.extra;chips()}remember()})
 root.addEventListener('change',e=>{remember();if(e.target!==supplement)chips()})

 remove.onclick=async()=>{
  if(running||sending||restoring)return
  if(!confirm('删除这张任务卡片和本机草稿？已生成的视频及其场景标签会保留。'))return
  if(!await modify('remove',{id:scene.id,slot}))return
  await discardDraft().catch(()=>msg('部分旧缓存清理失败'))
  showScene()
 }
 function refreshPortrait(){
  if(editGroup||running||sending)return
  const target=personPhotos||images
  const i=target.findIndex(x=>x.preset)
  if(i>=0){URL.revokeObjectURL(target[i].url);target.splice(i,1)}
  if((i>=0||!target.length)&&portrait)target.splice(Math.max(i,0),0,{file:portrait,preset:true,url:URL.createObjectURL(portrait)})
  paint()
 }
 async function appendPictures(files){
  if(disposed||restoring||loading||reading)return '素材读取中'
  if(running||sending||lookupSlot(slot))return '正在提交'
  const target=images,missing=[]
  for(const file of files){
   let duplicate=false
   for(const {file:existing} of images){
    if(existing.name!==file.name||existing.size!==file.size)continue
    const a=new Uint8Array(await existing.arrayBuffer()),b=new Uint8Array(await file.arrayBuffer())
    if(a.every((v,i)=>v===b[i])){duplicate=true;break}
   }
   if(!duplicate)missing.push(file)
  }
  if(!missing.length)return '已包含所选图片'
  if(target!==images||disposed||loading||reading)return '素材已变化'
  if(running||sending||lookupSlot(slot))return '正在提交'
  if(images.length+missing.length>limit)return '剩余名额不足'
  // The gallery has already validated these files. Keep separate URLs for independent removal.
  for(const file of missing)images.push({file,url:URL.createObjectURL(file)})
  paint()
  if(!await mediaWrite)return '已添加但未能缓存，请检查本机空间'
  return ''
 }
 function blankSlot(){
  return !video&&!clipPending&&!restoring&&!disposed&&!running&&!sending&&!$('sourceLink').value.trim()&&!extras.length
 }
 function quote(){
  if(disposed||running||sending)throw Error('正在提交')
  if(clipPending||restoring||loading||reading)throw Error('素材读取中')
  const routing=current(),form=buildForm(true,false,false,true)
  const quality=form.get('quality'),i=Number(form.get('inputSeconds')),o=Number(form.get('outputSeconds'))
  const cost=estimate(i,o,quality,routing)
  if(!Number.isFinite(cost)||cost<=0)throw Error('暂无有效价格')
  const link=form.get('link')
  const name=video?.name||'参考素材'
  form.set('batch','1')
  return {form,routing,cost,name,quality,link,sample:!!rates(spec(routing)).default}
 }
 async function enqueueQuote(entry){
  if(running||sending||disposed)throw Error('任务状态已变化')
  await submitForm(entry.form,entry.routing,true)
 }
 function resetPictures(){
  return images.map(item=>item.preset?null:item.file)
 }
 function releaseCard(){
  disposed=true;seq++;mediaVersion++
  for(const arr of new Set([...groups.values(),images]))for(const im of arr)URL.revokeObjectURL(im.url)
  const v=$('vbox').querySelector('video')
  if(v)URL.revokeObjectURL(v.src)
  root.remove();panels.delete(slot)
 }
 async function discardDraft(){
  releaseCard()
  localStorage.removeItem(key)
  if(storage)await local(key,undefined)
 }
 const card={resetPictures,releaseCard,discardDraft,resetBusy:()=>running||sending||restoring||clipPending||loading||reading,blankSlot,quote,enqueueQuote,installClip,appendPictures,root,draw,recover,chips,refreshPortrait,busy:()=>running||sending,title:i=>{ordinal=i;number.textContent='任务 '+String(i+1).padStart(2,'0')}}
 panels.set(slot,card)
 card.ready=init().catch(e=>{restoring=false;msg(e.message)})

}

const copies=new Map()
const imagePresetEditor=location.hash==='#presets-image'
const requestedMain=location.hash.match(/^#video-main-([1-5])$/)?.[1]
const legacyPreset=!!requestedMain||location.hash.startsWith('#presets-')
const videoPage=legacyPreset||location.hash.startsWith('#assets')
const presetKind=requestedMain?'edit':legacyPreset?location.hash.slice(9):localStorage.getItem('gxn:kind')||'person'
const panes={assetHead:'#assets',library:'#assets-presets',imHistory:'#assets-images',videos:'#assets-videos'}
let currentPane=legacyPreset?'library':Object.keys(panes).find(id=>panes[id]===location.hash)||'assetHead'
function openPane(id){
 currentPane=id
 for(const b of $('assetMenu').querySelectorAll('button')){
  $(b.dataset.pane).hidden=b.dataset.pane!==id
  b.setAttribute('aria-pressed',String(b.dataset.pane===id))
 }
 history.replaceState(null,'',imagePresetEditor&&id==='library'?'#presets-image':panes[id])
 window.scrollTo(0,0)
}
function navigation(){
 $('types').hidden=videoPage
 document.title=(videoPage?'素材库 · ':'')+'GXN Studio'
 document.body.classList.toggle('videoPage',videoPage)
 $('videos').querySelector('h1').textContent='我的视频'
 $('assetMenu').hidden=$('backStudio').hidden=!videoPage
 $('videoNav').hidden=$('config').hidden=videoPage
 if(videoPage){
  $('desk').append($('library'))
  $('imHistory').querySelector('h2').textContent='我的图片'
  if(imagePresetEditor)$('presetCategory').replaceChildren(new Option('图片编辑','image'))
  for(const b of $('assetMenu').querySelectorAll('button'))b.onclick=()=>openPane(b.dataset.pane)
  openPane(currentPane)
 }
}
navigation()
$('backStudio').onclick=()=>{
 window.close()
 setTimeout(()=>location.replace(location.pathname),120)
}
function notifyTabs(action){
 try{localStorage.setItem('studio:change',JSON.stringify({action,time:Date.now()}))}catch{}
}
async function readWorkspace(){
 const next=await api('workspace')
 if(next.revision<=workspace.revision)return
 if(videoPage&&currentPane==='library'&&(JSON.stringify(workspace.presets)!==JSON.stringify(next.presets)||JSON.stringify(workspace.mainPrompts)!==JSON.stringify(next.mainPrompts))){
  $('libInfo').textContent='其他页面已修改预设，请先保留草稿并刷新。'
  return
 }
 const retired=[...panels.keys()].filter(id=>!next.scenes.some(scene=>slotsOf(scene).includes(id)))
 workspace=next
 imageStudio.refreshPresets()
 if(videoPage&&currentPane!=='library'&&!$('bodyWord').matches(':focus'))displayPreset(workspace.presets.find(p=>p.uid===presetId),$('presetCategory').value)
 for(const id of retired)panels.get(id).releaseCard()
 if(retired.length&&!videoPage)showScene()
 if(videoPage){updateFilters();if(latest)sync()}
 else panels.forEach(p=>p.chips())
}
window.addEventListener('storage',async e=>{
 if(!workspace||e.key!=='studio:change'||!e.newValue)return
 try{
  const {action}=JSON.parse(e.newValue)
  if(action==='image'){await imageStudio.reload()}else if(action==='photo'){
   applyGallery(await local('gallery'))
  }else await readWorkspace()
 }catch{msg('同步设置失败，请刷新页面。')}
})
let workspace,sceneId=1,portrait,storage,presetId='',changing=false
const sceneBy=id=>workspace.scenes.find(s=>s.id===id)
const activeScene=()=>sceneBy(sceneId)
let topKind='person'
const forKind=(k=topKind)=>workspace.scenes.filter(s=>s.scope?s.scope===k:k!=='image'||s.id<=3)
const sceneName=(s,k=topKind)=>s?.names?.[k]??(k==='image'?'':s?.name||'')
const titleOf=s=>{
 const n=forKind().findIndex(item=>item.id===s.id)+1
 return sceneName(s)||'场景'+('一二三四五六七八九十'[n-1]||n)
}
async function selectType(kind,id){
 if(changing)return
 const scenes=forKind(kind)
 const target=scenes.find(x=>x.id===(id||Number(localStorage.getItem('gxn:scene:'+kind))))||scenes[0]
 if(!target)return
 if(kind!=='image'&&target.kind!==kind&&!await modify('kind',{id:target.id,kind}))return
 topKind=kind;sceneId=target.id
 imageStudio.switchTo(kind==='image')
 showScene()
}
const sceneTag=j=>sceneName(sceneBy(j.sceneId),j.sceneKind||'person')
const slotsOf=s=>[...s.person,...s.edit]
const lookupSlot=id=>panels.get(id)?.busy()
function local(key,value){
 const write=arguments.length>1
 return new Promise((resolve,reject)=>{
  if(!storage)return reject(Error('浏览器存储不可用'))
  const tx=storage.transaction('store',write?'readwrite':'readonly'),store=tx.objectStore('store')
  const req=!write?store.get(key):value===undefined?store.delete(key):store.put(value,key)
  tx.oncomplete=()=>resolve(req.result)
  tx.onabort=()=>reject(Error('请检查浏览器存储空间'))
 })
}
async function modify(action,args={}){
 if(changing)return false
 changing=true
 try{
  workspace=await api('workspace',JSON.stringify({action,view:topKind,id:sceneId,revision:workspace.revision,...args}))
  notifyTabs(action)
  return true
 }catch(e){alert(e.message);return false}finally{changing=false}
}
function resetCopy(kind,pictures){
 const route=kind==='person'&&pictures.length>3&&!happy(preferredRoute)?
  {provider:'siray',model:'alibaba/happywan-video-edit-spicy-pro'}:preferredRoute
 const group=kind==='edit'?editTypes[1]:happy(route)==='reference'?'全能参考':'person'
 return {reset:true,state:{route,words:''},media:{sets:[[group,pictures]]}}
}
$('resetScene').onclick=async()=>{
 const scene=activeScene(),kind=topKind,other=kind==='person'?'edit':'person'
 const dialog=$('resetDialog'),cancel=$('resetCancel'),ok=$('resetConfirm'),info=$('resetInfo'),select=$('resetPhotos'),also=$('resetOther')
 if(dialog.open||changing)return
 const rev=workspace.revision
 const cards=scene[kind].map(id=>panels.get(id))
 const blocked=()=>scene[kind].some(id=>lookupSlot(id)||panels.get(id)?.resetBusy())
 const sources=cards.map(c=>c.resetPictures())
 const label=k=>k==='person'?'人物替换':'AI 视频编辑'
 $('resetScope').textContent=titleOf(scene)+' · '+label(kind)+'，当前 '+cards.length+' 张任务卡将重置为 3 张空闲卡。'
 select.replaceChildren(new Option('分别保留前 3 张卡的参考图和顺序',''))
 sources.forEach((photos,i)=>{
  if(photos.length)select.add(new Option('三张卡统一使用任务 '+String(i+1).padStart(2,'0')+' 的参考图（'+photos.length+' 张）',String(i)))
 })
 if(!sources.slice(0,3).some(p=>p.length)&&select.options.length>1)select.selectedIndex=1
 also.checked=false
 $('resetOtherLabel').hidden=true
 $('resetOtherText').textContent='同时清空「'+label(other)+'」的 '+scene[other].length+' 张任务卡及其草稿'
 ok.disabled=blocked();cancel.disabled=false
 info.textContent=ok.disabled?'场景内有任务正在提交或读取素材，请稍后再试。':'重置后无法撤销。'
 cancel.onclick=()=>dialog.close()
 dialog.oncancel=e=>{if(cancel.disabled)e.preventDefault()}
 dialog.showModal()
 ok.onclick=async()=>{
  if(ok.disabled)return
  if(blocked()||rev!==workspace.revision){info.textContent='场景状态已变化，请关闭后重新检查。';ok.disabled=true;return}
  ok.disabled=cancel.disabled=select.disabled=also.disabled=true
  info.textContent='正在重置…'
  try{
   const oldIds=also.checked?slotsOf(scene):scene[kind]
   const pending=Array.from({length:3},(_,i)=>{
    const photos=select.value===''?sources[i]??sources[0]??(kind==='person'&&portrait?[null]:[]):sources[+select.value]
    return resetCopy(kind,photos)
   })
   const next=await api('workspace',JSON.stringify({action:'reset',id:scene.id,kind,clearOther:also.checked,revision:rev}))
   const ids=next.scenes.find(x=>x.id===scene.id)[kind]
   if(ids.length!==3||ids.some(id=>oldIds.includes(id)))throw Error('服务版本不匹配，请刷新后重试。')
   workspace=next
 imageStudio.refreshPresets()
 if(videoPage&&currentPane!=='library'&&!$('bodyWord').matches(':focus'))displayPreset(workspace.presets.find(p=>p.uid===presetId),$('presetCategory').value)
   ids.forEach((id,i)=>copies.set(id,pending[i]))
   showScene()
   const written=await Promise.all(ids.map(id=>panels.get(id).ready))
   const cleanup=await Promise.allSettled(oldIds.map(async id=>{
    const p=panels.get(id)
    if(p)return p.discardDraft()
    localStorage.removeItem('card:'+id)
    await local('card:'+id,undefined)
   }))
   notifyTabs('reset')
   msg(written.some(x=>x!==true)?'已重置，但参考图未全部缓存，请检查本机存储空间。':cleanup.some(x=>x.status==='rejected')?'已重置，部分旧缓存清理失败。':'已重置为 3 张空闲任务卡，参考图已保留。')
   dialog.close()
  }catch(e){info.textContent='未能完成重置 · '+e.message}
  finally{cancel.disabled=select.disabled=also.disabled=false}
 }
}
function priorReason(rows,id){
 return lookupSlot(id)?'正在提交':''
}
async function waitForReceipt(id){
 // Only serialize submission. Polling and post-processing continue independently.
 for(;;){
  const job=await get('job:'+id)
  if(!job)throw Error('未找到任务，请核对视频列表')
  if(job.task)return
  if(job.end)throw Error('提交未获平台确认，请检查视频列表中的红框任务')
  await new Promise(resolve=>setTimeout(resolve,750))
 }
}
async function compactBatch(scene,ids,revision){
 if(ids.length<=3||workspace.revision!==revision)return
 const removed=['person','edit'].flatMap(k=>scene[k].slice(3).filter(id=>ids.includes(id)))
 if(!removed.length)return
 if(await modify('compact',{id:scene.id,submitted:ids,revision})){
  for(const id of removed)await panels.get(id)?.discardDraft()
  showScene()
 }
}
function queueRow(label,info,amount){
 const row=node($('queueList'),'div','')
 node(row,'strong',label)
 node(row,'span',info)
 node(row,'b',amount)
}
const usd=n=>'$'+n.toFixed(4)
$('startScene').onclick=async()=>{
 const box=$('sceneQueue'),ok=$('queueConfirm'),cancel=$('queueCancel'),total=$('queueTotal'),note=$('queueNote')
 if(box.open||!workspace)return
 let busy=false,closed=false
 const entries=[],skipped=[]
 ok.disabled=true;ok.hidden=false;ok.textContent='确认并开始生成'
 cancel.disabled=false;cancel.textContent='取消'
 box.oncancel=e=>{if(busy)e.preventDefault();else closed=true}
 cancel.onclick=()=>{closed=true;box.close()}
 box.onclose=()=>{closed=true;ok.onclick=null;entries.length=0}
 $('queueList').replaceChildren()
 total.textContent='正在核对任务和费用…';note.textContent=''
 $('queueScope').textContent=titleOf(activeScene())+' · 当前类型'
 box.showModal()
 try{
  const [fresh,hist]=await Promise.all([api('workspace'),api('history')])
  if(closed)return
  if(fresh.revision!==workspace.revision)throw Error('工作区已变化，请刷新后重新核对。')
  const scene=activeScene(),revision=workspace.revision
  $('queueScope').textContent=titleOf(scene)+' · 正式生成 · 按清单顺序提交平台'
  const keys=new Map()
  for(const kind of [topKind]){
   for(const [index,id] of scene[kind].entries()){
    if(closed)return
    const label=(kind==='person'?'人物替换':'AI 视频编辑')+' '+String(index+1).padStart(2,'0')
    try{
     const reason=priorReason(hist.jobs,id)
     if(reason)throw Error(reason)
     if(!panels.has(id))setup(id,scene,kind,index)
     const card=panels.get(id)
     await card.ready
     const entry=card.quote()
     const provider=entry.routing.provider
     if(!keys.has(provider))keys.set(provider,(await api('ready',null,entry.routing)).ready)
     if(!keys.get(provider))throw Error(catalog[provider].name+' 密钥不可用')
     if(closed)return
     entry.form.set('batchRevision',revision)
     entries.push({...entry,id,label,card})
    }catch(e){skipped.push([label,e.message])}
   }
  }
  if(closed)return
  const sum=entries.reduce((n,x)=>n+x.cost,0)
  total.textContent=entries.length+' 个任务 · 预计总费用 '+usd(sum)+'（约 ¥'+(sum*hist.rate).toFixed(2)+'）'
  for(const x of entries)queueRow(x.label,x.name+' · '+routeName(x.routing)+' · '+x.quality+(x.link?' · 使用已填原片链接':'')+(x.sample?' · 默认报价估算':''),usd(x.cost))
  if(skipped.length){
   const group=node($('queueList'),'details','')
   node(group,'summary','跳过 '+skipped.length+' 张卡片')
   for(const [title,reason] of skipped)node(group,'div',title+' · '+reason)
   group.open=!entries.length
  }
  note.textContent=entries.length?'确认后依次提交平台付费生成，请保持创作页在前台。实际费用以供应商账单为准。':'没有可提交的任务。请查看跳过原因。'
  ok.disabled=!entries.length
  ok.onclick=async()=>{
   if(busy||closed||!entries.length)return
   busy=true;ok.disabled=true;cancel.disabled=true
   const accepted=[]
   let submitted=0
   const issues=[]
   try{
    const [updated,history]=await Promise.all([api('workspace'),api('history')])
    if(updated.revision!==revision)throw Error('工作区已变化，请重新确认。')
    for(const x of entries){
     const reason=priorReason(history.jobs,x.id)
     if(reason){issues.push(x.label+' · '+reason);continue}
     total.textContent='正在提交 '+x.label+' · 已提交 '+submitted+' / '+entries.length
     try{
      await x.card.enqueueQuote(x)
      accepted.push(x.id);submitted++
     }catch(e){issues.push(x.label+' · '+e.message)}
    }
    if(accepted.length>3)await compactBatch(scene,accepted,revision)
   }catch(e){issues.push(e.message)}
   finally{
    total.textContent='已提交 '+submitted+' / '+entries.length+' 个任务'
    note.textContent=issues.length?issues.join('；')+'。未提交的任务不会自动重试，请核对进度。':'已提交，请在视频列表查看进度。'
    ok.hidden=true;cancel.disabled=false;cancel.textContent='关闭';busy=false
    sync()
   }
  }
 }catch(e){if(!closed)total.textContent='无法核对任务 · '+e.message}
}
function matches(j){
 const choice=$('filter').value,query=$('search').value.trim().toLowerCase()
 return (!choice||(choice==='none'?!sceneTag(j):String(j.sceneId)===choice))&&[sceneTag(j),j.name,routeName(routeOf(j))].join(' ').toLowerCase().includes(query)
}
function refreshTasks(x){
 const busy=x.jobs.filter(j=>!j.end)
 for(const b of $('types').children){
  if(b.dataset.kind==='image'){const n=imageStudio.running();b.textContent='图片编辑'+(n?' · '+n:'');continue}
  const n=busy.filter(j=>j.sceneKind===b.dataset.kind).length
  b.textContent=(b.dataset.kind==='person'?'人物替换':'AI 视频编辑')+(n?' · '+n:'')
 }
 $('load').textContent='进行中 '+busy.length+' 条'
 for(const s of workspace.scenes){
  const count=topKind==='image'?imageStudio.running(s.id):busy.filter(j=>s.id===j.sceneId&&j.sceneKind===topKind).length
  const badge=$('running'+s.id)
  if(badge)badge.textContent=count?count+' 进行中':''
 }
 panels.forEach((p,k)=>p.draw())
}
function destination(j){
 const s=sceneBy(j.sceneId)||activeScene(),kind=j.sceneKind||s.kind
 const slots=s[kind]
 return slots.includes(j.slot)?j.slot:slots[0]??activeScene()[activeScene().kind][0]??0
}
async function rename(s){
 await selectType(topKind,s.id);if(sceneId!==s.id)return
 $('sceneName').value=sceneName(s);$('rename').showModal();$('sceneName').select()
}
function updateFilters(){
 const previous=$('filter').value
 $('filter').replaceChildren(new Option('全部场景',''),...workspace.scenes.filter(s=>s.scope!=='image').map(s=>[s,[...new Set(['person','edit'].filter(k=>!s.scope||s.scope===k).map(k=>sceneName(s,k)).filter(Boolean))].join(' / ')]).filter(([,name])=>name).map(([s,name])=>new Option(name,s.id)),new Option('未打标签','none'))
 $('filter').value=previous
 if($('filter').selectedIndex<0)$('filter').value=''
}
function showScene(){
 updateFilters()
 const s=activeScene(),kind=topKind
 try{localStorage.setItem('gxn:kind',topKind);localStorage.setItem('gxn:scene:'+topKind,sceneId)}catch{}
 $('scenes').replaceChildren()
 for(const item of forKind()){
  const row=node($('scenes'),'div','');row.className='scene'+(item.id===s.id?' active':'')
  const open=node(row,'button','')
  node(open,'span',titleOf(item));node(open,'small','').id='running'+item.id
  open.onclick=()=>{if(item.id===sceneId)rename(item);else selectType(topKind,item.id)}
  const pen=node(row,'button','✎');pen.title='重命名场景';pen.onclick=()=>rename(item)
 }
 $('renameScene').textContent=titleOf(s)+'  ✎'
 for(const b of $('types').children)b.setAttribute('aria-pressed',String(b.dataset.kind===kind))
 if(topKind==='image'){imageStudio.display();return}
 const grid=$('panels')
 for(const [id,p] of panels)if(!s[kind].includes(id))p.root.remove()
 s[kind].forEach((id,i)=>{
  if(!panels.has(id))setup(id,s,kind,i)
  const p=panels.get(id)
  p.title(i);p.chips();grid.append(p.root)
 })
 if(!s[kind].length&&!grid.querySelector('.empty'))node(grid,'p','点击「新增任务」开始创作。').className='empty'
 if(s[kind].length)grid.querySelector('.empty')?.remove()
 if(latest)sync()
 imageStudio.display()
}
$('addScene').onclick=async()=>{if(await modify('scene',{scope:topKind})){await selectType(topKind,workspace.serial)}}
$('renameScene').onclick=()=>rename(activeScene())
$('saveName').onclick=async()=>{
 if(await modify('rename',{scope:topKind,name:$('sceneName').value})){$('rename').close();showScene()}
}
$('sceneName').onkeydown=e=>{if(e.key==='Enter')$('saveName').click()}
for(const b of $('types').children)b.onclick=()=>selectType(b.dataset.kind)
$('addCard').onclick=async()=>{
 if(imageStudio.active())return imageStudio.add()
 if(await modify('add')){showScene();$('panels').lastElementChild.scrollIntoView({block:'nearest'})}
}
$('newResults').onclick=()=>{page=1;sync();$('videos').scrollIntoView({block:'start'})}
$('toVideos').onclick=()=>$('videos').scrollIntoView({behavior:'smooth'})
$('search').oninput=$('filter').onchange=()=>{page=1;if(latest)sync()}
for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>b.closest('dialog').close()
function openKey(r){activateProvider(r);$('dlg').showModal()}
$('config').onclick=()=>{$('options').showModal();refreshBalance()}
const presetLabels={person:'人物替换',edit:'AI 视频编辑',image:'图片编辑'}
const presetCategory=item=>item.category||'person'
let editingMain=''
function displayPreset(p,kind=imagePresetEditor?'image':activeScene().kind,main=''){
 editingMain=main
 $('titleWord').readOnly=$('presetCategory').disabled=!!main
 presetId=p?.uid||''
 $('presetHeading').textContent=p?'编辑提示词':'新建提示词'
 $('presetCategory').value=p?presetCategory(p):kind
 $('titleWord').value=p?.name||'';$('bodyWord').value=p?.text||''
 $('libInfo').textContent='预设仅保存在本机'
 $('forget').hidden=!p
 $('savedWords').replaceChildren()
 for(const [key,label] of Object.entries(presetLabels)){
  if(imagePresetEditor&&key!=='image')continue
  if(key==='edit'){
   const primary=node($('savedWords'),'div','')
   primary.className='chips primaryWords'
   node(primary,'strong','AI 视频编辑 · 主要提示词')
   for(const name of editTypes.slice(1)){
    const b=node(primary,'button',name)
    b.classList.toggle('unset',!workspace.mainPrompts?.[name])
    b.setAttribute('aria-pressed',String(main===name))
    b.onclick=()=>displayPreset(null,'edit',name)
   }
  }
  const group=node($('savedWords'),'div','')
  group.className='chips'
  node(group,'strong',key==='edit'?label+' · 补充提示词':label)
  const items=workspace.presets.filter(item=>presetCategory(item)===key)
  for(const item of items){
   const b=node(group,'button',item.name)
   b.setAttribute('aria-pressed',String(item.uid===presetId))
   b.onclick=()=>displayPreset(item)
  }
  if(!items.length)node(group,'span','暂无预设')
 }
 if(main){
  $('presetHeading').textContent=main+' · 主要提示词'
  $('titleWord').value=main;$('bodyWord').value=workspace.mainPrompts?.[main]||''
  $('libInfo').textContent='作为该功能的首段指令，留空保存可清除。'
 }else if(kind==='edit'&&!p)$('presetHeading').textContent='新建补充提示词'
}

$('newPreset').onclick=()=>{displayPreset(undefined,$('presetCategory').value);$('titleWord').focus()}
$('savePreset').onclick=async()=>{
 const name=$('titleWord').value.trim(),category=$('presetCategory').value
 if(editingMain){
  const selected=editingMain
  if(await modify('mainPrompt',{name:selected,text:$('bodyWord').value})){
   displayPreset(null,'edit',selected)
   $('libInfo').textContent=workspace.mainPrompts[selected]?'已保存主要提示词':'已清除主要提示词'
  }
  return
 }
 if(await modify('preset',{uid:presetId,name,category,text:$('bodyWord').value})){
  displayPreset(workspace.presets.find(p=>p.name===name&&presetCategory(p)===category))
  $('libInfo').textContent='已保存至'+presetLabels[category]
  panels.forEach(p=>p.chips())
 }
}
$('forget').onclick=async()=>{
 if(confirm('删除这个预设？已填入任务的内容不变。')&&await modify('forget',{uid:presetId})){
  displayPreset();panels.forEach(p=>p.chips())
 }
}
let gallery={items:[],selected:null},galleryRevision=0
const pictureId=()=>Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
async function originalPhoto(){return get('photo')}
async function photoBytes(file){
 return file?{bytes:await file.arrayBuffer(),type:file.type,lastModified:file.lastModified||Date.now()}:null
}
async function updateGallery(change,seed){
 if(!storage)throw Error('本机存储不可用')
 const updated=await new Promise((resolve,reject)=>{
  const tx=storage.transaction('store','readwrite'),store=tx.objectStore('store')
  const req=store.get('gallery'),legacy=store.get('portrait')
  let data,problem
  legacy.onsuccess=()=>{
   try{
    data=req.result
    if(!data){
     const pic=seed
     data={items:[],selected:null,version:0}
     if(pic){
      const item={id:pictureId(),name:legacy.result?'原参考图':'原参考图',mac:!legacy.result,file:pic}
      data.items.push(item);data.selected=item.id
     }
    }
    if(change)change(data)
    if(change||!req.result){
     data.version++
     store.put(data,'gallery')

    }
   }catch(e){problem=e;tx.abort()}
  }
  tx.oncomplete=()=>resolve(data)
  tx.onabort=()=>reject(problem||Error('图库保存失败，请检查本机存储空间。'))
 })
 applyGallery(updated)
 if(change)notifyTabs('photo')
}
function galleryFile(item){
 const type=item.file.type
 return new File([item.file.bytes||item.file],item.name+'.'+(type.split('/')[1]||'jpg'),{type})
}
function applyGallery(data){
 if(!data||data.version<galleryRevision)return
 const changed=data.selected!==gallery.selected||data.items.find(i=>i.id===data.selected)?.file.lastModified!==gallery.items.find(i=>i.id===gallery.selected)?.file.lastModified
 gallery=data;galleryRevision=data.version
 const item=data.items.find(x=>x.id===data.selected)
 portrait=item?galleryFile(item):null
 if(videoPage)renderGallery()
 if(changed)panels.forEach(p=>p.refreshPortrait())
}
async function initGallery(){
 const data=await local('gallery')
 if(data)return applyGallery(data)
 const legacy=await local('portrait')
 const seed=await photoBytes(legacy===undefined?await originalPhoto():legacy)
 await updateGallery(null,seed)
}
const photoMessage=s=>$('photoInfo').textContent=s
function galleryAction(change,message){
 return updateGallery(change).then(()=>photoMessage(message)).catch(e=>photoMessage(e.message))
}
function picture(parent,item){
 const img=node(parent,'img','')
 img.alt=item.name;img.src=URL.createObjectURL(galleryFile(item))
}
function clearPictures(box){
 for(const img of box.querySelectorAll('img'))URL.revokeObjectURL(img.src)
 box.replaceChildren()
}
function renderGallery(){
 const list=$('photoList')
 clearPictures(list)
 $('unset').disabled=!gallery.selected
 $('photoCount').textContent=gallery.items.length+' 张'
 if(!gallery.items.length)node(list,'small','上传照片后，可在任务中直接选用。')
 for(const item of gallery.items){
  const tile=node(list,'div',''),active=item.id===gallery.selected
  tile.className='galleryTile'+(active?' selected':'')
  picture(tile,item)
  const name=node(tile,'button',item.name+' ✎')
  name.className='pictureName';name.title='重命名 '+item.name
  name.onclick=()=>{
   const value=prompt('参考图名称',item.name)?.trim()
   if(!value||value===item.name)return
   if(value.length>60)return photoMessage('名称最多 60 个字。')
   galleryAction(data=>{findPicture(data,item.id).name=value},'已重命名')
  }
  const controls=node(tile,'div','');controls.className='row'
  const select=node(controls,'button',active?'✓ 默认图':'设为默认')
  select.disabled=active
  select.onclick=()=>galleryAction(data=>{findPicture(data,item.id);data.selected=item.id},'已设为人物替换默认参考图')
  const remove=node(controls,'button','删除');remove.className='danger'
  remove.onclick=()=>{
   if(!confirm('删除「'+item.name+'」？如它是默认图，将同时取消默认。'))return
   galleryAction(data=>{
    data.items=data.items.filter(x=>x.id!==item.id)
    if(data.selected===item.id)data.selected=null
   },'已删除')
  }
 }
}
function findPicture(data,id){
 const item=data.items.find(x=>x.id===id)
 if(!item)throw Error('图片已被删除，请刷新图库。')
 return item
}
async function validatePhoto(file){
 if(file.size>1e7)throw Error('每张图片不能超过 10 MB')
 if(/hei[cf]/i.test(file.type)||/\.hei[cf]$/i.test(file.name)){
  file=await jpeg(file)
 }
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>1e7)throw Error('请选择 10 MB 以内的 JPG、PNG、WebP 或 HEIC 图片')
 const img=new Image();img.src=URL.createObjectURL(file)
 try{await img.decode()}catch{throw Error('无法读取图片')}finally{URL.revokeObjectURL(img.src)}
 return file
}
async function uploadPictures(files){
 const items=[],errors=[]
 $('pickPhoto').disabled=true
 try{
  for(const f of files){
   try{
    const name=f.name.replace(/\.[^.]+$/,'').trim().slice(0,60)||'参考图'
    items.push({id:pictureId(),name,file:await photoBytes(await validatePhoto(f))})
   }catch(e){errors.push(f.name+' · '+e.message)}
  }
  if(items.length)await updateGallery(data=>data.items.push(...items))
  photoMessage(['已添加 '+items.length+' 张',...errors].join('，'))
 }catch(e){photoMessage(e.message)}finally{$('pickPhoto').disabled=false}
}
$('pickPhoto').onclick=()=>$('defaultFile').click()
$('defaultFile').onchange=e=>{const files=[...e.target.files];e.target.value='';uploadPictures(files)}
$('unset').onclick=()=>galleryAction(data=>{data.selected=null},'已取消默认参考图')
async function appendScenePictures(scene,files){
 const results=[]
 for(const kind of [topKind]){
  for(const [i,id] of scene[kind].entries()){
   const label=(kind==='person'?'人物替换':'AI 视频编辑')+' '+String(i+1).padStart(2,'0')
   try{
    if(lookupSlot(id)){results.push([label,'正在提交']);continue}
    if(!panels.has(id))setup(id,scene,kind,i)
    const card=panels.get(id)
    await card.ready
    results.push([label,await card.appendPictures(files)])
   }catch{results.push([label,'素材读取失败'])}
  }
 }
 const skipped=results.filter(([,reason])=>reason)
 return '已添加到 '+(results.length-skipped.length)+' / '+results.length+' 个任务'+
  (skipped.length?'。未完成 '+skipped.map(([label,reason])=>label+'（'+reason+'）').join('、'):'')
}
async function choosePictures(room,accept,report){
 const scene=activeScene(),all=$('applyScene')
 $('sceneScope').textContent=titleOf(scene)+' · 当前类型 '+scene[topKind].length+' 个任务。批量追加会跳过提交中或名额不足的任务。'

 const box=$('galleryPicker'),grid=$('pickerGrid'),ok=$('applyPictures'),chosen=[]
 const current=await local('gallery')
 applyGallery(current)
 clearPictures(grid)
 function refresh(){
  all.disabled=ok.disabled=!chosen.length
  $('pickerCount').textContent='已选 '+chosen.length+' / '+room
  for(const [i,b] of [...grid.children].entries()){
   const pos=chosen.indexOf(items[i])
   b.setAttribute('aria-pressed',String(pos>=0))
   b.disabled=pos<0&&chosen.length>=room
   b.lastChild.textContent=(pos>=0?(pos+1)+' · ':'')+items[i].name
  }
 }
 const items=gallery.items
 for(const item of items){
  const b=node(grid,'button','')
  picture(b,item);node(b,'span',item.name)
  b.onclick=()=>{
   const i=chosen.indexOf(item)
   if(i>=0)chosen.splice(i,1);else chosen.push(item)
   refresh()
  }
 }
 refresh()
 if(!items.length)node(grid,'small','图库为空，请先在「素材库」中上传参考图。')
 ok.onclick=()=>{box.close();accept(chosen.map(galleryFile))}
 all.onclick=async()=>{
  if(!chosen.length||all.disabled)return
  const files=chosen.map(galleryFile)
  all.disabled=ok.disabled=true
  const close=box.querySelector('[data-close]')
  close.disabled=true
  box.oncancel=e=>e.preventDefault()
  grid.inert=true
  all.textContent='正在添加…'
  try{report(await appendScenePictures(scene,files))}
  finally{
   grid.inert=false;close.disabled=false;box.oncancel=null
   all.textContent='添加到该场景全部任务'
   box.close()
  }
 }
 box.onclose=()=>{clearPictures(grid);ok.onclick=all.onclick=null}
 box.showModal()
}
async function boot(){
 workspace=await api('workspace')
 if(requestedMain)displayPreset(null,'edit',editTypes[+requestedMain])
 else if(videoPage)displayPreset(imagePresetEditor?undefined:workspace.presets.find(p=>presetCategory(p)===presetKind),presetKind)
 try{
  const id=+localStorage.getItem('studio:scene')
  if(sceneBy(id))sceneId=id
  storage=db
  await initGallery()
 }catch{msg('本地草稿或默认图片暂不可用，请检查浏览器存储权限。')}
 await imageStudio.init()
 if(videoPage){openPane(currentPane);updateFilters();await sync();return}
 await sync()
 const saved=localStorage.getItem('gxn:kind')
 await selectType(['person','edit','image'].includes(saved)?saved:activeScene().kind,saved?null:sceneId)
 refreshBalance()
}

const imageStudio=(()=>{
 const fixed={'1:1':['1024x1024','2048x2048'],'9:16':['800x1424','1584x2816'],'16:9':['1424x800','2816x1584'],'3:4':['864x1152','1776x2368'],'4:3':['1152x864','2368x1776'],'2:3':['832x1248','1664x2496'],'3:2':['1248x832','2496x1664'],'21:9':['1568x672','3136x1344']}
 const encode=file=>new Promise((resolve,reject)=>{
  const r=new FileReader()
  r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('读取图片失败'));r.readAsDataURL(file)
 })
 // Provider contract: model capabilities, quote, create, poll, trusted result URL.
 const providers={
  siray:{
   name:'Siray AI',
   models:{
    seed:{name:'Seedream 5.5 Spicy',prefix:'bytedance/seedream-5.5',limit:10,prices:{'1k':.02,'2k':.035},input:.007,fixed},
    h3:{name:'MiniMax H3 Image Spicy',prefix:'minimax/minimax-h3-image',edit:'edit',limit:16,prices:{'1k':.033,'2k':.033,'4k':.099},input:.0088},
    wan:{name:'Wan 2.7 Image Spicy',prefix:'alibaba/wan-2.7-image',limit:9,prices:{'1k':.03,'2k':.03},input:0}
   },
   quote(m,d,n){return m.prices[d.size]+n*m.input},
   async request(body,task){
    const path='images/generations/async'+(task?'/'+encodeURIComponent(task):'')
    return cloud(path,body,keys.siray||'',{provider:'siray',model:body?.model||''})
   },
   async create(m,d,files){
    const mode=d.mode==='edit'?(m.edit||'i2i'):'t2i'
    const body={model:m.prefix+'-'+mode+'-spicy',prompt:d.text.trim()}
    if(m.fixed)body.size=m.fixed[d.ratio][d.size==='2k'?1:0]
    else Object.assign(body,{size:d.size,aspect_ratio:d.ratio})
    if(mode!=='t2i')body.images=await Promise.all(files.map(encode))
    const result=await this.request(body)
    if(!result.task_id)throw Error('平台未返回任务编号')
    return result.task_id
   },
   async poll(id){
    const data=await this.request(null,id)
    if(data.status==='FAILURE'||data.status==='FAILED')return {error:data.fail_reason||'平台生成失败'}
    if(data.status!=='SUCCESS')return {progress:data.progress,stage:['QUEUED','NOT_START','SUBMITTED'].includes(data.status)?'等待生成':'生成中'}
    const url=new URL(data.outputs[0])
    if(url.protocol!=='https:'||!url.hostname.endsWith('.siray.ai'))throw Error('请从 Siray 控制台查看结果')
    return {url:url.href,cost:data.cost_usd}
   }
  }
 }
 const button=(box,label,action,cls='')=>{
  const b=node(box,'button',label);b.className=cls
  b.onclick=async()=>{try{await action()}catch(e){msg(e.message)}}
  return b
 }
 const row=box=>{const r=node(box,'div','');r.className='row';return r}
 function options(el,items,value){
  el.replaceChildren(...Object.entries(items).map(([id,name])=>new Option(name,id)))
  el.value=Object.hasOwn(items,value)?value:Object.keys(items)[0]
  return el.value
 }
 const names=items=>Object.fromEntries(Object.entries(items).map(([key,m])=>[key,m.name]))
 const modes={edit:'图片编辑',text:'文字生图'}
 const scenes=new Map(),records=new Map(),polling=new Set()
 let enabled=false,db
 function save(j,remove=false){
  return new Promise((resolve,reject)=>{
   const tx=db.transaction(['jobs','files'],'readwrite'),store=tx.objectStore('jobs'),files=tx.objectStore('files')
   const {file,...meta}=j
   if(remove){store.delete(j.id);files.delete(j.id)}
   else{
    if(file){files.put(file,j.id);meta.cached=true}
    store.put(meta)
   }
   tx.oncomplete=()=>{resolve();notifyTabs('image')};tx.onabort=()=>reject(Error('图片记录保存失败，请检查可用空间'))
  })
 }
 const fileOf=j=>new File([j.file.bytes],'GXN-'+j.time+'.'+j.file.type.split('/')[1],{type:j.file.type})
 function stage(el,j){
  const box=el.querySelector('.imStage')
  if(!box)return
  box.replaceChildren()
  const heading=row(box)
  node(heading,'strong',j.stage||'已提交')
  const match=String(j.progress??'').trim().match(/^(\d+(?:\.\d+)?)%?$/)
  const pct=match?Math.min(100,Number(match[1])):null
  node(heading,'b',pct==null?'':pct+'%')
  const bar=node(box,'progress','');bar.max=100
  if(pct!==null)bar.value=pct
  bar.setAttribute('aria-label','图片生成进度')
  const elapsed=node(box,'small','');elapsed.dataset.since=j.time
  tick(elapsed)
 }
 function tick(el){
  const seconds=Math.max(0,Math.floor((Date.now()-Number(el.dataset.since))/1000))
  el.textContent='已用时 '+Math.floor(seconds/60)+' 分 '+seconds%60+' 秒'
 }
 setInterval(()=>{if(!document.hidden)document.querySelectorAll('.imStage [data-since]').forEach(tick)},1000)
 function album(parent,j,note){
  const btn=button(parent,'保存到相册',async()=>{
   if(!j.file){
    note.textContent='云端图片暂未缓存，请打开原图后保存。'
    window.open(j.url,'_blank','noopener,noreferrer');return
   }
   btn.disabled=true
   try{
    const file=fileOf(j)
    if(navigator.canShare?.({files:[file]})&&navigator.share){
     note.textContent='在系统分享菜单选择「存储图像」'
     await navigator.share({files:[file]})
    }else note.textContent='请点预览，长按图片并选择「存储到照片」'
   }catch(e){note.textContent=e.name==='AbortError'?'':'请长按预览图片并选择「存储到照片」'}
   finally{btn.disabled=false}
  },'primary')
 }
 function preview(j,url){
  const dialog=node(document.body,'dialog','');dialog.className='imPreview'
  const head=row(dialog);node(head,'strong',j.model)
  button(head,'关闭 ×',()=>dialog.close(),'right')
  const img=node(dialog,'img','');img.alt='生成结果';img.src=url
  const actions=row(dialog),note=node(dialog,'small','')
  album(actions,j,note)
  const full=node(actions,'a','查看原图 ↗');full.href=url;full.target='_blank';full.rel='noopener noreferrer'
  dialog.onclose=()=>dialog.remove()
  dialog.showModal()
 }
 async function drawRecord(j){
  if(!videoPage&&(!enabled||j.scene!==sceneId))return
  const el=document.createElement('div');el.className='imRecord';el.id='img-'+j.id
  node(el,'strong',j.model+' · '+modes[j.mode])
  node(el,'small',new Date(j.time).toLocaleString()+' · '+j.size.toUpperCase()+' · '+j.ratio)
  const old=$(el.id)
  if(old){clearPictures(old);old.replaceWith(el)}else $('imList').prepend(el)
  if(j.url){
   if(j.cached&&!j.file){
    const file=await new Promise(resolve=>{
     const r=db.transaction('files').objectStore('files').get(j.id)
     r.onsuccess=()=>resolve(r.result);r.onerror=()=>resolve(null)
    })
    if(!el.isConnected)return
    j={...j,file}
   }
   const a=node(el,'a','');a.href=j.file?URL.createObjectURL(fileOf(j)):j.url;a.target='_blank';a.rel='noopener noreferrer'
   const img=node(a,'img','')
   if(!j.file&&!j.cached&&cacheToggle.checked&&!j.attempted&&!polling.has(j.id)){
    j.attempted=true
    if(j.note?.includes('未能缓存')||!j.note)queueMicrotask(()=>poll(j))
   }
   img.referrerPolicy='no-referrer';img.src=a.href;img.alt='查看生成图片'
   const actions=row(el),note=node(el,'small','')
   note.className='imNote';note.setAttribute('role','status')
   actions.classList.add('imActions')
   a.onclick=e=>{e.preventDefault();preview(j,a.href)}
   button(actions,'预览',()=>preview(j,a.href))
   album(actions,j,note)
   const controls=row(el)
   const link=node(controls,'a',j.file?'下载图片 ↓':'打开云端图片 ↗')
   link.href=a.href;link.target='_blank';link.rel=a.rel
   if(j.file){
    link.download=fileOf(j).name
    const add=button(controls,'存入图库',async()=>{
     add.disabled=true
     try{await updateGallery(g=>g.items.push({id:pictureId(),name:'GXN '+new Date(j.time).toLocaleString(),file:j.file}));add.textContent='已存入图库'}
     catch(e){add.disabled=false;throw e}
    })
    if(!videoPage)button(controls,'继续编辑',()=>addCard(fileOf(j)))
   }else button(controls,'重新获取',()=>poll(j,true))
  }
  if(!j.url&&!j.error){
   node(el,'div','').className='imStage'
   stage(el,j)
  }
  if(j.error||j.note)node(el,'small',j.error||j.note)
  const details=node(el,'details','')
  node(details,'summary',Number.isFinite(j.cost)?'实扣 $'+j.cost:'预估 $'+j.price.toFixed(4)+' · 任务详情')
  node(details,'div',j.text);node(details,'small',j.id)
  if(j.note&&!j.url&&!j.error)button(el,'查询进度',()=>poll(j))
  if(j.url||j.error)button(el,'删除记录',async()=>{
   if(!confirm('删除本机的这条图片记录？'))return
   await save(j,true);records.delete(j.id);clearPictures(el);el.remove()
  },'flat')
 }
 const cacheToggle=$('autoImages')
 cacheToggle.checked=localStorage.getItem('gxn:autoImages')!=='off'
 cacheToggle.onchange=()=>localStorage.setItem('gxn:autoImages',cacheToggle.checked?'on':'off')
 async function imageBlob(url){
  const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),25000)
  try{
   const response=await fetch(url,{signal:ac.signal,credentials:'omit',referrerPolicy:'no-referrer'})
   if(!response.ok)throw Error('图片下载失败 HTTP '+response.status)
   const blob=await response.blob()
   if(!blob.size||blob.size>50000000)throw Error('图片为空或超过 50 MB')
   const head=new Uint8Array(await blob.slice(0,12).arrayBuffer())
   const ascii=String.fromCharCode(...head)
   const type=head[0]===255&&head[1]===216?'jpeg':ascii.startsWith('\x89PNG')?'png':ascii.startsWith('RIFF')&&ascii.endsWith('WEBP')?'webp':ascii.startsWith('GIF8')?'gif':''
   if(!type)throw Error('返回内容不是支持的图片')
   const file=blob.slice(0,blob.size,'image/'+type)
   const img=new Image();img.src=URL.createObjectURL(file)
   try{await img.decode()}catch{throw Error('图片数据不完整')}finally{URL.revokeObjectURL(img.src)}
   return file
  }catch(e){
   if(e.name==='AbortError')throw Error('图片下载超时')
   if(e instanceof TypeError)throw Error('网络中断或云端限制跨域读取')
   throw e
  }finally{clearTimeout(timer)}
 }
 const pause=ms=>new Promise(r=>setTimeout(r,ms))
 let pending=Promise.resolve()
 async function cacheImage(j){
  for(let attempt=0;attempt<=3;attempt++){
   if(!records.has(j.id))return
   try{
    if(attempt){
     const el=$('img-'+j.id)
     j.stage='重新获取图片 '+attempt+'/3'
     if(el)stage(el,j)
     await pause(800*2**(attempt-1))
     const fresh=await providers[j.provider].poll(j.id)
     if(fresh.url)j.url=fresh.url
    }
    j.file=await photoBytes(await imageBlob(j.url))
    j.bytes=j.file.bytes.byteLength
    j.note=''
    return
   }catch(e){j.note=e.message+'，请打开云端图片保存'}
  }
 }
 async function poll(j,manual=false){
  if(polling.has(j.id))return
  polling.add(j.id)
  try{
   const state=await providers[j.provider].poll(j.id)
   if(state.stage){
    const recovered=!!j.note
    Object.assign(j,state,{note:'',retry:0})
    const el=$('img-'+j.id)
    if(recovered)drawRecord(j)
    else if(el)stage(el,j)
    return
   }
   if(state.url){
    j.stage='正在保存图片';j.progress=100
    const el=$('img-'+j.id);if(el)stage(el,j)
   }
   Object.assign(j,state,{note:''})
   if(j.url&&(manual||cacheToggle.checked)){
    pending=pending.catch(()=>{}).then(()=>cacheImage(j))
    await pending
   }else if(j.url)j.note='已关闭自动缓存，可点「重新获取」手动保存到本机'
   if(!records.has(j.id))return
   try{await save(j)}catch(e){
    if(!j.file)throw e
    delete j.file;delete j.bytes;j.cached=false
    j.note='本机存储失败，请检查空间并及时保存云端图片'
    await save(j)
   }
   if(j.file){j.cached=true;delete j.file}
   if($('options').open)updateSize()
  }catch(e){j.note=e.message; j.retry=Date.now()+30000}
  finally{polling.delete(j.id)}
  drawRecord(j)
 }
 function resume(){
  if(document.hidden)return
  for(const j of records.values())if(!j.url&&!j.error&&!(j.retry>Date.now()))poll(j)
 }
 async function init(){
  try{
   db=await new Promise((resolve,reject)=>{
    const req=indexedDB.open('gxn-images-'+location.pathname.replace(/index\.html$/,''),2)
    req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('jobs'))req.result.createObjectStore('jobs',{keyPath:'id'});req.result.createObjectStore('files')}
    req.onblocked=()=>msg('请关闭旧版 GXN 标签页以升级图片记录')
    req.onsuccess=()=>{req.result.onversionchange=()=>req.result.close();resolve(req.result)};req.onerror=()=>reject(req.error)
   })
   await reload()
   $('options').addEventListener('toggle',updateSize)
   $('config').addEventListener('click',updateSize)
   resume();setInterval(resume,5000)
  }catch{msg('图片记录暂不可用，请检查本机存储权限')}
 }
 async function reload(){
   if(!db)return
   const jobs=await new Promise((resolve,reject)=>{
    const req=db.transaction('jobs').objectStore('jobs').getAll()
    req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)
   })
   records.clear()
   for(const j of jobs)records.set(j.id,j)
   if(videoPage||enabled)historyList()
 }
 async function updateSize(){
  if(!db)return
  let size=0
  await new Promise((resolve,reject)=>{
   const r=db.transaction('files').objectStore('files').openCursor()
   r.onsuccess=()=>{const cursor=r.result;if(!cursor)return resolve();size+=cursor.value.bytes.byteLength;cursor.continue()}
   r.onerror=reject
  }).catch(()=>{size=null})
  $('imageUsage').textContent=size==null?'无法统计图片占用':'图片缓存 '+(size/1048576).toFixed(1)+' MB'
 }
 function historyList(){
  clearPictures($('imList'))
  const jobs=[...records.values()].filter(j=>videoPage||j.scene===sceneId).sort((a,b)=>b.time-a.time)
  let start=0
  const more=button($('imList'),'显示更多图片',next,'flat')
  function next(){
   const batch=jobs.slice(start,start+12)
   for(const j of batch){
    drawRecord(j)
    const item=$('img-'+j.id)
    if(item)$('imList').append(item)
   }
   start+=batch.length
   if(start<jobs.length)$('imList').append(more);else more.remove()
   if(!jobs.length)node($('imList'),'small','还没有生成图片')
  }
  next()
 }
 function makeCard(group,d){
  const el=document.createElement('div');el.className='imCard'
  const head=row(el),title=node(head,'strong','图片任务')
  const select=(parent,name)=>{const s=node(parent,'select','');s.setAttribute('aria-label',name);return s}
  const mode=node(head,'div','');mode.className='imMode'
  mode.setAttribute('role','radiogroup');mode.setAttribute('aria-label','图片任务类型')
  for(const [value,label] of Object.entries(modes)){
   const wrap=node(mode,'label',''),radio=node(wrap,'input','')
   radio.type='radio';radio.name='im-mode-'+d.uid;radio.value=value
   node(wrap,'span',label)
   radio.onchange=()=>{if(radio.checked){d.mode=value;configure()}}
  }
  const tools=row(el),vendor=select(tools,'图片供应商'),model=select(tools,'图片模型')
  const size=select(tools,'图片分辨率'),ratio=select(tools,'图片画幅')
  const refs=node(el,'div',''),actions=row(refs),count=node(actions,'small','')
  const input=node(actions,'input','');input.type='file';input.hidden=true;input.multiple=true;input.accept='image/png,image/jpeg,image/webp,image/heic,image/heif'
  const strip=node(refs,'div','');strip.className='imRefs'
  const presets=node(el,'div',''),bar=row(presets)
  node(bar,'strong','提示词预设')
  const create=node(bar,'a','＋ 新建预设')
  create.href='#presets-image';create.target='_blank';create.rel='noopener';create.className='imCreate'
  const words=node(presets,'div','');words.className='chips imWords'
  function chips(){
   words.replaceChildren()
   const items=workspace.presets.filter(p=>p.category==='image')
   if(!items.length)node(words,'small','暂无图片预设')
   for(const p of items){
    button(words,p.name,()=>{
     const next=[prompt.value.trim(),p.text].filter(Boolean).join('\n')
     if(next.length>prompt.maxLength)throw Error('提示词超出长度限制')
     prompt.value=next;prompt.oninput()
    })
   }
  }
  chips()
  const prompt=node(el,'textarea','');prompt.maxLength=8000;prompt.value=d.text;prompt.setAttribute('aria-label','图片提示词')
  const foot=row(el),quote=node(foot,'small',''),info=node(el,'small','');info.setAttribute('role','status')
  const provider=()=>providers[d.provider],spec=()=>provider().models[d.model]
  const files=()=>d.mode==='edit'?d.photos.map(p=>galleryFile(p)):[]
  const price=()=>provider().quote(spec(),d,d.mode==='edit'?d.photos.length:0)
  function persist(){local('imageDraft:'+d.uid,d).catch(e=>info.textContent=e.message)}
  function update(){
   const n=d.mode==='edit'?d.photos.length:0
   quote.textContent='预估 $'+price().toFixed(4)+' / 张 · 按常规价，实扣以平台为准'
   count.textContent='参考图 '+n+' / '+spec().limit+' · 第 1 张为原图'
   go.disabled=busy||!db||!d.text.trim()||(d.mode==='edit'&&(!n||n>spec().limit))
   if(n>spec().limit)info.textContent='参考图超过模型上限，请移除多余图片'
  }
  function paint(){
   clearPictures(strip)
   if(d.mode==='edit')d.photos.forEach((p,i)=>{
    const wrap=node(strip,'div','');picture(wrap,p)
    const bar=row(wrap);node(bar,'small',String(i+1))
    if(i)button(bar,'←',()=>{d.photos.splice(i-1,0,...d.photos.splice(i,1));paint()})
    button(bar,'×',()=>{d.photos.splice(i,1);paint()})
   })
   update();persist()
  }
  async function append(list){
   if(list.length+d.photos.length>spec().limit)throw Error('最多 '+spec().limit+' 张参考图')
   const items=[]
   for(const f of list)items.push({name:f.name,file:await photoBytes(await validatePhoto(f))})
   if(items.length+d.photos.length>spec().limit)throw Error('图片过多')
   d.photos.push(...items);paint()
  }
  button(actions,'＋ 上传图片',()=>input.click())
  input.onchange=async()=>{try{await append([...input.files])}catch(e){info.textContent=e.message}finally{input.value=''}}
  button(actions,'从图库选择',()=>{
   const box=node(document.body,'dialog',''),top=row(box)
   node(top,'strong','选择参考图');button(top,'关闭',()=>box.close(),'right')
   const grid=node(box,'div','');grid.className='photoGrid'
   if(!gallery.items.length)node(grid,'small','图库为空，请先上传图片')
   for(const item of gallery.items){
    const btn=button(grid,'',async()=>{box.close();try{await append([galleryFile(item)])}catch(e){info.textContent=e.message}})
    btn.className='galleryTile';picture(btn,item);node(btn,'small',item.name)
   }
   box.onclose=()=>{clearPictures(grid);box.remove()};box.showModal()
  })
  let busy=false
  function configure(){
   for(const radio of mode.querySelectorAll('input'))radio.checked=radio.value===d.mode
   d.provider=options(vendor,names(providers),d.provider)
   d.model=options(model,names(provider().models),d.model)
   const m=spec(),ratios=Object.keys(fixed)
   if(!m.fixed)ratios.push('4:5','5:4','1:2','2:1','1:3','3:1','9:21')
   d.size=options(size,Object.fromEntries(Object.keys(m.prices).map(k=>[k,k.toUpperCase()])),m.prices[d.size]?d.size:'2k')
   d.ratio=options(ratio,Object.fromEntries(ratios.map(k=>[k,k])),d.ratio)
   refs.hidden=d.mode==='text'
   prompt.placeholder=refs.hidden?'描述想生成的画面、风格和构图':'描述想修改的部分，以及希望保留的细节'
   info.textContent='';paint()
  }
  for(const [key,sel] of Object.entries({provider:vendor,model,size,ratio}))sel.onchange=()=>{d[key]=sel.value;configure()}
  prompt.oninput=()=>{d.text=prompt.value;update();persist()}
  const go=button(foot,'生成图片',async()=>{
   if(busy||go.disabled)return
   const list=files(),m=spec(),cost=price()
   if(list.reduce((n,f)=>n+f.size,0)>90000000)throw Error('参考图合计需小于 90 MB')
   busy=true;info.textContent='正在提交…'
   const controls=el.querySelectorAll('button,textarea,select,input')
   controls.forEach(x=>x.disabled=true)
   let id
   try{
    id=await provider().create(m,d,list)
    const j={id,scene:group.id,provider:d.provider,model:m.name,mode:d.mode,size:d.size,ratio:d.ratio,text:d.text,time:Date.now(),price:cost}
    records.set(id,j);await save(j);if(enabled&&sceneId===j.scene)historyList()
    info.textContent='已提交，请在图片记录查看进度';poll(j)
   }catch(e){info.textContent=(id?'已受理 '+id+' · ':'')+e.message+'。请核对平台记录，未自动重提。'}
   finally{busy=false;controls.forEach(x=>x.disabled=false);update()}
  },'primary right imGo')
  button(head,'移除',async()=>{
   if(!confirm('移除本任务草稿？已生成的图片会保留。'))return
   group.cards=group.cards.filter(c=>c.el!==el);group.save()
   clearPictures(strip);el.remove();await local('imageDraft:'+d.uid,undefined)
  },'flat right')
  configure();group.cards.push({el,d,append,chips});return group.cards.at(-1)
 }
 function groupFor(id){
  if(!scenes.has(id)){
   const group={id,cards:[],save(){return local('imageSlots:'+id,this.cards.map(c=>c.d.uid)).catch(e=>msg(e.message))}}
   group.ready=(async()=>{
    const slots=await local('imageSlots:'+id)||[]
    for(const uid of slots){const d=await local('imageDraft:'+uid);if(d)makeCard(group,d)}
   })()
   scenes.set(id,group)
  }
  return scenes.get(id)
 }
 async function addCard(file){
  const group=groupFor(sceneId);await group.ready
  const card=makeCard(group,{uid:pictureId(),mode:'edit',provider:'siray',model:'seed',size:'2k',ratio:'9:16',text:'',photos:[]})
  group.save()
  if(group.id===sceneId&&enabled){$('imDesk').append(card.el);card.el.scrollIntoView({block:'nearest'})}
  if(file)await card.append([file])
 }
 async function display(){
  if(videoPage)return
  for(const id of ['panels','resetScene','startScene','videos','load'])$(id).hidden=enabled
  $('imDesk').hidden=$('imHistory').hidden=!enabled
  $('toVideos').textContent=enabled?'图片记录 ↓':'我的视频 ↓'
  $('toVideos').onclick=()=>$(enabled?'imHistory':'videos').scrollIntoView({behavior:'smooth'})
  for(const b of $('types').children)b.setAttribute('aria-pressed',String(b.dataset.kind===(enabled?'image':activeScene().kind)))
  if(!enabled)return
  historyList();$('imDesk').replaceChildren()
  try{
   const group=groupFor(sceneId);await group.ready
   if(group.id!==sceneId||!enabled)return
   if(!group.cards.length)await addCard()
   $('imDesk').replaceChildren(...group.cards.map(c=>c.el))
  }catch(e){msg(e.message)}
 }
 function switchTo(value){enabled=value}
 function refreshPresets(){for(const group of scenes.values())for(const card of group.cards)card.chips()}
 return {reload,refreshPresets,running:id=>[...records.values()].filter(j=>(id==null||j.scene===id)&&!j.url&&!j.error).length,init,display,switchTo,add:addCard,active:()=>enabled}
})()

// Disposable cloud copies are separate from imported, mixed and original media.
const movieCache=(()=>{
 const auto=$('autoVideos'),days=$('cacheDays'),gb=$('cacheGB'),usage=$('videoUsage')
 const queued=new Set(),refreshing=new Map(),cooldown=new Map(),failed=new Map()
 const index=()=>transaction(s=>s.getAll(IDBKeyRange.bound('vcmeta:','vcmeta:~')))
 const cap=()=>Number(gb.value)*1e9
 const age=()=>Number(days.value)*86400000
 const cut=()=>Math.max(Number(localStorage.getItem('gxn:cleared')||0),Number(localStorage.getItem('gxn:evicted')||0))
 const available=j=>j&&j.end&&j.cloudUrl&&!j.localCopy&&j.task&&j.state==='已完成'
 auto.checked=localStorage.getItem('gxn:videos')!=='off'
 for(const el of [days,gb]){
  const value=localStorage.getItem('gxn:'+el.id)
  if([...el.options].some(o=>o.value===value))el.value=value
  el.onchange=async()=>{localStorage.setItem('gxn:'+el.id,el.value);await prune();sync()}
 }
 auto.onchange=()=>{localStorage.setItem('gxn:videos',auto.checked?'on':'off');failed.clear();sync()}
 const urlMap=new Map()
 function release(id){
  if(urlMap.has(id))URL.revokeObjectURL(urlMap.get(id))
  urlMap.delete(id)
  if(cacheId===id){cacheId='';pendingFile=null}
 }
 async function prune(clear=false){
  const entries=(await index()).sort((a,b)=>b.finished-a.finished)
  let size=0
  const remove=[]
  for(const entry of entries){
   if(clear||entry.time+age()<Date.now()||size+entry.size>cap()){
    remove.push(entry.id)
    if(!clear&&entry.finished>cut())localStorage.setItem('gxn:evicted',String(entry.finished))
   }
   else size+=entry.size
  }
  if(remove.length)await transaction(s=>{for(const id of remove){s.delete('vcmeta:'+id);s.delete('vcdata:'+id)}},true)
  for(const id of remove)release(id)
  usage.textContent='视频缓存 '+(size/1e6).toFixed(1)+' MB / '+gb.value+' GB'
 }
 $('config').addEventListener('click',()=>prune().catch(()=>usage.textContent='缓存统计失败'))
 $('clearVideos').onclick=async()=>{
  if(!confirm('清除自动缓存的视频副本？再次播放需要联网，云端链接可能失效。原片、图库、任务和本机成片都将保留。'))return
  localStorage.setItem('gxn:cleared',String(Date.now()))
  await prune(true);await sync()
 }
 function renew(j,manual=false){
  if(refreshing.has(j.id))return refreshing.get(j.id)
  if(!manual&&cooldown.get(j.id)>Date.now())return Promise.reject(Error('自动刷新已尝试，请稍后重试'))
  cooldown.set(j.id,Date.now()+60000)
  const run=refreshMovie(j).finally(()=>refreshing.delete(j.id))
  refreshing.set(j.id,run)
  return run
 }
 const limit=2
 const waiting=[]
 let running=0
 function drainQueue(){
  while(running<limit&&waiting.length){
   const j=waiting.shift()
   running++
   const work=()=>download(j)
   const run=navigator.locks?navigator.locks.request('gxn-cache-'+j.id,{ifAvailable:true},lock=>lock&&work()):work()
   run.catch(e=>failed.set(j.id,{until:Date.now()+300000,note:e.message})).finally(()=>{
    running--;queued.delete(j.id);drainQueue()
   })
  }
 }
 function eligible(j){
  return available(j)&&auto.checked&&j.end*1000>Math.max(cut(),Date.now()-age())&&!j.localPending&&!j.continuedFrom
 }
 function enqueue(j){
  if(!eligible(j)||queued.has(j.id)||urlMap.has(j.id)||failed.get(j.id)?.until>Date.now())return
  queued.add(j.id);waiting.push(j);drainQueue()
 }
 async function download(j){
  if(!eligible(j)||await get('vcmeta:'+j.id))return
  let blob,url=j.cloudUrl
  for(let i=0;i<4;i++){
   if(!eligible(find(j.id)))return
   try{
    if(i){
     await sleep(1000*2**(i-1))
     if(i===1||i===3)url=await renew(j,true)
    }
    const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),90000)
    try{
     const res=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:ac.signal})
     if(!res.ok)throw Error('视频下载失败 HTTP '+res.status)
     blob=await res.blob()
    }finally{clearTimeout(timer)}
    if(!blob.size||blob.type.startsWith('text/'))throw Error('云端文件不可用')
    if(!blob.type.startsWith('video/'))blob=blob.slice(0,blob.size,'video/mp4')
    let checkTimer
    try{await Promise.race([inspect(blob),new Promise((_,reject)=>{checkTimer=setTimeout(()=>reject(Error('视频解码超时')),18000)})])}
    finally{clearTimeout(checkTimer)}
    break
   }catch(e){if(i===3)throw Error(e instanceof TypeError?'网络异常或云端限制下载':e.message)}
  }
  if(!eligible(find(j.id)))return
  if(blob.size>cap())throw Error('文件超过视频缓存上限')
  const data=await packFile(blob)
  await transaction(s=>{
   const r=s.get('job:'+j.id)
   r.onsuccess=()=>{
    if(!eligible(r.result)||r.result.task!==j.task)return
    s.put(data,'vcdata:'+j.id)
    s.put({id:j.id,size:blob.size,time:Date.now(),finished:j.end*1000},'vcmeta:'+j.id)
   }
  },true)
  failed.delete(j.id)
  await prune()
  await sync()
 }
 async function show(visible){
  const entries=new Set((await index()).map(e=>e.id))
  for(const id of urlMap.keys())if(id!==playing&&(!entries.has(id)||!visible.some(j=>j.id===id&&available(j))))release(id)
  for(const j of visible){
   if(!available(j))continue
   if(!entries.has(j.id)){enqueue(j);continue}
   if(urlMap.has(j.id)||playing===j.id)continue
   const v=document.querySelector('article[data-id="'+j.id+'"] video')
   if(v&&!v.paused)continue
   const file=await get('vcdata:'+j.id)
   if(file)urlMap.set(j.id,URL.createObjectURL(file))
  }
 }
 async function repair(j,v,report){
  if(!available(j)||v.dataset.repairing)return
  v.dataset.repairing='1'
  const src=v.src
  report('正在更新播放链接…')
  try{
   if(urlMap.has(j.id)){
    release(j.id)
    await transaction(s=>{s.delete('vcdata:'+j.id);s.delete('vcmeta:'+j.id)},true)
   }
   const url=await renew(j)
   if(!v.isConnected||v.src!==src)return
   if(v===$('result')&&playing!==j.id)return
   v.src=url;v.load()
   if(v===$('result')){$('save').href=url;v.play().catch(()=>{})}
   report('已更新播放链接')
  }catch{report('播放异常，请刷新链接')}
  finally{delete v.dataset.repairing}
 }
 setInterval(()=>{if(!document.hidden)prune().catch(()=>{})},3600000)
 return {show,enqueue,renew,repair,prune,release,url:id=>urlMap.get(id),note:id=>failed.get(id)?.note||''}
})()
await movieCache.prune().catch(()=>{})

await boot()
{
 if(!videoPage)await resume()
 setInterval(()=>{if(!document.hidden)sync().then(()=>{if(!videoPage)drain(true)})},3000)
 setInterval(()=>{if(!document.hidden&&!videoPage)refreshBalance()},60000)
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden){readWorkspace().then(sync).catch(e=>msg(e.message));if(!videoPage)refreshBalance()}
 })
}

// Export only named text fields. No jobs, media, links or credentials.
{
 const box=document.createElement('section')
 box.innerHTML='<h3>提示词迁移</h3><div class="row"><label><input type="checkbox" checked> 提示词预设</label><label><input type="checkbox" checked> 编辑主提示词</label><label><input type="checkbox" checked> 任务草稿</label></div><div class="row"><button id="exportWords">打包导出提示词</button><span role="status"></span></div><p>仅导出文字，草稿将作为预设导入。文件为明文，请保存到“我的 iPad”并妥善保管。</p>'
 $('options').children[0].after(box)
 const [presets,main,drafts]=box.querySelectorAll('input'),status=box.querySelector('span')
 const btn=box.querySelector('button')
 btn.onclick=async()=>{
  btn.disabled=true
  try{
   const w=await get('workspace2')||workspace,items=[],seen=new Set()
   const add=(category,name,text,kind='preset')=>{
    if(typeof text!=='string'||!text.trim())return
    const k=JSON.stringify([category,kind,kind==='main'?name:'',text.trim()])
    if(seen.has(k))return
    seen.add(k);items.push({category,name,text,kind})
   }
   if(presets.checked)for(const p of w.presets)add(p.category||'person',p.name,p.text)
   if(main.checked)for(const name of editTypes.slice(1))add('edit',name,w.mainPrompts?.[name],'main')
   if(drafts.checked)for(const s of w.scenes){
    for(const category of ['person','edit'])for(const slot of s[category]||[]){
     const d=JSON.parse(localStorage.getItem('card:'+slot)||'null')
     if(!d)continue
     const name='草稿 '+s.id+' · '+slot
     for(const [mode,p] of d.prompts||[]){
      const value=[...(p.chosen||[]).map(v=>v.text),p.extra].filter(Boolean).join('\n\n')
      add(category,name+' '+mode,value)
     }
     if(!d.prompts?.length)add(category,name,d.words)
    }
    for(const id of await local('imageSlots:'+s.id)||[]){
     const d=await local('imageDraft:'+id)
     add('image','图片草稿 '+s.id+' · '+(items.length+1),d?.text)
    }
   }
   if(!items.length)throw Error('所选范围没有已保存的提示词')
   const file=new Blob([JSON.stringify({format:'gxn-prompts-1',items})],{type:'application/json'})
   const link=document.createElement('a')
   link.download='GXN-prompts-'+Date.now()+'.json';link.href=URL.createObjectURL(file)
   box.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
   status.textContent='已打包 '+items.length+' 条，请查看浏览器下载。'
  }catch(e){status.textContent=e.message}
  finally{btn.disabled=false}
 }
}
})().catch(e=>{document.getElementById('status').textContent='初始化失败，请检查浏览器存储权限。'+e.message})
