const {related,featured,social,crumb}=require('./discovery.cjs')
const fs=require('node:fs')
const {services,slugs,notice,advice,additions,troubleshooting}=require('./services.js')
const base='https://dbttrackerindia.pages.dev'
const save=(path,text)=>fs.writeFileSync(path,text)
const info=require('./info.cjs')
const urls=[base+'/']
const tips=[
 'If you are checking whether an application was approved, start where you applied. A payment enquiry is useful once the scheme directs you to PFMS.|आवेदन की मंज़ूरी जानने के लिए पहले उसी पोर्टल पर जाएँ जहाँ आवेदन किया था। योजना से निर्देश मिलने पर भुगतान की जानकारी के लिए PFMS खोलें।',
 'Compare the instalment period on the screen with the one you expected. A previous payment entry may refer to a different period.|स्क्रीन पर किस्त की अवधि उस अवधि से मिलाएँ जिसकी आप जानकारी चाहते हैं। पुराना भुगतान किसी दूसरी अवधि का हो सकता है।',
 'Check the portal name on your acknowledgement. A state scholarship receipt may point to a different website. Keep the academic year handy.|रसीद पर पोर्टल का नाम देखें। राज्य छात्रवृत्ति की रसीद पर दूसरी वेबसाइट हो सकती है। शैक्षणिक वर्ष की जानकारी पास रखें।',
 'Read the heading on the application receipt. If it says Gramin or PMAY-G, look for the rural housing service on your receipt before continuing.|आवेदन की रसीद पर शीर्षक पढ़ें। ग्रामीण या PMAY-G लिखा है तो आगे बढ़ने से पहले रसीद पर ग्रामीण आवास सेवा का पता देखें।',
 'Decide whether you want to check an application or report crop damage. Looking up an application does not submit a damage report.|पहले तय करें कि आवेदन की स्थिति देखनी है या फसल के नुकसान की सूचना देनी है। आवेदन की स्थिति देखने से नुकसान की रिपोर्ट दर्ज नहीं होती।',
 'This route is for a new LPG connection. If you already applied, check the provider named on your receipt before starting another application.|यह विकल्प नए एलपीजी कनेक्शन के लिए है। पहले आवेदन कर चुके हैं तो नया आवेदन शुरू करने से पहले रसीद पर गैस कंपनी का नाम देखें।'
]
tips.push(...[...additions,...troubleshooting].map(row=>row[6]))
let blocks='', picks=''
for(const [j,lang] of ['en','hi'].entries()){
 const tr=v=>v.split('|')[j]
 const other=j?'en':'hi'
 const path=(i,l=lang)=>'/'+l+'/'+slugs[i]+'/'
 const policies='<div class="policies">'+Object.entries(info).map(([key,[title]])=>`<a href="/${lang}/${key}/">${tr(title)}</a>`).join('')+'</div>'
 for(const [key,[heading,intro,...sections]] of Object.entries(info)){
  const dir=lang+'/'+key+'/'
  const url=base+'/'+dir
  urls.push(url)
  fs.mkdirSync(dir,{recursive:true})
  save(dir+'index.html',`<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${tr(heading)} | DBT Tracker India</title>
<meta name="description" content="${tr(intro)}"><link rel="canonical" href="${url}">
${['en','hi'].map(l=>`<link rel="alternate" hreflang="${l}" href="${base}/${l}/${key}/">`).join('')}
<link rel="stylesheet" href="/style.css"></head><body>
<header><a class="brand" href="/"><b>✓</b> DBT Tracker <span>India</span></a><a style="margin-left:auto" href="/${other}/${key}/" lang="${other}">${j?'English':'हिन्दी'}</a></header>
<main class="guide"><article><small>${tr('Updated 26 December 2026|अपडेट 26 दिसंबर 2026')}</small>
<h1>${tr(heading)}</h1><p>${tr(intro)}</p>
${sections.map(([title,body])=>`<h2>${tr(title)}</h2><p>${tr(body)}</p>`).join('')}
${key==='privacy'?'<a class="read" href="https://www.cloudflare.com/privacypolicy/">Cloudflare Privacy Policy ↗</a>':''}
</article><footer><a href="/#directory">← ${tr('All services|सभी सेवाएँ')}</a>${policies}</footer></main></body></html>`)
 }
 const topicLink=slug=>{
  const n=slugs.indexOf(slug)
  if(n<0)throw Error(slug)
  return '<a href="'+path(n)+'">'+tr(services[n][1])+'</a>'
 }
 picks+='<div data-language="'+lang+'" '+(j?'hidden':'')+'><h2>'+tr('Common questions|अक्सर पूछे गए सवाल')+'</h2><div class="picks">'+featured.map(topicLink).join('')+'</div></div>'
 const links=services.map(([name],i)=>'<a href="'+path(i)+'">'+tr(name)+'</a>')
 blocks+='<div data-language="'+lang+'" '+(j?'hidden':'')+'><h2>'+tr('Step-by-step guides|चरण-दर-चरण गाइड')+'</h2><div class="links">'+links.join('')+'</div>'+policies+'</div>'
 services.forEach(([name,desc,host,steps],i)=>{
 const url=base+path(i)
 urls.push(url)
 const title=i>=16?tr(desc):tr(name)+' · '+tr(desc)
 const list=tr(steps).split(/(?<=[.।]) +/).map(x=>'<li>'+x+'</li>').join('')
 fs.mkdirSync('.'+path(i),{recursive:true})
 save('.'+path(i)+'index.html',`<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | DBT Tracker India</title>
${social(title,tr(tips[i]),url,lang)}
${crumb(title,url,base)}
<meta name="description" content="${tr(tips[i])}"><link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${base+path(i,'en')}"><link rel="alternate" hreflang="hi" href="${base+path(i,'hi')}">
<link rel="stylesheet" href="/style.css"></head><body>
<header><a class="brand" href="/"><b>✓</b> DBT Tracker <span>India</span></a><a style="margin-left:auto" href="${path(i,other)}" lang="${other}">${j?'English':'हिन्दी'}</a></header>
<main class="guide"><a class="read" href="/#directory">← DBT Tracker India</a><article><small>${tr(name)}</small><h1>${tr(desc)}</h1><p>${tr(tips[i])}</p>
<h2>${tr('On the official website|आधिकारिक वेबसाइट पर')}</h2><ol>${list}</ol>
<h2>${tr('If you get stuck|समस्या आए तो')}</h2><p>${tr(advice[i])}</p>
${slugs[i]==='aadhaar-bank-seeding'?'<a class="read" href="https://uidai.gov.in/hi/direct-benefit-transfer">UIDAI · DBT FAQ ↗</a>':''}
<p>${tr(notice)}</p><a class="go" href="https://${host}" rel="noreferrer" target="_blank">${tr('Open|खोलें')} ${host.split('/')[0]} ↗</a></article>
<div class="sharebar"><button id="share">${tr('Share or copy link|लिंक साझा या कॉपी करें')}</button><button onclick="window.print()">${tr('Print guide|प्रिंट करें')}</button></div><script src="/services.js" defer></script><script src="/saved.js" defer></script><script src="/share.js" defer></script>
<h2>${tr('Related guides|संबंधित गाइड')}</h2><div class="links">${related(slugs[i]).map(topicLink).join('')}</div>
<footer><a href="/#directory">← ${tr('All services|सभी सेवाएँ')}</a>${policies}</footer></main></body></html>`)
 })
}
const html=fs.readFileSync('index.html','utf8')
save('index.html',html.replace(/<!-- picks -->[\s\S]*?<!-- end picks -->/,'<!-- picks -->'+picks+'<!-- end picks -->').replace(/<!-- guides -->[\s\S]*?<footer>/,'<!-- guides -->'+blocks+'<footer>'))
save('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n')
save('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'<url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>')
