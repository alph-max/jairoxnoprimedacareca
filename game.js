(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
let score=0,hits=0,taps=0,snd=true,ac=null,fin1=false,qi=0,lastP=null,lastMsg=0,boss=false;
const NEED=40,N=15,C=20;
function beep(f,d=.1,t='square'){if(!snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.value=f;g.gain.value=.05;o.connect(g);g.connect(ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.stop(ac.currentTime+d)}catch(e){}}
const head=(id,crown)=>`<svg viewBox="0 0 300 300" class="head" aria-hidden="true"><defs><radialGradient id="${id}" cx=".38" cy=".25" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#ffe2b8"/><stop offset="1" stop-color="#d4894c"/></radialGradient></defs><ellipse cx="42" cy="170" rx="14" ry="26" fill="#e0a068" stroke="#2b1a00" stroke-width="4"/><ellipse cx="258" cy="170" rx="14" ry="26" fill="#e0a068" stroke="#2b1a00" stroke-width="4"/><ellipse cx="150" cy="160" rx="105" ry="120" fill="url(#${id})" stroke="#2b1a00" stroke-width="5"/><ellipse cx="110" cy="75" rx="38" ry="16" fill="#fff" opacity=".75" transform="rotate(-25 110 75)"/><circle cx="115" cy="165" r="10" fill="#2b1a00"/><circle cx="185" cy="165" r="10" fill="#2b1a00"/><path d="M95 140q20-18 40-4M165 136q20-14 40 4M105 225q45 40 90 0" stroke="#2b1a00" stroke-width="6" fill="none" stroke-linecap="round"/>${crown?'<path d="M95 62 105 12 130 42 150 4 170 42 195 12 205 62Z" fill="#ffcf33" stroke="#2b1a00" stroke-width="4"/>':''}</svg>`;
$('#h0').innerHTML=head('a0');$('#h1').innerHTML=head('a1');$('#h3').innerHTML=head('a3');$('#h4').innerHTML=head('a4',1);
const getRec=()=>{try{return +localStorage.getItem('calvaoRecorde')||0}catch(e){return 0}};
const setRec=v=>{try{localStorage.setItem('calvaoRecorde',v)}catch(e){}};
$('#rec').textContent=getRec();
function show(i){$$('.screen').forEach((e,k)=>e.classList.toggle('on',k===i));const g=i>=1&&i<=3;$('#hud').hidden=!g;$('#ph').textContent=g?'FASE '+i+'/3':'';scrollTo(0,0)}
function add(n){score+=n;$('#sc').textContent=score}
$('#snd').onclick=()=>{snd=!snd;$('#snd').textContent=snd?'🔊':'🔇';beep(600)};
/* FASE 1 */
const cv=$('#cv'),cx=cv.getContext('2d');let cells=new Set,total=0,done=0;
const inH=(x,y)=>((x-150)/105)**2+((y-160)/120)**2<=1;
function init1(){fin1=false;lastP=null;cells=new Set;done=0;total=0;
 cx.globalCompositeOperation='source-over';cx.clearRect(0,0,300,300);cx.fillStyle='rgba(70,45,90,.9)';cx.beginPath();cx.ellipse(150,160,107,122,0,0,7);cx.fill();
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(inH(x*C+10,y*C+10))total++;
 $('#b1').style.width='0';$('#n1').hidden=true;$('#m1').textContent='Passe o dedo na cabeça para polir!';cx.globalCompositeOperation='destination-out'}
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*300/r.height]};
function mark(p){for(let gy=Math.max(0,Math.floor((p[1]-22)/C));gy<=Math.min(N-1,Math.floor((p[1]+22)/C));gy++)for(let gx=Math.max(0,Math.floor((p[0]-22)/C));gx<=Math.min(N-1,Math.floor((p[0]+22)/C));gx++){const cx0=gx*C+10,cy0=gy*C+10,k=gy*N+gx;if(!cells.has(k)&&inH(cx0,cy0)&&Math.hypot(cx0-p[0],cy0-p[1])<=22){cells.add(k);done++;add(5)}}}
function polish(a,b){cx.lineWidth=44;cx.lineCap='round';cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke();
 const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/10)||1;for(let i=0;i<=n;i++)mark([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);
 const pct=Math.min(100,Math.floor(done/total/.95*100));$('#b1').style.width=pct+'%';
 const now=Date.now();if(now-lastMsg>700){lastMsg=now;spark(b);beep(500+pct*6,.05)}
 if(now-lastMsg<5&&Math.random()<.3)$('#m1').textContent=rnd(MSG1);
 if(pct>=100)end1()}
const MSG1=["Calculando o índice de oleosidade...","Reflexão detectada!","NASA acaba de identificar um novo ponto de luz.","Brilho acima dos padrões científicos!","Essa cabeça está refletindo até os problemas matemáticos!"];
function spark(p){const s=document.createElement('span');s.className='sp';s.textContent=rnd(['✨','⭐','💫']);s.style.left=p[0]/3+'%';s.style.top=p[1]/3+'%';$('#st1').appendChild(s);setTimeout(()=>s.remove(),700)}
function end1(){if(fin1)return;fin1=true;cx.clearRect(0,0,300,300);$('#m1').textContent='POLIMENTO CONCLUÍDO!';$('#n1').hidden=false;add(100);beep(880,.3,'triangle')}
cv.addEventListener('pointerdown',e=>{if(fin1)return;try{cv.setPointerCapture(e.pointerId)}catch(x){}lastP=pos(e);polish(lastP,lastP)});
cv.addEventListener('pointermove',e=>{if(!lastP||fin1)return;const p=pos(e);polish(lastP,p);lastP=p});
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>lastP=null));
/* FASE 2 */
const Q=[["Se Jairo tem 17 anos e seu brilho aumenta 3 unidades por ano, quantas unidades terá aos 20 anos?",["6","9","17","20"],1],["Qual é a fórmula da área de um círculo?",["π × r²","2 × r","π + r","r ÷ 2"],0],["Se uma careca possui 100% de brilho e perde 0% de cabelo, qual é seu índice de estabilidade capilar?",["0%","50%","100%","Infinito"],2],["Qual é o valor aproximado de π?",["2,14","3,14","4,14","17"],1],["Se Jairo possui 17 anos e o cabelo possui crescimento igual a zero, qual é a derivada do crescimento capilar?",["17","3,14","0","100"],2]];
const OK=["Correto! A inteligência está em dia. O cabelo, nem tanto.","Acertou! Até Pitágoras ficou com inveja.","Exato! Cálculo perfeito, brilho garantido.","Boa! Mente afiada, cabeça polida.","Certo! Nem Euler faria melhor."];
const KO=["Errou, mas o brilho compensa.","Quase! A calculadora está em recuperação.","Essa passou perto... igual ao cabelo.","Errado, mas a careca continua lisa."];
function rq(){const q=Q[qi];$('#qn').textContent=`Pergunta ${qi+1} de ${Q.length}`;$('#qt').textContent=q[0];$('#fb').textContent='';$('#n2').hidden=true;const o=$('#opts');o.innerHTML='';
 q[1].forEach((t,i)=>{const b=document.createElement('button');b.textContent='ABCD'[i]+') '+t;b.onclick=()=>ans(i);o.appendChild(b)})}
function ans(i){const q=Q[qi],bs=$$('#opts button');if(bs[0].disabled)return;bs.forEach(b=>b.disabled=true);
 if(i===q[2]){bs[i].classList.add('ok');hits++;add(100);$('#fb').textContent=OK[qi];beep(880,.2,'triangle')}
 else{bs[i].classList.add('ko');bs[q[2]].classList.add('ok');$('#fb').textContent=rnd(KO);beep(200,.3,'sawtooth')}
 $('#n2').textContent=qi===Q.length-1?'IR PARA A FASE 3 ▶':'PRÓXIMA ▶';$('#n2').hidden=false}
/* FASE 3 */
const MSG3=["O último fio está tremendo!","Brilho a 9000!","Cuidado: reflexo perigoso!","O fio pede arrego!","Mais um pouco de polimento!"];
function init3(){taps=0;boss=false;$('#b3').style.width='0';$('#ck').textContent=0;$('#m3').textContent='Toque sem parar para carregar o brilho!';const s=$('#h3 svg');s.style.filter='';$('#tap').disabled=false}
$('#tap').onclick=()=>{if(boss)return;taps++;add(3);const p=taps/NEED;$('#b3').style.width=Math.min(100,p*100)+'%';$('#ck').textContent=taps;
 const s=$('#h3 svg');s.style.filter=`brightness(${1+p*.8}) drop-shadow(0 0 ${p*40}px #ffe066)`;s.classList.remove('shake');void s.getBoundingClientRect();s.classList.add('shake');beep(300+p*700,.06);
 if(taps%8===0)$('#m3').textContent=rnd(MSG3);
 if(taps>=NEED){boss=true;$('#m3').textContent='ÚLTIMO FIO DERROTADO!';$('#tap').disabled=true;add(200);confetti();beep(1000,.5,'triangle');setTimeout(fim,2000)}};
/* FINAL */
function confetti(){const c=$('#conf');for(let i=0;i<70;i++){const e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=rnd(['#ffcf33','#fff27a','#b266ff','#fff']);e.style.animationDuration=2+Math.random()*2.5+'s';e.style.animationDelay=Math.random()*1.2+'s';c.appendChild(e)}setTimeout(()=>c.innerHTML='',6000)}
const txt=()=>`Zerei a OPERAÇÃO CALVÃO DE CRIA com ${score} pontos! Quiz: ${hits}/${Q.length}. 🎂 Feliz aniversário, Jairo, o Humilde!`;
function fim(){const r=getRec();let nr=score>r;if(nr)setRec(score);$('#rec').textContent=Math.max(r,score);
 $('#stats').innerHTML=`Pontuação total: <b>${score}</b><br>Quiz: ${hits}/${Q.length} acertos<br>Cliques no chefe: ${taps}${nr?'<br>🏆 NOVO RECORDE!':''}`;$('#cp').textContent='';show(4);confetti()}
$('#share').onclick=async()=>{const t=txt();try{if(navigator.share){await navigator.share({title:'Operação Calvão de Cria',text:t,url:location.href});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(t+' '+location.href);$('#cp').textContent='Texto copiado!'}catch(e){$('#cp').textContent='Copie manualmente: '+t}};
/* NAVEGAÇÃO */
$('#go').onclick=()=>{score=0;hits=0;add(0);init1();show(1);beep(660,.15)};
$('#n1').onclick=()=>{qi=0;rq();show(2)};
$('#n2').onclick=()=>{qi++;if(qi<Q.length)rq();else{init3();show(3)}};
$('#again').onclick=()=>{score=0;hits=0;add(0);show(0)};
})();
