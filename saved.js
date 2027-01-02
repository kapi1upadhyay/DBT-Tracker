const collection=(()=>{
 const key='dbt.saved',recent='dbt.recent'
 const read=k=>{
  try{
   const data=JSON.parse((k===recent?sessionStorage:localStorage).getItem(k)||'[]')
   return Array.isArray(data)?data.filter(x=>slugs.includes(x)):[]
  }catch{return []}
 }
 function write(k,values){
  try{(k===recent?sessionStorage:localStorage).setItem(k,JSON.stringify(values));return true}
  catch{return false}
 }
 const mark='<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><path d="M6 3H18V21L12 17L6 21Z"/></svg>'
 function bookmark(i,h,wide=false){
  const btn=document.createElement('button'),slug=slugs[i]
  btn.className='bookmark'+(wide?' wide':'')
  function sync(){
   const saved=read(key).includes(slug)
   const text=saved?(h?'हटाएँ':'Remove from saved'):(h?'गाइड सहेजें':'Save guide')
   btn.setAttribute('aria-pressed',saved)
   btn.title=text
   btn.setAttribute('aria-label',text+' · '+services[i][0].split('|')[+h])
   btn.innerHTML=mark+(wide?text:'')
  }
  btn.onclick=()=>{
   const all=read(key)
   if(!write(key,all.includes(slug)?all.filter(s=>s!==slug):[slug,...all])){
    alert(h?'ब्राउज़र में स्टोरेज उपलब्ध नहीं है।':'Browser storage is unavailable.');return
   }
   sync()
   if(document.querySelector('#library'))shelf(h)
  }
  sync()
  if(wide)window.addEventListener('pageshow',sync)
  return btn
 }
 function shelf(h){
  const saved=read(key),viewed=read(recent),panel=document.querySelector('#shelf')
  const lang=h?'hi':'en'
  const links=items=>items.map(s=>'<a href="/'+lang+'/'+s+'/">'+services[slugs.indexOf(s)][0].split('|')[+h]+'</a>').join('')
  document.querySelector('#library').innerHTML=mark+(h?'सहेजे':'Saved')+' ('+saved.length+')'
  panel.hidden=!saved.length&&!viewed.length
  panel.innerHTML=(saved.length?'<strong>'+(h?'सहेजी गई गाइड':'Your saved guides')+'</strong><div>'+links(saved)+'</div>':'')+
  (viewed.length?'<strong>'+(h?'इस टैब में हाल ही में':'Recently opened in this tab')+'</strong> <button id="forget">'+(h?'साफ़ करें':'Clear')+'</button><div>'+links(viewed)+'</div>':'')
  if(viewed.length)panel.querySelector('#forget').onclick=()=>{write(recent,[]);shelf(h)}
 }
 const tools=document.querySelector('.sharebar')
 if(tools){
  const slug=location.pathname.split('/')[2]
  if(slugs.includes(slug)){
   write(recent,[slug,...read(recent).filter(x=>x!==slug)].slice(0,3))
   tools.prepend(bookmark(slugs.indexOf(slug),document.documentElement.lang==='hi',true))
  }
 }
 return {bookmark,shelf}
})()
