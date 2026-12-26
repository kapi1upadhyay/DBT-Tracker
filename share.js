const shareButton=document.querySelector('#share')
const shareUrl=document.querySelector('link[rel=canonical]').href
const hindi=document.documentElement.lang==='hi'
shareButton.onclick=async()=>{
 try{
  if(navigator.share){
   await navigator.share({title:document.title,url:shareUrl})
   return
  }
  await navigator.clipboard.writeText(shareUrl)
  shareButton.textContent=hindi?'लिंक कॉपी हुआ':'Link copied'
 }catch(error){
  if(error.name!=='AbortError')window.prompt(hindi?'लिंक कॉपी करें':'Copy link',shareUrl)
 }
}
