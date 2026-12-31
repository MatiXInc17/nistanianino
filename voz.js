// Texto a voz: reglas del PDF aproximadas con una voz en español del navegador
function fonetica(texto){return latin(texto).toLowerCase().replace(/[a-záéíóúüñ]+/g,w=>{const s=silabas(w);
if(s.length>1&&!/[áéíóú]/.test(w)){const i=Math.max(0,s.length+(/[^aeiou]{2}$/.test(w)?-3:/[aeiou]$/.test(w)?-1:-2));s[i]=s[i].replace(/[aeo]|[iu](?!.*[aeo])/,v=>'áéíóú'['aeiou'.indexOf(v)])}
return s.join('').replace(/^s|x|j|(?!^)z|g(?=[eiéí])|w/g,c=>({s:'sh',x:'ch',j:'y',z:'s',g:'gu',w:'u'})[c])})}
function hablar(texto){if(!window.speechSynthesis)return alert('Este navegador no permite la voz.');
const u=new SpeechSynthesisUtterance(fonetica(texto)),v=speechSynthesis.getVoices().filter(v=>v.lang.startsWith('es'));
u.voice=v.find(v=>v.lang=='es-ES')||v[0]||null;u.lang=u.voice?.lang||'es-ES';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}
if(typeof document!='undefined'){speechSynthesis?.getVoices();document.addEventListener('click',e=>{const b=e.target.closest('[data-voz]');if(b)hablar(b.dataset.voz||document.querySelector('main textarea').value)})}
