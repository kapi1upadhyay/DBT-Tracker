const topics=[
 ['pfms','payment-pending','credit-missing','aadhaar-bank-seeding','jan-dhan'],
 ['pm-kisan','missing-instalment','pm-kisan-registration-number','crop-insurance','aadhaar-bank-seeding'],
 ['scholarships','nsp-otr-login','scholarship-delay','odisha-scholarship','wb-svmcm'],
 ['digilocker','bihar-rtps','kerala-edistrict','up-kanya-sumangala','scholarships'],
 ['myscheme','pmay-urban','ujjwala','eshram','pmsby','jan-dhan']
]
const featured=['pm-kisan-registration-number','aadhaar-bank-seeding','nsp-otr-login','missing-instalment','credit-missing','scholarship-delay']
function related(slug){
 const group=topics.filter(t=>t.includes(slug)).flatMap(t=>t.filter(x=>x!==slug))
 return [...new Set(group)].slice(0,4)
}
function esc(s){
 return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
}
function social(title,desc,url,lang){
 return `<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}"><meta property="og:site_name" content="DBT Tracker India">
<meta property="og:type" content="article"><meta property="og:locale" content="${lang}_IN">
<meta name="twitter:card" content="summary">`
}
function crumb(title,url,base){
 const itemListElement=['DBT Tracker India',title].map((name,i)=>({'@type':'ListItem',position:i+1,name,item:i?url:base+'/'}))
 return '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement}).replaceAll('<','\\u003c')+'</script>'
}
module.exports={related,featured,social,crumb,esc}
