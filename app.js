const $=s=>document.querySelector(s)
let hi=localStorage.language==='hi', filter=0, region=0, broadened=false
const tr=v=>v.split('|')[+hi]
const categories=['All|सभी','Payments|भुगतान','Farmers|किसान','Education|शिक्षा','Housing|आवास','Cooking gas|रसोई गैस','Documents|दस्तावेज़','More schemes|अन्य योजनाएँ']
const coreSlugs=new Set(['pfms','pm-kisan','scholarships','pmay-urban','crop-insurance','ujjwala'])
const idx=slug=>{
 const i=slugs.indexOf(slug)
 if(i<0)throw new Error('Unknown guide slug: '+slug)
 return i
}
function show(content){
 $('article').innerHTML=content
 $('article h2').id='dialogTitle'
 if(!$('dialog').open) $('dialog').showModal()
 $('dialog').scrollTop=0
 $('dialog form button').focus()
}
function guide(i){
 const [name,,url,steps]=services[i]
 show('<small>'+tr('OFFICIAL PORTAL|आधिकारिक पोर्टल')+'</small><h2>'+tr(name)+'</h2><p>'+tr(steps)+'</p><p>'+tr(notice)+'</p><a class="go" target="_blank" rel="noopener noreferrer" href="https://'+url+'">'+tr('Open |खोलें ')+url.split('/')[0]+' ↗</a><a class="read" href="/'+(hi?'hi':'en')+'/'+slugs[i]+'/'+'">'+tr('Read full guide|पूरी गाइड पढ़ें')+' →</a>')
}
const terms={
 'pfms':'pfms public financial management dbt status tracker know your payment भुगतान ट्रैकर पीएफएमएस',
 'pm-kisan':'pm kisan samman nidhi farmer kist kisht 2000 installment ekyc किसान सम्मान निधि',
 'scholarships':'nsp national scholarship portal student renewal fresh स्कॉलरशिप छात्रवृत्ति',
 'pmay-urban':'pmay pm awas yojana urban makan ghar housing subsidy आवास मकान घर',
 'crop-insurance':'pmfby fasal bima yojana crop insurance damage loss krishi rakshak फसल बीमा',
 'ujjwala':'pmuy ujjwala lpg gas cylinder connection ujjawala गैस सिलेंडर उज्ज्वला',
 'bihar-rtps':'bihar rtps serviceplus jati aay niwas caste income residence certificate बिहार प्रमाणपत्र',
 'kerala-edistrict':'kerala edistrict certificate application status verification केरल प्रमाणपत्र',
 'odisha-scholarship':'odisha state scholarship portal prerna post matric ओडिशा छात्रवृत्ति',
 'up-kanya-sumangala':'up uttar pradesh kanya sumangala mksy girl child यूपी कन्या सुमंगला',
 'wb-svmcm':'west bengal wb svmcm swami vivekananda scholarship renewal पश्चिम बंगाल छात्रवृत्ति',
 'eshram':'eshram e shram card uan unorganised worker labour ईश्रम कार्ड श्रमिक',
 'jan-dhan':'pmjdy jan dhan zero balance bank account khata जन धन खाता',
 'digilocker':'digilocker marksheet certificate document board issued डिजिलॉकर मार्कशीट प्रमाणपत्र',
 'myscheme':'myscheme find schemes state eligibility yojana योजना खोज',
 'pmsby':'pmsby suraksha bima yojana accident insurance 20 rs सुरक्षा बीमा दुर्घटना',
 'missing-instalment':'pm kisan samman nidhi kist kisht nahi aayi ayi paisa nahi mila किस्त नहीं आई पीएम किसान',
 'pm-kisan-registration-number':'pm kisan registration number kaise pata kare bhul gaye mobile no पंजीकरण नंबर',
 'aadhaar-bank-seeding':'aadhaar aadhar bank link status check kaise kare dbt npci mapping आधार लिंक स्टेटस',
 'nsp-otr-login':'nsp scholarship otr login application id kaise check kare छात्रवृत्ति लॉगिन',
 'credit-missing':'payment successful but not credited paisa nahi aaya khate me paise नहीं आया',
 'payment-pending':'pfms dbt pending payment status paisa kab aayega भुगतान लंबित',
 'scholarship-delay':'scholarship ka paisa nahi aaya kab aayega छात्रवृत्ति नहीं आई'
}
function results(){
 const normalize=s=>s.toLowerCase().replace(/[\s-]/g,'')
 const raw=$('input').value.trim()
 const words=raw?raw.split(/\s+/).map(normalize):[]
 $('#cards').replaceChildren()
 services.forEach(([name,desc,url,steps,aliases,color,path],i)=>{
 const corpus=normalize([name,desc,aliases,terms[slugs[i]]||'',...groups[i].map(n=>categories[n])].join('|'))
 if((region && states[i]!==region)||(filter && !groups[i].includes(filter))||!words.every(w=>corpus.includes(w)))return
 const isCore=coreSlugs.has(slugs[i])
 const b=document.createElement(isCore?'button':'a')
 if(!isCore)b.href='/'+(hi?'hi':'en')+'/'+slugs[i]+'/'
 b.className='card'
 b.innerHTML='<svg aria-hidden="true" style="background:'+color+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="none"><path d="'+path+'"/></svg><span><strong>'+tr(name)+'</strong><em>'+tr(desc)+'</em></span><i>→</i>'
 if(isCore)b.onclick=()=>guide(i)
 const tile=document.createElement('div')
 tile.className='tile'
 tile.append(b,collection.bookmark(i,hi))
 $('#cards').append(tile)
 })
 $('#seeResults').hidden=!raw
 $('#seeResults').textContent=$('#cards').children.length+tr(' results ↓| परिणाम ↓')
 $('#count').textContent=$('#cards').children.length+tr(' guides| गाइड')
 const noteEl=$('#filterNote')
 noteEl.hidden=!broadened
 if(broadened)noteEl.textContent=tr('No match in the selected filter — showing results across all categories and states.|चुने गए फ़िल्टर में परिणाम नहीं मिला — सभी श्रेणियों और राज्यों में खोजे गए परिणाम दिख रहे हैं।')
 if(!$('#cards').children.length){
 $('#cards').innerHTML='<p>'+tr('No matching services.|कोई सेवा नहीं मिली।')+' <button style="text-decoration:underline">'+tr('Reset search|खोज साफ़ करें')+'</button></p>'
 $('#cards button').onclick=()=>{region=filter=0;broadened=false;$('input').value='';render();$('input').focus()}
 }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function motion(){
 const paused=reduced.matches||localStorage.motion==='off'
 document.body.classList.toggle('paused',paused)
 const btn=$('#motion')
 btn.hidden=reduced.matches
 btn.textContent=paused?'▶':'Ⅱ'
 btn.title=tr(paused?'Play animation|एनीमेशन चलाएँ':'Pause animation|एनीमेशन रोकें')
 btn.setAttribute('aria-label',btn.title)
}
reduced.onchange=motion
$('#motion').onclick=()=>{localStorage.motion=localStorage.motion==='off'?'on':'off';motion()}
$('#library').onclick=()=>{
 collection.shelf(hi)
 if($('#shelf').hidden)show('<h2>'+tr('Your saved guides|सहेजी गई गाइड')+'</h2>'+tr('Select the bookmark on any guide to keep it in this browser. You can remove it with the same button.|गाइड को इस ब्राउज़र में रखने के लिए बुकमार्क दबाएँ। उसी बटन से इसे हटा सकते हैं।'))
 else $('#shelf').scrollIntoView({block:'start'})
}
window.addEventListener('pageshow',event=>{if(event.persisted)render()})
window.addEventListener('storage',()=>{hi=localStorage.language==='hi';render()})
function render(){
 collection.shelf(hi)
 motion()
 document.documentElement.lang=hi?'hi':'en'
 document.querySelectorAll('[data-language]').forEach(el=>el.hidden=el.dataset.language!==(hi?'hi':'en'))
 renderHelp()
 $('#region').innerHTML=regions.map((v,i)=>'<option value="'+i+'">'+tr(v)+'</option>').join('')
 $('#region').value=region
 $('#region').setAttribute('aria-label',tr('State-specific guides|राज्य की गाइड'))
 const labels={'#skip':'Skip to services|सीधे सेवाओं पर जाएँ','#check':'Check eligibility|पात्रता जाँचें','#solve':'Missing payment?|भुगतान नहीं मिला?','#local':'State guides|राज्य की गाइड','#alertTitle':'PFMS service notice · 23 Dec 2026|पीएफएमएस सूचना · 23 दिसंबर 2026','#update':'PFMS reported a DBT Status Tracker outage. Check its homepage for the latest notice.|पीएफएमएस ने DBT Status Tracker बंद होने की सूचना दी थी। ताज़ा जानकारी होम पेज पर देखें।','#payment':'Payment guide →|भुगतान गाइड →','#helpTag':'QUICK HELP|त्वरित सहायता','#helpTitle':'Unsure where to start?|कहाँ से शुरू करें?','#finder':'Find my portal →|मेरा पोर्टल खोजें →','#browse':'Explore services|सेवाएँ','#about':'About|परिचय','#lang':'हिन्दी|English','#tag':'DBT  /  INDEPENDENT GUIDE|डीबीटी  /  स्वतंत्र गाइड','h1':'Find your benefit guide|अपनी योजना की गाइड खोजें','#sub':'Find the right government portal for your payment or application.|भुगतान या आवेदन की स्थिति देखने के लिए सही सरकारी पोर्टल खोजें।','#directory h2':'Explore services|सेवाएँ देखें','footer':notice}
 for(const [s,v] of Object.entries(labels))$(s).textContent=tr(v)
 $('input').placeholder=tr('Search schemes|योजना खोजें')
 $('input').setAttribute('aria-label',$('input').placeholder)
 $('#filters').replaceChildren()
 categories.forEach((v,i)=>{
 const b=document.createElement('button')
 b.textContent=tr(v)
 b.setAttribute('aria-pressed',i===filter)
 b.onclick=()=>{filter=i;broadened=false;render();$('#filters').children[i].focus({preventScroll:true})}
 $('#filters').append(b)
 })
 results()
}
$('#lang').onclick=()=>{hi=!hi;localStorage.language=hi?'hi':'en';render()}
$('#about').onclick=()=>location.assign(hi?'/hi/about/':'/en/about/')
$('input').oninput=()=>{
 broadened=false
 results()
 if($('input').value.trim() && !$('#cards .card') && (region||filter)){
  region=filter=0
  broadened=true
  render()
 }
}
$('#seeResults').onclick=()=>{$('input').blur();$('#directory').scrollIntoView()}
$('input').onkeydown=e=>{if(e.key==='Enter')$('#seeResults').onclick()}
const questions=[
 ['Can I check a payment here?|क्या यहाँ भुगतान देख सकते हैं?', 'We explain where to check. Only the official service can show your personal record. Do not type account numbers or OTPs into search.|हम सही पोर्टल खोजने में मदद करते हैं। व्यक्तिगत रिकॉर्ड केवल सरकारी सेवा पर देखें। खोज में खाता नंबर या ओटीपी न डालें।'],
 ['Which service should I use for a scholarship?|छात्रवृत्ति के लिए कौन सी सेवा चुनें?', 'For an application submitted through NSP, start in the Students section there. If your institution uses a state portal, follow the link on your receipt. Use PFMS for a payment enquiry when directed by your scheme.|NSP से आवेदन किया है तो Students अनुभाग खोलें। राज्य पोर्टल से आवेदन किया है तो रसीद पर दिया लिंक देखें। योजना के निर्देश पर भुगतान के लिए PFMS खोलें।'],
 ['What if the tracker is unavailable?|ट्रैकर न खुले तो क्या करें?', 'Check the latest notice on the official homepage. A service outage tells you nothing about approval or payment. Try the scheme portal or its official help desk.|सरकारी होम पेज पर नई सूचना पढ़ें। सेवा बंद होने से आवेदन या भुगतान की स्थिति पता नहीं चलती। योजना का पोर्टल या उसका सहायता केंद्र देखें।']
]
function renderHelp(){
 $('#faq').innerHTML=questions.map(([q,a])=>'<details><summary>'+tr(q)+'</summary><p>'+tr(a)+'</p></details>').join('')
}
$('#payment').onclick=()=>guide(idx('pfms'))
$('#finder').onclick=()=>{
 const tasks=[
  ['pfms','A general payment enquiry|भुगतान की सामान्य जानकारी'],
  ['pm-kisan','A PM-KISAN instalment|पीएम किसान की किस्त'],
  ['scholarships','A scholarship application|छात्रवृत्ति का आवेदन'],
  ['pmay-urban','An urban housing assessment|शहरी आवास का आवेदन'],
  ['crop-insurance','A crop insurance policy|फसल बीमा पॉलिसी'],
  ['ujjwala','A new LPG connection|नया गैस कनेक्शन']
 ]
 show('<h2>'+tr('What do you need help with?|आपको किसमें मदद चाहिए?')+'</h2>'+tasks.map(([,task])=>'<button class="choice">'+tr(task)+' →</button>').join(''))
 document.querySelectorAll('.choice').forEach((button,i)=>button.onclick=()=>{
  guide(idx(tasks[i][0]))
  const back=document.createElement('button')
  back.textContent=tr('← Choose another service|← दूसरी सेवा चुनें')
  back.onclick=$('#finder').onclick
  $('article').append(back)
 })
}
const openGuide=slug=>location.assign('/'+(hi?'hi':'en')+'/'+slug+'/')
$('#region').onchange=e=>{
 region=Number(e.target.value)
 filter=0
 broadened=false
 $('input').value=''
 render()
}
function menu(title,items,choose,note=''){
 show('<h2>'+tr(title)+'</h2><p>'+note+'</p>'+items.map(item=>'<button class="choice">'+tr(item)+' →</button>').join(''))
 document.querySelectorAll('.choice').forEach((b,i)=>b.onclick=()=>choose(i))
}
$('#local').onclick=()=>menu('Choose your state|राज्य चुनें',regions.slice(1).concat('Other states · myScheme|अन्य राज्य · माईस्कीम'),i=>{
 if(i===regions.length-1)return openGuide('myscheme')
 $('dialog').close()
 $('#region').value=i+1
 $('#region').dispatchEvent(new Event('change'))
 $('#directory').scrollIntoView()
})
const solveRoutes=[
 ['missing-instalment','A PM-KISAN instalment is missing|पीएम किसान की किस्त नहीं मिली'],
 ['payment-pending','My status says pending|स्थिति लंबित है'],
 ['credit-missing','Payment successful but no credit|सफल भुगतान पर राशि नहीं मिली'],
 ['scholarship-delay','My scholarship is delayed|छात्रवृत्ति में देरी'],
 ['pfms','I cannot open the tracker|ट्रैकर नहीं खुलता']
]
$('#solve').onclick=()=>menu('Where are you stuck?|समस्या कहाँ है?',solveRoutes.map(([,label])=>label),i=>openGuide(solveRoutes[i][0]),tr('Use the latest message on your receipt or portal. Do not share account numbers.|रसीद या पोर्टल का आखिरी संदेश देखें। खाता संख्या साझा न करें।'))
const checks=[
 ['ujjwala',['Is the applicant a woman aged 18 or older?|क्या आवेदक महिला की आयु कम से कम 18 वर्ष है?','Is the household without an LPG connection?|क्या परिवार में कोई एलपीजी कनेक्शन नहीं है?','Can the household provide the required poverty declaration?|क्या परिवार निर्धारित गरीबी घोषणा दे सकता है?']],
 ['eshram',['Are you at least 16 years old?|क्या आपकी आयु कम से कम 16 वर्ष है?','Do you work in the unorganised sector?|क्या आप असंगठित क्षेत्र में काम करते हैं?']],
 ['jan-dhan',['Are you applying for a first bank account as an unbanked person?|क्या आपका कोई बैंक खाता नहीं है और आप पहला खाता चाहते हैं?']]
]
$('#check').onclick=()=>menu('Basic eligibility check|प्रारंभिक पात्रता जाँच',checks.map(([slug])=>services[idx(slug)][0]),n=>{
 const [slug,qs]=checks[n]
 const index=idx(slug)
 const answer=[]
 function ask(){
  const k=answer.length
  if(k<qs.length){
   menu(qs[k],['Yes|हाँ','No|नहीं','Unsure|पता नहीं'],i=>{answer.push(i);ask()},(k+1)+' / '+qs.length+' · '+tr(services[index][0]))
  }else{
   const title=answer.includes(1)?'A condition may not match|एक शर्त पूरी नहीं लगती':answer.includes(2)?'Check the missing details|अधूरी जानकारी जाँचें':'Possible match|संभावित पात्रता'
   menu(title,['Read the scheme guide|योजना की गाइड पढ़ें','Other options · myScheme|अन्य विकल्प · माईस्कीम'],i=>openGuide(i?'myscheme':slug),qs.map((q,i)=>tr(q)+' <b>'+tr(['Yes|हाँ','No|नहीं','Unsure|पता नहीं'][answer[i]])+'</b>').join('<br>')+'<br><br>'+tr('Only these conditions were checked. See the official rules for exclusions, documents and final eligibility.|केवल इन शर्तों की जाँच हुई। अपवाद, दस्तावेज़ और अंतिम पात्रता के लिए सरकारी नियम देखें।'))
  }
  const reset=document.createElement('button')
  reset.className='read'
  reset.textContent=tr('Start over|फिर से शुरू करें')
  reset.onclick=$('#check').onclick
  $('article').append(reset)
 }
 ask()
},tr('Answers stay in this check. The scheme authority decides eligibility.|जवाब केवल इस जाँच में रहते हैं। पात्रता का निर्णय संबंधित विभाग करता है।'))
render()
