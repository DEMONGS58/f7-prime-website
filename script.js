// F7 Prime website configuration
const F7_CONFIG = {
  version: "v3.5",
  discordInvite: "https://discord.gg/EqkWU6Sy9P",
  script: 'loadstring(game:HttpGet("https://pastebin.com/raw/zF8WaPqn"))()'
};
const translations = {
 en:{
  tabOverview:"Overview",tabRoadmap:"Roadmap",eyebrow:"OFFICIAL F7 PRIME WEBSITE",tagline:"POWER. SPEED. STABILITY.",
  intro:"Built for performance. Designed for a smooth experience. Get the latest release and stay connected with the community.",
  getScript:"Get Latest Script",joinCommunity:"Join Community",latestRelease:"LATEST RELEASE",available:"AVAILABLE",
  scriptTitle:"F7 Prime Script",version:"Current version",copyScript:"Copy Latest Script",community:"COMMUNITY",
  needHelp:"Need help?",supportText:"Questions, feedback or need assistance? Join the official F7 Prime Discord server.",
  discordSupport:"Discord Support",officialServer:"Official community server",stripText:"More improvements and new features are on the way.",
  explore:"Explore roadmap ↗",roadmapKicker:"WHAT'S NEXT",comingTitle:"The future of F7 Prime.",
  roadmapText:"We're working on more tools, improvements and experiences for the community.",
  premium:"Premium System",premiumDesc:"Exclusive features and benefits.",gameHubs:"More Game Hubs",
  gameDesc:"More supported game experiences.",dashboard:"User Dashboard",dashboardDesc:"A central place for your F7 activity.",
  updates:"New Features",updatesDesc:"More improvements are in development.",comingSoon:"COMING SOON",
  backOverview:"← Back to overview",copyright:"© 2026 F7 Prime. All rights reserved.",
  copied:"Script copied successfully!",copyFailed:"Copy failed. Please copy manually."
 },
 ar:{
  tabOverview:"الرئيسية",tabRoadmap:"التحديثات القادمة",eyebrow:"الموقع الرسمي لـ F7 PRIME",tagline:"القوة. السرعة. الاستقرار.",
  intro:"صُمم للأداء وتجربة استخدام سلسة. احصل على آخر إصدار وابقَ على تواصل مع المجتمع.",
  getScript:"نسخ آخر إصدار",joinCommunity:"انضم إلى المجتمع",latestRelease:"أحدث إصدار",available:"متاح",
  scriptTitle:"سكربت F7 Prime",version:"الإصدار الحالي",copyScript:"نسخ السكربت",community:"المجتمع",
  needHelp:"تحتاج إلى مساعدة؟",supportText:"لديك سؤال أو اقتراح أو تحتاج إلى مساعدة؟ انضم إلى سيرفر F7 Prime الرسمي على ديسكورد.",
  discordSupport:"دعم ديسكورد",officialServer:"سيرفر المجتمع الرسمي",stripText:"المزيد من التحسينات والمميزات الجديدة قادمة.",
  explore:"استكشف خارطة الطريق ↗",roadmapKicker:"ما القادم؟",comingTitle:"مستقبل F7 Prime.",
  roadmapText:"نعمل على إضافة أدوات وتحسينات وتجارب جديدة للمجتمع.",
  premium:"نظام Premium",premiumDesc:"مميزات وفوائد حصرية.",gameHubs:"Game Hubs إضافية",
  gameDesc:"تجارب وألعاب مدعومة أكثر.",dashboard:"لوحة تحكم المستخدم",dashboardDesc:"مكان موحد لمتابعة نشاطك في F7.",
  updates:"مميزات جديدة",updatesDesc:"المزيد من التحسينات قيد التطوير.",comingSoon:"قريباً",
  backOverview:"← العودة للرئيسية",copyright:"© 2026 F7 Prime. جميع الحقوق محفوظة.",
  copied:"تم نسخ السكربت بنجاح!",copyFailed:"تعذر النسخ. يرجى النسخ يدوياً."
 }
};
const $=id=>document.getElementById(id);
$("version").textContent=F7_CONFIG.version;
$("scriptPreview").textContent=F7_CONFIG.script;
function setLanguage(lang){
 const ar=lang==="ar";document.documentElement.lang=lang;document.documentElement.dir=ar?"rtl":"ltr";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(translations[lang][k])el.textContent=translations[lang][k]});
 $("currentFlag").textContent=ar?"🇸🇦":"🇺🇸";$("currentLang").textContent=ar?"العربية":"English";
 $("langMenu").classList.add("hidden");$("langButton").setAttribute("aria-expanded","false");
 localStorage.setItem("f7-language",lang);
}
function showTab(name){
 document.querySelectorAll(".tab-panel").forEach(p=>p.classList.toggle("active",p.id===name));
 document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));
 window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
document.querySelectorAll("[data-go-tab]").forEach(b=>b.addEventListener("click",()=>{showTab(b.dataset.goTab);if(b.dataset.scroll)setTimeout(()=>document.querySelector(b.dataset.scroll)?.scrollIntoView({behavior:"smooth",block:"center"}),250)}));
$("langButton").addEventListener("click",()=>{const m=$("langMenu");m.classList.toggle("hidden");$("langButton").setAttribute("aria-expanded",String(!m.classList.contains("hidden")))});
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));
document.addEventListener("click",e=>{if(!e.target.closest(".lang-wrap"))$("langMenu").classList.add("hidden")});
$("copyButton").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(F7_CONFIG.script);$("copyNote").textContent=translations[document.documentElement.lang].copied}catch{$("copyNote").textContent=translations[document.documentElement.lang].copyFailed}});
setLanguage(localStorage.getItem("f7-language")||"en");
