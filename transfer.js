// Dedicated worker for temporary HTTPS media URLs. No API key is passed here.
self.onmessage=async({data:{url,file}})=>{
 try{
  const u=new URL(url)
  if(u.protocol!=='https:'||u.username||u.password||u.port)throw Error()
  const res=await fetch(u,{method:file?'PUT':'GET',body:file,credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'})
  if(!res.ok)throw Error()
  if(file){
   const json=await res.json().catch(()=>null)
   postMessage({url:json?.metadata?.url})
  }else{
   const blob=await res.blob()
   if(!blob.size||blob.type.startsWith('text/'))throw Error()
   postMessage({blob})
  }
 }catch{postMessage({failed:true})}
}
