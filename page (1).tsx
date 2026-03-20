// ╔══════════════════════════════════════════════════════════════╗
// ║  NEWS NEPAL — Full Single-File Version with Article Reader  ║
// ║  Save as: src/app/page.tsx                                  ║
// ║  Also needed: src/app/layout.tsx (see layout.tsx file)      ║
// ╚══════════════════════════════════════════════════════════════╝
"use client";

import { useState, useMemo, useCallback, useEffect } from "react";

// ─────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────
interface Article {
  id: number;
  title: string;
  category: Category;
  content: string;
  image: string;
  author: string;
  views: number;
  ts: number;
  breaking: boolean;
  readTime?: number; // minutes
  tags?: string[];
}

type Category = "राजनीति" | "अर्थतन्त्र" | "समाज" | "खेलकुद" | "विश्व" | "प्रविधि";

const ALL_CATS: ("सबै" | Category)[] = ["सबै","राजनीति","अर्थतन्त्र","समाज","खेलकुद","विश्व","प्रविधि"];

const CAT_EN: Record<Category, string> = {
  राजनीति:"Politics", अर्थतन्त्र:"Economy", समाज:"Society",
  खेलकुद:"Sports", विश्व:"World", प्रविधि:"Tech",
};

const CAT_COLOR: Record<Category, string> = {
  राजनीति:"#1e40af", अर्थतन्त्र:"#15803d", समाज:"#7c3aed",
  खेलकुद:"#b45309", विश्व:"#0e7490", प्रविधि:"#be185d",
};

const CAT_IMG: Record<Category, string> = {
  राजनीति:"https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=1400&q=85",
  अर्थतन्त्र:"https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1400&q=85",
  समाज:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1400&q=85",
  खेलकुद:"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1400&q=85",
  विश्व:"https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1400&q=85",
  प्रविधि:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=85",
};

const CLOUD_NAME    = "dfa50q0dx";
const UPLOAD_PRESET = "news_upload";
const DEFAULT_KEY   = "Nepal2026";
const NAVY  = "#002B5B";
const RED   = "#CC0000";
const GOLD  = "#B8962E";
const MUTED = "#6B7485";
const BDR   = "#E2E6EC";
const BG    = "#F4F6F9";

// ─────────────────────────────────────────────────────────────
// SEED DATA — rich bilingual articles with full content
// ─────────────────────────────────────────────────────────────
const SEED: Article[] = [
  {
    id:1,
    title:"प्रधानमन्त्रीले संसदमा विश्वासको मत जिते — PM Wins Parliament Confidence Vote",
    category:"राजनीति",
    content:`काठमाडौं, फागुन १५ — प्रधानमन्त्री केपी शर्मा ओलीले आज प्रतिनिधिसभामा विश्वासको मत प्राप्त गर्न सफल भएका छन्। संसदमा भएको मतदानमा सरकारले कुल २७३ मत प्राप्त गर्यो, जुन आवश्यक बहुमतभन्दा धेरै माथि छ।

Prime Minister KP Sharma Oli successfully secured a vote of confidence in the House of Representatives today, cementing his government's political stability after weeks of intense behind-the-scenes negotiations. The government received 273 votes in favour, well above the 138-vote threshold required to survive.

**मतदानको विवरण / Vote Breakdown**

सत्तापक्षले ठूलो जित हासिल गरेको यो मतदानमा प्रमुख विपक्षी दल नेपाली कांग्रेसले १११ विरुद्धमा मत दियो। तेस्रो शक्ति माओवादी केन्द्रले ३२ मत सत्तापक्षतर्फ दिँदै सरकारको स्थायित्वमा महत्वपूर्ण भूमिका खेल्यो।

The Nepali Congress, the largest opposition party, voted against with 111 votes. The CPN (Maoist Centre), which had previously been a coalition partner, cast 32 votes in favour — a surprise move that analysts say reflects shifting political calculations ahead of next year's local elections.

**राजनीतिक विश्लेषण / Political Analysis**

वरिष्ठ राजनीतिक विश्लेषक डा. हरि रोकाका अनुसार यो मत विश्वास नेपाली राजनीतिमा एउटा नयाँ युगको सुरुवात हो। "सरकारले अब आफ्नो एजेन्डा कार्यान्वयन गर्ने पूर्ण अवसर पाएको छ," उनले भने।

Senior political analyst Dr. Hari Roka noted that this vote marks a significant turning point. "The government now has a clear mandate to implement its agenda. The next 18 months will be critical for economic reforms, anti-corruption measures, and constitutional amendments the coalition has promised."

प्रधानमन्त्री ओलीले मतदान पछि संसदलाई सम्बोधन गर्दै आफ्नो सरकारले विकास र समृद्धिको मार्गमा हिँड्ने प्रतिबद्धता जनाए। उनले भनेको छ कि यो मत केवल सरकारको जितमात्र नभएर नेपाली जनताको जित हो।`,
    image:CAT_IMG.राजनीति,
    author:"रमेश शर्मा",
    views:87420, ts:Date.now()-3600000, breaking:true, readTime:6,
    tags:["संसद","सरकार","Parliament","Politics"]
  },
  {
    id:2,
    title:"नेपालको GDP वृद्धिदर ५.८% — Nepal GDP Hits 5-Year High of 5.8%",
    category:"अर्थतन्त्र",
    content:`काठमाडौं — केन्द्रीय बैंक नेपाल राष्ट्र बैंकले आज जारी गरेको वार्षिक प्रतिवेदनअनुसार चालु आर्थिक वर्ष २०८१/८२ मा नेपालको कुल गार्हस्थ उत्पादन ५.८ प्रतिशतले वृद्धि भएको छ। यो पाँच वर्षयताको उच्चतम वृद्धिदर हो।

According to the Nepal Rastra Bank's Annual Report released today, Nepal's Gross Domestic Product grew at 5.8% in the current fiscal year 2081/82 — the highest growth rate in five years, surpassing most economist projections which had forecast growth between 4.5% and 5.2%.

**वृद्धिका मुख्य कारणहरू / Key Growth Drivers**

पर्यटन क्षेत्रमा आएको ठूलो उछाल यस वर्षको आर्थिक वृद्धिको मुख्य चालक बनेको छ। गत वर्षको तुलनामा पर्यटक आगमन ३४ प्रतिशतले बढेको छ र पर्यटनबाट हुने आम्दानी ४.२ अर्ब अमेरिकी डलर पुगेको छ।

Tourism emerged as the single largest growth driver, with tourist arrivals surging 34% year-on-year. Revenue from tourism reached $4.2 billion, overtaking remittances as the top foreign exchange earner for the first time in a decade.

विप्रेषण आप्रवाह पनि रेकर्ड उचाइमा पुगेको छ। ९.८ अर्ब डलर बराबरको रेमिट्यान्स प्राप्त भएको यो वर्ष नेपालीहरूको वैदेशिक रोजगारीको उचाइ देखाउँछ।

Remittance inflows also reached a record $9.8 billion, driven by higher employment rates in Gulf countries and Malaysia. The construction sector grew 8.2%, fuelled by government infrastructure spending under the 15th Plan.

**अगाडिको बाटो / The Road Ahead**

राष्ट्र बैंकका गभर्नर महाप्रसाद अधिकारीले अर्को आर्थिक वर्षमा ६.५ प्रतिशतसम्म वृद्धिदर पुग्न सक्ने अनुमान गरेका छन्, यदि विद्युत आपूर्तिमा सुधार र व्यापार सहजीकरण कानुन पारित भए।`,
    image:CAT_IMG.अर्थतन्त्र,
    author:"सिता पौडेल",
    views:54210, ts:Date.now()-7200000, breaking:false, readTime:7,
    tags:["GDP","अर्थतन्त्र","Economy","NRB"]
  },
  {
    id:3,
    title:"राष्ट्रिय क्रिकेट टोली एसिया कपमा — Nepal Cricket Makes Historic Asia Cup Qualification",
    category:"खेलकुद",
    content:`काठमाडौं — नेपाली क्रिकेट टोलीले आज इतिहासको सबैभन्दा ठूलो जित हासिल गर्दै एसिया कप मुख्य राउन्डमा प्रवेश गर्यो। अफगानिस्तानसँगको निर्णायक खेलमा नेपालले अन्तिम बलमा २ रनले रोमाञ्चक जित हासिल गर्यो।

Kathmandu — In what cricket historians are already calling Nepal's greatest ever result, the national team stormed into the Asia Cup main draw with a nail-biting 2-run victory over Afghanistan in the final qualifying match played in Muscat, Oman.

**खेलको विवरण / Match Summary**

नेपालले पहिले ब्याटिङ गर्दै २० ओभरमा ७ विकेट गुमाएर १७८ रन बनाएको थियो। कप्तान रोहित पौडेलले ७८ रनको शानदार पारी खेले। अफगानिस्तानलाई १७९ रनको लक्ष्य दिइएको थियो।

Nepal batted first and posted 178/7 in their 20 overs. Captain Rohit Paudel anchored the innings with a magnificent 78 off just 49 balls, including 8 fours and 4 sixes. Dipendra Singh Airee contributed a cameo 34 off 18 balls to push Nepal past 175.

अफगानिस्तानले सुरुवातदेखि नै आक्रामक खेल खेल्यो र १५ ओभरमा ८ विकेट गुमाएर १४२ रन बनाएको थियो। अन्तिम ५ ओभरमा उनीहरूलाई ३७ रन चाहिएको थियो। सोमपाल कामीले अन्तिम ओभरमा शानदार बलिङ गर्दै नेपाललाई ऐतिहासिक जित दिलाए।

Afghanistan started aggressively but fell wickets at crucial moments. Needing 37 off the last 5 overs, they came agonisingly close — requiring 3 off the last ball — but Sompal Kami held his nerve to dismiss the last batsman attempting a desperate big shot.

**सपना साकार / A Dream Realised**

यो जितले नेपाली क्रिकेटको ४० वर्षको सपना पूरा गरेको छ। राजधानीमा हजारौं नागरिकहरू सडकमा निस्केर उत्सव मनाउन लागे। नेपाल क्रिकेट संघका अध्यक्षले यसलाई नेपाली खेलकुदकै इतिहासको सबैभन्दा ठूलो उपलब्धि भनेका छन्।

The streets of Kathmandu erupted in jubilation. Thousands poured onto New Road, Dharahara Square, and Ratna Park, waving flags and chanting players' names. This is the first time Nepal has qualified for the Asia Cup main draw, having previously only featured in qualifier tournaments.`,
    image:CAT_IMG.खेलकुद,
    author:"बिक्रम थापा",
    views:124300, ts:Date.now()-10800000, breaking:false, readTime:5,
    tags:["Cricket","Asia Cup","Nepal","खेलकुद"]
  },
  {
    id:4,
    title:"काठमाडौंमा मेट्रो रेल परियोजना भूमिपूजन — Kathmandu Metro Rail Project Breaks Ground",
    category:"प्रविधि",
    content:`काठमाडौं — काठमाडौं महानगरपालिकाले आज एसियाली विकास बैंकको सहयोगमा बहुप्रतीक्षित मेट्रो रेल परियोजनाको भूमिपूजन सम्पन्न गरेको छ। रत्नपार्कदेखि कोटेश्वरसम्म जोड्ने यो परियोजना सन् २०२८ सम्म सम्पन्न हुने अपेक्षा गरिएको छ।

Kathmandu Metropolitan City today broke ground on the much-anticipated metro rail project, backed by a $2.8 billion loan from the Asian Development Bank. The 14.3 km underground line will connect Ratnapark in the city centre to Koteshwor in the east, with 11 stations along the route.

**परियोजनाको विशेषताहरू / Project Specifications**

मेट्रो रेलले प्रतिघण्टा ४५,००० यात्रु ओसार्न सक्ने क्षमता राख्नेछ। यात्रा गति अधिकतम ८० किलोमिटर प्रतिघण्टा हुनेछ। प्रत्येक ट्रेनमा ६ डब्बा हुनेछन् र प्रत्येक ३ मिनेटमा सेवा सञ्चालन हुनेछ।

The metro will have a peak capacity of 45,000 passengers per hour per direction. Maximum operating speed will be 80 km/h, reducing travel time from Koteshwor to Ratnapark to just 18 minutes — a journey that currently takes 45-90 minutes by road during peak hours. Each train will consist of 6 coaches and services will run every 3 minutes during peak hours.

**यातायात समस्याको समाधान / Traffic Crisis Solution**

काठमाडौंको यातायात समस्या विश्वकै खराब मध्येमा पर्छ। TomTom Traffic Index 2024 ले काठमाडौंलाई एसियाको दशौं सबैभन्दा यातायात जाम भएको सहर भनेर सूचीबद्ध गरेको छ। यस मेट्रोले प्रतिदिन करिब ३ लाख यात्रु ओसार्ने र सडकमा ८५,००० सवारी साधन घटाउने अपेक्षा छ।

Kathmandu's traffic congestion is among Asia's worst. The metro is projected to carry 300,000 daily passengers when fully operational, removing an estimated 85,000 vehicles from city roads. Air quality improvement alone is expected to prevent 1,200 premature deaths annually, according to an environmental impact assessment.

निर्माण कार्य तीन चरणमा गरिनेछ। पहिलो चरण २०२६ को अन्तसम्म पूरा हुने र रत्नपार्कदेखि बानेश्वरसम्म सेवा सञ्चालन हुने योजना छ।`,
    image:CAT_IMG.प्रविधि,
    author:"अनिता के.सी.",
    views:38900, ts:Date.now()-21600000, breaking:false, readTime:6,
    tags:["Metro","Infrastructure","Kathmandu","Development"]
  },
  {
    id:5,
    title:"UN रिपोर्टमा नेपाल शिक्षा सूचकांकमा अग्रस्थानमा — Nepal Tops Global Education Improvement Index",
    category:"विश्व",
    content:`संयुक्त राष्ट्र, न्यूयोर्क — संयुक्त राष्ट्र विकास कार्यक्रम (UNDP) ले आज प्रकाशित गरेको Education Development Index 2024 मा नेपाललाई विश्वका शीर्ष १५ सबैभन्दा सुधारिएका राष्ट्रहरूमध्ये सूचीबद्ध गरेको छ।

United Nations, New York — Nepal has been ranked among the top 15 most improved countries globally on the UNDP's Education Development Index 2024, the most comprehensive assessment of global educational progress covering 191 countries.

**मुख्य उपलब्धिहरू / Key Achievements**

पछिल्लो दशकमा नेपालको साक्षरता दर ५७ प्रतिशतबाट बढेर ७८ प्रतिशत पुगेको छ। प्राथमिक विद्यालय भर्ना दर ९७ प्रतिशत पुगेको छ र बालिका शिक्षामा उल्लेखनीय सुधार भएको छ।

Nepal's literacy rate has jumped from 57% to 78% over the past decade. The primary school enrolment rate has reached 97% — virtually universal — while gender parity in education has improved dramatically. The female-to-male ratio in secondary education is now 0.98, compared to just 0.71 in 2010.

**डिजिटल शिक्षाको भूमिका / Role of Digital Education**

सरकारको "एक विद्यार्थी, एक ट्याब्लेट" कार्यक्रमले ग्रामीण क्षेत्रमा शिक्षाको पहुँच नाटकीय रूपमा बढाएको छ। ७७ जिल्लाका ३२,०००भन्दा बढी सरकारी विद्यालयमा इन्टरनेट जडान गरिएको छ।

The government's "One Student, One Tablet" programme, launched in 2022, has been cited as a model for developing countries. Over 32,000 government schools across all 77 districts now have internet connectivity, compared to just 4,200 in 2018.

UNDP नेपालका प्रतिनिधि नोको हाशिमोटोले भनेका छन्: "नेपालले शिक्षामा गरेको लगानी र गाएको लगाव उल्लेखनीय छ। यो दक्षिण एसियाका अन्य देशहरूका लागि एउटा उदाहरण हो।"`,
    image:CAT_IMG.विश्व,
    author:"तेन्जिङ गुरुङ",
    views:61800, ts:Date.now()-43200000, breaking:false, readTime:8,
    tags:["UN","Education","Development","UNESCO"]
  },
  {
    id:6,
    title:"दशैंमा १२ लाख यात्रु आवागमन रेकर्ड — Dashain Air Travel Shatters All Records with 1.2M Passengers",
    category:"समाज",
    content:`काठमाडौं — नेपालको सबैभन्दा ठूलो चाड दशैंको अवसरमा यस वर्ष नेपालका सबै विमानस्थलहरूबाट कुल १२ लाख भन्दा बढी यात्रुले यात्रा गरेका छन्, जुन अहिलेसम्मकै सर्वाधिक हो।

Kathmandu — Nepal's airports collectively handled a record-breaking 1.2 million passengers during the 15-day Dashain holiday period, the Civil Aviation Authority of Nepal (CAAN) announced today, shattering all previous records and highlighting the country's booming aviation sector.

**त्रिभुवन अन्तर्राष्ट्रिय विमानस्थल / Tribhuvan International Airport**

त्रिभुवन अन्तर्राष्ट्रिय विमानस्थलमा मात्रै ८.२ लाख यात्रुले आवागमन गरे। प्रत्येक दिन औसतमा ७८० उडान सञ्चालन भए। दशैंको मुख्य दिनमा मात्रै ७०,०००भन्दा बढी यात्रुले विमान सेवा लिए।

Tribhuvan International Airport alone handled 820,000 passengers over the period, averaging 780 flights per day — a 34% increase over last year's Dashain numbers. At peak, over 70,000 passengers passed through the airport in a single day on Kojagrat Purnima.

**नयाँ विमान र मार्गहरू / New Aircraft and Routes**

नेपाल एयरलाइन्स, बुद्ध एयर र हिमालय एयरलाइन्सले थप वाइड-बडी विमान र थप उडानहरू थपे। विराटनगर, पोखरा, भरतपुर र सुर्खेत विमानस्थलहरूमा पनि रेकर्ड संख्यामा यात्रु आवागमन भयो।

Nepal Airlines deployed two additional wide-body Airbus A320 aircraft on domestic routes, while Buddha Air added 15 extra daily frequencies. Pokhara International Airport, which opened in 2023, handled 180,000 passengers alone — validating the massive investment in the new facility.

विशेषज्ञहरूले यो तथ्यांकलाई नेपाली मध्यम वर्गको बढ्दो क्रयशक्ति र आन्तरिक पर्यटनको विकासको प्रमाण मानेका छन्। नागरिक उड्डयन प्राधिकरणले अर्को वर्षसम्म यात्रु संख्या थप २० प्रतिशत बढ्ने अनुमान गरेको छ।`,
    image:CAT_IMG.समाज,
    author:"प्रिया महर्जन",
    views:29400, ts:Date.now()-86400000, breaking:false, readTime:5,
    tags:["Dashain","Aviation","Travel","Culture"]
  },
];

// ─────────────────────────────────────────────────────────────
// INLINE GLOBAL CSS
// ─────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700&family=Mukta:wght@400;500;600;700;800&family=Source+Sans+3:wght@400;500;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: 'Mukta','Source Sans 3',sans-serif; background: ${BG}; color: #111; }
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: #f0f0f0; }
  ::-webkit-scrollbar-thumb { background: ${NAVY}; border-radius: 4px; }

  @keyframes nn-ticker { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
  .nn-ticker-track { animation: nn-ticker 36s linear infinite; display: inline-block; white-space: nowrap; }
  .nn-ticker-wrap:hover .nn-ticker-track { animation-play-state: paused !important; }

  @keyframes nn-fadeup { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
  .nn-fadeup { animation: nn-fadeup .4s ease both; }

  @keyframes nn-slidein { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:translateX(0); } }
  .nn-slidein { animation: nn-slidein .35s cubic-bezier(.22,.68,0,1.2) both; }

  @keyframes nn-blink { 0%,100%{ opacity:1; } 50%{ opacity:.35; } }
  .nn-blink { animation: nn-blink 1.2s infinite; }

  @keyframes nn-spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
  .nn-spin { animation: nn-spin .8s linear infinite; }

  @keyframes nn-overlay-in { from { opacity:0; } to { opacity:1; } }
  .nn-overlay-in { animation: nn-overlay-in .25s ease both; }

  @keyframes nn-article-in { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
  .nn-article-in { animation: nn-article-in .45s cubic-bezier(.22,.68,0,1.2) both; }

  .nn-card .nn-img { transition: transform .44s ease; }
  .nn-card:hover .nn-img { transform: scale(1.06); }
  .nn-hl { transition: color .18s; }
  .nn-card:hover .nn-hl { color: ${RED} !important; }

  .nn-read-btn { transition: all .2s; }
  .nn-read-btn:hover { background: #aa0000 !important; transform: translateY(-1px); box-shadow: 0 4px 16px rgba(204,0,0,.35); }

  .nn-article-body h2 { font-family:'Playfair Display',serif; font-size:22px; font-weight:800; color:${NAVY}; margin:28px 0 12px; line-height:1.25; }
  .nn-article-body p  { font-family:'Mukta','Source Sans 3',sans-serif; font-size:17px; line-height:1.85; color:#222; margin-bottom:18px; }
  .nn-article-body strong { font-weight:700; color:#111; }

  .nn-tag { display:inline-flex; align-items:center; padding:4px 12px; border-radius:20px; font-family:'Mukta',sans-serif; font-size:12px; font-weight:600; cursor:pointer; transition:all .18s; border:1.5px solid; }

  @media (max-width:820px) { .nn-layout { flex-direction:column !important; } }
  @media (max-width:540px) { .nn-sgrid { grid-template-columns:1fr !important; } }
  @media (max-width:640px) { .nn-article-hero { height:260px !important; } .nn-article-body p { font-size:15px !important; } }
`;

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────
const inpStyle: React.CSSProperties = {
  width:"100%", padding:"9px 12px",
  border:`1.5px solid ${BDR}`, borderRadius:6,
  fontSize:13, fontFamily:"'Mukta','Source Sans 3',sans-serif",
  background:"#fff", color:"#111", outline:"none",
};

function timeAgo(ts: number): string {
  const d = Date.now() - ts, m = Math.floor(d / 60000);
  if (m < 2) return "भर्खरै / Just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}घ अघि`;
  return `${Math.floor(h / 24)}दिन अघि`;
}
function fullDate(ts: number): string {
  return new Date(ts).toLocaleDateString("ne-NP", { year:"numeric", month:"long", day:"numeric" })
    + ", " + new Date(ts).toLocaleTimeString("ne-NP", { hour:"2-digit", minute:"2-digit" });
}
function fmtV(v: number): string { return v >= 1000 ? `${(v/1000).toFixed(1)}K` : String(v); }
function imgFallback(e: React.SyntheticEvent<HTMLImageElement>, src: string) {
  (e.target as HTMLImageElement).src = src;
}

// ─────────────────────────────────────────────────────────────
// MICRO COMPONENTS
// ─────────────────────────────────────────────────────────────
function Toggle({ on, onChange }: { on:boolean; onChange:(v:boolean)=>void }) {
  return (
    <div onClick={() => onChange(!on)}
      style={{ position:"relative", width:46, height:26, borderRadius:26, background:on?RED:"#ccc", cursor:"pointer", transition:"background .2s", flexShrink:0 }}>
      <span style={{ position:"absolute", top:3, left:on?23:3, width:20, height:20, background:"#fff", borderRadius:"50%", transition:"left .2s", display:"block" }} />
    </div>
  );
}
function FL({ text }: { text:string }) {
  return <label style={{ fontFamily:"'Mukta',sans-serif", fontSize:11, color:MUTED, fontWeight:700, display:"block", marginBottom:4, textTransform:"uppercase", letterSpacing:".7px" }}>{text}</label>;
}

// ─────────────────────────────────────────────────────────────
// ARTICLE READER  — full-screen overlay
// ─────────────────────────────────────────────────────────────
function ArticleReader({ article, onClose, onReadRelated, relatedArticles }: {
  article: Article;
  onClose: () => void;
  onReadRelated: (a: Article) => void;
  relatedArticles: Article[];
}) {
  // Lock body scroll while open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const live = article.breaking || article.ts > Date.now() - 3600000;

  // Render markdown-lite: **bold**, \n\n as paragraphs
  const renderContent = (raw: string) => {
    return raw.split(/\n\n+/).map((para, pi) => {
      const isHeading = para.startsWith("**") && para.endsWith("**") && para.split("**").length === 3;
      if (isHeading) {
        return <h2 key={pi}>{para.replace(/\*\*/g, "")}</h2>;
      }
      const parts = para.split(/(\*\*[^*]+\*\*)/g);
      return (
        <p key={pi}>
          {parts.map((part, i) =>
            part.startsWith("**") && part.endsWith("**")
              ? <strong key={i}>{part.replace(/\*\*/g, "")}</strong>
              : part
          )}
        </p>
      );
    });
  };

  return (
    <div className="nn-overlay-in" style={{ position:"fixed", inset:0, zIndex:8000, background:"rgba(0,0,0,.7)", display:"flex", alignItems:"flex-start", justifyContent:"center", overflowY:"auto", padding:"0" }}>
      <div className="nn-article-in" style={{ background:"#fff", width:"100%", maxWidth:900, minHeight:"100vh", position:"relative", boxShadow:"0 0 80px rgba(0,0,0,.4)" }}>

        {/* ── Hero Image ── */}
        <div className="nn-article-hero" style={{ position:"relative", height:420, overflow:"hidden" }}>
          <img src={article.image} alt={article.title}
            style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
            onError={(e) => imgFallback(e, "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1400")} />
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,0,0,.88) 0%,rgba(0,0,0,.35) 60%,rgba(0,0,0,.05) 100%)" }} />

          {/* Back button */}
          <button onClick={onClose}
            style={{ position:"absolute", top:18, left:18, background:"rgba(255,255,255,.92)", border:"none", borderRadius:8, padding:"8px 16px", cursor:"pointer", display:"flex", alignItems:"center", gap:7, fontFamily:"'Mukta',sans-serif", fontWeight:700, fontSize:13, color:NAVY, boxShadow:"0 2px 12px rgba(0,0,0,.25)", transition:"all .2s" }}
            onMouseOver={e => (e.currentTarget.style.background="#fff")}
            onMouseOut={e  => (e.currentTarget.style.background="rgba(255,255,255,.92)")}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/></svg>
            पछाडि / Back
          </button>

          {/* Share button */}
          <button onClick={() => { navigator.clipboard?.writeText(window.location.href); alert("Link copied!"); }}
            style={{ position:"absolute", top:18, right:64, background:"rgba(255,255,255,.92)", border:"none", borderRadius:8, padding:"8px 14px", cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontFamily:"'Mukta',sans-serif", fontWeight:700, fontSize:13, color:NAVY, boxShadow:"0 2px 12px rgba(0,0,0,.25)" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            Share
          </button>

          {/* Close X */}
          <button onClick={onClose}
            style={{ position:"absolute", top:18, right:18, background:"rgba(0,0,0,.55)", border:"none", borderRadius:8, padding:"7px 11px", cursor:"pointer", color:"#fff", fontSize:19, lineHeight:1, fontFamily:"sans-serif" }}>
            ×
          </button>

          {/* Article meta overlay */}
          <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"22px 32px 24px" }}>
            <div style={{ display:"flex", gap:7, alignItems:"center", marginBottom:12, flexWrap:"wrap" }}>
              <span style={{ background:CAT_COLOR[article.category]||RED, color:"#fff", padding:"3px 12px", fontFamily:"'Mukta',sans-serif", fontSize:11, fontWeight:800, letterSpacing:"1.5px", textTransform:"uppercase", borderRadius:3 }}>
                {article.category} / {CAT_EN[article.category]}
              </span>
              {live && (
                <span className="nn-blink" style={{ background:"#FF4500", color:"#fff", padding:"3px 10px", fontFamily:"'Mukta',sans-serif", fontSize:11, fontWeight:800, letterSpacing:1, borderRadius:3 }}>● LIVE</span>
              )}
              {article.readTime && (
                <span style={{ background:"rgba(255,255,255,.18)", color:"#fff", padding:"3px 10px", fontFamily:"'Mukta',sans-serif", fontSize:11, fontWeight:600, borderRadius:3, backdropFilter:"blur(4px)" }}>
                  📖 {article.readTime} min read
                </span>
              )}
            </div>
            <h1 style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:"clamp(20px,3.5vw,32px)", fontWeight:900, lineHeight:1.2, marginBottom:14, textShadow:"0 2px 12px rgba(0,0,0,.5)" }}>
              {article.title}
            </h1>
            <div style={{ display:"flex", alignItems:"center", gap:16, flexWrap:"wrap" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:32, height:32, borderRadius:"50%", background:`linear-gradient(135deg,${CAT_COLOR[article.category]||NAVY},${RED})`, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontFamily:"'Playfair Display',serif", fontWeight:900, fontSize:13 }}>
                  {article.author.charAt(0)}
                </div>
                <div>
                  <span style={{ color:"#fff", fontFamily:"'Mukta',sans-serif", fontSize:13, fontWeight:700, display:"block" }}>{article.author}</span>
                  <span style={{ color:"rgba(255,255,255,.6)", fontFamily:"'Mukta',sans-serif", fontSize:11 }}>पत्रकार / Journalist</span>
                </div>
              </div>
              <span style={{ color:"rgba(255,255,255,.7)", fontFamily:"'Mukta',sans-serif", fontSize:12, display:"flex", alignItems:"center", gap:4 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                {fullDate(article.ts)} · {timeAgo(article.ts)}
              </span>
              <span style={{ color:"rgba(255,255,255,.7)", fontFamily:"'Mukta',sans-serif", fontSize:12, display:"flex", alignItems:"center", gap:4 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                {fmtV(article.views)} पाठक
              </span>
            </div>
          </div>
        </div>

        {/* ── Article Body ── */}
        <div style={{ padding:"36px 32px 0", maxWidth:780, margin:"0 auto" }}>
          {/* Tags */}
          {article.tags && (
            <div style={{ display:"flex", gap:7, flexWrap:"wrap", marginBottom:28 }}>
              {article.tags.map(tag => (
                <span key={tag} className="nn-tag" style={{ background:`${CAT_COLOR[article.category]}12`, color:CAT_COLOR[article.category]||NAVY, borderColor:`${CAT_COLOR[article.category]}40` }}>
                  # {tag}
                </span>
              ))}
            </div>
          )}

          {/* Full article text */}
          <div className="nn-article-body">
            {renderContent(article.content)}
          </div>

          {/* Author Bio card */}
          <div style={{ background:`linear-gradient(135deg,${BG},#fff)`, border:`1px solid ${BDR}`, borderRadius:12, padding:"20px 24px", marginTop:36, display:"flex", alignItems:"center", gap:16 }}>
            <div style={{ width:56, height:56, borderRadius:"50%", background:`linear-gradient(135deg,${CAT_COLOR[article.category]||NAVY},${RED})`, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontFamily:"'Playfair Display',serif", fontWeight:900, fontSize:22, flexShrink:0 }}>
              {article.author.charAt(0)}
            </div>
            <div>
              <p style={{ fontFamily:"'Mukta',sans-serif", fontSize:15, fontWeight:700, color:NAVY, marginBottom:3 }}>{article.author}</p>
              <p style={{ fontFamily:"'Mukta',sans-serif", fontSize:12, color:MUTED, lineHeight:1.5 }}>
                वरिष्ठ पत्रकार — Senior Journalist, News Nepal<br/>
                <span style={{ color:CAT_COLOR[article.category]||NAVY, fontWeight:600 }}>{article.category} / {CAT_EN[article.category]}</span>
              </p>
            </div>
            <div style={{ marginLeft:"auto", textAlign:"right" }}>
              <p style={{ fontFamily:"'Mukta',sans-serif", fontSize:11, color:MUTED }}>प्रकाशित / Published</p>
              <p style={{ fontFamily:"'Mukta',sans-serif", fontSize:12, fontWeight:600, color:"#111" }}>{fullDate(article.ts)}</p>
            </div>
          </div>

          {/* Share strip */}
          <div style={{ display:"flex", alignItems:"center", gap:10, padding:"20px 0", borderTop:`1px solid ${BDR}`, borderBottom:`1px solid ${BDR}`, margin:"28px 0" }}>
            <span style={{ fontFamily:"'Mukta',sans-serif", fontSize:13, fontWeight:700, color:MUTED, marginRight:4 }}>Share:</span>
            {[
              { label:"Facebook", color:"#1877F2" },
              { label:"Twitter/X", color:"#000" },
              { label:"WhatsApp", color:"#25D366" },
              { label:"Copy Link", color:NAVY },
            ].map(({ label, color }) => (
              <button key={label} onClick={() => { navigator.clipboard?.writeText(window.location.href); }}
                style={{ padding:"7px 14px", background:color, border:"none", borderRadius:6, color:"#fff", fontFamily:"'Mukta',sans-serif", fontWeight:600, fontSize:12, cursor:"pointer", transition:"opacity .18s" }}
                onMouseOver={e => (e.currentTarget.style.opacity="0.85")}
                onMouseOut={e  => (e.currentTarget.style.opacity="1")}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Related Articles ── */}
        {relatedArticles.length > 0 && (
          <div style={{ padding:"0 32px 40px", maxWidth:780, margin:"0 auto" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
              <div style={{ width:4, height:22, background:RED }} />
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:800, color:NAVY }}>
                सम्बन्धित समाचार / Related Stories
              </span>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16 }}>
              {relatedArticles.map(rel => (
                <div key={rel.id}
                  onClick={() => onReadRelated(rel)}
                  className="nn-card"
                  style={{ background:"#fff", borderRadius:8, overflow:"hidden", cursor:"pointer", border:`1px solid ${BDR}`, boxShadow:"0 2px 10px rgba(0,43,91,.06)", transition:"all .22s" }}
                  onMouseOver={e => { const el=e.currentTarget as HTMLElement; el.style.boxShadow="0 6px 22px rgba(0,43,91,.14)"; el.style.transform="translateY(-2px)"; }}
                  onMouseOut={e  => { const el=e.currentTarget as HTMLElement; el.style.boxShadow="0 2px 10px rgba(0,43,91,.06)"; el.style.transform="translateY(0)"; }}
                >
                  <div style={{ height:130, overflow:"hidden" }}>
                    <img className="nn-img" src={rel.image} alt={rel.title}
                      style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
                      onError={(e) => imgFallback(e, CAT_IMG[rel.category])} />
                  </div>
                  <div style={{ padding:"12px 13px 13px" }}>
                    <span style={{ background:"#EEF2FF", color:NAVY, padding:"2px 7px", fontFamily:"'Mukta',sans-serif", fontSize:9, fontWeight:800, letterSpacing:"1px", textTransform:"uppercase", marginBottom:6, display:"inline-block" }}>
                      {rel.category}
                    </span>
                    <h4 className="nn-hl" style={{ fontFamily:"'Mukta',sans-serif", fontSize:13, fontWeight:700, color:"#111", lineHeight:1.3 }}>
                      {rel.title.length > 72 ? rel.title.slice(0,72)+"…" : rel.title}
                    </h4>
                    <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:8 }}>
                      <span style={{ color:GOLD, fontFamily:"'Mukta',sans-serif", fontSize:11, fontWeight:600 }}>{rel.author}</span>
                      <span style={{ color:MUTED, fontSize:10 }}>·</span>
                      <span style={{ color:MUTED, fontFamily:"'Mukta',sans-serif", fontSize:11 }}>{timeAgo(rel.ts)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// BREAKING TICKER
// ─────────────────────────────────────────────────────────────
function BreakingTicker({ articles }: { articles:Article[] }) {
  const items = articles.filter(a => a.breaking);
  const show  = items.length > 0 ? items : articles.slice(0,6);
  const text  = show.map(a => a.title).join("   ⚡   ") + "   ⚡   ";
  return (
    <div style={{ background:RED, overflow:"hidden" }}>
      <div style={{ display:"flex", alignItems:"stretch" }}>
        <div style={{ background:"#fff", color:RED, flexShrink:0, padding:"7px 14px", fontFamily:"'Mukta',sans-serif", fontWeight:800, fontSize:11, letterSpacing:2, textTransform:"uppercase", display:"flex", alignItems:"center", gap:6, zIndex:2 }}>
          <span className="nn-blink" style={{ display:"inline-block", width:7, height:7, background:RED, borderRadius:"50%" }} />
          ब्रेकिङ
        </div>
        <div className="nn-ticker-wrap" title="Hover to pause" style={{ overflow:"hidden", flex:1, padding:"7px 0 7px 10px", cursor:"pointer" }}>
          <span className="nn-ticker-track" style={{ color:"#fff", fontSize:13, fontFamily:"'Mukta',sans-serif", fontWeight:500 }}>
            {text + text}
          </span>
        </div>
        <div style={{ background:"rgba(255,255,255,.15)", padding:"0 10px", display:"flex", alignItems:"center", flexShrink:0 }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="2">
            <rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SITE HEADER
// ─────────────────────────────────────────────────────────────
function SiteHeader({ activeCat, search, onCat, onSearch, onAdmin }: {
  activeCat:"सबै"|Category; search:string;
  onCat:(c:"सबै"|Category)=>void; onSearch:(q:string)=>void; onAdmin:()=>void;
}) {
  return (
    <header style={{ position:"sticky", top:0, zIndex:50, boxShadow:"0 2px 8px rgba(0,43,91,.08)" }}>
      <div style={{ background:NAVY, padding:"5px 0" }}>
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"0 18px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:8 }}>
          <span style={{ color:"rgba(255,255,255,.6)", fontSize:12, fontFamily:"'Mukta',sans-serif" }}>
            {new Date().toLocaleDateString("ne-NP",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}
          </span>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ color:"rgba(255,255,255,.45)", fontSize:11, fontFamily:"'Mukta',sans-serif" }}>सम्पादक पहुँच:</span>
            <button onClick={onAdmin} style={{ background:RED, border:"none", borderRadius:5, padding:"5px 12px", color:"#fff", fontFamily:"'Mukta',sans-serif", fontWeight:700, fontSize:12, cursor:"pointer", display:"flex", alignItems:"center", gap:5 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              Admin Panel
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </button>
          </div>
        </div>
      </div>
      <div style={{ background:"#fff", borderBottom:`3px solid ${RED}` }}>
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"14px 18px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:14, flexWrap:"wrap" }}>
          <div style={{ display:"flex", alignItems:"center", gap:13 }}>
            <div style={{ width:52, height:52, background:NAVY, borderRadius:6, border:`2.5px solid ${RED}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <span style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:27, fontWeight:900, lineHeight:1 }}>N</span>
            </div>
            <div>
              <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,4vw,38px)", fontWeight:900, color:NAVY, lineHeight:1, letterSpacing:-1 }}>
                News <em style={{ color:RED, fontStyle:"normal" }}>Nepal</em>
              </h1>
              <p style={{ fontFamily:"'Mukta',sans-serif", fontSize:11, color:"#aaa", letterSpacing:"1.5px", marginTop:2 }}>सत्य · निष्पक्ष · तत्काल</p>
            </div>
          </div>
          <div style={{ position:"relative" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2" style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", pointerEvents:"none" }}>
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input value={search} onChange={e=>onSearch(e.target.value)} placeholder="खबर खोज्नुस् / Search..."
              style={{ ...inpStyle, paddingLeft:34, width:230 }}
              onFocus={e=>(e.target.style.borderColor=NAVY)} onBlur={e=>(e.target.style.borderColor=BDR)} />
          </div>
        </div>
      </div>
      <nav style={{ background:NAVY, overflowX:"auto" }}>
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"0 18px", display:"flex" }}>
          {ALL_CATS.map(c => (
            <button key={c} onClick={()=>onCat(c)} style={{ background:"transparent", border:"none", cursor:"pointer", fontFamily:"'Mukta',sans-serif", fontWeight:600, fontSize:13, padding:"10px 15px", color:c===activeCat?"#fff":"rgba(255,255,255,.72)", borderBottom:c===activeCat?`2.5px solid ${RED}`:"2.5px solid transparent", whiteSpace:"nowrap", transition:"all .15s" }}>
              {c}{c!=="सबै"&&<span style={{ fontSize:10, color:"rgba(255,255,255,.38)", marginLeft:3 }}>/{CAT_EN[c as Category]}</span>}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}

// ─────────────────────────────────────────────────────────────
// HERO STORY CARD
// ─────────────────────────────────────────────────────────────
function HeroStory({ a, onRead }: { a:Article; onRead:(a:Article)=>void }) {
  const live = a.breaking || a.ts > Date.now()-3600000;
  return (
    <div className="nn-card nn-fadeup" onClick={()=>onRead(a)}
      style={{ position:"relative", borderRadius:10, overflow:"hidden", height:"clamp(340px,44vw,480px)", marginBottom:24, cursor:"pointer", boxShadow:"0 8px 36px rgba(0,43,91,.18)" }}>
      <div style={{ position:"absolute", inset:0, overflow:"hidden" }}>
        <img className="nn-img" src={a.image} alt={a.title}
          style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
          onError={e=>imgFallback(e,"https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1200")} />
      </div>
      <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,0,0,.93) 0%,rgba(0,0,0,.44) 55%,rgba(0,0,0,0) 100%)" }} />
      <div style={{ position:"absolute", top:14, left:14, display:"flex", gap:7, alignItems:"center" }}>
        <span style={{ background:CAT_COLOR[a.category]||RED, color:"#fff", padding:"3px 11px", fontFamily:"'Mukta',sans-serif", fontSize:10, fontWeight:800, letterSpacing:"1.5px", textTransform:"uppercase" }}>
          {a.category} / {CAT_EN[a.category]}
        </span>
        {live&&<span className="nn-blink" style={{ background:"#FF4500", color:"#fff", padding:"3px 10px", fontFamily:"'Mukta',sans-serif", fontSize:10, fontWeight:800 }}>● LIVE</span>}
        {a.readTime&&<span style={{ background:"rgba(0,0,0,.5)", color:"rgba(255,255,255,.85)", padding:"3px 10px", fontFamily:"'Mukta',sans-serif", fontSize:10, fontWeight:600, borderRadius:20 }}>📖 {a.readTime}min</span>}
      </div>
      <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"22px 24px 20px" }}>
        <h2 className="nn-hl" style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:"clamp(17px,2.8vw,30px)", fontWeight:900, lineHeight:1.22, marginBottom:10, textShadow:"0 2px 8px rgba(0,0,0,.4)" }}>
          {a.title}
        </h2>
        <p style={{ color:"rgba(255,255,255,.72)", fontFamily:"'Mukta',sans-serif", fontSize:13, lineHeight:1.6, marginBottom:14, maxWidth:620 }}>
          {a.content.slice(0,155)}…
        </p>
        <div style={{ display:"flex", alignItems:"center", gap:14, flexWrap:"wrap" }}>
          <span style={{ color:GOLD, fontFamily:"'Mukta',sans-serif", fontSize:12, fontWeight:700, display:"flex", alignItems:"center", gap:4 }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            {a.author}
          </span>
          <span style={{ color:"rgba(255,255,255,.55)", fontFamily:"'Mukta',sans-serif", fontSize:12, display:"flex", alignItems:"center", gap:4 }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            {timeAgo(a.ts)}
          </span>
          <span style={{ color:"rgba(255,255,255,.55)", fontFamily:"'Mukta',sans-serif", fontSize:12 }}>{fmtV(a.views)} पाठक</span>
          <button onClick={e=>{e.stopPropagation();onRead(a);}} className="nn-read-btn"
            style={{ marginLeft:"auto", background:RED, border:"none", borderRadius:7, padding:"9px 20px", color:"#fff", fontFamily:"'Mukta',sans-serif", fontWeight:700, fontSize:13, cursor:"pointer", display:"flex", alignItems:"center", gap:7 }}>
            पूरा पढ्नुहोस् / Read Full Story
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// NEWS CARD (grid)
// ─────────────────────────────────────────────────────────────
function NewsCard({ a, onRead }: { a:Article; onRead:(a:Article)=>void }) {
  return (
    <article className="nn-card nn-fadeup" onClick={()=>onRead(a)}
      style={{ background:"#fff", borderRadius:8, overflow:"hidden", cursor:"pointer", boxShadow:"0 2px 10px rgba(0,43,91,.07)", border:`1px solid ${BDR}`, transition:"box-shadow .22s,transform .22s", display:"flex", flexDirection:"column" }}
      onMouseOver={e=>{const el=e.currentTarget as HTMLElement;el.style.boxShadow="0 7px 26px rgba(0,43,91,.15)";el.style.transform="translateY(-3px)";}}
      onMouseOut={e =>{const el=e.currentTarget as HTMLElement;el.style.boxShadow="0 2px 10px rgba(0,43,91,.07)";el.style.transform="translateY(0)";}}>
      <div style={{ overflow:"hidden", height:168, position:"relative", flexShrink:0 }}>
        <img className="nn-img" src={a.image} alt={a.title}
          style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
          onError={e=>imgFallback(e,CAT_IMG[a.category])} />
        {a.readTime&&<span style={{ position:"absolute", bottom:8, right:8, background:"rgba(0,0,0,.65)", color:"#fff", padding:"2px 8px", fontFamily:"'Mukta',sans-serif", fontSize:10, fontWeight:600, borderRadius:20, backdropFilter:"blur(4px)" }}>📖 {a.readTime}min</span>}
      </div>
      <div style={{ padding:"13px 14px 14px", flex:1, display:"flex", flexDirection:"column" }}>
        <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:7, flexWrap:"wrap" }}>
          <span style={{ background:`${CAT_COLOR[a.category]}18`, color:CAT_COLOR[a.category]||NAVY, padding:"2px 8px", fontFamily:"'Mukta',sans-serif", fontSize:10, fontWeight:800, letterSpacing:"1px", textTransform:"uppercase", borderRadius:3 }}>
            {a.category} / {CAT_EN[a.category]}
          </span>
          {a.breaking&&<span className="nn-blink" style={{ background:"#FEF3C7", color:"#92400E", padding:"2px 7px", fontFamily:"'Mukta',sans-serif", fontSize:10, fontWeight:800, borderRadius:3 }}>⚡ BREAKING</span>}
        </div>
        <h3 className="nn-hl" style={{ fontFamily:"'Playfair Display',serif", fontSize:14, fontWeight:800, color:"#111", lineHeight:1.32, marginBottom:8, flex:1 }}>
          {a.title.length>92?a.title.slice(0,92)+"…":a.title}
        </h3>
        <p style={{ color:MUTED, fontFamily:"'Mukta',sans-serif", fontSize:12, lineHeight:1.55, marginBottom:10 }}>
          {a.content.slice(0,90)}…
        </p>
        <div style={{ borderTop:`1px solid ${BDR}`, paddingTop:9 }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:5 }}>
            <span style={{ color:GOLD, fontFamily:"'Mukta',sans-serif", fontSize:11, fontWeight:700, display:"flex", alignItems:"center", gap:3 }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              {a.author}
            </span>
            <span style={{ color:MUTED, fontFamily:"'Mukta',sans-serif", fontSize:11 }}>{fmtV(a.views)} reads</span>
          </div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <span style={{ color:"#bbb", fontFamily:"'Mukta',sans-serif", fontSize:10 }}>{timeAgo(a.ts)} · {fullDate(a.ts)}</span>
            <button onClick={e=>{e.stopPropagation();onRead(a);}}
              style={{ background:NAVY, border:"none", borderRadius:5, padding:"5px 12px", color:"#fff", fontFamily:"'Mukta',sans-serif", fontWeight:700, fontSize:11, cursor:"pointer", display:"flex", alignItems:"center", gap:4, transition:"background .18s" }}
              onMouseOver={e=>(e.currentTarget.style.background=RED)} onMouseOut={e=>(e.currentTarget.style.background=NAVY)}>
              पढ्नुहोस्
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

// ─────────────────────────────────────────────────────────────
// TRENDING BAR
// ─────────────────────────────────────────────────────────────
function TrendingBar({ articles, onRead }: { articles:Article[]; onRead:(a:Article)=>void }) {
  const sorted = [...articles].sort((a,b)=>b.views-a.views).slice(0,5);
  return (
    <div style={{ background:"#fff", borderRadius:10, overflow:"hidden", boxShadow:"0 2px 12px rgba(0,43,91,.07)" }}>
      <div style={{ background:NAVY, padding:"11px 15px", display:"flex", alignItems:"center", gap:7 }}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
        <span style={{ color:"#fff", fontFamily:"'Mukta',sans-serif", fontSize:13, fontWeight:700 }}>धेरै पढिएका / Most Read</span>
      </div>
      {sorted.map((a,i) => (
        <div key={a.id} onClick={()=>onRead(a)}
          style={{ display:"flex", gap:10, padding:"11px 14px", borderBottom:`1px solid ${BDR}`, cursor:"pointer", transition:"background .15s" }}
          onMouseOver={e=>((e.currentTarget as HTMLElement).style.background="#f9f9f9")}
          onMouseOut={e =>((e.currentTarget as HTMLElement).style.background="#fff")}>
          <span style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:900, color:i<3?RED:"#ddd", lineHeight:1, flexShrink:0, width:24 }}>{i+1}</span>
          <div style={{ minWidth:0 }}>
            <p className="nn-hl" style={{ fontFamily:"'Mukta',sans-serif", fontSize:12, fontWeight:600, color:"#111", lineHeight:1.3, marginBottom:3 }}>
              {a.title.length>65?a.title.slice(0,65)+"…":a.title}
            </p>
            <div style={{ display:"flex", alignItems:"center", gap:5 }}>
              <span style={{ color:GOLD, fontFamily:"'Mukta',sans-serif", fontSize:11, fontWeight:600 }}>{a.author}</span>
              <span style={{ color:"#ccc", fontSize:10 }}>·</span>
              <span style={{ color:MUTED, fontFamily:"'Mukta',sans-serif", fontSize:11 }}>{fmtV(a.views)} · {timeAgo(a.ts)}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// CATEGORY SIDEBAR
// ─────────────────────────────────────────────────────────────
function CategorySidebar({ articles, activeCat, onCat }: {
  articles:Article[]; activeCat:"सबै"|Category; onCat:(c:"सबै"|Category)=>void;
}) {
  return (
    <div style={{ background:"#fff", borderRadius:10, overflow:"hidden", boxShadow:"0 2px 12px rgba(0,43,91,.07)" }}>
      <div style={{ background:NAVY, padding:"11px 15px" }}>
        <span style={{ color:"#fff", fontFamily:"'Mukta',sans-serif", fontSize:13, fontWeight:700 }}>श्रेणीहरू / Categories</span>
      </div>
      <div style={{ padding:"11px 13px", display:"flex", flexWrap:"wrap", gap:6 }}>
        {ALL_CATS.slice(1).map(c=>{
          const cnt = articles.filter(a=>a.category===c).length;
          const on  = c===activeCat;
          return (
            <button key={c} onClick={()=>onCat(c)} style={{ padding:"5px 12px", border:`1.5px solid ${on?NAVY:BDR}`, borderRadius:20, background:on?NAVY:"#fff", color:on?"#fff":"#555", cursor:"pointer", fontFamily:"'Mukta',sans-serif", fontSize:12, fontWeight:600, transition:"all .18s", display:"inline-flex", alignItems:"center", gap:4 }}>
              {c}<span style={{ fontSize:9, opacity:.7 }}>/{CAT_EN[c as Category]}</span>
              <span style={{ background:on?"rgba(255,255,255,.2)":"#eee", padding:"0 6px", borderRadius:10, fontSize:10 }}>{cnt}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// ADMIN PANEL
// ─────────────────────────────────────────────────────────────
function AdminPanel({ articles, onClose, onPublish, onDelete, onToggleBreaking }: {
  articles:Article[]; onClose:()=>void;
  onPublish:(a:Omit<Article,"id"|"views"|"ts">)=>void;
  onDelete:(id:number)=>void;
  onToggleBreaking:(id:number,val:boolean)=>void;
}) {
  const [authed,   setAuthed]   = useState(false);
  const [keyVal,   setKeyVal]   = useState("");
  const [keyErr,   setKeyErr]   = useState(false);
  const [adminKey, setAdminKey] = useState(DEFAULT_KEY);
  const [tab,      setTab]      = useState("write");
  const [wTitle,   setWTitle]   = useState("");
  const [wCat,     setWCat]     = useState<Category>("राजनीति");
  const [wAuthor,  setWAuthor]  = useState("News Nepal Desk");
  const [wContent, setWContent] = useState("");
  const [wImg,     setWImg]     = useState("");
  const [wBreak,   setWBreak]   = useState(false);
  const [pubOk,    setPubOk]    = useState(false);
  const [pubbing,  setPubbing]  = useState(false);
  const [newKey,   setNewKey]   = useState("");
  const [keyOk,    setKeyOk]    = useState(false);

  const doLogin = () => {
    if (keyVal===adminKey){setAuthed(true);setKeyVal("");setKeyErr(false);}
    else{setKeyErr(true);setKeyVal("");setTimeout(()=>setKeyErr(false),3000);}
  };

  const openCld = useCallback(()=>{
    const w=window as any;
    if(!w.cloudinary){alert("Cloudinary loading… paste a URL instead.");return;}
    w.cloudinary.createUploadWidget({cloudName:CLOUD_NAME,uploadPreset:UPLOAD_PRESET,sources:["local","url","camera"],multiple:false},(_:unknown,r:any)=>{if(r?.event==="success")setWImg(r.info.secure_url);}).open();
  },[]);

  const pub = async()=>{
    if(!wTitle.trim()||!wContent.trim()){alert("Title and content required");return;}
    setPubbing(true);
    await new Promise(r=>setTimeout(r,600));
    onPublish({title:wTitle.trim(),category:wCat,content:wContent.trim(),image:wImg.trim()||CAT_IMG[wCat],author:wAuthor.trim()||"News Nepal Desk",breaking:wBreak,readTime:Math.ceil(wContent.split(" ").length/200)});
    setWTitle("");setWContent("");setWImg("");setWBreak(false);
    setPubbing(false);setPubOk(true);setTimeout(()=>setPubOk(false),3500);
  };

  const TABS=[{id:"write",label:"✏️ नयाँ समाचार"},{id:"manage",label:"📋 व्यवस्थापन"},{id:"breaking",label:"⚡ ब्रेकिङ"},{id:"settings",label:"⚙️ सेटिङ"}];

  return (
    <div onClick={e=>{if(e.target===e.currentTarget)onClose();}}
      style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.6)", zIndex:9999, display:"flex", alignItems:"flex-start", justifyContent:"center", padding:"24px 16px", overflowY:"auto" }}>
      <div style={{ background:"#fff", borderRadius:14, width:"min(720px,100%)", boxShadow:"0 24px 64px rgba(0,0,0,.35)" }}>
        <div style={{ background:NAVY, padding:"15px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", borderRadius:"12px 12px 0 0" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:36, height:36, background:RED, borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </div>
            <div>
              <h2 style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:17, fontWeight:800, lineHeight:1 }}>News Nepal Admin</h2>
              <p style={{ fontFamily:"'Mukta',sans-serif", color:"rgba(255,255,255,.55)", fontSize:11 }}>समाचार प्रशासन प्यानल</p>
            </div>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,.15)", border:"none", borderRadius:6, padding:"6px 11px", color:"#fff", cursor:"pointer", fontSize:20, lineHeight:1 }}>×</button>
        </div>

        {!authed&&(
          <div style={{ padding:"28px 24px" }}>
            <div style={{ textAlign:"center", marginBottom:22 }}>
              <div style={{ width:56, height:56, background:"#EEF2FF", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </div>
              <h3 style={{ fontFamily:"'Mukta',sans-serif", fontSize:17, fontWeight:700, color:NAVY, marginBottom:4 }}>सुरक्षा प्रमाणीकरण</h3>
              <p style={{ fontFamily:"'Mukta',sans-serif", fontSize:12, color:MUTED }}>Admin पहुँचका लागि Security Key प्रविष्ट गर्नुहोस्</p>
            </div>
            {keyErr&&<div style={{ background:"#FEE2E2", color:"#991B1B", padding:"9px 14px", borderRadius:6, fontSize:13, fontFamily:"'Mukta',sans-serif", marginBottom:12, textAlign:"center" }}>✕ गलत कुञ्जी / Incorrect key</div>}
            <div style={{ marginBottom:14 }}><FL text="Security Key"/><input type="password" value={keyVal} onChange={e=>setKeyVal(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doLogin()} placeholder="प्रविष्ट गर्नुहोस्…" autoFocus style={{ ...inpStyle, fontSize:15, padding:"11px 14px" }}/></div>
            <button onClick={doLogin} style={{ width:"100%", padding:12, background:RED, border:"none", borderRadius:7, color:"#fff", fontFamily:"'Mukta',sans-serif", fontWeight:700, fontSize:14, cursor:"pointer" }}>प्रवेश गर्नुहोस् / Enter Admin</button>
            <p style={{ textAlign:"center", marginTop:9, fontSize:11, color:"#bbb", fontFamily:"'Mukta',sans-serif" }}>Default key: Nepal2026</p>
          </div>
        )}

        {authed&&(
          <>
            <div style={{ display:"flex", borderBottom:`1px solid ${BDR}` }}>
              {TABS.map(t=>(
                <button key={t.id} onClick={()=>setTab(t.id)} style={{ flex:1, padding:"11px 6px", border:"none", cursor:"pointer", fontFamily:"'Mukta',sans-serif", fontWeight:tab===t.id?700:600, fontSize:12, color:tab===t.id?NAVY:MUTED, background:tab===t.id?BG:"transparent", borderBottom:tab===t.id?`3px solid ${RED}`:"3px solid transparent", transition:"all .15s" }}>{t.label}</button>
              ))}
            </div>

            {tab==="write"&&(
              <div style={{ padding:"20px 22px" }}>
                {pubOk&&<div style={{ background:"#D1FAE5", color:"#065F46", padding:"10px 14px", borderRadius:6, fontFamily:"'Mukta',sans-serif", fontSize:13, fontWeight:600, marginBottom:14, display:"flex", alignItems:"center", gap:8 }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>समाचार प्रकाशित भयो! / Published!</div>}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                  <div style={{ gridColumn:"1/-1" }}><FL text="शीर्षक / Headline *"/><textarea value={wTitle} onChange={e=>setWTitle(e.target.value)} rows={2} placeholder="समाचारको शीर्षक नेपाली र English मा…" style={{ ...inpStyle, resize:"vertical" }}/></div>
                  <div><FL text="श्रेणी / Category"/><select value={wCat} onChange={e=>setWCat(e.target.value as Category)} style={inpStyle}>{ALL_CATS.slice(1).map(c=><option key={c} value={c}>{c} / {CAT_EN[c as Category]}</option>)}</select></div>
                  <div><FL text="पत्रकार / Author"/><input value={wAuthor} onChange={e=>setWAuthor(e.target.value)} placeholder="पत्रकारको नाम…" style={inpStyle}/></div>
                  <div style={{ gridColumn:"1/-1" }}><FL text="विवरण / Content *"/><textarea value={wContent} onChange={e=>setWContent(e.target.value)} rows={6} placeholder="समाचारको पूर्ण विवरण… Use **bold** and blank lines for paragraphs." style={{ ...inpStyle, resize:"vertical" }}/></div>
                  <div style={{ gridColumn:"1/-1" }}>
                    <FL text="तस्वीर / Cover Image"/>
                    {wImg&&<div style={{ position:"relative", marginBottom:8 }}><img src={wImg} alt="preview" style={{ width:"100%", height:120, objectFit:"cover", borderRadius:6 }} onError={e=>imgFallback(e,CAT_IMG[wCat])}/><button onClick={()=>setWImg("")} style={{ position:"absolute", top:6, right:6, background:"rgba(0,0,0,.65)", border:"none", borderRadius:"50%", width:24, height:24, color:"#fff", cursor:"pointer", fontSize:14, lineHeight:"24px", textAlign:"center" }}>×</button></div>}
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                      <button onClick={openCld} style={{ padding:14, border:`2px dashed ${BDR}`, borderRadius:7, background:BG, cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:5, color:MUTED, fontFamily:"'Mukta',sans-serif", fontSize:12 }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                        Cloudinary Upload
                      </button>
                      <div><input value={wImg} onChange={e=>setWImg(e.target.value)} placeholder="वा Image URL…" style={{ ...inpStyle, fontSize:12 }}/><span style={{ fontFamily:"'Mukta',sans-serif", fontSize:10, color:"#bbb", marginTop:4, display:"block" }}>URL राख्दा Preview देखिन्छ</span></div>
                    </div>
                  </div>
                  <div style={{ gridColumn:"1/-1", background:"#FFF7ED", border:"1.5px solid #FED7AA", borderRadius:7, padding:"12px 14px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <div><p style={{ fontFamily:"'Mukta',sans-serif", fontSize:13, fontWeight:700, color:"#92400E", marginBottom:2 }}>⚡ ब्रेकिङ न्यूज / Breaking News</p><p style={{ fontFamily:"'Mukta',sans-serif", fontSize:11, color:"#B45309" }}>सक्रिय गरे Ticker मा देखिन्छ र LIVE badge लाग्छ</p></div>
                    <Toggle on={wBreak} onChange={setWBreak}/>
                  </div>
                </div>
                <button onClick={pub} disabled={pubbing} style={{ marginTop:14, width:"100%", padding:13, background:pubbing?"#999":RED, border:"none", borderRadius:7, color:"#fff", fontFamily:"'Mukta',sans-serif", fontWeight:700, fontSize:14, cursor:pubbing?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:7 }}>
                  {pubbing?<><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="nn-spin"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>प्रकाशित हुँदैछ…</>:<><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>समाचार प्रकाशित गर्नुहोस् / Publish Story</>}
                </button>
              </div>
            )}

            {tab==="manage"&&(
              <div style={{ padding:"16px 20px" }}>
                {!articles.length?<p style={{ fontFamily:"'Mukta',sans-serif", textAlign:"center", color:"#bbb", padding:20 }}>कुनै समाचार छैन</p>:
                articles.map(a=>(
                  <div key={a.id} style={{ display:"flex", gap:10, alignItems:"center", padding:"10px 0", borderBottom:`1px solid ${BDR}` }}>
                    <img src={a.image} onError={e=>imgFallback(e,CAT_IMG[a.category])} alt="" style={{ width:52, height:40, objectFit:"cover", borderRadius:5, flexShrink:0 }}/>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontFamily:"'Mukta',sans-serif", fontSize:12, fontWeight:600, color:"#111", lineHeight:1.3, marginBottom:2 }}>{a.title.length>68?a.title.slice(0,68)+"…":a.title}</p>
                      <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
                        <span style={{ fontFamily:"'Mukta',sans-serif", fontSize:11, color:GOLD, fontWeight:600 }}>{a.author}</span>
                        <span style={{ fontFamily:"'Mukta',sans-serif", fontSize:11, color:MUTED }}>{a.category} · {fullDate(a.ts)}</span>
                        {a.breaking&&<span style={{ background:"#FEF3C7", color:"#92400E", padding:"1px 6px", borderRadius:10, fontSize:10, fontWeight:700, fontFamily:"'Mukta',sans-serif" }}>⚡</span>}
                      </div>
                    </div>
                    <button onClick={()=>{if(confirm("हटाउने? / Delete?"))onDelete(a.id);}} style={{ background:"#FEE2E2", border:"none", borderRadius:5, padding:"5px 9px", color:"#991B1B", cursor:"pointer", fontSize:11, fontFamily:"'Mukta',sans-serif", fontWeight:700, flexShrink:0 }}>हटाउनुहोस्</button>
                  </div>
                ))}
              </div>
            )}

            {tab==="breaking"&&(
              <div style={{ padding:"18px 20px" }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
                  <div><h3 style={{ fontFamily:"'Mukta',sans-serif", fontSize:15, fontWeight:700, color:NAVY, marginBottom:2 }}>⚡ ब्रेकिङ नियन्त्रण</h3><p style={{ fontFamily:"'Mukta',sans-serif", fontSize:12, color:MUTED }}>Toggle to add/remove from Breaking ticker</p></div>
                  <div style={{ background:"#FFF7ED", border:"1px solid #FED7AA", borderRadius:6, padding:"7px 12px" }}><span style={{ fontFamily:"'Mukta',sans-serif", fontSize:12, color:"#92400E", fontWeight:700 }}>{articles.filter(a=>a.breaking).length} सक्रिय</span></div>
                </div>
                {articles.map(a=>(
                  <div key={a.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 0", borderBottom:`1px solid ${BDR}` }}>
                    <img src={a.image} onError={e=>imgFallback(e,CAT_IMG[a.category])} alt="" style={{ width:48, height:36, objectFit:"cover", borderRadius:5, flexShrink:0 }}/>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontFamily:"'Mukta',sans-serif", fontSize:12, fontWeight:600, color:"#111", lineHeight:1.3, marginBottom:2 }}>{a.title.length>70?a.title.slice(0,70)+"…":a.title}</p>
                      <span style={{ color:MUTED, fontFamily:"'Mukta',sans-serif", fontSize:11 }}>{a.author} · {a.category} · {timeAgo(a.ts)}</span>
                    </div>
                    <Toggle on={a.breaking} onChange={val=>onToggleBreaking(a.id,val)}/>
                  </div>
                ))}
              </div>
            )}

            {tab==="settings"&&(
              <div style={{ padding:"20px 22px" }}>
                <div style={{ background:BG, borderRadius:8, padding:15, marginBottom:12 }}>
                  <h4 style={{ fontFamily:"'Mukta',sans-serif", fontSize:13, fontWeight:700, color:NAVY, marginBottom:10 }}>🔐 Security Key परिवर्तन</h4>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr auto", gap:8, alignItems:"end" }}>
                    <div><FL text="नयाँ Key (min 6 chars)"/><input type="password" value={newKey} onChange={e=>setNewKey(e.target.value)} placeholder="नयाँ Key…" style={inpStyle}/></div>
                    <button onClick={()=>{if(!newKey||newKey.length<6){alert("Min 6");return;}setAdminKey(newKey);setNewKey("");setKeyOk(true);setTimeout(()=>setKeyOk(false),2500);}} style={{ padding:"9px 16px", background:NAVY, border:"none", borderRadius:6, color:"#fff", fontFamily:"'Mukta',sans-serif", fontWeight:700, fontSize:13, cursor:"pointer" }}>परिवर्तन</button>
                  </div>
                  {keyOk&&<p style={{ color:"#065F46", fontSize:12, marginTop:8 }}>✓ Updated!</p>}
                </div>
                <div style={{ background:BG, borderRadius:8, padding:15 }}>
                  <h4 style={{ fontFamily:"'Mukta',sans-serif", fontSize:13, fontWeight:700, color:NAVY, marginBottom:10 }}>☁️ Cloudinary</h4>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                    {[["Cloud Name","dfa50q0dx"],["Upload Preset","news_upload"]].map(([l,v])=>(
                      <div key={l} style={{ background:"#fff", borderRadius:6, padding:10, border:`1px solid ${BDR}` }}>
                        <p style={{ fontSize:10, color:MUTED, marginBottom:3, textTransform:"uppercase", letterSpacing:".7px", fontFamily:"'Mukta',sans-serif" }}>{l}</p>
                        <p style={{ fontSize:13, fontWeight:700, color:NAVY, fontFamily:"monospace" }}>{v}</p>
                      </div>
                    ))}
                    <div style={{ background:"#D1FAE5", borderRadius:6, padding:10, border:"1px solid #A7F3D0", gridColumn:"1/-1" }}>
                      <p style={{ fontSize:12, color:"#065F46", fontWeight:700, fontFamily:"'Mukta',sans-serif" }}>✓ Cloudinary Connected</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SITE FOOTER
// ─────────────────────────────────────────────────────────────
function SiteFooter() {
  return (
    <footer style={{ background:NAVY, marginTop:40 }}>
      <div style={{ borderBottom:"1px solid rgba(255,255,255,.1)", padding:"28px 18px", textAlign:"center" }}>
        <h3 style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:24, fontWeight:900, letterSpacing:-.5, marginBottom:4 }}>News <span style={{ color:RED }}>Nepal</span></h3>
        <p style={{ fontFamily:"'Mukta',sans-serif", color:"rgba(255,255,255,.4)", fontSize:11, letterSpacing:"1.5px", marginBottom:16 }}>सत्य · निष्पक्ष · तत्काल · TRUTH · BALANCE · SPEED</p>
        <div style={{ display:"flex", gap:7, maxWidth:380, margin:"0 auto" }}>
          <input type="email" placeholder="तपाईंको इमेल / Your email…" style={{ flex:1, padding:"10px 14px", background:"rgba(255,255,255,.08)", border:"1px solid rgba(255,255,255,.2)", borderRadius:6, color:"#fff", fontFamily:"'Mukta',sans-serif", fontSize:13, outline:"none" }}/>
          <button style={{ padding:"10px 16px", background:RED, border:"none", borderRadius:6, color:"#fff", fontFamily:"'Mukta',sans-serif", fontWeight:700, fontSize:13, cursor:"pointer", whiteSpace:"nowrap" }}>सदस्य बन्नुहोस्</button>
        </div>
      </div>
      <div style={{ maxWidth:1240, margin:"0 auto", padding:"16px 18px", display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
        <span style={{ fontFamily:"'Mukta',sans-serif", color:"rgba(255,255,255,.3)", fontSize:11 }}>© 2025 News Nepal. सर्वाधिकार सुरक्षित।</span>
        <span style={{ color:"rgba(255,255,255,.2)", fontSize:11 }}>Built with Next.js · Cloudinary · TypeScript</span>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────
// ROOT PAGE
// ─────────────────────────────────────────────────────────────
export default function NewsNepalPage() {
  const [articles,    setArticles]    = useState<Article[]>(SEED);
  const [activeCat,   setActiveCat]   = useState<"सबै"|Category>("सबै");
  const [search,      setSearch]      = useState("");
  const [adminOpen,   setAdminOpen]   = useState(false);
  const [openArticle, setOpenArticle] = useState<Article|null>(null);

  const filtered = useMemo(()=>
    articles.filter(a=>{
      const catOk  = activeCat==="सबै"||a.category===activeCat;
      const srchOk = !search||a.title.toLowerCase().includes(search.toLowerCase());
      return catOk&&srchOk;
    }),
    [articles,activeCat,search]
  );

  const hero  = filtered[0]??null;
  const cards = filtered.slice(1);

  // Increment view count on open
  const handleRead = useCallback((a: Article) => {
    setArticles(prev => prev.map(x => x.id===a.id ? {...x, views:x.views+1} : x));
    setOpenArticle({...a, views:a.views+1});
    window.scrollTo({top:0});
  },[]);

  const handlePublish = (data: Omit<Article,"id"|"views"|"ts">) => {
    setArticles(prev=>[{...data,id:Date.now(),views:0,ts:Date.now()}, ...prev]);
    if(activeCat!=="सबै"&&activeCat!==data.category) setActiveCat("सबै");
  };

  // Related articles: same category, exclude current
  const relatedArticles = useMemo(()=>
    openArticle ? articles.filter(a=>a.category===openArticle.category&&a.id!==openArticle.id).slice(0,4) : [],
    [openArticle,articles]
  );

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />

      <div style={{ minHeight:"100vh", background:BG }}>
        <BreakingTicker articles={articles} />
        <SiteHeader activeCat={activeCat} search={search} onCat={setActiveCat} onSearch={setSearch} onAdmin={()=>setAdminOpen(true)} />

        <main style={{ maxWidth:1240, margin:"0 auto", padding:"20px 18px" }}>
          {search&&(
            <div style={{ fontFamily:"'Mukta',sans-serif", fontSize:13, color:MUTED, marginBottom:14 }}>
              &quot;<strong style={{ color:"#111" }}>{search}</strong>&quot; खोज: <strong style={{ color:"#111" }}>{filtered.length}</strong> नतिजा / results
            </div>
          )}

          <div className="nn-layout" style={{ display:"flex", gap:22, alignItems:"flex-start" }}>
            {/* Feed */}
            <div style={{ flex:"1 1 0", minWidth:0 }}>
              {hero ? (
                <>
                  <HeroStory a={hero} onRead={handleRead} />
                  {cards.length>0&&(
                    <>
                      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
                        <div style={{ width:4, height:22, background:RED }} />
                        <span style={{ fontFamily:"'Playfair Display',serif", fontSize:17, fontWeight:700, color:NAVY }}>
                          {activeCat==="सबै"?"ताजा समाचार / Latest Stories":`${activeCat} / ${CAT_EN[activeCat]}`}
                        </span>
                      </div>
                      <div className="nn-sgrid" style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
                        {cards.map(a=><NewsCard key={a.id} a={a} onRead={handleRead}/>)}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div style={{ textAlign:"center", padding:"60px 0", color:MUTED }}>
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" style={{ margin:"0 auto 12px", display:"block", opacity:.35 }}>
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                  </svg>
                  <p style={{ fontFamily:"'Mukta',sans-serif", fontSize:15 }}>कुनै समाचार भेटिएन / No articles found</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside style={{ width:308, flexShrink:0, display:"flex", flexDirection:"column", gap:16 }}>
              <div style={{ background:"#fff", borderRadius:10, border:`2px solid ${NAVY}`, overflow:"hidden", boxShadow:"0 2px 16px rgba(0,43,91,.1)" }}>
                <div style={{ background:NAVY, padding:"12px 15px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span style={{ color:"#fff", fontFamily:"'Mukta',sans-serif", fontSize:13, fontWeight:700, display:"flex", alignItems:"center", gap:6 }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    समाचार व्यवस्थापन
                  </span>
                  <span style={{ color:"rgba(255,255,255,.5)", fontSize:10, fontFamily:"'Mukta',sans-serif" }}>Admin Only</span>
                </div>
                <div style={{ padding:14 }}>
                  <p style={{ fontFamily:"'Mukta',sans-serif", fontSize:12, color:MUTED, lineHeight:1.6, marginBottom:12 }}>नयाँ समाचार, तस्वीर अपलोड, ब्रेकिङ नियन्त्रण र सम्पादनका लागि Admin Panel खोल्नुहोस्।</p>
                  <button onClick={()=>setAdminOpen(true)} style={{ width:"100%", padding:10, background:RED, border:"none", borderRadius:6, color:"#fff", fontFamily:"'Mukta',sans-serif", fontWeight:700, fontSize:13, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:7 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    Admin Panel खोल्नुहोस्
                  </button>
                  <div style={{ marginTop:10, padding:"10px 12px", background:BG, borderRadius:6, borderLeft:`3px solid ${RED}` }}>
                    <p style={{ fontFamily:"'Mukta',sans-serif", fontSize:11, color:MUTED, lineHeight:1.6 }}>
                      <span style={{ color:NAVY, fontWeight:700 }}>• समाचार लेख्ने</span> — Write &amp; publish<br/>
                      <span style={{ color:NAVY, fontWeight:700 }}>• तस्वीर अपलोड</span> — Cloudinary<br/>
                      <span style={{ color:NAVY, fontWeight:700 }}>• ⚡ ब्रेकिङ टगल</span> — Breaking control<br/>
                      <span style={{ color:NAVY, fontWeight:700 }}>• सम्पादन/मेटाउने</span> — Edit &amp; delete
                    </p>
                  </div>
                </div>
              </div>
              <TrendingBar articles={articles} onRead={handleRead}/>
              <CategorySidebar articles={articles} activeCat={activeCat} onCat={setActiveCat}/>
            </aside>
          </div>
        </main>

        <SiteFooter />
      </div>

      {/* Full Article Reader */}
      {openArticle&&(
        <ArticleReader
          article={openArticle}
          onClose={()=>setOpenArticle(null)}
          onReadRelated={handleRead}
          relatedArticles={relatedArticles}
        />
      )}

      {/* Admin Panel */}
      {adminOpen&&(
        <AdminPanel
          articles={articles}
          onClose={()=>setAdminOpen(false)}
          onPublish={handlePublish}
          onDelete={id=>setArticles(prev=>prev.filter(a=>a.id!==id))}
          onToggleBreaking={(id,val)=>setArticles(prev=>prev.map(a=>a.id===id?{...a,breaking:val}:a))}
        />
      )}
    </>
  );
}
