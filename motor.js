const AL={a:'a',b:'б',d:'δ',e:'ε',f:'φ',g:'g',i:'i',j:'χ',k:'к',l:'λ',m:'m',n:'n',ñ:'ñ',o:'ω',p:'π',r:'ρ',s:'ς',t:'t',u:'u',v:'v',w:'w',x:'s',y:'y',z:'z'};
const nist=t=>[...t].map(c=>{const x=AL[c.toLowerCase()];return !x?c:c===c.toLowerCase()?x:x.toUpperCase()}).join('');
const latin=t=>!/[\u0370-\u03ff\u0400-\u04ff]/.test(t)?t:[...t].map(c=>Object.keys(AL).find(k=>AL[k]===c.toLowerCase().replace('σ','ς'))||c).join('');
const norm=s=>s.toLowerCase().replace(/ñ/g,'#').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/#/g,'ñ').replace(/[¡!¿?.,;“”]/g,'').replace(/\s+/g,' ').trim();
let cat='';const E=[],SUST=new Set();
for(const l of VOCABULARIO.split('\n')){if(l[0]=='#'){cat=l.slice(2);continue}const [es,ni]=l.split('=').map(x=>x?.trim());if(!ni){if(es&&cat=='sustantivo')SUST.add(norm(es));continue}const p=/ \?$/.test(ni);for(const a of es.split('/'))E.push({es:a.replace(/[¡!]/g,''),ni:ni.replace(/ \?$/,''),cat,p})}
const ES={},NI={};for(const e of E){(ES[norm(e.es)]??=[]).push(e);(NI[norm(e.ni)]??=[]).push(e)}
const de=(w,c,raw)=>{const l=(ES[w]||[]).filter(e=>!c||c.includes(e.cat));return l.find(e=>e.es.toLowerCase()==raw?.toLowerCase())||l[0]};
const O='(?:ch|ll|rr|[bcdfgkpt][rl]|[^aeiouáéíóúü ])',N='(?:[iuü]?[aeoáéó][iuü]?|[iuü]{1,2}|[íú]|y(?![aeiouáéíóú]))';
const silabas=w=>w.match(RegExp(`${O}*?${N}(?:(?!${O}?${N})[^aeiouáéíóúü ])*`,'g'))||[w];
const CUERPO='pie cabeza mano ojo nariz boca oreja brazo pierna dedo cuello hombro codo rodilla espalda pecho cara pelo diente lengua uña labio ceja estómago tobillo muñeca cintura frente barbilla'.split(' ').map(norm);
function sustantivo(w){const s=silabas(w.toLowerCase());return norm(CUERPO.includes(norm(w))?'ñi'+(s.length>1?s.slice(1).join(''):w):s.map(x=>'na'+x).join(''))}
const TIEMPOS={presente:v=>v+'s',perfecto:v=>v+'mn',simple:v=>v+'n',imperfecto:v=>'n'+v,futuro:v=>v+'m',condicional:v=>v+'g',gerundio:v=>'o'+v,participio:v=>'e'+v,pluscuamperfecto:v=>'nnistar e'+v,'futuro perfecto':v=>'nistarm e'+v};
function conjugar(v){const r=[['Infinitivo',v]];for(const t in TIEMPOS)r.push([t,TIEMPOS[t](v)]);
if(v.toLowerCase()=='nistar')r.push(['subjuntivo','nistarer']);else r.push(['subjuntivo presente',`${v}s nuta`],['subjuntivo perfecto',`nistarer ${v}mn nuta`],['subjuntivo simple',`${v}n nuta`],['subjuntivo imperfecto',`n${v} nuta`],['subjuntivo pluscuamperfecto',`nistarer e${v} nuta`]);
r.push(['imperativo',`${v}s!`],['imperativo negativo',`nono ${v}s!`]);return r}
const PER={yo:0,tu:1,el:2,ella:2,nosotros:3,nosotras:3,ustedes:5,ellos:5,ellas:5};
const W=x=>x.split(' '),AUX={perfecto:W('he has ha hemos habéis han'),pluscuamperfecto:W('había habías había habíamos habíais habían'),'futuro perfecto':W('habré habrás habrá habremos habréis habrán')};
const FIN={presente:{ar:'o as a amos áis an',er:'o es e emos éis en',ir:'o es e imos ís en'},simple:{ar:'é aste ó amos asteis aron',er:'í iste ió imos isteis ieron'},imperfecto:{ar:'aba abas aba ábamos abais aban',er:'ía ías ía íamos íais ían'}};
const CAMBIO={ie:'pensar sentar cerrar despertar comenzar sentir preferir perder',ue:'volar mover volver recordar encontrar mostrar soñar dormir morir',i:'pedir repetir despedir'};
const IRR={ser:{presente:'soy eres es somos sois son',simple:'fui fuiste fue fuimos fuisteis fueron',imperfecto:'era eras era éramos erais eran'},estar:{presente:'estoy estás está estamos estáis están',simple:'estuve estuviste estuvo estuvimos estuvisteis estuvieron'},ir:{presente:'voy vas va vamos vais van',simple:'fui fuiste fue fuimos fuisteis fueron',imperfecto:'iba ibas iba íbamos ibais iban'},ver:{presente:'veo ves ve vemos veis ven',simple:'vi viste vio vimos visteis vieron'},tener:{presente:'tengo tienes tiene tenemos tenéis tienen',simple:'tuve tuviste tuvo tuvimos tuvisteis tuvieron'},hacer:{presente:'hago haces hace hacemos hacéis hacen',simple:'hice hiciste hizo hicimos hicisteis hicieron'},saber:{presente:'sé sabes sabe sabemos sabéis saben'},jugar:{presente:'juego juegas juega jugamos jugáis juegan'}};
const PART={ver:'visto',hacer:'hecho',volver:'vuelto',abrir:'abierto',morir:'muerto',romper:'roto',escribir:'escrito',suponer:'supuesto'};
const participio=i=>PART[i]||i.slice(0,-2)+(i.endsWith('ar')?'ado':'ido');
const SUBJ={ser:'sea seas sea seamos seáis sean',estar:'esté estés esté estemos estéis estén',ir:'vaya vayas vaya vayamos vayáis vayan',haber:'haya hayas haya hayamos hayáis hayan',saber:'sepa sepas sepa sepamos sepáis sepan',tener:'tenga tengas tenga tengamos tengáis tengan',hacer:'haga hagas haga hagamos hagáis hagan',ver:'vea veas vea veamos veáis vean',jugar:'juegue juegues juegue juguemos juguéis jueguen'};
function esForma(inf,t,p){if(t=='subjuntivo presente'){if(SUBJ[inf])return W(SUBJ[inf])[p];const k=inf.slice(-2);let r=inf.slice(0,-2);if(k!='ar'&&k!='er'&&k!='ir')return `${inf} (subjuntivo presente)`;const f=W(k=='ar'?'e es e emos éis en':'a as a amos áis an')[p];if(p!=3&&p!=4)for(const c in CAMBIO)if(W(CAMBIO[c]).includes(inf))r=r.replace(/[eo](?=[^aeiou]*$)/,c);return r+f}if(AUX[t])return AUX[t][p]+' '+participio(inf);if(IRR[inf]?.[t])return W(IRR[inf][t])[p];const k=inf.slice(-2);let r=inf.slice(0,-2);
if(t=='futuro'||t=='condicional')return({tener:'tendr',hacer:'har',saber:'sabr',suponer:'supondr'}[inf]||inf)+W(t=='futuro'?'é ás á emos éis án':'ía ías ía íamos íais ían')[p];
const f=W(FIN[t][t=='presente'?k:k=='ar'?'ar':'er'])[p];
if(t=='presente'&&p!=3&&p!=4)for(const c in CAMBIO)if(W(CAMBIO[c]).includes(inf))r=r.replace(/[eo](?=[^aeiou]*$)/,c);
if(t=='simple'&&!p&&k=='ar')r=r.replace(/g$/,'gu').replace(/c$/,'qu').replace(/z$/,'c');return r+f}
const FV={},FN={},GER={};for(const e of E.filter(e=>e.cat=='verbo')){const inf=e.es.toLowerCase().replace(/se$/,'');GER[norm(inf.slice(0,-2)+(inf.endsWith('ar')?'ando':'iendo'))]=e;FV['_'+norm(participio(inf))]={e};for(const t of W('presente simple imperfecto futuro condicional'))for(let p=0;p<6;p++){const f=esForma(inf,t,p);(FV[f]??=[]).push({e,t,p});(FN[norm(f)]??=[]).push({e,t,p})}}
function numero(n){if(!n)return'nux';const D='x nuxom noxom naxan nuxamxon nuximfa nuxei nixeixe noxow nuexem'.split(' '),r=[];for(const [v,m] of [[1e6,'nixiemenezelepe'],[1e5,'nixiemenezele'],[1e4,'nixiemeneze'],[1e3,'nixiemene'],[100,'nixieme'],[10,'nixiem']]){const d=Math.floor(n/v)%10;if(d)r.push(d>1?D[d]+'-'+m:m)}if(n%10)r.push(D[n%10]);return r.join(' ')}
const DETS=['artículo','posesivo','preposición'],NOM=W('sustantivo animal ciudad color profesión tiempo dispositivo número');
const singular=w=>[w.replace(/s$/,''),w.replace(/es$/,''),w.replace(/ces$/,'z')].find(c=>c!=w&&ES[c])||(/[aeiou][rlndj]es$/.test(w)?w.slice(0,-2):w.replace(/s$/,''));
function frase(toks,av,nombres){const o=[];let pl=false,det=false;for(const raw of toks){const w=norm(raw);if(!w)continue;
if(w=='al'||w=='del'){o.push(w=='al'?'nua':'netemej','nem');det=true;continue}if(/^\d+$/.test(w)&&+w<1e7){o.push(numero(+w));det=true;continue}
const fem=x=>de(x.replace(/a$/,'o'),['adjetivo']),sing=singular(w);let e=de(w,null,raw)||fem(w),plural=false;
if(!e&&sing!=w){e=de(sing)||fem(sing);plural=!!e&&NOM.includes(e.cat);if(e&&!plural&&e.cat!='adjetivo')av.push(`No hay plural definido para «${e.es}»`)}
if(e)o.push((plural?'so':'')+e.ni);else if(GER[w])o.push('o'+GER[w].ni);
else{const p=sing!=w&&(pl||SUST.has(sing)||raw.length>3&&raw[0]==raw[0].toLowerCase()&&/[aeo]s$/.test(raw));o.push(p?'so'+sustantivo(sing):sustantivo(raw));av.push(`«${raw}» no está registrada: convertida con la regla de sustantivos${p?' (en plural)':''}`)}
det=!!e&&DETS.includes(e.cat);if(/^(los|las|unos|unas|mis|tus|sus)$/.test(w))pl=det=true}return o}
const esDet=x=>E.some(e=>DETS.includes(e.cat)&&e.es.toLowerCase()==x);
function buscaVerbo(t){const r=t.map(x=>x.toLowerCase()),w=t.map(norm);for(let k=0;k<t.length;k++){const aux=Object.keys(AUX).find(a=>AUX[a].map(norm).includes(w[k])),pa=FV['_'+w[k+1]];if(aux&&pa)return{i:k,v:pa.e,tm:aux,len:2,alt:[]};
if(/^(me|te|se|nos|no|cómo)$/.test(r[k])||esDet(r[k-1])||(r[k]=='como'&&k&&!(w[k-1] in PER)&&w[k-1]!='no'))continue;
const f=FV[r[k]]||FN[w[k]];if(f){const p=PER[w[k-1]]??PER[w[k-2]]??PER[w[k+1]],m=f.find(x=>x.p===p)||f[0];return{i:k,v:m.e,tm:m.t,len:1,alt:[...new Set(f.filter(x=>x.p===m.p&&x.e===m.e).map(x=>x.t))]}}}}
function clausula(t,av,preg,excl){const m=buscaVerbo(t);if(!m){av.push('No se reconoce un verbo: traducción palabra por palabra, sin orden VSP');return frase(t,av)}
const{i,v,tm,len,alt}=m;if(alt.length>1)av.push(`«${t[i]}» puede ser ${alt.join(' o ')}; se usó ${tm}`);
let S=t.slice(0,i),P=t.slice(i+len),q=[];const pre=[],adv=[];
if(/^(me|te|se|nos)$/i.test(S.at(-1)||''))pre.unshift(de(norm(S.pop()),['reflexivo']).ni);if(norm(S.at(-1)||'')=='no'){pre.unshift('nono');S.pop()}
if(preg){while(S.length&&de(norm(S[0]),['preposición','interrogativo','conjunción']))q.push(S.shift());const u=P.at(-1)||'';if(!S.length&&(/^[A-ZÁÉÍÓÚÑ]/.test(u)||norm(u) in PER))S=[P.pop()]}
P=P.filter((x,j)=>de(norm(x),['adverbio'])&&!de(norm(P[j-1]||''),['artículo'])&&!de(norm(P[j+1]||''),['adjetivo'])?(adv.push(x),false):true);
const V=TIEMPOS[tm](v.ni);if(!S.length&&!excl)av.push('Sin sujeto explícito: el verbo nistanianino no indica la persona');
const sj=frase(S,av,true),ob=frase(P,av,true),A=frase(adv,av);
if(preg)return[frase(q,av).join(' ').replace('notgo nuta','nom nuta'),...sj,...pre,V,...A,...ob];
return ob.length?[...pre,V,...sj,...A,...ob]:[...A,...pre,V,...sj]}
function aNist(txt){const av=[],ex=de(norm(txt),null,txt.trim());if(ex)return{t:ex.ni,av:ex.p?['Pendiente de aprobación']:[]};
const preg=/[¿?]/.test(txt),excl=/[¡!]/.test(txt),b=txt.replace(/[¡!¿?.,]/g,'').trim().split(/\s+(y|o|pero|sino|porque|aunque)\s+/i),parts=[b[0]],o=[];
for(let k=1;k<b.length;k+=2){const a=parts.at(-1);if(buscaVerbo(a.split(/\s+/))&&buscaVerbo(b[k+1].split(/\s+/)))parts.push(b[k],b[k+1]);else parts[parts.length-1]=`${a} ${b[k]} ${b[k+1]}`}
parts.forEach((p,k)=>k%2?o.push(de(norm(p),['conjunción']).ni):o.push(...clausula(p.split(/\s+/),av,preg,excl)));return{t:o.filter(Boolean).join(' ')+(preg?'?':excl?'!':''),av}}
function analizar(w){w=norm(latin(w));if(w=='nistarer')return[{g:'haber',c:'verbo',t:'subjuntivo'}];if(!NI[w]&&NI[w.replace(/s/g,'x')])w=w.replace(/s/g,'x');if(NI[w])return NI[w].map(e=>({g:e.es,c:e.cat}));
for(const e of E.filter(e=>e.cat=='verbo'))for(const t in TIEMPOS)if(TIEMPOS[t](e.ni.toLowerCase())==w)return[{g:e.es.toLowerCase(),c:'verbo',t}];
const pl=w.startsWith('so'),b=pl?w.slice(2):w;if(NI[b])return[{g:NI[b][0].es,c:NI[b][0].cat+' plural'}];const s=b.replace(/na/g,'');if(s&&sustantivo(s)==b)return[{g:s,c:'sustantivo por regla'+(pl?' plural':'')}];return[]}
const pluralEs=w=>/[z]$/i.test(w)?w.slice(0,-1)+'ces':/[aeiouáéíóú]$/i.test(w)?w+'s':/[áéíóú]s$/i.test(w)?w+'es':/[sx]$/i.test(w)&&/[aeiou]s$/i.test(w)&&silabas(w).length>1?w:w+'es';
const esNominal=c=>/^(artículo|posesivo|sustantivo)/.test(c)||NOM.includes(c);
const aEsFrase=t=>{
const x=NI[norm(latin(t))];if(x)return{t:x.map(e=>e.es).join(' / '),av:[]};
const av=[],preg=/[¿?]/.test(t),excl=/[¡!]/.test(t);
const a=norm(latin(t)).split(' ').filter(Boolean).map(w=>{const r=analizar(w);if(!r.length)av.push(`«${w}» no está registrada`);if(r.length>1)av.push(`«${w}» puede ser: ${r.map(x=>x.g).join(', ')}`);return{...(r[0]||{g:`[${w}]`,c:''})}});
for(let i=0;i<a.length;i++){
if(a[i].g=='haber'&&a[i+1]?.t=='participio')a.splice(i,2,{...a[i+1],t:a[i].t=='imperfecto'?'pluscuamperfecto':'futuro perfecto'});
let subjuntivo=false;
if(a[i].c=='verbo'&&a[i].t&&a[i+1]?.g=='Qué'&&a[i+1]?.c=='interrogativo'){subjuntivo=true;a[i].t='subjuntivo presente';a.splice(i+1,1)}
const v=a[i];if(v.c!='verbo'||!v.t)continue;
const inf=v.g.toLowerCase().replace(/se$/,'');
let n=0,p=null;
const queryCount=preg?(()=>{let j=0;while(j<i&&['preposición','interrogativo','conjunción'].includes(a[j].c))j++;return j})():0;
if(preg&&queryCount>0&&i>queryCount){
  const sujeto=a.slice(queryCount,i);
  const primera=sujeto[0];
  if(primera){
    p=PER[norm(primera.g)];
    if(p==null){const plural=sujeto.some(z=>/plural/.test(z.c))||/^(los|las|unos|unas)$/i.test(primera.g);p=plural?5:2}
    const prefijo=a.slice(0,queryCount),resto=a.slice(i+1);
    a.splice(0,a.length,...prefijo,v,...sujeto,...resto);
    i=queryCount;
  }
}else{
  const s=a[i+1];
  if(s?.c=='pronombre'){p=PER[norm(s.g)];n=1}
  else if(s&&esNominal(s.c)){
    n=1;
    if(s.c=='artículo'||s.c=='posesivo'){
      if(a[i+2]&&esNominal(a[i+2].c)&&a[i+2].c!='artículo')n=2;
    }
    while(a[i+1+n]?.c=='adjetivo')n++;
    const grupo=a.slice(i+1,i+1+n);
    const plural=grupo.some(z=>/plural/.test(z.c))||/^(los|las|unos|unas)$/i.test(s.g);
    p=plural?5:2;
  }
}
const soportado=!!(AUX[v.t]||FIN[v.t]||v.t=='futuro'||v.t=='condicional'||v.t=='subjuntivo presente');
v.g=p!=null&&soportado?esForma(inf,v.t,p):`${inf} (${v.t})`;
if(n>0&&p!=null){let j=i;while(j&&/^(no|me|te|se|nos)$/i.test(a[j-1].g))j--;a.splice(j,0,...a.splice(i+1,n));i+=n}
}
let pluralAdjetivo=false;
const palabras=a.map(z=>{
  const categoria=z.c||'',baseCategoria=categoria.replace(/ plural$/,'');
  const llevaPlural=/plural/.test(categoria);
  let palabra=z.g.toLowerCase();
  if(preg&&palabra=='donde')palabra='dónde';
  if(preg&&baseCategoria=='interrogativo')palabra=({que:'qué',quien:'quién',cuando:'cuándo',como:'cómo',cuanto:'cuánto'}[palabra]||palabra);
  if(llevaPlural)palabra=pluralEs(palabra);
  else if(baseCategoria=='adjetivo'&&pluralAdjetivo)palabra=pluralEs(palabra);
  if(NOM.includes(baseCategoria)||baseCategoria=='sustantivo por regla')pluralAdjetivo=llevaPlural;
  else if(baseCategoria!='adjetivo')pluralAdjetivo=false;
  return palabra;
});
let resultado=palabras.join(' ');
if(preg)resultado='¿'+(resultado?resultado[0].toUpperCase()+resultado.slice(1):'')+'?';
else if(excl)resultado='¡'+(resultado?resultado[0].toUpperCase()+resultado.slice(1):'')+'!';
return{t:resultado,av};
};
const acento=w=>{const x=silabas(w.toLowerCase().replace(/[!?]/g,'')),i=x.length+(/[^aeiouáéíóú]{2}$/i.test(w)?-3:/[aeiouáéíóú]$/i.test(w)?-1:-2);return x.map((y,j)=>j==Math.max(0,i)?y.toUpperCase():y).join('-')};
const dist=(a,b)=>{let r=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=r[0];r[0]=i;for(let j=1;j<=b.length;j++){const q=r[j];r[j]=Math.min(q+1,r[j-1]+1,p+(a[i-1]!=b[j-1]));p=q}}return r[b.length]};
function corregir(t){const w=norm(latin(t)).split(' '),o=[];w.forEach((x,i)=>{const r=analizar(x);if(!r.length)o.push(`«${x}» no está registrada. Parecidas: ${Object.keys(NI).sort((a,b)=>dist(x,a)-dist(x,b)).slice(0,3).join(', ')}`);if(r[0]?.c=='pronombre'&&analizar(w[i+1]||'')[0]?.c=='verbo'&&analizar(w[i-1]||'')[0]?.c!='verbo')o.push(`«${x} ${w[i+1]}»: sujeto antes del verbo; el orden es Verbo + Sujeto + Predicado`)});return o}
if(typeof module!='undefined')module.exports={aEsFrase,aNist,conjugar,sustantivo,numero,nist};
