/* Tiny bilingual (AR/EN) i18n core · Dalia Alotibi */
/* ---------- tiny i18n core (shared) ---------- */
const T={_name:["Dalia Alotibi","داليا العتيبي"],_site:["Website","الموقع"],
h1:["PassForge","مصنع كلمات المرور"],
lead:["Test how strong a password really is, then forge a long passphrase that is easy to remember and hard to crack. Nothing you type leaves this page.","اختبر قوة كلمة المرور فعلياً، ثم اصنع عبارة مرور طويلة سهلة الحفظ وصعبة الكسر. لا شيء مما تكتبه يغادر هذه الصفحة."],
test:["Test a password","اختبر كلمة مرور"],ph:["Type a password…","اكتب كلمة مرور…"],bits:["bits of entropy (est.)","بت من العشوائية (تقديري)"],crack:["offline crack time*","زمن الكسر دون اتصال*"],
note:["*Assumes 10 billion guesses/second against a fast hash. Patterns and common words are penalised.","*بافتراض ١٠ مليار محاولة في الثانية على تشفير سريع، مع خصم للأنماط والكلمات الشائعة."],
l0:["Very weak","ضعيفة جداً"],l1:["Weak","ضعيفة"],l2:["Fair","مقبولة"],l3:["Strong","قوية"],l4:["Excellent","ممتازة"],
c1:["At least 12 characters","١٢ حرفاً على الأقل"],c2:["Upper & lower case","أحرف كبيرة وصغيرة"],c3:["Contains numbers","تحتوي أرقاماً"],c4:["Contains symbols","تحتوي رموزاً"],
c5:["Not a common password","ليست كلمة شائعة"],c6:["No obvious sequences (123, abc, qwerty)","لا تسلسلات واضحة (123، abc، qwerty)"],c7:["No repeated characters (aaa)","لا تكرار للأحرف (aaa)"],
forgeT:["Passphrase forge","صانع عبارات المرور"],words:["Words","الكلمات"],num:["Add number","إضافة رقم"],cap:["Capitalise","أحرف كبيرة"],
gen:["Forge 🔨","اصنع 🔨"],copy:["Copy","نسخ"],copied:["Copied ✓","تم ✓"],try:["Test it ↙","اختبرها ↙"],
why:["Uses crypto.getRandomValues for real randomness. Four random words ≈ 50+ bits, stronger than most 'complex' 8-character passwords.","تستخدم crypto.getRandomValues لعشوائية حقيقية. أربع كلمات عشوائية ≈ أكثر من ٥٠ بت، أقوى من أغلب كلمات المرور «المعقدة» ذات الثمانية أحرف."],
s:["seconds","ثانية"],m:["minutes","دقيقة"],h:["hours","ساعة"],d:["days","يوم"],y:["years","سنة"],cen:["centuries","قرون"],inst:["instantly","فوراً"],
};
let LANG=(()=>{try{return localStorage.getItem("da-lang")||"ar"}catch(e){return "ar"}})();
const t=k=>(T[k]||[k,k])[LANG==="ar"?1:0];
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
document.getElementById("langBtn").textContent=LANG==="ar"?"EN":"عربي";
try{localStorage.setItem("da-lang",LANG)}catch(e){}
if(typeof onLang==="function")onLang();}
document.getElementById("langBtn").onclick=()=>{LANG=LANG==="ar"?"en":"ar";applyLang()};
document.getElementById("yr").textContent=new Date().getFullYear();
