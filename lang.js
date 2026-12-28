const uiLang=(()=>{let l;try{l=localStorage.getItem('kolmet.language')}catch{}return ['bn','hi'].includes(l)?l:'en'})()
document.documentElement.lang=uiLang
const pick=(en,bn,hi)=>uiLang==='bn'?bn:uiLang==='hi'?hi:en
const labels=new Map()
const vocab=`
Home|হোম|होम
Plan|যাত্রা|यात्रा
Map|মানচিত্র|नक्शा
3D train|৩ডি ট্রেন|3D ट्रेन
Install|ইনস্টল|इंस्टॉल
Language|ভাষা|भाषा
About|পরিচিতি|परिचय
About Kolmet|কলমেট পরিচিতি|कोलमेट परिचय
Back to Kolkata|কলকাতায় ফিরুন|कोलकाता लौटें
Plan a journey|যাত্রার পরিকল্পনা|यात्रा की योजना
KOLKATA METRO|কলকাতা মেট্রো|कोलकाता मेट्रो
FROM|কোথা থেকে|कहाँ से
TO|কোথায়|कहाँ तक
Swap stations|স্টেশন অদলবদল|स्टेशन बदलें
Copy journey|যাত্রার বিবরণ কপি করুন|यात्रा कॉपी करें
Journey summary|যাত্রার বিবরণ|यात्रा विवरण
☆ Save trip|☆ সংরক্ষণ করুন|☆ सहेजें
★ Saved|★ সংরক্ষিত|★ सहेजा गया
My trips|আমার যাত্রা|मेरी यात्राएँ
★ My trips|★ আমার যাত্রা|★ मेरी यात्राएँ
Saved journeys|সংরক্ষিত যাত্রা|सहेजी गई यात्राएँ
Recent journeys|সাম্প্রতিক যাত্রা|हाल की यात्राएँ
Clear recent|ইতিহাস মুছুন|इतिहास मिटाएँ
No recent journeys.|সাম্প্রতিক যাত্রা নেই।|हाल की कोई यात्रा नहीं।
Select ☆ Save trip on a route to keep it here.|এখানে রাখতে যাত্রা সংরক্ষণ করুন।|यहाँ रखने के लिए यात्रा सहेजें।
Trips stay in this browser. Recent journeys include the last six routes you planned.|এই ব্রাউজারেই যাত্রা সংরক্ষিত থাকে। সাম্প্রতিক তালিকায় শেষ ছয়টি যাত্রা পাবেন।|यात्राएँ इसी ब्राउज़र में रहती हैं। हाल की सूची में पिछली छह यात्राएँ हैं।
Browser storage unavailable. Trips last only in this tab.|শুধু এই ট্যাবেই যাত্রা থাকবে।|यात्राएँ केवल इस टैब में रहेंगी।
Remove from saved journeys|সংরক্ষিত তালিকা থেকে সরান|सहेजी गई यात्राओं से हटाएँ
Save this journey|যাত্রা সংরক্ষণ করুন|यात्रा सहेजें
Removed from saved journeys.|সংরক্ষিত তালিকা থেকে সরানো হয়েছে।|सहेजी गई यात्राओं से हटाया गया।
Saved in My trips.|আমার যাত্রায় সংরক্ষিত।|मेरी यात्राओं में सहेजा गया।
Storage unavailable. Saved for this tab only.|শুধু এই ট্যাবের জন্য সংরক্ষিত।|केवल इस टैब में सहेजा गया।
Journey copied.|যাত্রার বিবরণ কপি হয়েছে।|यात्रा कॉपी की गई।
Copy the selected text below.|নীচের নির্বাচিত লেখা কপি করুন।|नीचे चुना गया पाठ कॉपी करें।
Choose a station|স্টেশন বাছুন|स्टेशन चुनें
Starting station|যাত্রা শুরুর স্টেশন|शुरुआती स्टेशन
Destination|গন্তব্য|गंतव्य
Station information|স্টেশনের তথ্য|स्टेशन की जानकारी
STATION INFORMATION|স্টেশনের তথ্য|स्टेशन की जानकारी
Station, airport or area|স্টেশন, বিমানবন্দর বা এলাকা|स्टेशन, हवाई अड्डा या इलाका
Search stations|স্টেশন খুঁজুন|स्टेशन खोजें
Close search|অনুসন্ধান বন্ধ করুন|खोज बंद करें
Close trips|যাত্রার তালিকা বন্ধ করুন|यात्राएँ बंद करें
No stations found. Try another name.|স্টেশন পাওয়া যায়নি। অন্য নাম লিখুন।|स्टेशन नहीं मिला। दूसरा नाम लिखें।
Start here|এখান থেকে|यहाँ से
End here|এখানে শেষ|यहाँ तक
EST. FARE|আনুমানিক ভাড়া|अनुमानित किराया
EST. TIME|আনুমানিক সময়|अनुमानित समय
One way · First train wait excluded|একমুখী · প্রথম ট্রেনের অপেক্ষা বাদে|एक तरफ़ · पहली ट्रेन का इंतज़ार शामिल नहीं
No metro-only route|শুধু মেট্রোয় যাওয়া যায় না|केवल मेट्रो से जाना संभव नहीं
You’ll need another form of transport between these lines.|এই দুই লাইনের মধ্যে অন্য যানবাহন লাগবে।|इन लाइनों के बीच दूसरे साधन की ज़रूरत होगी।
Same station|একই স্টেশন|एक ही स्टेशन
Choose a different destination.|অন্য গন্তব্য বাছুন।|दूसरा गंतव्य चुनें।
All stations|সব স্টেশন|सभी स्टेशन
Tap a station to set origin|শুরুর স্টেশন বাছতে ট্যাপ করুন|शुरुआती स्टेशन चुनने के लिए टैप करें
Tap a station to set destination|গন্তব্য বাছতে ট্যাপ করুন|गंतव्य चुनने के लिए टैप करें
Fit|পুরোটা|पूरा देखें
Zoom in|বড় করুন|बड़ा करें
Zoom out|ছোট করুন|छोटा करें
Schematic metro map|মেট্রোর রেখাচিত্র|मेट्रो का रेखाचित्र
· Schematic|· রেখাচিত্র|· रेखाचित्र
Blue|নীল|नीली
Green|সবুজ|हरी
Orange|কমলা|नारंगी
Yellow|হলুদ|पीली
Purple|বেগুনি|बैंगनी
Interchange|লাইন বদল|इंटरचेंज
Through station|মধ্যবর্তী স্টেশন|बीच का स्टेशन
Terminus|প্রান্তিক স্টেশন|अंतिम स्टेशन
How estimates work · Sources|হিসাব ও তথ্যসূত্র|गणना और स्रोत
Official fare matrix ↗|সরকারি ভাড়ার তালিকা ↗|आधिकारिक किराया सूची ↗
Station distances ↗|স্টেশনের দূরত্ব ↗|स्टेशन की दूरी ↗
Network extensions ↗|নেটওয়ার্ক সম্প্রসারণ ↗|नेटवर्क विस्तार ↗
Metro Railway Kolkata ↗|মেট্রো রেলওয়ে কলকাতা ↗|मेट्रो रेलवे कोलकाता ↗
December 2026 network snapshot. Blue Line service ends at Shahid Khudiram. Check|ডিসেম্বর ২০২৬। নীল লাইনের শেষ স্টেশন শহিদ ক্ষুদিরাম। যাত্রার আগে পরিবর্তন দেখুন|दिसंबर 2026। नीली लाइन शहीद खुदीराम तक है। यात्रा से पहले बदलाव देखें
for changes before travelling.|।|।
Change here for airport services on the Yellow Line.|বিমানবন্দরের জন্য এখানে হলুদ লাইনে উঠুন।|हवाई अड्डे के लिए यहाँ पीली लाइन लें।
Change between the north–south Blue Line and the east–west Green Line.|নীল ও সবুজ লাইনের মধ্যে এখানে বদল করুন।|यहाँ नीली और हरी लाइनों के बीच बदलें।
Orange Line only in this planner. No Blue Line interchange is assumed.|এখানে শুধু কমলা লাইন। নীল লাইনে বদল দেখানো হয়নি।|यहाँ केवल नारंगी लाइन है। नीली लाइन से बदलाव शामिल नहीं है।
Southern end of Blue Line service in this snapshot.|এই পরিকল্পনায় নীল লাইনের দক্ষিণ প্রান্ত।|इस योजना में नीली लाइन का दक्षिणी छोर।
Airport station. Allow extra time to reach your terminal.|বিমানবন্দর স্টেশন। টার্মিনালে পৌঁছতে বাড়তি সময় রাখুন।|हवाई अड्डा स्टेशन। टर्मिनल तक पहुँचने के लिए अतिरिक्त समय रखें।
For Howrah railway station. Howrah Maidan is a separate stop.|হাওড়া রেলস্টেশনের জন্য এখানে নামুন। হাওড়া ময়দান আলাদা স্টেশন।|हावड़ा रेलवे स्टेशन के लिए यहाँ उतरें। हावड़ा मैदान अलग स्टेशन है।
Western terminus. For the railway station, use Howrah.|পশ্চিম প্রান্ত। রেলস্টেশনের জন্য হাওড়ায় নামুন।|पश्चिमी छोर। रेलवे स्टेशन के लिए हावड़ा उतरें।
For Sealdah railway station.|শিয়ালদহ রেলস্টেশনের জন্য।|सियालदह रेलवे स्टेशन के लिए।
Suburban rail connection. For the airport, change at Noapara.|লোকাল ট্রেনের সংযোগ। বিমানবন্দরের জন্য নোয়াপাড়ায় বদল করুন।|लोकल रेल संपर्क। हवाई अड्डे के लिए नोआपाड़ा में बदलें।
Suburban rail connection. The Purple Line is separate from the Blue Line.|লোকাল ট্রেনের সংযোগ। বেগুনি ও নীল লাইন আলাদা।|लोकल रेल संपर्क। बैंगनी और नीली लाइनें अलग हैं।
Eastern terminus. No Orange Line interchange is assumed.|পূর্ব প্রান্ত। কমলা লাইনে বদল দেখানো হয়নি।|पूर्वी छोर। नारंगी लाइन का इंटरचेंज शामिल नहीं है।
Front|সামনে|सामने
Side|পাশ|बगल
Rear|পিছনে|पीछे
Reset|আগের অবস্থায়|रीसेट
Drag to orbit · Scroll to move|ঘোরাতে টানুন · চালাতে স্ক্রল করুন|घुमाने के लिए खींचें · चलाने के लिए स्क्रॉल करें
3D VIEW / CONCEPT COACH|৩ডি দৃশ্য / মডেল কামরা|3D दृश्य / मॉडल कोच
← Back to Kolkata|← কলকাতায় ফিরুন|← कोलकाता लौटें
AMBIENT RAIN|বৃষ্টি|बारिश
Pause rain|বৃষ্টি থামান|बारिश रोकें
Play rain|বৃষ্টি চালান|बारिश चलाएँ
KOLKATA / INDIA|কলকাতা / ভারত|कोलकाता / भारत
3D train ↗|৩ডি ট্রেন ↗|3D ट्रेन ↗
↑ REPLAY|↑ আবার দেখুন|↑ फिर देखें
Neither scene represents a verified route or live service.|দৃশ্যগুলি বাস্তব রুট বা সরাসরি পরিষেবার তথ্য নয়।|ये दृश्य किसी सत्यापित मार्ग या लाइव सेवा को नहीं दिखाते।
Interactive 3D metro coach|ইন্টার‌্যাক্টিভ ৩ডি মেট্রো কামরা|इंटरैक्टिव 3D मेट्रो कोच
Kolkata Metro approaching over the Hooghly|হুগলির উপরে কলকাতা মেট্রো|हुगली के ऊपर कोलकाता मेट्रो
`
for(const row of vocab.trim().split('\n')){const [en,bn,hi]=row.trim().split('|');labels.set(en,pick(en,bn,hi))}
const stationNames=[
'দক্ষিণেশ্বর|বরানগর|নোয়াপাড়া|দমদম|বেলগাছিয়া|শ্যামবাজার|শোভাবাজার সুতানুটি|গিরিশ পার্ক|মহাত্মা গান্ধী রোড|সেন্ট্রাল|চাঁদনি চক|এসপ্ল্যানেড|পার্ক স্ট্রিট|ময়দান|রবীন্দ্র সদন|নেতাজি ভবন|যতীন দাস পার্ক|কালীঘাট|রবীন্দ্র সরোবর|মহানায়ক উত্তম কুমার|নেতাজি|মাস্টারদা সূর্য সেন|গীতাঞ্জলি|কবি নজরুল|শহিদ ক্ষুদিরাম|হাওড়া ময়দান|হাওড়া|মহাকরণ|শিয়ালদহ|ফুলবাগান|সল্টলেক স্টেডিয়াম|বেঙ্গল কেমিক্যাল|সিটি সেন্টার|সেন্ট্রাল পার্ক|করুণাময়ী|সল্টলেক সেক্টর ৫|দমদম ক্যান্টনমেন্ট|যশোর রোড|জয় হিন্দ বিমানবন্দর|মাঝেরহাট|তারাতলা|বেহালা বাজার|বেহালা চৌরাস্তা|শখেরবাজার|ঠাকুরপুকুর|জোকা|কবি সুভাষ|সত্যজিৎ রায়|জ্যোতিরিন্দ্র নন্দী|কবি সুকান্ত|হেমন্ত মুখোপাধ্যায়|ভিআইপি বাজার|ঋত্বিক ঘটক|বরুণ সেনগুপ্ত|বেলেঘাটা',
'दक्षिणेश्वर|बरानगर|नोआपाड़ा|दमदम|बेलगछिया|श्यामबाज़ार|शोभाबाज़ार सुतानुटी|गिरीश पार्क|महात्मा गांधी रोड|सेंट्रल|चाँदनी चौक|एस्प्लेनेड|पार्क स्ट्रीट|मैदान|रवीन्द्र सदन|नेताजी भवन|जतिन दास पार्क|कालीघाट|रवीन्द्र सरोवर|महानायक उत्तम कुमार|नेताजी|मास्टरदा सूर्य सेन|गीतांजलि|कवि नज़रुल|शहीद खुदीराम|हावड़ा मैदान|हावड़ा|महाकरण|सियालदह|फूलबागान|सॉल्ट लेक स्टेडियम|बंगाल केमिकल|सिटी सेंटर|सेंट्रल पार्क|करुणामयी|सॉल्ट लेक सेक्टर 5|दमदम कैंटोनमेंट|जेसोर रोड|जय हिंद विमान बंदर|माझेरहाट|तारातला|बेहाला बाज़ार|बेहाला चौरास्ता|शखेरबाज़ार|ठाकुरपुकुर|जोका|कवि सुभाष|सत्यजीत रे|ज्योतिरिन्द्र नंदी|कवि सुकांत|हेमंत मुखोपाध्याय|वीआईपी बाज़ार|ऋत्विक घटक|वरुण सेनगुप्ता|बेलेघाटा'
].map(s=>s.split('|'))
const stationTerms=new Map()
function registerStations(graph){
 ;[...graph.keys()].forEach((s,i)=>{
 let bn=stationNames[0][i],hi=stationNames[1][i]
 labels.set(s,pick(s,bn,hi));stationTerms.set(s,[s,bn,hi])
 })
}
labels.set('Howrah Maidan',pick('Howrah Maidan','হাওড়া ময়দান','हावड़ा मैदान'))
const tr=s=>labels.get(s)||s
function localText(raw){
 if(uiLang==='en')return raw
 const s=raw.trim().replace(/\s+/g,' ')
 if(!s)return raw
 const p=(bn,hi)=>pick('',bn,hi)
 let t=tr(s),m
 if(labels.has(s))return raw.replace(raw.trim(),t)
 if(s.startsWith('Standard single'))t=p('প্রতি যাত্রীর একমুখী ভাড়া প্রতিটি লাইনের দূরত্ব অনুযায়ী যোগ করা হয়। নীল লাইনে ২, ৫, ১০ ও ২০ কিমির সীমা অনুযায়ী ভাড়া ₹৫, ₹১০, ₹১৫, ₹২০ ও ₹২৫। অন্য লাইনে ২, ৫ ও ১০ কিমির সীমা অনুযায়ী ₹৫, ₹১০, ₹২০ ও ₹৩০। হলুদ লাইনে এটি আনুমানিক। ছাড় ও সম্মিলিত ভাড়া আলাদা হতে পারে। স্টেশনে যাচাই করুন।','प्रति यात्री एकतरफ़ा किराये के लिए हर लाइन की दूरी का किराया जोड़ा जाता है। नीली लाइन में 2, 5, 10 और 20 किमी की सीमाओं पर किराये ₹5, ₹10, ₹15, ₹20 और ₹25 हैं। अन्य लाइनों में 2, 5 और 10 किमी की सीमाओं पर ₹5, ₹10, ₹20 और ₹30 हैं। पीली लाइन के लिए यह अनुमान है। छूट और संयुक्त किराया अलग हो सकते हैं। स्टेशन पर जाँचें।')
 else if(s.startsWith('We assume'))t=p('গতি ৩৯ কিমি/ঘণ্টা ধরে প্রতি স্টেশনে ৩০ সেকেন্ড যোগ করে প্রতি লাইনের সময় মিনিটে হিসাব করা হয়। লাইন বদলে হাঁটা ও অপেক্ষার জন্য ৭ মিনিট ধরা হয়। ঢোকা, বেরোনো, প্রথম ট্রেনের অপেক্ষা ও দেরি বাদ। এটি সময়সূচি নয়।','39 किमी/घंटा और प्रति स्टेशन 30 सेकंड मानकर हर लाइन का समय पूरे मिनट में निकाला जाता है। हर बदलाव के लिए 7 मिनट जोड़े जाते हैं। प्रवेश, निकास, पहली ट्रेन का इंतज़ार और देरी शामिल नहीं हैं। यह समय सारणी नहीं है।')
 else if(s.startsWith('Kolmet is'))t=p('কলমেট কলকাতা মেট্রোর একটি স্বতন্ত্র গাইড। প্রথম দৃশ্যটি এআই দিয়ে তৈরি। স্ক্রল করলে ট্রেন এগোয়। ৩ডি ট্রেন খুলে কামরাটি ঘুরিয়ে দেখুন।','कोलमेट कोलकाता मेट्रो की एक स्वतंत्र गाइड है। पहला दृश्य एआई से बनाया गया है। स्क्रॉल करने पर ट्रेन चलती है। 3D ट्रेन खोलकर कोच को घुमाकर देखें।')
 else if(s.startsWith('SCROLL TO MOVE'))t=s.replace('SCROLL TO MOVE',p('স্ক্রল করুন','स्क्रॉल करें'))
 else if(m=s.match(/^(\d+) stops? · (.+)$/))t=m[1]+p(' স্টেশন · ',' स्टेशन · ')+(m[2]==='Direct'?p('সরাসরি','सीधी यात्रा'):m[2].split(' ')[0]+p(' বার বদল',' बार बदलें'))
 else if(m=s.match(/^Ride (\d+) stops? to (.+) · (\d+) min$/))t=m[1]+p(' স্টেশন পরে নামুন · ',' स्टेशन बाद उतरें · ')+tr(m[2])+' · '+m[3]+p(' মিনিট',' मिनट')
 else if(m=s.match(/^(Board at|Change at|Next →|Towards|towards|From|To|Station information|Remove) (.+)$/)){
 let x=tr(m[2]);t=({'Board at':p('উঠুন · ','चढ़ें · '),'Change at':p('বদল করুন · ','बदलें · '),'Next →':p('পরের স্টেশন → ','अगला स्टेशन → '),From:tr('FROM')+' ',To:tr('TO')+' ','Station information':tr('Station information')+' ',Remove:p('সরান ','हटाएँ ')})[m[1]]
 t=t?t+x:x+p(' অভিমুখে',' की ओर')
 }
 else if(s.endsWith(' Line'))t=tr(s.slice(0,-5))+p(' লাইন',' लाइन')
 else if(s.includes(' → '))t=s.split(' → ').map(tr).join(' → ')
 else if(s.includes(' / ' )&&!labels.has(s))t=s.split(' / ').map(tr).join(' / ')
 else if(m=s.match(/^(Through station|Terminus) · (\d+) stops? to (.+) interchange$/))t=tr(m[1])+' · '+tr(m[3])+p(' পর্যন্ত ',' तक ')+m[2]+p(' স্টেশন',' स्टेशन')
 else if(/^[·₹\d]/.test(s))t=s.replace(' min riding',p(' মিনিট ট্রেনে',' मिनट ट्रेन में')).replace(' min changing',p(' মিনিট বদলাতে',' मिनट बदलने में')).replace(' min',p(' মিনিট',' मिनट')).replace(' km',p(' কিমি',' किमी')).replace(' of ',' / ')
 return raw.replace(raw.trim(),t)
}
function translateTree(root){
 if(uiLang==='en')return
 if(root.nodeType===3){
 if(!root.parentElement||root.parentElement.closest('style,script,option,select'))return
 let t=localText(root.data);if(t!==root.data)root.data=t
 return
 }
 if(root.nodeType!==1||root.matches('script,style,select,option'))return
 for(let k of ['placeholder','aria-label','title'])if(root.hasAttribute(k)){
 let value=root.getAttribute(k),t=localText(value);if(value!==t)root.setAttribute(k,t)
 }
 for(let n of root.childNodes)translateTree(n)
}
