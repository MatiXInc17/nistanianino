const fs=require('fs'),assert=require('assert');const m={exports:{}};
new Function('module',fs.readFileSync('datos/vocabulario.js')+fs.readFileSync('motor.js','utf8'))(m);const M=m.exports;
const t=(a,b)=>{const r=M.aNist(a).t.toLowerCase();console.log(r===b?'OK   ':'FALLA',a,'→',r,r===b?'':'(esperado '+b+')')};
t('Yo como salmón.','nosuras na namfoxo');t('Yo no como salmón','nono nosuras na namfoxo');t('La casa grande','nom nacanasa nemusa');t('¿De dónde eres, Pedro?','netemej nopnem napenadro nastars?');t('Tú comiste salmón','nosuran ni namfoxo');t('Yo he comido','nosuramn na');t('¡Habla!','noseras!');t('Ellos comen perros','nosuras nen sonemejolo');
assert.equal(M.sustantivo('persona'),'napernasonana');assert.equal(M.sustantivo('cabeza'),'ñibeza');assert.equal(M.sustantivo('pie'),'ñipie');assert.equal(M.numero(3785),'naxan-nixiemene nixeixe-nixieme noxow-nixiem nuximfa');console.log('Sustantivos y números OK')

t('Él habló','noseran ne');t('Las casas grandes','nosm sonacanasa nemusa');t('Él se enamora','nese nisaros ne');t('Yo como salmón y ella come pez','nosuras na namfoxo niza nosuras no nemfe');t('Yo había comido','nnistar enosura na');t('Tú corres a la izquierda','neseras ni nua nom ninzienma');t('Mi puerta','nimi napuernata');
const u=(a,b)=>{const r=M.aEsFrase(a).t;console.log(r===b?'OK   ':'FALLA',a,'→',r)};
u('nono nosuras na namfoxo','yo no como salmón');u('nnistar enosura na','yo había comido');
t('Yo como manzanas','nosuras na sonamannazanana');t('tengo libro','nesares nalinabro');
u('noseras nuta','hablar (subjuntivo presente)');u('naxan','Tres');u('naSan'.toLowerCase(),'tres');
assert.equal(M.nist('naxan'),'nasan');console.log('x OK')
