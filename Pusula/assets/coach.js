const schools=['Kara Harp Okulu','Kara Astsubay Meslek Yüksek Okulu'],types=['MSÜ','TYT','AYT'],names=i=>i==2?['Edebiyat–Sosyal 1','Matematik','Sosyal 2','Fen']:subjects,limit=(i,j)=>i==2||j<2?40:20
const total=a=>a.reduce((v,r)=>v+net(r),0)
function weak(){
let a=db.tests.filter(x=>x.i!=2).slice(0,3)
if(!a.length)return -1
let scores=subjects.map((_,j)=>a.reduce((v,x)=>v+net(x.a[j])/limit(0,j),0))
return Math.max(...scores)==Math.min(...scores)?-1:scores.indexOf(Math.min(...scores))}
function allocation(){
let w=weak(),a=[3,3,2,2];if(w>=0)a[w]+=2
let q=a.map(v=>Math.floor(v*db.count/(w>=0?12:10)))
q[w<0?0:w]+=db.count-q.reduce((v,r)=>v+r)
return q}
function rows(i){return names(i).map((s,j)=>`<div class=row><small class=grow>${s} / ${limit(i,j)}</small>${field('Doğru','d'+j,0,limit(i,j))+field('Yanlış','y'+j,0,limit(i,j))}</div>`).join('')}
function tests(){return `<h2>Denemeler</h2><section><details ${db.tests.length?'':'open'}><summary><b>＋ Deneme ekle</b></summary><form onsubmit="addTest(event)" oninput="preview(this)"><select name=i onchange="el('rows').innerHTML=rows(+this.value);preview(this)">${types.map((s,i)=>'<option value='+i+'>'+s+'</option>').join('')}</select><input required type=date name=k max=${day()} value=${day()}><div id=rows>${rows(0)}</div><p id=result>0 net · 120 boş</p><button class=go>Denemeyi kaydet</button></form></details></section>`+db.tests.map(({i,a,k},j)=>`<section><details><summary>${types[i]} · <b>${fmt(total(a))} net</b>　<small>${k.split('-').reverse().join('.')}</small></summary>${a.map((r,l)=>'<p>'+names(i)[l]+' · '+r.d+' D / '+r.y+' Y · '+fmt(net(r))+' net</p>').join('')}<button onclick="if(confirm('Deneme silinsin mi?')){db.tests.splice(${j},1);save();show(2)}">Sil</button></details></section>`).join('')}
function preview(f){
let v=Object.fromEntries(new FormData(f)),i=+v.i,a=subjects.map((s,j)=>({d:+v['d'+j],y:+v['y'+j]})),bad=a.findIndex((r,j)=>r.d+r.y>limit(i,j))
el('result').textContent=bad>=0?names(i)[bad]+' soru sınırı aşıldı':fmt(total(a))+' net · '+a.reduce((n,r,j)=>n+limit(i,j)-r.d-r.y,0)+' boş'
if(bad<0)return {i,a,k:v.k}}
function addTest(e){e.preventDefault();let x=preview(e.target);if(!x)return;db.tests.unshift(x);db.tests.sort((a,b)=>b.k.localeCompare(a.k));save();show(0)}
function countdown(k,i){
let n=(Date.parse(k)-Date.parse(day()))/86400000
return `<section class=grow><b>${i?'YKS · TYT':'MSÜ'}</b><br><strong>${n>0?n+' gün':n?'Geçti':'Bugün'}</strong><br><small>${new Date(k+'T12:00').toLocaleDateString('tr-TR',{dateStyle:'long'})}</small></section>`}
let school=0
function home(){
let a=db.tests.filter(x=>!x.i).slice(0,3),v=a.length?a.reduce((n,x)=>n+total(x.a),0)/a.length:0,g=db.goals[school],pct=Math.max(0,Math.min(100,v/g*100)),w=weak()
return `<div class=row>${db.dates.map(countdown).join('')}</div><section style="text-align:center;background:linear-gradient(155deg,#1b3743,#13202f)"><div style="font-weight:700;margin-bottom:10px">${schools[school]}</div><select aria-label="Okul" onchange="school=+this.value;show(0)">${schools.map((s,i)=>'<option value='+i+(i==school?' selected':'')+'>'+(i+1)+'. tercih · '+(i?'Kara Astsubay MYO':'Kara Harp Okulu')+'</option>').join('')}</select>
<svg viewBox="0 0 300 157" width="100%"><g fill="none" stroke-width="17" stroke-linecap="round"><path d="M25 140a125 125 0 0 1 250 0" stroke="#304858"/><path d="M25 140a125 125 0 0 1 250 0" stroke="#69e6c4" stroke-dasharray="${pct*3.927} 500" opacity="${pct?1:0}"/></g><g text-anchor="middle" fill="white"><text x="150" y="106" font-size="43" font-weight="700">${fmt(+v.toFixed(2))}</text><text x="150" y="134" fill="#aac0ce">/ ${g} net</text></g></svg>
<b>${!a.length?'İlk MSÜ denemeni ekle':v>=g?'Hedefe ulaştın!':fmt(+(g-v).toFixed(2))+' net kaldı'}</b><p>${a.length?'Son '+a.length+' MSÜ denemesi ortalaması':'Kişisel MSÜ hedefi'}</p><button class=go onclick="show(${a.length?1:2})">${a.length?'Günlük programa git':'Deneme gir'} →</button></section>
<section><b>Koçun önerisi</b><p>${w<0?'Bugün dört dersten de soru çöz. Yanlışlarını işaretle ve gün sonunda yeniden dene.':subjects[w]+' net oranın en düşük. Yeni günlük planlarda bu derse ek soru ayırdım. Önce son denemendeki yanlışları tekrar çöz.'}</p></section>${types.map((t,i)=>{let l=db.tests.filter(x=>x.i==i).slice(0,5).reverse();return l.length?'<p>'+t+' · Son netler　<b>'+l.map(x=>fmt(total(x.a))).join(' → ')+'</b></p>':''}).join('')}`}
function settings(){return '<h2>Hedeflerim</h2><section><form onsubmit="settingsSave(event)"><p>MSÜ çalışma hedefleri kişiseldir. Resmî taban net veya kabul garantisi değildir.</p>'+schools.map((s,i)=>field(s+' · net','g'+i,db.goals[i],120,1)).join('')+field('Yeni planlarda günlük soru','q',db.count,999,12)+db.dates.map((k,i)=>field(i?'YKS · TYT':'MSÜ','k'+i,k,0,0,'date')).join('')+'<button class=go>Kaydet</button></form><p>Veriler bu cihazda saklanır. Uygulamayı kaldırırsan kayıtların silinir.</p></section>'}
function settingsSave(e){e.preventDefault();let v=Object.fromEntries(new FormData(e.target));Object.assign(db,{goals:[+v.g0,+v.g1],dates:[v.k0,v.k1],count:+v.q});save();show(0)}
const views=[['Özet',home],['Program',today],['Deneme',tests],['Hedefler',settings]]
show(0)

