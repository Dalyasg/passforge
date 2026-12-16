/* PassForge · Dalia Alotibi */
const $=id=>document.getElementById(id);
const COMMON=["password","123456","12345678","qwerty","admin","welcome","iloveyou","letmein","abc123","111111","p@ssw0rd","passw0rd","riyadh","saudi","football","monkey","dragon","000000"];
const WORDS="amber anchor apple arrow atlas aurora bamboo beacon bridge bronze cactus candle canyon carbon castle cedar cipher citrus cloud comet copper coral cosmos crystal dawn delta desert dune eagle echo ember falcon fern fiber flame forest fossil galaxy garnet glacier granite harbor hazel honey horizon island ivory jasmine jungle kernel lagoon lantern laser lemon lotus magnet maple marble meadow meteor mint mirror nectar neon nova oasis olive onyx orbit palm pearl pepper pixel planet plum prism pulse quartz radar raven ripple river rocket saffron sage sapphire signal silver solar spark spice spiral stone storm summit sunset tango thunder tiger topaz tulip velvet violet vortex walnut willow zenith".split(" ");
function analyse(p){if(!p)return{bits:0,score:-1,checks:[]};
 let pool=0;if(/[a-z]/.test(p))pool+=26;if(/[A-Z]/.test(p))pool+=26;if(/\d/.test(p))pool+=10;if(/[^A-Za-z0-9]/.test(p))pool+=33;if(/[؀-ۿ]/.test(p))pool+=36;
 let bits=p.length*Math.log2(Math.max(pool,1));const low=p.toLowerCase();
 const common=COMMON.some(w=>low.includes(w)),seq=/(012|123|234|345|456|567|678|789|abc|bcd|cde|qwe|wer|asd|zxc)/i.test(p),rep=/(.)\1\1/.test(p),dict=WORDS.filter(w=>low.includes(w)).length;
 if(common)bits*=.3;if(seq)bits-=10;if(rep)bits-=8;if(/^[A-Za-z]+\d{1,4}$/.test(p))bits*=.6;
 if(dict>=3)bits=Math.max(bits,dict*Math.log2(WORDS.length)+ (/\d/.test(p)?6.6:0));
 bits=Math.max(0,Math.round(bits));const score=bits<28?0:bits<36?1:bits<50?2:bits<70?3:4;
 return{bits,score,checks:[[p.length>=12,"c1"],[/[a-z]/.test(p)&&/[A-Z]/.test(p),"c2"],[/\d/.test(p),"c3"],[/[^A-Za-z0-9؀-ۿ]/.test(p),"c4"],[!common,"c5"],[!seq,"c6"],[!rep,"c7"]]};}
function crackTime(bits){const s=Math.pow(2,bits)/2/1e10;if(s<1)return t("inst");const U=[[60,"s"],[60,"m"],[24,"h"],[365,"d"],[100,"y"]];let v=s,u="s";
 for(const[k,n]of U){if(v<k){return `${Math.round(v)} ${t(u)}`}v/=k;u={s:"m",m:"h",h:"d",d:"y",y:"cen"}[u]}return v>1e6?"∞":`${Math.round(v).toLocaleString()} ${t("cen")}`;}
const COL=["#ff8a8a","#ffb27a","#ffd27f","#9fe0b9","#7fd8b0"];
function update(){const r=analyse($("pw").value);[...$("meter").children].forEach((i,k)=>i.style.background=k<=r.score?COL[r.score]:"");
 $("lvl").textContent=r.score<0?"—":t("l"+r.score);$("lvl").style.color=r.score<0?"":COL[r.score];$("bits").textContent=r.bits;$("crack").textContent=r.score<0?"—":crackTime(r.bits);
 $("checks").innerHTML=r.checks.map(([ok,k])=>`<li>${ok?"✅":"⬜"} ${t(k)}</li>`).join("");}
function rint(n){const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n}
function forge(){const n=+$("nw").value;$("nwv").textContent=n;let w=[...Array(n)].map(()=>WORDS[rint(WORDS.length)]);
 if($("cap").checked)w=w.map(x=>x[0].toUpperCase()+x.slice(1));let s=w.join("-");if($("num").checked)s+="-"+(rint(90)+10);$("out").textContent=s;}
$("pw").oninput=update;$("eye").onclick=()=>$("pw").type=$("pw").type==="password"?"text":"password";
$("gen").onclick=forge;$("nw").oninput=forge;$("num").onchange=forge;$("cap").onchange=forge;
$("cp").onclick=async()=>{try{await navigator.clipboard.writeText($("out").textContent);$("cp").textContent=t("copied");setTimeout(()=>$("cp").textContent=t("copy"),1400)}catch(e){}};
$("try").onclick=()=>{$("pw").value=$("out").textContent;$("pw").type="text";update()};
function onLang(){update()}forge();update();

applyLang();
