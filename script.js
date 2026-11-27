const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const G=[['#5B21B6','#BE185D'],['#0F766E','#5B21B6'],['#BE185D','#7C3AED'],['#0F766E','#BE185D'],['#4C1D95','#0F766E']];
const cv=i=>`linear-gradient(135deg,${G[i%G.length][0]},${G[i%G.length][1]})`;
const artistas=[{n:'Lua Vermelha',g:'Dream pop',r:4.6},{n:'Maré Alta',g:'Indie rock',r:4.2},{n:'Neon Sul',g:'Synthwave',r:4.4},{n:'Coral Noturno',g:'Trip-hop',r:4.7},{n:'Vento de Março',g:'MPB',r:4.5},{n:'Duo Prisma',g:'Eletrônica',r:3.9}];
const albuns=[{n:'Noites de Vinil',a:'Lua Vermelha',y:2026,r:4.6},{n:'Sal e Luz',a:'Maré Alta',y:2026,r:4.2},{n:'Autoestrada',a:'Neon Sul',y:2025,r:4.4},{n:'Frequência Azul',a:'Coral Noturno',y:2026,r:4.8},{n:'Casa de Vento',a:'Vento de Março',y:2025,r:4.5},{n:'Facetas',a:'Duo Prisma',y:2024,r:3.9}];
const generos=[{n:'Dream pop',d:'Texturas etéreas e vozes suaves.',c:128},{n:'Indie rock',d:'Guitarras e espírito independente.',c:342},{n:'Synthwave',d:'Nostalgia retrô com sintetizadores.',c:97},{n:'Trip-hop',d:'Batidas lentas e atmosfera sombria.',c:76},{n:'MPB',d:'A diversidade da música popular brasileira.',c:410},{n:'Eletrônica',d:'Pistas, laboratórios e muita batida.',c:285}];
const stars=r=>`<span class="stars" aria-label="Nota ${r.toFixed(1)} de 5">${'★'.repeat(Math.round(r))}${'☆'.repeat(5-Math.round(r))} ${r.toFixed(1)}/5</span>`;
const card=(i,ico,t,l1,l2)=>`<article class="card"><div class="cover" style="background:${cv(i)}" aria-hidden="true">${ico}</div><div class="body"><h3>${t}</h3><p>${l1}</p>${l2}</div></article>`;
const views={
 artistas:q=>artistas.filter(x=>(x.n+x.g).toLowerCase().includes(q)).map((x,i)=>card(i,'🎤',x.n,`<span class="tag">${x.g}</span>`,stars(x.r))),
 albuns:q=>albuns.filter(x=>(x.n+x.a).toLowerCase().includes(q)).map((x,i)=>card(i,'💿',x.n,`${x.a} · ${x.y}`,stars(x.r))),
 generos:q=>generos.filter(x=>(x.n+x.d).toLowerCase().includes(q)).map((x,i)=>card(i,'🎧',x.n,x.d,`<span class="tag">${x.c} artistas</span>`))};
let tab='artistas';
function render(){const q=$('#q').value.trim().toLowerCase(),h=views[tab](q);
 $('#res').innerHTML=h.length?h.join(''):'<p class="lead">Nenhum resultado encontrado. Tente outro termo.</p>';
 $('#res').setAttribute('aria-labelledby','tab-'+tab)}
$$('[role=tab]').forEach(b=>{b.onclick=()=>sel(b);b.onkeydown=e=>{const t=$$('[role=tab]'),i=t.indexOf(b);
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=t[(i+(e.key==='ArrowRight'?1:t.length-1))%t.length];sel(n);n.focus()}}});
function sel(b){tab=b.dataset.t;$$('[role=tab]').forEach(x=>{x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});render()}
$('#q').oninput=render;render();
/* Carrossel */
let cur=0;const S=albuns.slice(0,4);
$('#slides').innerHTML=S.map((a,i)=>`<div class="slide" style="background:${cv(i)}" role="group" aria-roledescription="slide" aria-label="${i+1} de ${S.length}"><span class="tag" style="color:#fff;border-color:#fff">Novo</span><h3>${a.n}</h3><p>${a.a} · ${a.y}</p><p>${'★'.repeat(Math.round(a.r))} ${a.r.toFixed(1)}/5</p></div>`).join('');
$('#dots').innerHTML=S.map((a,i)=>`<button aria-label="Ir para o slide ${i+1}" data-i="${i}"></button>`).join('');
function show(i){cur=(i+S.length)%S.length;$$('.slide').forEach((s,k)=>s.classList.toggle('on',k===cur));
 $$('#dots button').forEach((d,k)=>d.setAttribute('aria-current',k===cur));$('#count').textContent=(cur+1)+' / '+S.length}
$('#prev').onclick=()=>show(cur-1);$('#next').onclick=()=>show(cur+1);
$$('#dots button').forEach(d=>d.onclick=()=>show(+d.dataset.i));show(0);
/* Formulários */
const em=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
function chk(id,ok,msg){$('#e-'+id).textContent=ok?'':msg;$('#'+id).setAttribute('aria-invalid',!ok);return ok}
$('#fc').onsubmit=e=>{e.preventDefault();$('#ok-c').textContent='';
 const a=chk('cn',$('#cn').value.trim().length>=2,'Informe seu nome.'),b=chk('ce',em($('#ce').value),'Informe um e-mail válido.'),c=chk('cm',$('#cm').value.trim().length>=10,'Escreva ao menos 10 caracteres.');
 if(a&&b&&c){$('#ok-c').textContent='✔ Mensagem enviada! Responderemos em breve.';e.target.reset()}};
$('#fl').onsubmit=e=>{e.preventDefault();$('#ok-l').textContent='';
 const a=chk('le',em($('#le').value),'Informe um e-mail válido.'),b=chk('lp',$('#lp').value.length>=6,'A senha deve ter ao menos 6 caracteres.');
 if(a&&b){$('#ok-l').textContent='✔ Login realizado (demonstração).';e.target.reset()}};
/* Acessibilidade */
let fs=100;const root=document.documentElement;
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},load=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
function setTheme(t){if(t==='light')root.setAttribute('data-theme','light');else root.removeAttribute('data-theme');
 $('#tema').setAttribute('aria-pressed',t==='light');save('ecoa-tema',t)}
function setFs(v){fs=Math.min(150,Math.max(80,v));root.style.fontSize=fs+'%';save('ecoa-fs',fs);$('#st').textContent='Tamanho da fonte: '+fs+'%'}
function setCalm(on){document.body.classList.toggle('calm',on);$('#calm').setAttribute('aria-pressed',on);save('ecoa-calm',on?'1':'0')}
$('#tema').onclick=()=>{setTheme(root.getAttribute('data-theme')==='light'?'dark':'light');$('#st').textContent='Tema: '+(root.getAttribute('data-theme')==='light'?'claro':'escuro')};
$('#fm').onclick=()=>setFs(fs-10);$('#fr').onclick=()=>setFs(100);$('#fp').onclick=()=>setFs(fs+10);
$('#calm').onclick=()=>setCalm(!document.body.classList.contains('calm'));
setTheme(load('ecoa-tema')||'dark');const f=parseInt(load('ecoa-fs'));if(f){fs=f;root.style.fontSize=fs+'%'}
setCalm(load('ecoa-calm')==='1');$('#st').textContent='';