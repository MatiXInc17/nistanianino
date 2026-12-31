// Texto a voz: reglas del PDF, con voz italiana (por defecto) o española
function fonetica(texto,it){let t=latin(texto).toLowerCase().replace(/[a-záéíóúüñ]+/g,w=>{const s=silabas(w);
if(s.length>1&&!/[áéíóú]/.test(w)){const i=Math.max(0,s.length+(/[^aeiou]{2}$/.test(w)?-3:/[aeiou]$/.test(w)?-1:-2));s[i]=s[i].replace(/[aeo]|[iu](?!.*[aeo])/,v=>'áéíóú'['aeiou'.indexOf(v)])}
return s.join('').replace(/^s|x|j|(?!^)z|g(?=[eiéí])|w/g,c=>({s:'sh',x:'ch',j:'y',z:'s',g:'gu',w:'u'})[c])});
if(it)t=t.replace(/gu(?=[eiéí])/g,'gh').replace(/ch(?=[eiéí])/g,'c').replace(/ch/g,'ci').replace(/sh(?=[eiéí])/g,'sc').replace(/sh/g,'sci').replace(/ñ/g,'gn').replace(/y/g,'i').replace(/[áíóú]/g,v=>'àìòù'['áíóú'.indexOf(v)]);return t}
const NATURAL=/natural|neural|premium|enhanced|mejorad|online|google/i;
function voces(){return speechSynthesis.getVoices().filter(v=>/^(it|es)/.test(v.lang)).sort((a,b)=>(b.lang<'f'?0:1)-(a.lang<'f'?0:1)||NATURAL.test(b.name)-NATURAL.test(a.name))}
function hablar(texto){if(!window.speechSynthesis)return alert('Este navegador no permite la voz.');
const l=voces(),v=l.find(v=>v.name==guarda('voz'))||l[0],it=!v||v.lang.startsWith('it'),u=new SpeechSynthesisUtterance(fonetica(texto,it));
if(v)u.voice=v;u.lang=v?.lang||'it-IT';u.rate=.92;speechSynthesis.cancel();speechSynthesis.speak(u)}
if(typeof document!='undefined'){document.addEventListener('click',e=>{const b=e.target.closest('[data-voz]');if(b)hablar(b.dataset.voz||document.querySelector('main textarea').value)})}
