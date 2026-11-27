// F7 Prime website settings — update these values before publishing.
const F7_CONFIG = {
  version: "v3.5",
  discordInvite: "https://discord.gg/EqkWU6Sy9P",
  // Paste the complete latest script between the backticks below.
  script: loadstring(game:HttpGet("https://pastebin.com/raw/zF8WaPqn"))() `-- 
-- By Louk - AZIKOBOMA

-- Paste your latest script here.`
};

const translations = {
  en: {
    eyebrow:"THE OFFICIAL F7 PRIME EXPERIENCE", tagline:"POWER. SPEED. STABILITY.",
    intro:"A clean, powerful and constantly evolving experience. Get the latest release and stay connected with the community.",
    getScript:"Get Latest Script", joinCommunity:"Join Community", latestRelease:"LATEST RELEASE",
    available:"AVAILABLE", scriptTitle:"F7 Prime Script", version:"Current version",
    copyScript:"Copy Latest Script", community:"COMMUNITY", needHelp:"Need help?",
    supportText:"Have a question, found an issue, or want the latest news? Join our official Discord support server.",
    discordSupport:"Discord Support", roadmap:"THE ROADMAP", comingTitle:"More is coming.",
    stayTuned:"STAY TUNED", premium:"Premium System", gameHubs:"More Game Hubs",
    dashboard:"User Dashboard", updates:"New Features",
    copyright:"© 2026 F7 Prime. All rights reserved."
  },
  ar: {
    eyebrow:"التجربة الرسمية لـ F7 PRIME", tagline:"القوة. السرعة. الاستقرار.",
    intro:"تجربة بسيطة وقوية تتطور باستمرار. احصل على آخر إصدار وابقَ على تواصل مع المجتمع.",
    getScript:"الحصول على آخر إصدار", joinCommunity:"انضم إلى المجتمع", latestRelease:"أحدث إصدار",
    available:"متاح", scriptTitle:"سكربت F7 Prime", version:"الإصدار الحالي",
    copyScript:"نسخ السكربت", community:"المجتمع", needHelp:"تحتاج إلى مساعدة؟",
    supportText:"لديك سؤال أو واجهت مشكلة أو تريد معرفة آخر الأخبار؟ انضم إلى سيرفر الدعم الرسمي على ديسكورد.",
    discordSupport:"دعم ديسكورد", roadmap:"خارطة الطريق", comingTitle:"المزيد قادم.",
    stayTuned:"ترقبوا الجديد", premium:"نظام Premium", gameHubs:"Game Hubs إضافية",
    dashboard:"لوحة تحكم المستخدم", updates:"مميزات جديدة",
    copyright:"© 2026 F7 Prime. جميع الحقوق محفوظة."
  }
};

const $ = (id) => document.getElementById(id);
$("version").textContent = F7_CONFIG.version;
$("scriptPreview").textContent = F7_CONFIG.script;
$("discordLink").href = F7_CONFIG.discordInvite;

function setLanguage(lang) {
  const isArabic = lang === "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  $("currentFlag").textContent = isArabic ? "🇸🇦" : "🇺🇸";
  $("currentLang").textContent = isArabic ? "العربية" : "English";
  $("langMenu").classList.add("hidden");
  $("langButton").setAttribute("aria-expanded", "false");
  localStorage.setItem("f7-language", lang);
}
$("langButton").addEventListener("click", () => {
  const menu = $("langMenu");
  menu.classList.toggle("hidden");
  $("langButton").setAttribute("aria-expanded", String(!menu.classList.contains("hidden")));
});
document.querySelectorAll("[data-lang]").forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
document.addEventListener("click", e => {
  if (!e.target.closest(".lang-wrap")) $("langMenu").classList.add("hidden");
});
$("copyButton").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(F7_CONFIG.script);
    $("copyNote").textContent = document.documentElement.lang === "ar" ? "تم نسخ السكربت بنجاح!" : "Script copied successfully!";
  } catch {
    $("copyNote").textContent = document.documentElement.lang === "ar" ? "تعذر النسخ تلقائياً. انسخ النص يدوياً." : "Copy unavailable. Please copy the script manually.";
  }
});
setLanguage(localStorage.getItem("f7-language") || "en");
