const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const G=[['#5B21B6','#BE185D'],['#0F766E','#5B21B6'],['#BE185D','#7C3AED'],['#0F766E','#BE185D'],['#4C1D95','#0F766E']];
const cv=i=>`linear-gradient(135deg,${G[i%G.length][0]},${G[i%G.length][1]})`;
const artistas=[{n:'Lua Vermelha',g:'Dream pop',r:4.6},{n:'Maré Alta',g:'Indie rock',r:4.2},{n:'Neon Sul',g:'Synthwave',r:4.4},{n:'Coral Noturno',g:'Trip-hop',r:4.7},{n:'Vento de Março',g:'MPB',r:4.5},{n:'Duo Prisma',g:'Eletrônica',r:3.9}];
const albuns=[{n:'Noites de Vinil',a:'Lua Vermelha',y:2026,r:4.6},{n:'Sal e Luz',a:'Maré Alta',y:2026,r:4.2},{n:'Autoestrada',a:'Neon Sul',y:2025,r:4.4},{n:'Frequência Azul',a:'Coral Noturno',y:2026,r:4.8},{n:'Casa de Vento',a:'Vento de Março',y:2025,r:4.5},{n:'Facetas',a:'Duo Prisma',y:2024,r:3.9}];
const generos=[{n:'Dream pop',d:'Texturas etéreas e vozes suaves.',c:128},{n:'Indie rock',d:'Guitarras e espírito independente.',c:342},{n:'Synthwave',d:'Nostalgia retrô com sintetizadores.',c:97},{n:'Trip-hop',d:'Batidas lentas e atmosfera sombria.',c:76},{n:'MPB',d:'A diversidade da música popular brasileira.',c:410},{n:'Eletrônica',d:'Pistas, laboratórios e muita batida.',c:285}];
artistas.push({n:'Aurora Fria',g:'Dream pop',r:4.3},{n:'Rua dos Cobres',g:'Indie rock',r:4.1},{n:'Pulso 84',g:'Synthwave',r:4.0},{n:'Fumaça Azul',g:'Trip-hop',r:4.5},{n:'Rio Adentro',g:'MPB',r:4.4},{n:'Voltagem',g:'Eletrônica',r:4.2});
albuns.push({n:'Gelo e Seda',a:'Aurora Fria',y:2025,r:4.3},{n:'Cobre',a:'Rua dos Cobres',y:2026,r:4.1},{n:'Circuito Aberto',a:'Pulso 84',y:2024,r:4.0},{n:'Nuvem de Vidro',a:'Fumaça Azul',y:2025,r:4.6},{n:'Leito do Rio',a:'Rio Adentro',y:2026,r:4.4},{n:'Alta Tensão',a:'Voltagem',y:2025,r:4.2});
const stars=r=>`<span class="stars" aria-label="Nota ${r.toFixed(1)} de 5">${'★'.repeat(Math.round(r))}${'☆'.repeat(5-Math.round(r))} ${r.toFixed(1)}/5</span>`;
const card=(k,i,ico,t,l1,l2)=>`<article class="card"><div class="cover" style="background:${cv(i)}" aria-hidden="true">${ico}</div><div class="body"><h3>${t}</h3><p>${l1}</p>${l2}<p><button class="btn ghost sm" type="button" data-k="${k}" data-i="${i}" aria-label="Ver detalhes de ${t}">Ver detalhes</button></p></div></article>`;
let gf='';function genOf(k,x){return k==='artistas'?x.g:k==='albuns'?(artistas.find(a=>a.n===x.a)||{}).g:x.n}
const lst={artistas:[artistas,x=>x.n+x.g],albuns:[albuns,x=>x.n+x.a],generos:[generos,x=>x.n+x.d]};
const mk=(k,x,i)=>k==='artistas'?card(k,i,'🎤',x.n,`<span class="tag">${x.g}</span>`,stars(x.r)):k==='albuns'?card(k,i,'💿',x.n,`${x.a} · ${x.y}`,stars(x.r)):card(k,i,'🎧',x.n,x.d,`<span class="tag">${x.c} artistas</span>`);
let tab='artistas';
function render(){const q=$('#q').value.trim().toLowerCase(),[arr,txt]=lst[tab];
 const l=arr.map((x,i)=>[x,i]).filter(([x])=>txt(x).toLowerCase().includes(q)).filter(([x])=>!gf||genOf(tab,x)===gf);
 l.sort($('#ord').value==='nota'?(a,b)=>(b[0].r??b[0].c)-(a[0].r??a[0].c):(a,b)=>a[0].n.localeCompare(b[0].n,'pt'));
 $('#res').innerHTML=l.length?l.map(([x,i])=>mk(tab,x,i)).join(''):'<p class="lead">Nenhum resultado encontrado. Tente outro termo.</p>';
 $('#res').setAttribute('aria-labelledby','tab-'+tab)}
$$('#explorar [role=tab]').forEach(b=>{b.onclick=()=>sel(b);b.onkeydown=e=>{const t=$$('#explorar [role=tab]'),i=t.indexOf(b);
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=t[(i+(e.key==='ArrowRight'?1:t.length-1))%t.length];sel(n);n.focus()}}});
function sel(b){tab=b.dataset.t;$$('#explorar [role=tab]').forEach(x=>{x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});render()}
$('#q').oninput=render;$('#ord').onchange=render;render();
/* Carrossel */
let cur=0;const S=albuns.slice(0,4);
$('#slides').innerHTML=S.map((a,i)=>`<div class="slide" style="background:${cv(i)}" role="group" aria-roledescription="slide" aria-label="${i+1} de ${S.length}"><span class="tag" style="color:#fff;border-color:#fff">Novo</span><h3>${a.n}</h3><p>${a.a} · ${a.y}</p><p>${'★'.repeat(Math.round(a.r))} ${a.r.toFixed(1)}/5</p><button class="btn sm" type="button" data-k="albuns" data-i="${i}">Ver detalhes</button></div>`).join('');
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
function setTheme(t){if(t==='light'||t==='contrast')root.setAttribute('data-theme',t);else root.removeAttribute('data-theme');
 $('#tema').setAttribute('aria-pressed',t==='light');$('#hc').setAttribute('aria-pressed',t==='contrast');save('ecoa-tema',t)}
function setFs(v){fs=Math.min(150,Math.max(80,v));root.style.fontSize=fs+'%';save('ecoa-fs',fs);$('#st').textContent='Tamanho da fonte: '+fs+'%'}
function setCalm(on){document.body.classList.toggle('calm',on);$('#calm').setAttribute('aria-pressed',on);save('ecoa-calm',on?'1':'0')}
$('#tema').onclick=()=>{setTheme(root.getAttribute('data-theme')==='light'?'dark':'light');$('#st').textContent='Tema: '+(root.getAttribute('data-theme')==='light'?'claro':'escuro')};
$('#fm').onclick=()=>setFs(fs-10);$('#fr').onclick=()=>setFs(100);$('#fp').onclick=()=>setFs(fs+10);
$('#calm').onclick=()=>setCalm(!document.body.classList.contains('calm'));
setTheme(load('ecoa-tema')||'dark');const f=parseInt(load('ecoa-fs'));if(f){fs=f;root.style.fontSize=fs+'%'}
setCalm(load('ecoa-calm')==='1');$('#st').textContent='';
/* Detalhes, avaliações e diário */
const DB={artistas,albuns,generos},dlg=$('#dlg'),TIPO={artistas:'Artista',albuns:'Álbum',generos:'Gênero'};
const bio={'Lua Vermelha':'Quarteto de dream pop conhecido por vozes etéreas e sintetizadores nebulosos.','Maré Alta':'Banda de indie rock litorânea, de guitarras brilhantes e letras sobre partidas e retornos.','Neon Sul':'Projeto de synthwave com baterias eletrônicas, baixos pulsantes e estética de estrada à noite.','Coral Noturno':'Dupla de trip-hop com batidas lentas, vozes sussurradas e atmosfera cinematográfica.','Vento de Março':'Cantora e compositora de MPB, com violão delicado e influências de samba e bossa.','Duo Prisma':'Dupla de música eletrônica que mistura pistas de dança e experimentos sonoros.'};
const faixas={'Noites de Vinil':['Neblina','Disco Riscado','Luz de Mesa','Eco no Corredor'],'Sal e Luz':['Maré Cheia','Faróis','Areia nos Bolsos','Volta Pra Casa'],'Autoestrada':['Faixa Rápida','Pôr do Sol 88','Néon e Chuva','Última Saída'],'Frequência Azul':['Sinal','Onda Curta','Madrugada em Fase','Silêncio Branco'],'Casa de Vento':['Janela Aberta','Varal','Domingo de Chuva','Canto da Sala'],'Facetas':['Prisma','Cristal','Refração','Luz Dividida']};
let av={},cd=null;try{av=JSON.parse(load('ecoa-av')||'{}')}catch(e){}
const li=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>';
function openD(k,i){const x=DB[k][i];cd={k,id:k+':'+x.n};
 $('#dc').style.background=cv(i);$('#dc').textContent={artistas:'🎤',albuns:'💿',generos:'🎧'}[k];$('#dt').textContent=x.n;
 let sub,body,list;
 if(k==='artistas'){sub=x.g;body=bio[x.n];list='<h4>Álbuns</h4>'+li(albuns.filter(a=>a.a===x.n).map(a=>`${a.n} (${a.y})`))}
 else if(k==='albuns'){sub=x.a+' · '+x.y;body='Nota média da comunidade: '+x.r.toFixed(1).replace('.',',')+'/5.';list='<h4>Faixas</h4><ol>'+faixas[x.n].map(f=>`<li>${f}</li>`).join('')+'</ol>'}
 else{sub=x.c+' artistas';body=x.d;list='<h4>Artistas</h4>'+li(artistas.filter(a=>a.g===x.n).map(a=>a.n))}
 $('#ds').textContent=sub;$('#rv').value=(av[cd.id]||{}).t||'';$('#db').textContent=body;$('#dl').innerHTML=list;$('#dr').hidden=k==='generos';$('#pl').hidden=k==='generos';$('#pt').textContent='Prévia gerada pelo navegador (música fictícia).';paint();dlg.showModal()}
function paint(){const r=av[cd.id]||{};
 $$('#stars button').forEach((b,n)=>b.setAttribute('aria-pressed',n<(r.n||0)));
 $('#sn').textContent=r.n?'Sua nota: '+r.n+'/5':'Você ainda não avaliou.';
 $('#fav').setAttribute('aria-pressed',!!r.f);$('#fav').textContent=r.f?'♥ Favorito':'♡ Favoritar'}
function upd(f){const r=av[cd.id]=av[cd.id]||{};f(r);if(!r.n&&!r.f&&!r.t)delete av[cd.id];save('ecoa-av',JSON.stringify(av));paint();diario()}
$$('#stars button').forEach((b,n)=>b.onclick=()=>upd(r=>r.n=r.n===n+1?0:n+1));
$('#fav').onclick=()=>upd(r=>r.f=!r.f);$('#cls').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
document.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)openD(b.dataset.k,+b.dataset.i)});
function diario(){const e=Object.entries(av);stats(e);const n=e.filter(([,r])=>r.n),f=e.filter(([,r])=>r.f);
 $('#d-av').textContent=n.length;$('#d-fv').textContent=f.length;
 $('#d-md').textContent=n.length?(n.reduce((s,[,r])=>s+r.n,0)/n.length).toFixed(1).replace('.',','):'–';
 $('#dlist').innerHTML=e.length?'<ul>'+e.map(([id,r])=>{const[k,nm]=id.split(':');return `<li><strong>${nm}</strong><span class="tag">${TIPO[k]}</span>${r.n?`<span class="stars">${'★'.repeat(r.n)}${'☆'.repeat(5-r.n)} ${r.n}/5</span>`:''}${r.f?'<span class="stars" aria-label="Favorito">♥ Favorito</span>':''}${r.t?`<p class="rv">“${esc(r.t)}”</p>`:''}</li>`}).join('')+'</ul>':'<p class="lead">Seu diário está vazio. Abra um item em “Explorar” e dê sua primeira nota.</p>'}
$('#limpar').onclick=()=>{av={};save('ecoa-av','{}');diario()};
$('#tema2').onclick=()=>$('#tema').click();diario();
/* Cadastro: abas Entrar / Criar conta */
function auth(id){['fl','fcad','frec'].forEach(f=>$('#'+f).hidden=f!==id);
 $$('#login [role=tab]').forEach(t=>{const on=t.dataset.a===id;t.setAttribute('aria-selected',on);t.tabIndex=on||(id==='frec'&&t.dataset.a==='fl')?0:-1})}
$$('#login [role=tab]').forEach(t=>{t.onclick=()=>auth(t.dataset.a);
 t.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const o=$$('#login [role=tab]').find(x=>x!==t);auth(o.dataset.a);o.focus()}}});
$('#hero-cad').onclick=()=>auth('fcad');
$('#vs').onchange=e=>['#rp','#rc'].forEach(s=>$(s).type=e.target.checked?'text':'password');
$('#fcad').onsubmit=e=>{e.preventDefault();$('#ok-r').textContent='';
 const a=chk('rn',$('#rn').value.trim().length>=2,'Informe seu nome.'),
 b=chk('re',em($('#re').value),'Informe um e-mail válido.'),
 p=chk('rp',$('#rp').value.length>=8,'A senha deve ter ao menos 8 caracteres.'),
 d=chk('rc',$('#rc').value!==''&&$('#rc').value===$('#rp').value,'As senhas não coincidem.'),
 t=chk('rt',$('#rt').checked,'É preciso aceitar os termos para continuar.');
 if(a&&b&&p&&d&&t){e.target.reset();auth('fl');$('#ok-l').textContent='✔ Conta criada com sucesso (demonstração). Agora é só entrar.'}};
/* Resenhas, estatísticas, prévia sonora e alto contraste */
function esc(s){return s.replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
$('#svr').onclick=()=>{upd(r=>r.t=$('#rv').value.trim());$('#sn').textContent=$('#rv').value.trim()?'Resenha salva.':'Resenha removida.'};
function stats(e){const d=[0,0,0,0,0,0];e.forEach(([,r])=>{if(r.n)d[r.n]++});const mx=Math.max(1,...d),gc={};
 e.forEach(([id])=>{const[k,nm]=id.split(':'),al=albuns.find(a=>a.n===nm),g=k==='artistas'?(artistas.find(x=>x.n===nm)||{}).g:k==='albuns'?(artistas.find(x=>al&&x.n===al.a)||{}).g:nm;if(g)gc[g]=(gc[g]||0)+1});
 const top=Object.entries(gc).sort((a,b)=>b[1]-a[1]).slice(0,3);
 $('#dstats').innerHTML=e.length?'<h3>Distribuição das suas notas</h3><ul class="bars">'+[5,4,3,2,1].map(n=>`<li><span>${n}★</span><div class="gbar"><i style="width:${d[n]/mx*100}%"></i></div><b>${d[n]}</b></li>`).join('')+'</ul><h3>Gêneros mais presentes</h3><p>'+(top.length?top.map(([g,n])=>`<span class="tag">${g} · ${n}</span>`).join(' '):'Ainda sem dados.')+'</p>':''}
let ac=null,tm=null,pr=null;
function stopP(){clearTimeout(tm);clearInterval(pr);if(ac){ac.close();ac=null}$('#play').textContent='▶ Ouvir prévia';$('#play').setAttribute('aria-pressed',false);$('#pg').value=0}
function playP(name){stopP();const A=window.AudioContext||window.webkitAudioContext;if(!A){$('#pt').textContent='Áudio não suportado neste navegador.';return}
 ac=new A();let s=0;for(const ch of name)s=(s*31+ch.charCodeAt(0))%9973;
 const sc=[0,2,4,7,9,12,14,16],base=196*Math.pow(2,(s%5)/12),dur=60/(72+s%40)/2,N=16,t0=ac.currentTime+.05;
 for(let i=0;i<N;i++){s=(s*1664525+1013904223)%4294967296;const t=t0+i*dur,o=ac.createOscillator(),g=ac.createGain();
  o.type=i%4===0?'triangle':'sine';o.frequency.value=base*Math.pow(2,sc[s%8]/12);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.18,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+dur*.95);
  o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur)}
 const T=N*dur,st=Date.now();$('#play').textContent='⏸ Pausar';$('#play').setAttribute('aria-pressed',true);
 pr=setInterval(()=>{$('#pg').value=Math.min(100,(Date.now()-st)/1000/T*100)},100);tm=setTimeout(stopP,T*1000+200)}
$('#play').onclick=()=>{ac?stopP():playP(cd.id)};dlg.addEventListener('close',stopP);
let prevT='dark';
$('#hc').onclick=()=>{const on=root.getAttribute('data-theme')==='contrast';if(!on)prevT=root.getAttribute('data-theme')==='light'?'light':'dark';
 setTheme(on?prevT:'contrast');$('#st').textContent=on?'Alto contraste desativado.':'Alto contraste ativado.'};
/* Rodada 2: mais conteúdo, filtros, Top 5, atalhos e avisos */
Object.assign(bio,{'Aurora Fria':'Trio de dream pop do sul, com camadas de guitarra e vozes que lembram manhãs de inverno.','Rua dos Cobres':'Banda de indie rock urbana, de riffs diretos e letras sobre a rotina da cidade.','Pulso 84':'Produtor solo de synthwave, apaixonado por trilhas de filmes e fliperamas dos anos 80.','Fumaça Azul':'Coletivo de trip-hop com baixos profundos, samples e clima de madrugada.','Rio Adentro':'Grupo de MPB que mistura violões, percussão e histórias do interior.','Voltagem':'Dupla de eletrônica voltada para a pista, com batidas fortes e sintetizadores brilhantes.'});
Object.assign(faixas,{'Gelo e Seda':['Manhã de Vidro','Respiração','Seda Branca','Névoa Lenta'],'Cobre':['Esquina 12','Ponto de Ônibus','Fio Desencapado','Luz de Neon'],'Circuito Aberto':['Fliperama','Pixel Rosa','Autopista Noturna','Fim de Fase'],'Nuvem de Vidro':['Fumaça','Teto de Vidro','Hora Azul','Sem Pressa'],'Leito do Rio':['Barranco','Pedra Lisa','Canto das Águas','Foz'],'Alta Tensão':['Descarga','Pista Cheia','Corrente','Bateria Cheia']});
$('#n1').textContent=artistas.length;$('#n2').textContent=albuns.length;$('#n3').textContent=generos.length;
$('#chips').innerHTML=['Todos',...generos.map(g=>g.n)].map((n,i)=>`<button type="button" class="chip" aria-pressed="${i===0}" data-g="${i?n:''}">${n}</button>`).join('');
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;gf=b.dataset.g;$$('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));render()};
function rank(){$('#rank').innerHTML=albuns.map((a,i)=>[a,i]).sort((x,y)=>y[0].r-x[0].r).slice(0,5).map(([a,i],p)=>`<li><span class="rkn">${p+1}º</span><span class="rkc" style="background:${cv(i)}" aria-hidden="true"></span><div class="rkt"><strong>${a.n}</strong><p>${a.a} · ${a.y}</p></div>${stars(a.r)}<button class="btn ghost sm" type="button" data-k="albuns" data-i="${i}" aria-label="Ver detalhes de ${a.n}">Ver detalhes</button></li>`).join('')}rank();
$('#rand').onclick=()=>openD('albuns',Math.floor(Math.random()*albuns.length));
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!dlg.open&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$('#q').scrollIntoView({block:'center'});$('#q').focus()}});
let tt;function toast(m){const t=$('#toast');t.textContent=m;try{t.hidePopover()}catch(e){}try{t.showPopover()}catch(e){return}clearTimeout(tt);tt=setTimeout(()=>{try{t.hidePopover()}catch(e){}},2600)}
$$('#stars button').forEach((b,n)=>b.onclick=()=>{upd(r=>r.n=r.n===n+1?0:n+1);toast((av[cd.id]||{}).n?'Nota '+av[cd.id].n+'/5 salva':'Nota removida')});
$('#fav').onclick=()=>{upd(r=>r.f=!r.f);toast((av[cd.id]||{}).f?'♥ Adicionado aos favoritos':'Removido dos favoritos')};
$('#svr').onclick=()=>{upd(r=>r.t=$('#rv').value.trim());const t=$('#rv').value.trim();$('#sn').textContent=t?'Resenha salva.':'Resenha removida.';toast(t?'Resenha salva':'Resenha removida')};
$('#limpar').onclick=()=>{av={};save('ecoa-av','{}');diario();toast('Diário limpo')};
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('vis');io.unobserve(x.target)}}),{threshold:.08});
 $$('main > section:not(#inicio)').forEach(s=>{s.classList.add('fade');io.observe(s)})}
/* Recuperação de senha */
$('#esq').onclick=()=>{auth('frec');$('#ok-f').textContent='';$('#e-fe').textContent='';$('#fe').value=$('#le').value;$('#fe').focus()};
$('#vlt').onclick=()=>{auth('fl');$('#le').focus()};
$('#frec').onsubmit=e=>{e.preventDefault();$('#ok-f').textContent='';
 if(chk('fe',em($('#fe').value),'Informe um e-mail válido.')){$('#ok-f').textContent='✔ Se existir uma conta com este e-mail, enviamos um link de recuperação. Confira também a caixa de spam. (Demonstração: nenhum e-mail foi enviado.)';toast('Link de recuperação solicitado')}};