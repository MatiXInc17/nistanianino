// Interfaz: español|English|Русский|Français|Português
const TXT=`Diccionario|Dictionary|Словарь|Dictionnaire|Dicionário
Traductor|Translator|Переводчик|Traducteur|Tradutor
Conjugador|Conjugator|Спряжение|Conjugueur|Conjugador
Analizador|Analyzer|Анализатор|Analyseur|Analisador
Voz|Voice|Голос|Voix|Voz
Gramática|Grammar|Грамматика|Grammaire|Gramática
Escuchar|Listen|Слушать|Écouter|Ouvir
Leer en voz alta|Read aloud|Прочитать вслух|Lire à voix haute|Ler em voz alta
Español → Nistanianino|Spanish → Nistanianino|Испанский → нистанианино|Espagnol → Nistanianino|Espanhol → Nistanianino
Nistanianino → Español|Nistanianino → Spanish|Нистанианино → испанский|Nistanianino → Espagnol|Nistanianino → Espanhol
Busca en español o nistanianino|Search in Spanish or Nistanianino|Поиск на испанском или нистанианино|Chercher en espagnol ou nistanianino|Busque em espanhol ou nistanianino
Escribe una palabra u oración|Type a Spanish or Nistanianino sentence|Введите слово или фразу (исп. или нистанианино)|Saisissez une phrase (espagnol ou nistanianino)|Escreva uma frase (espanhol ou nistanianino)
Verbo en infinitivo (comer o nosura)|Infinitive (comer or nosura)|Инфинитив (comer или nosura)|Infinitif (comer ou nosura)|Infinitivo (comer ou nosura)
Oración en nistanianino para analizar y corregir|Nistanianino sentence to check|Фраза на нистанианино для проверки|Phrase en nistanianino à vérifier|Frase em nistanianino para verificar
Escribe en nistanianino|Type in Nistanianino|Пишите на нистанианино|Écrivez en nistanianino|Escreva em nistanianino
No está registrada como palabra exacta. Con la regla de sustantivos:|Not listed as an exact word. Using the noun rule:|Точного слова нет. По правилу существительных:|Mot exact absent. Avec la règle des noms :|Palavra exata não registrada. Pela regra dos substantivos:
Verbo no registrado.|Verb not listed.|Глагол не найден.|Verbe non répertorié.|Verbo não registrado.
confirmado|confirmed|подтверждено|confirmé|confirmado
pendiente|pending|ожидает|en attente|pendente
Acento|Stress|Ударение|Accent|Acento
verbo|verb|глагол|verbe|verbo
sustantivo|noun|существительное|nom|substantivo
adjetivo|adjective|прилагательное|adjectif|adjetivo
adverbio|adverb|наречие|adverbe|advérbio
pronombre|pronoun|местоимение|pronom|pronome
animal|animal|животное|animal|animal
color|colour|цвет|couleur|cor
número|number|число|nombre|número
profesión|profession|профессия|métier|profissão
expresión|expression|выражение|expression|expressão
ciudad|city|город|ville|cidade
tiempo|time|время|temps|tempo
dispositivo|device|устройство|appareil|dispositivo
artículo|article|артикль|article|artigo
preposición|preposition|предлог|préposition|preposição
conjunción|conjunction|союз|conjonction|conjunção
interrogativo|question word|вопросительное слово|interrogatif|interrogativo
interjección|interjection|междометие|interjection|interjeição
posesivo|possessive|притяжательное|possessif|possessivo
reflexivo|reflexive|возвратное|réfléchi|reflexivo
frase|phrase|фраза|phrase|frase
Infinitivo|Infinitive|Инфинитив|Infinitif|Infinitivo
presente|present|настоящее|présent|presente
perfecto|perfect|перфект|passé composé|perfeito composto
simple|simple past|простое прошедшее|passé simple|perfeito simples
imperfecto|imperfect|имперфект|imparfait|imperfeito
futuro|future|будущее|futur|futuro
condicional|conditional|условное|conditionnel|condicional
gerundio|gerund|герундий|gérondif|gerúndio
participio|participle|причастие|participe|particípio
pluscuamperfecto|pluperfect|плюсквамперфект|plus-que-parfait|mais-que-perfeito
futuro perfecto|future perfect|будущее совершенное|futur antérieur|futuro perfeito
subjuntivo presente|present subjunctive|сослагательное настоящее|subjonctif présent|subjuntivo presente
subjuntivo perfecto|perfect subjunctive|сослагательное перфект|subjonctif passé|subjuntivo perfeito
subjuntivo simple|simple past subjunctive|сослагательное прошедшее|subjonctif (passé simple)|subjuntivo passado simples
subjuntivo imperfecto|imperfect subjunctive|сослагательное имперфект|subjonctif imparfait|subjuntivo imperfeito
subjuntivo pluscuamperfecto|pluperfect subjunctive|сослагательное плюсквамперфект|subjonctif plus-que-parfait|subjuntivo mais-que-perfeito
imperativo|imperative|повелительное|impératif|imperativo
imperativo negativo|negative imperative|отрицательное повелительное|impératif négatif|imperativo negativo`.split('\n').map(l=>l.split('|'));
const guarda=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{}};
let IDIOMA=+guarda('idioma')||0;
const tr=s=>{const f=TXT.find(f=>f[0]==s);return f?f[IDIOMA]:s};
function traducir(){if(!IDIOMA)return;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const cambios=[];
while(n=w.nextNode()){if(n.parentElement.closest('script,.n,header'))continue;const v=n.data.split(' · ').map(p=>{const m=p.match(/^(\s*(?:🔊 )?)(.*?)(: .*)?$/);return m?m[1]+tr(m[2])+(m[3]||''):p}).join(' · ');if(v!=n.data)cambios.push([n,v])}
for(const[n,v]of cambios)n.data=v;for(const e of document.querySelectorAll('[placeholder]')){const v=tr(e.placeholder);if(v!=e.placeholder)e.placeholder=v}}
