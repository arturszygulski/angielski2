/* Flight — gra (budowana z makiety mk/samolot.html przez t/mkflight.py; nie edytuj ręcznie)
   Flight.mount(root, {pairs:[[en,pl,id],...] (pary 2k/2k+1 to podobne słowa), best (s), hist:[{s,p}], onEnd({s,p}), onMiss([en,pl,id],wpisane), onBack, ver}) → {stop(), running(), dbg(expr)} */
(function(){
const CSS=".flg{--g:#164A39;--beige:#F5F2E3;--chip:#EAE4D0;--y:#F9D56E;--lit:'HnLit',Georgia,serif;--mon:'HnMon',Arial,sans-serif}\n.flg *{box-sizing:border-box}\n.flg .b{width:1360px;background:var(--beige);border-radius:28px;overflow:hidden;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));grid-template-rows:150px 440px 140px}\n.flg .c{position:relative;padding:22px 24px}\n.flg .sep:before{content:'';position:absolute;left:0;top:22px;bottom:22px;width:1.5px;background:rgba(22,74,57,.16)}\n.flg .lbl{font:600 11.5px var(--mon);letter-spacing:.14em;text-transform:uppercase;color:#4c6a5a}\n.flg .val{font:800 34px/1 var(--lit);margin-top:6px}\n.flg .kv{display:flex;flex-direction:column;justify-content:flex-end}\n.flg .ttl{background:var(--y);display:flex;align-items:flex-end}\n.flg .ttl h1{font:800 26px/1.05 var(--lit);margin:0}\n.flg .tgt{font:800 26px/1.1 var(--lit);margin-top:6px;min-height:29px}\n.flg .tgt span{color:#8a9a8f;font-weight:800}\n.flg .gcell{display:grid;place-items:center;padding:12px !important}\n.flg .gbig{width:126px;height:126px}\n.flg #pump.warn{stroke:#E0402A}\n.flg #pump.warn rect:first-child{fill:#E0402A}\n.flg .b{position:relative}\n.flg .quiz{position:absolute;left:0;right:0;top:150px;height:580px;background:#fff;display:none;padding:0;box-sizing:border-box;z-index:5}\n.flg .quiz{display:none;grid-template-columns:repeat(8,minmax(0,1fr));grid-template-rows:440px 140px}\n.flg .qmain{grid-column:1/7;grid-row:1/3;padding:26px 24px}\n.flg .quiz .qside{grid-column:7/9;grid-row:1}\n.flg .quiz .qnext{grid-column:8;grid-row:2}\n.flg .quiz .qnext:focus{outline:none}\n.flg .quiz .qgap{grid-column:7;grid-row:2}\n.flg .quiz .qside:before{content:'';position:absolute;left:0;top:22px;bottom:22px;width:1.5px;background:rgba(22,74,57,.16)}\n.flg .quiz.on{display:grid}\n.flg .qside{position:relative;padding:26px 24px;display:flex;flex-direction:column}\n.flg .qnote{margin-top:auto;font:500 13px var(--mon);color:#8a9a8f}\n.flg .qside .lbl2{font:600 11.5px var(--mon);letter-spacing:.14em;text-transform:uppercase;color:#4c6a5a}\n.flg .qnum{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px;margin:14px 0}\n.flg .qnum div{font:600 12px var(--mon);color:#5b6b60}\n.flg .qnum b{display:block;font:800 34px/1.1 var(--lit);color:var(--g)}\n.flg .qnum b.bad{color:#B5523B}\n.flg .qline{font:600 14px var(--mon);margin:6px 0;display:flex;gap:10px;align-items:center}\n.flg .qline svg{flex:none}\n.flg .quiz h2{font:800 26px var(--lit);margin:0 0 4px}\n.flg .quiz p{margin:0 0 30px;font-size:14px;color:#5b6b60}\n.flg .qg{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:58px;gap:18px 48px}\n.flg .qr{align-content:start}\n.flg .qr{display:grid;grid-template-columns:146px 1fr 22px;align-items:center;gap:6px 24px;font:600 16px var(--mon)}\n.flg .qr input{font:800 18px var(--lit);color:var(--g);border:0;border-bottom:2px solid #E2DDCD;padding:6px 2px;outline:none;background:none}\n.flg .qr input:focus{border-bottom-color:#B9B29B}\n.flg .qr.no input{text-decoration:line-through;color:#8a9a8f}\n.flg .qr b{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:700 12px var(--mon);color:#fff}\n.flg .qr.ok b{background:#5E9670}\n.flg .qr.no b{background:#B5523B}\n.flg .qr small{grid-column:2;font:600 13px var(--mon);color:#5E9670;margin-top:-2px}\n.flg .qbtn{align-self:flex-start;margin-top:18px;border:0;border-radius:18px;padding:10px 20px;font:700 15px var(--mon);background:#E3EED3;color:var(--g);cursor:pointer}\n.flg .qres{font:600 15px var(--mon);margin-top:14px}\n.flg .info{position:relative;width:34px;height:34px;border-radius:50%;background:var(--chip);display:inline-grid;place-items:center;font:800 16px var(--lit);cursor:help;flex:none}\n.flg .info .tip{display:none;position:absolute;bottom:44px;left:-20px;width:520px;background:#fff;border-radius:14px;padding:14px 18px;font:500 13px/1.6 var(--mon);color:var(--g);box-shadow:0 8px 30px rgba(22,74,57,.18);z-index:20;white-space:normal}\n.flg .info:hover .tip,.flg .info:focus .tip{display:block}\n.flg .keys .arrows{display:grid;grid-template-columns:repeat(3,34px);grid-template-rows:30px 30px;gap:4px}\n.flg .keys .arrows b{margin:0;min-width:0;width:34px}\n.flg .keys .arrows .ku{grid-column:2}\n.flg .keys .arrows b:nth-child(2){grid-column:1;grid-row:2}\n.flg .keys .arrows b:nth-child(3){grid-column:2;grid-row:2}\n.flg .keys .arrows b:nth-child(4){grid-column:3;grid-row:2}\n.flg .keys .kg{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:8px;height:72px}\n.flg .keys .kl{font:600 12px var(--mon);color:#4c6a5a;white-space:nowrap}\n.flg .keys b{width:34px;height:30px;min-width:0 !important;padding:0 !important;margin:0 !important;display:grid !important;place-items:center}\n.flg .keys .kspace{min-width:0 !important}\n.flg .keys .kctrl{font:700 10px var(--mon) !important;letter-spacing:-.2px}\n.flg .keys .info{width:30px;height:30px;font-size:14px}\n.flg .keys .kg b.kspace{min-width:0 !important;width:34px !important}\n.flg .keys .kgroup{display:flex;gap:22px;align-items:flex-end;background:none}\n.flg .keys .kspace{min-width:90px !important}\n.flg .hull{display:flex;gap:6px;margin-top:9px;align-items:center;font:600 11px var(--mon);color:#4c6a5a;letter-spacing:.1em}\n.flg .hull i{width:22px;height:7px;border-radius:4px;background:var(--g)}\n.flg .hull i.x{background:#B5523B}\n.flg .fuel{height:12px;border-radius:6px;background:#E2DDCD;margin-top:12px;overflow:hidden}\n.flg .fuel i{display:block;height:100%;background:var(--g);border-radius:6px;transition:width .2s}\n.flg .fuel.low i{background:#B5523B}\n.flg canvas{grid-column:1/9;display:block;background:#fff;border-top:1.5px solid rgba(22,74,57,.16);border-bottom:1.5px solid rgba(22,74,57,.16)}\n.flg .keys{grid-column:span 3;display:flex;gap:22px;align-items:flex-end;font-size:14px;padding-bottom:26px !important}\n.flg .keys>span{display:flex;align-items:center;white-space:nowrap}\n.flg .keys>span:last-child{white-space:normal}\n.flg .keys b{display:inline-grid;margin-left:0;place-items:center;min-width:34px;height:30px;padding:0 8px;border-radius:8px;background:var(--chip);font:600 13px var(--mon);margin-right:8px}\n.flg .go{background:#E3EED3;border:0;cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;text-align:left;font:inherit;color:inherit;grid-column:span 1}\n.flg .go b{font:800 19px var(--lit)}\n.flg .go .ic{width:46px;height:46px;border-radius:50%;background:rgba(22,74,57,.08);display:grid;place-items:center}\n.flg .fh{grid-column:span 4;display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:24px !important}\n.flg .fh .fhl{display:flex;justify-content:space-between;margin-bottom:8px}\n.flg .fh .fhl b{font:600 11.5px var(--mon);letter-spacing:.14em;text-transform:uppercase;color:#4c6a5a}\n.flg .fh .fhe{font:500 13px var(--mon);color:#8a9a8f}\n.flg .fh svg{display:block;width:100%;height:58px}\n.flg .fh .fhr{display:flex;align-items:center;gap:10px}\n.flg .fh .fhx{width:24px;height:24px;border-radius:50%;border:0;background:var(--chip);display:grid;place-items:center;cursor:pointer;padding:0}\n.flg .fh .fhx svg{width:13px;height:13px}\n.flg .fh .fhb{border:0;border-radius:12px;background:var(--chip);font:600 12px var(--mon);color:var(--g);padding:3px 12px;cursor:pointer}\n.flg .fh .fhb#fhy{background:var(--g);color:#fff}\n.flg{position:fixed;inset:0;z-index:50;background:#EEEADC;font-family:var(--mon);color:var(--g);display:grid;place-items:center;overflow:hidden}\n.flg .b{flex:none}.flg .fl-back{cursor:pointer;border:0}.flg .fl-ver{position:absolute;right:18px;bottom:8px;font:500 11px var(--mon);color:#8a9a8f}";
const HTML="<div class=\"b\">\n <div class=\"c\" style=\"display:flex;align-items:flex-start\"><button type=\"button\" class=\"fl-back\" id=\"flBack\" title=\"Wróć (Esc)\" style=\"width:46px;height:46px;border-radius:50%;background:var(--chip);display:grid;place-items:center\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#164A39\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M15 5l-7 7 7 7\"/></svg></button></div>\n <div class=\"c ttl\" style=\"justify-content:center;align-items:flex-end\"><h1>Flight</h1></div>\n <div class=\"c kv\" style=\"grid-column:span 2\"><div class=\"lbl\">Szukasz pary dla</div><div class=\"tgt\" id=\"tgt\"></div></div>\n <div class=\"c kv sep\"><div class=\"lbl\">Pary</div><div class=\"val\" id=\"sc\">0</div></div>\n <div class=\"c kv sep\"><div class=\"lbl\">Czas lotu</div><div class=\"val\" id=\"st\">0:00</div><div id=\"ap\" style=\"font:600 11px var(--mon);color:#5b6b60;margin-top:6px;letter-spacing:.06em\"></div></div>\n <div class=\"c sep gcell\" title=\"Paliwo i kadłub\"><svg class=\"gbig\" viewBox=\"0 0 120 120\"><circle cx=\"60\" cy=\"60\" r=\"50\" fill=\"none\" stroke=\"#E2DDCD\" stroke-width=\"10\"/><circle id=\"fr\" cx=\"60\" cy=\"60\" r=\"50\" fill=\"none\" stroke=\"#164A39\" stroke-width=\"10\" stroke-linecap=\"round\" transform=\"rotate(-90 60 60)\" stroke-dasharray=\"314.2\" stroke-dashoffset=\"0\"/>\n<g id=\"pump\" transform=\"translate(46.8 29) scale(1.32)\" fill=\"none\" stroke=\"#5E9670\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"1\" y=\"2\" width=\"10\" height=\"18\" rx=\"1.5\" fill=\"#5E9670\"/><rect x=\"3.5\" y=\"5\" width=\"5\" height=\"4\" rx=\".6\" fill=\"#F5F2E3\" stroke=\"none\"/><path d=\"M11 8h2.5a2 2 0 012 2v6.5a1.6 1.6 0 003.2 0V7l-3-3\"/></g>\n<g id=\"cans\"></g><line x1=\"46\" y1=\"70\" x2=\"74\" y2=\"70\" stroke=\"#E2DDCD\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><g id=\"hl\"></g></svg><span id=\"fl\" hidden></span></div>\n <div class=\"c kv sep\"><div class=\"lbl\">Rekord</div><div class=\"val\" id=\"rc\" style=\"font-size:26px\">—</div></div>\n <div class=\"quiz\" id=\"quiz\"></div>\n <canvas id=\"cv\" width=\"1360\" height=\"440\" tabindex=\"0\" style=\"outline:none\"></canvas>\n <div class=\"c keys\"><span class=\"kgroup\"><span class=\"kg\"><span class=\"arrows\"><b class=\"ku\">↑</b><b>←</b><b>↓</b><b>→</b></span><span class=\"kl\">lot · gaz</span></span><span class=\"kg\"><b class=\"kspace\"><svg width=\"20\" height=\"10\" viewBox=\"0 0 34 12\" fill=\"none\" stroke=\"#164A39\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M2 3v6h30V3\"/></svg></b><span class=\"kl\">strzał</span></span><span class=\"kg\"><b class=\"kctrl\">Ctrl L</b><span class=\"kl\">bomba</span></span><span class=\"kg\"><b class=\"kctrl\">Del</b><span class=\"kl\">nowa para</span></span><span class=\"kg\"><span class=\"info\" tabindex=\"0\">i<span class=\"tip\">Na pasie: trzymaj → (rozbieg), gdy samolot się wypoziomuje — ↑ start.<br>W powietrzu kółka — 3 trafienia, na ziemi prostokąty — 1 bomba (lewy Ctrl).<br>Trafisz słowo → szukasz jego pary. Para = pełny bak. Zła para: −15% paliwa. Del — porzuć słowo i weź nową parę (bez kary).<br>Co 2,5 min lotnisko: zwolnij (←) i usiądź łagodnie w pierwszej połowie pasa — naprawa za słowa, karnister za 80%.<br>Karnister (kropki pod dystrybutorem) tankuje sam, gdy bak się opróżni. 3 otarcia uszkadzają, 4. = koniec.</span></span><span class=\"kl\">zasady</span></span></span></div>\n <div class=\"c fh sep\" id=\"fhist\"></div>\n <button class=\"c go sep\" id=\"new\"><span class=\"ic\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#164A39\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M20 12a8 8 0 11-2.3-5.6M20 4v5h-5\"/></svg></span><b>Nowa gra</b></button>\n</div>";
window.Flight={mount(root,opts){opts=opts||{};
if(!document.getElementById('flgCss')){const st=document.createElement('style');st.id='flgCss';st.textContent=CSS;document.head.appendChild(st)}
root.innerHTML='<div class="flg" id="flg">'+HTML+(opts.ver?'<div class="fl-ver">v. '+opts.ver+'</div>':'')+'</div>';
const LST=[],on=(t,e,f)=>{t.addEventListener(e,f);LST.push([t,e,f])};
const zoom=()=>{const b=root.querySelector('.flg .b');if(b)b.style.zoom=Math.min(1,(innerWidth-40)/1360,(innerHeight-40)/735)};zoom();on(window,'resize',zoom);
document.getElementById('flBack').onclick=()=>opts.onBack&&opts.onBack();

/* pary podobnych słów: (0,1), (2,3)… — „bliźniak” to zawsze przynęta podobna do szukanej odpowiedzi */
const DEMO=[['borrow','pożyczyć od kogoś'],['lend','pożyczyć komuś'],['quiet','cichy'],['quite','całkiem'],['tired','zmęczony'],['tried','próbował'],['lose','zgubić'],['loose','luźny'],['advice','rada'],['advise','radzić'],['desert','pustynia'],['dessert','deser'],['affect','wpływać na'],['effect','skutek'],['accept','przyjąć'],['except','z wyjątkiem']];let PAIRS=(opts.pairs&&opts.pairs.length>=16)?opts.pairs:DEMO;
const cv=document.getElementById('cv'),x=cv.getContext('2d'),W=cv.width,H=cv.height,GY=H-40;
const G='#164A39',Y='#F9D56E',R='#B5523B',OK='#5E9670',LG='#E2DDCD',EN='#DDE79A';
const FEN='800 19px HnLit, Georgia, serif',FPL='600 16px HnMon, Arial, sans-serif';
const TANK=48,RWLEN=350,AIRT=150*60; let QUE_=[],NEARAP_=false,REP=false,DEAD=false,RAF=0;let DONE=new Set(),FT=0,WX=0,smoke=[],RW=null,airT=AIRT,wspd=0,MIST=[],quizOpen=false,fuels=[],lastSpawnX=0,P,words,shots,bombs,parts,target,score,streak,fuel,t,spawnT,over,falling,keys={},best=opts.best||0,flash=0,speed=1.92;
/* ===== DŹWIĘKI ===== */
const SND={ctx:null,eng:null,engG:null,wind:null,windG:null,vol:.5};
function au(){if(SND.ctx)return SND.ctx;try{const C=new (window.AudioContext||window.webkitAudioContext)();SND.ctx=C;
 // silnik „śmigło” (wariant B): szum pulsujący w rytm obrotów przez dwa filtry + cichy ton podstawowy
 const nb=C.createBuffer(1,C.sampleRate*2,C.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 const es=C.createBufferSource();es.buffer=nb;es.loop=true;const f1=C.createBiquadFilter(),am=C.createGain(),lf=C.createOscillator(),lfg=C.createGain(),f2=C.createBiquadFilter(),to=C.createOscillator(),tg=C.createGain(),g=C.createGain();
 f1.type='lowpass';f1.Q.value=.5;f2.type='lowpass';f2.Q.value=.5;am.gain.value=.55;lf.type='sine';lfg.gain.value=.45;lf.connect(lfg);lfg.connect(am.gain);
 to.type='sine';tg.gain.value=.22;es.connect(f1);f1.connect(am);am.connect(f2);f2.connect(g);to.connect(tg);tg.connect(g);g.gain.value=0;g.connect(C.destination);es.start();lf.start();to.start();
 SND.eng={f1,f2,lf,to,tg};SND.engG=g;
 SND.B=SFX.bus(C);
 }catch(e){}return SND.ctx}
function engineTick(){const C=SND.ctx;if(!C)return;const now=C.currentTime,run=started&&!over&&!falling&&!P.glide&&P.mode!=='quiz';
 /* obroty: na ziemi bieg jałowy → pełne przy rozbiegu; w powietrzu wg gazu */
 const tr=!run?0:P.mode==='gnd'?(keys.ArrowRight?1:.18+wspd*.2):P.mode==='roll'?.15:Math.max(.25,P.thr||.5);P.rpm=(P.rpm||0)+(tr-(P.rpm||0))*(tr>(P.rpm||0)?.025:.04);const on=run;
 const rp=P.rpm||0,R=.12+.57*rp,f0=28+62*R,E=SND.eng;SND.engG.gain.setTargetAtTime(on?(.45+.55*R)*.16*SND.vol*2:0,now,.08);E.lf.frequency.setTargetAtTime(f0,now,.06);E.to.frequency.setTargetAtTime(f0,now,.06);E.tg.gain.setTargetAtTime(.22*(.6+.4*R),now,.1);E.f1.frequency.setTargetAtTime(250+900*R,now,.1);E.f2.frequency.setTargetAtTime((fuel/100*TANK<=10?140:200)+1200*R,now,.1);}
function whistle(){const C=SND.ctx;if(!C||!SND.B)return null;const t=C.currentTime,v=SND.vol*2,o=C.createOscillator(),vb=C.createOscillator(),vg=C.createGain(),g=C.createGain();o.type='sine';o.frequency.setValueAtTime(1500,t);o.frequency.exponentialRampToValueAtTime(560,t+1.5);vb.frequency.value=5.5;vg.gain.value=9;vb.connect(vg);vg.connect(o.frequency);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.022*v,t+.25);g.gain.setTargetAtTime(.0001,t+1.3,.15);o.connect(g);g.connect(SND.B.out);o.start(t);vb.start(t);o.stop(t+1.9);vb.stop(t+1.9);return{o,g}} /* gwizd: miękki, z delikatnym vibrato, przez pogłos */
function whStop(w){if(!w||!SND.ctx)return;try{w.g.gain.cancelScheduledValues(SND.ctx.currentTime);w.g.gain.setTargetAtTime(.0001,SND.ctx.currentTime,.02);w.o.stop(SND.ctx.currentTime+.1)}catch(e){}}
function blip(f1,f2,dur,type,vol){const C=SND.ctx;if(!C)return;const t0=C.currentTime,o=C.createOscillator(),g=C.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f1,t0);o.frequency.exponentialRampToValueAtTime(f2,t0+dur);g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime((vol||.12)*SND.vol*2,t0+.01);g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);o.connect(g);g.connect(C.destination);o.start(t0);o.stop(t0+dur+.02)}
/* ===== dźwięki miękkie: kalimba / marimba, stłumione łomoty, lekki pogłos ===== */
const SFX={
 bus(C){const out=C.createGain(),dry=C.createGain(),wet=C.createGain(),cv=C.createConvolver(),L=Math.floor(C.sampleRate*1.4),ir=C.createBuffer(2,L,C.sampleRate);
  for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3)}
  cv.buffer=ir;dry.gain.value=.85;wet.gain.value=.22;out.connect(dry);out.connect(cv);cv.connect(wet);dry.connect(C.destination);wet.connect(C.destination);
  const nb=C.createBuffer(1,C.sampleRate,C.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;return{out,nb}},
 /* kalimba: czysty ton + cichy wyższy alikwot, szybki atak, łagodne wybrzmienie */
 pluck(C,B,t,f,dur,vol){[[1,1],[3.01,.12],[5.4,.03]].forEach(([m,a])=>{const o=C.createOscillator(),g=C.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol*a,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+dur/(m>1?m*.8:1));o.connect(g);g.connect(B.out);o.start(t);o.stop(t+dur+.05)})},
 /* miękki szum (puf / łomot) */
 noise(C,B,t,f1,f2,dur,vol,att){const n=C.createBufferSource(),fl=C.createBiquadFilter(),g=C.createGain();n.buffer=B.nb;n.loop=true;fl.type='lowpass';fl.Q.value=.5;fl.frequency.setValueAtTime(f1,t);fl.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+(att||.008));g.gain.exponentialRampToValueAtTime(.0001,t+dur);n.connect(fl);fl.connect(g);g.connect(B.out);n.start(t);n.stop(t+dur+.05)},
 low(C,B,t,f1,f2,dur,vol){const o=C.createOscillator(),g=C.createGain();o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(B.out);o.start(t);o.stop(t+dur+.05)},
 /* zdarzenia (v = głośność ogólna) */
 shot(C,B,t,v){SFX.noise(C,B,t,1400,500,.07,.05*v,.004)},
 hit(C,B,t,v){SFX.pluck(C,B,t,392,.35,.13*v)},
 sel(C,B,t,v){SFX.pluck(C,B,t,587,.5,.12*v)},
 pair(C,B,t,v){SFX.pluck(C,B,t,523,.9,.13*v);SFX.pluck(C,B,t+.11,659,.9,.12*v);SFX.pluck(C,B,t+.22,784,1.2,.13*v)},
 bad(C,B,t,v){SFX.pluck(C,B,t,330,.6,.13*v);SFX.pluck(C,B,t+.16,262,.9,.12*v)},
 fall(C,B,t,v,len){SFX.noise(C,B,t,2200,500,len,.018*v,.25)},
 boom(C,B,t,v){SFX.noise(C,B,t,700,80,.7,.28*v);SFX.low(C,B,t,75,35,.45,.22*v)},
 hurt(C,B,t,v){SFX.noise(C,B,t,500,120,.3,.22*v);SFX.low(C,B,t,110,60,.25,.15*v)},
 fix(C,B,t,v){[523,659,784,1047].forEach((f,i)=>SFX.pluck(C,B,t+i*.09,f,.8,.1*v))},
 /* kropelka: krótki czysty ton ślizgający się w górę */
 xf(C,B,t,v){const o=C.createOscillator(),g=C.createGain();o.frequency.setValueAtTime(700,t);o.frequency.exponentialRampToValueAtTime(1100,t+.12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09*v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.14);o.connect(g);g.connect(B.out);o.start(t);o.stop(t+.2)},
 warn(C,B,t,v){[0,.22,.44].forEach(d=>SFX.pluck(C,B,t+d,880,.45,.07*v))},
 crash(C,B,t,v){SFX.noise(C,B,t,900,70,1.4,.32*v,.015);SFX.low(C,B,t,80,30,.8,.25*v)}
};
function sfx(k){const C=SND.ctx;if(C&&SND.B)try{SFX[k](C,SND.B,C.currentTime,SND.vol*2)}catch(e){}}
const FX={shot:()=>sfx('shot'),hit:()=>sfx('hit'),sel:()=>sfx('sel'),pair:()=>sfx('pair'),bad:()=>sfx('bad'),bomb:()=>{},hurt:()=>sfx('hurt'),fix:()=>sfx('fix'),boom:()=>sfx('boom'),xf:()=>sfx('xf'),crash:()=>sfx('crash'),warn:()=>sfx('warn')};
function sayEn(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.95;u.volume=.9;speechSynthesis.speak(u)}catch(e){}}
/* ===== LOTNISKO: naprawa za słowa ===== */
function shI(f){return '<svg width="16" height="18" viewBox="0 0 24 27"><path d="M12 1.5l9.5 4v7.2c0 6-4.1 10.6-9.5 12.8C6.6 23.3 2.5 18.7 2.5 12.7V5.5z" fill="'+(f?'#4A8CCB':'none')+'" stroke="#4A8CCB" stroke-width="2.4"/></svg>'}
function canI(f){return '<svg width="16" height="16"><circle cx="8" cy="8" r="5" fill="'+(f===false?'#E2DDCD':'#5E9670')+'"/></svg>'}
function pumpI(){return '<svg width="16" height="18" viewBox="0 0 20 22"><rect x="1" y="2" width="10" height="18" rx="1.5" fill="#5E9670"/><path d="M11 8h2.5a2 2 0 012 2v6.5a1.6 1.6 0 003.2 0V7l-3-3" fill="none" stroke="#5E9670" stroke-width="2" stroke-linecap="round"/></svg>'}
function quizClose(){quizOpen=false;const q=document.getElementById('quiz');if(q){q.classList.remove('on');q.innerHTML=''}}
function quizShow(){
 quizOpen=true;fuel=100;P.glide=false;keys={};hud();
 const seen=new Set(),list=[];MIST.forEach(p=>{if(!seen.has(p)&&list.length<8&&PAIRS[p][3]!==0){seen.add(p);list.push(p)}}); /* w quizie tylko słowa z nauki (przynęty mają znacznik 0) */
 {let k=0;while(list.length<8&&k++<400){const p=Math.random()*PAIRS.length|0;if(!seen.has(p)&&(PAIRS[p][3]!==0||k>300)){seen.add(p);list.push(p)}}}
 const q=document.getElementById('quiz');
 q.innerHTML='<div class="qmain"><h2>Lotnisko · naprawa</h2><p>Wpisz po angielsku — bez literówek.'+''+'</p><div class="qg">'+
  list.map((p,i)=>'<label class="qr" data-p="'+p+'"><span>'+PAIRS[p][1]+'</span><input autocomplete="off" spellcheck="false" data-i="'+i+'"><b></b></label>').join('')+'</div></div>'+
  '<div class="qside"><div id="qsum"><div class="lbl2">Za słowa</div><div class="qline">'+shI(1)+' 2 dobre = 1 naprawa kadłuba</div><div class="qline">'+canI()+' 80% (7 z 8) = zapasowy bak</div><div class="qline">'+pumpI()+' bak już pełny</div></div><div class="qnote" id="qnote">Enter albo Dalej — sprawdź</div></div><div class="qgap"></div>'+
  '<button class="c go qnext" id="qok" title="Sprawdź (Enter)"><span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#164A39" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span><b>Dalej</b></button>';
 q.classList.add('on');const ins=[...q.querySelectorAll('.qr input')];setTimeout(()=>ins[0].focus(),50);
 ins.forEach((inp,i)=>inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(i<ins.length-1&&!q.dataset.done)ins[i+1].focus();else document.getElementById('qok').click()}e.stopPropagation()}));
 document.getElementById('qok').onclick=()=>{
  if(q.dataset.done){delete q.dataset.done;quizClose();P.mode='gnd';P.long=false;MIST=[];if(RW)RW.x=P.x-26;wspd=0;return} /* po naprawie samolot na początku pasa */
  let ok=0;q.querySelectorAll('.qr').forEach(r=>{const p=+r.dataset.p,v=r.querySelector('input').value.trim().toLowerCase(),good=v===PAIRS[p][0].toLowerCase();if(good)ok++;r.classList.add(good?'ok':'no');r.querySelector('b').textContent=good?'✓':'✕';if(!good){try{opts.onMiss&&opts.onMiss(PAIRS[p],v)}catch(e){}const sm=document.createElement('small');sm.textContent=PAIRS[p][0];r.appendChild(sm)}r.querySelector('input').disabled=true});
  const fix=Math.min(P.dmg,Math.floor(ok/2)),can=ok/8>=.8,need=Math.max(0,7-ok);P.dmg-=fix;if(can)P.cans++;if(fix)FX.fix();hud();
  document.getElementById('qsum').innerHTML='<div class="lbl2">Wynik</div><div class="qnum"><div><b>'+ok+'</b>dobrze</div><div><b class="'+(ok<8?'bad':'')+'">'+(8-ok)+'</b>źle</div></div>'+
   '<div class="qline">'+shI(fix?1:0)+(fix?'naprawa kadłuba: +'+fix:(P.dmg?'bez naprawy (za mało dobrych)':'kadłub był cały'))+'</div>'+
   '<div class="qline">'+canI(can)+(can?'zapasowy bak: +1':'zapasowy bak: zabrakło '+need+' '+(need===1?'słowa':'słów'))+'</div>'+
   '<div class="qline">'+pumpI()+'bak pełny</div>';
  q.dataset.done=1;const b=document.getElementById('qok');b.title='Do samolotu (Enter)';document.getElementById('qnote').textContent='Dalej — wracasz do samolotu';b.focus();
 };
}
let HIST=opts.hist||[],BEST0=opts.best||0;
function drawHist(){const el=document.getElementById('fhist');if(!el)return;const HS=HIST.slice(-100),f2=v=>Math.floor(v/60)+':'+String(Math.round(v)%60).padStart(2,'0');
 if(!HS.length){el.innerHTML='<div class="fhl"><b>Ostatnie loty</b></div><div class="fhe">Tu zbuduje się wykres Twoich lotów — ostatnie 100.</div>';return}
 const mx=Math.max(60,...HS.map(h=>h.s)),av=HS.reduce((a,h)=>a+h.s,0)/HS.length,bs=Math.max(BEST0||0,...HS.map(h=>h.s)),bw=6.4,CH=54;let g='';
 for(let i=0;i<100;i++){const xx=i*bw;if(i<HS.length){const hh=Math.max(2,HS[i].s/mx*CH);g+='<rect x="'+(xx+1).toFixed(1)+'" y="'+(CH-hh+2).toFixed(1)+'" width="'+(bw-2).toFixed(1)+'" height="'+hh.toFixed(1)+'" rx="1.2" fill="'+(i===HS.length-1?'#F9D56E':'#164A39')+'"><title>'+f2(HS[i].s)+' · '+HS[i].p+' par</title></rect>'}else g+='<rect x="'+(xx+1).toFixed(1)+'" y="'+(CH)+'" width="'+(bw-2).toFixed(1)+'" height="2" rx="1" fill="#E2DDCD"/>'}
 const ay=(CH-av/mx*CH+2).toFixed(1);g+='<line x1="0" x2="640" y1="'+ay+'" y2="'+ay+'" stroke="#4A8CCB" stroke-width="1.5" stroke-dasharray="5 4"/>';
 el.innerHTML='<div class="fhl"><b>Ostatnie loty · '+HS.length+'</b><span class="fhr"><b>Średnio '+f2(av)+' · Rekord '+f2(bs)+'</b><button type="button" class="fhx" id="fhx" title="Wyzeruj wykres i rekord"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#164A39" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v5h5"/></svg></button></span></div><svg viewBox="0 0 640 58" preserveAspectRatio="none">'+g+'</svg>';const bx=document.getElementById('fhx');if(bx)bx.onclick=e=>{e.stopPropagation();const hl=el.querySelector('.fhl');hl.innerHTML='<b>Wyzerować wykres i rekord?</b><span class="fhr"><button type="button" class="fhb" id="fhy">Tak</button><button type="button" class="fhb" id="fhn">Nie</button></span>';document.getElementById('fhn').onclick=()=>{drawHist();cv.focus()};document.getElementById('fhy').onclick=()=>{HIST.length=0;BEST0=0;best=0;try{opts.onResetHist&&opts.onResetHist()}catch(e){}drawHist();hud();cv.focus()}}}
function report(){if(REP||!started||FT<600)return;REP=true;try{opts.onEnd&&opts.onEnd({s:Math.floor(FT/60),p:score})}catch(e){}drawHist();}
function reset(){report();REP=false;QUE_=[];DONE=new Set();WX=0;FT=0;smoke=[];fuels=[];MIST=[];airT=AIRT;RW={x:40,len:RWLEN};wspd=0;quizClose();P={x:66,y:GY-19,vx:0,vy:0,cool:0,bcool:0,ang:0,mode:'gnd',dmg:0,cans:0,v:0,th:0,om:0,thr:1};words=[];shots=[];bombs=[];parts=[];target=null;score=0;streak=0;fuel=100;t=0;spawnT=0;over=false;falling=false;speed=1.92;hud()}
function gaugeUpd(){const fr=document.getElementById('fr');if(!fr)return;fr.setAttribute('stroke-dashoffset',(314.2*(1-Math.max(0,fuel)/100)).toFixed(1));
 const low=fuel>0&&fuel/100*TANK<=10;fr.setAttribute('stroke',low?'#B5523B':'#164A39');document.getElementById('pump').classList.toggle('warn',low&&Math.floor(t/15)%2===0)}
function hud(){document.getElementById('sc').textContent=score;const ft=Math.floor(FT/60);document.getElementById('st').textContent=Math.floor(ft/60)+':'+String(ft%60).padStart(2,'0');
 document.getElementById('rc').textContent=best?Math.floor(best/60)+':'+String(best%60).padStart(2,'0'):'—';
 document.getElementById('fl').textContent='Paliwo · '+Math.ceil(fuel/100*TANK)+' s';gaugeUpd();
 const SH='M12 1.5l9.5 4v7.2c0 6-4.1 10.6-9.5 12.8C6.6 23.3 2.5 18.7 2.5 12.7V5.5z';let sh='';
 for(let k=0;k<3;k++){const ok=k<3-Math.min(3,P.dmg);sh+='<path transform="translate('+(44.8+k*11)+' 74.5) scale(.4)" d="'+SH+'" fill="'+(ok?'#4A8CCB':'none')+'" stroke="#4A8CCB" stroke-width="3" stroke-linejoin="round"/>'}
 document.getElementById('hl').innerHTML=sh;
 let cd='';for(let k=0;k<P.cans;k++)cd+='<circle cx="'+(60-(P.cans-1)*4+k*8)+'" cy="63.5" r="2.4" fill="#5E9670"/>';document.getElementById('cans').innerHTML=cd;
 const ap=Math.max(0,Math.ceil(airT/60));document.getElementById('ap').textContent=RW&&RW.x>P.x&&P.mode==='air'?'lotnisko!':P.mode==='air'?'lotnisko za '+Math.floor(ap/60)+':'+String(ap%60).padStart(2,'0'):'';document.querySelector('.gcell').setAttribute('title','Paliwo · '+Math.ceil(fuel/100*TANK)+' s · '+P.dmg?'Kadłub uszkodzony — następne otarcie = koniec':'Kadłub cały — jedno otarcie wytrzyma');
 document.getElementById('tgt').innerHTML=target?target.txt+' <span>→ '+(target.en?'PL':'EN')+'</span>':''}
function size(w){x.font=w.en?FEN:FPL;const tw=x.measureText(w.txt).width;if(w.ground){w.w=tw+28;w.h=34;if(w.y==null)w.y=GY-17;return}w.r=tw/2+14;w.w=w.h=w.r*2}
function spawn(){
 if(words.length&&words[words.length-1].x>W-260)return false;
 let pi,en;
 /* pary w kolejce: każde nowe słowo ma swoją parę najpóźniej 1–2 słowa dalej */
 QUE_=QUE_||[];
 if(target&&!words.some(w=>!w.gone&&w.p===target.p&&w.en!==target.en)&&!QUE_.some(q=>q.p===target.p&&q.en!==target.en)){const add=[{p:target.p,en:!target.en},{p:target.p^1,en:!target.en}];if(Math.random()<.5)add.reverse();QUE_.unshift(...add)}
 const need=target&&!words.some(w=>!w.gone&&w.p===target.p&&w.en!==target.en);
 while(QUE_.length&&DONE.has(QUE_[0].p))QUE_.shift();
 if(QUE_.length&&(need||QUE_.length>2||Math.random()<.65)){const q=QUE_.shift();pi=q.p;en=q.en}
 else{pi=Math.random()*PAIRS.length|0;en=Math.random()<.5;
  // do kolejki: właściwa para + podobna przynęta (bliźniak w tym samym języku), w losowej kolejności
  const add=[{p:pi,en:!en},{p:pi^1,en:!en}];if(Math.random()<.5)add.reverse();QUE_.push(...add)}
 if(DONE.has(pi)){for(let k=0;k<20&&DONE.has(pi);k++)pi=Math.random()*PAIRS.length|0;if(DONE.has(pi))return false;en=Math.random()<.5}
 if(words.some(q=>q.p===pi&&q.en===en))return false;
  if(!NEARAP_&&Math.random()<.25&&spawnCluster(pi,en))return true;
 const ground=!NEARAP_&&Math.random()<.3,w={p:pi,en,txt:PAIRS[pi][en?0:1],ground,x:W+40,hp:ground?1:3};size(w);
 if(!ground){let y,tries=0;do{y=60+Math.random()*(GY-(NEARAP_?230:200));tries++}while(tries<10&&words.some(q=>q.x>W-420&&Math.abs(q.y-y)<(q.h+w.h)/2+70));w.y=y}
 if(ground)freeGround(w);w.dy=ground?0:(Math.random()-.5)*.3;words.push(w);return true}
/* zręcznościowo: dwa słowa na ziemi obok siebie (para i podobna przynęta) + „dach” w powietrzu nisko nad nimi — trzeba rzucić bombę z wyższego pułapu */
function freeGround(w,skip){let k=0,hit;do{hit=words.find(q=>q!==w&&q!==skip&&q.ground&&!(w.x+w.w+30<q.x||w.x>q.x+q.w+30));if(hit)w.x=hit.x+hit.w+40}while(hit&&++k<12)}
function spawnPairNow(np){const ne=Math.random()<.5,xs=W+40,mk=(en,dx,gr)=>{const w={p:np,en,txt:PAIRS[np][en?0:1],ground:gr,x:xs+dx,hp:gr?1:3,dy:gr?0:(Math.random()-.5)*.3};size(w);return w};
 const a=mk(ne,0,false),b=mk(!ne,170+Math.random()*120,!NEARAP_&&Math.random()<.3);
 const ya=60+Math.random()*(GY-260);a.y=ya;if(!b.ground){b.y=ya+(ya<(GY-200)/2?1:-1)*(110+Math.random()*60);b.y=Math.max(60,Math.min(GY-140,b.y))}
 words=words.filter(q=>!(q.x>W-60&&!q.sel));if(b.ground)freeGround(b);words.push(a,b);spawnT=(85+Math.random()*50)/0.8}
function spawnCluster(pi,en){if(DONE.has(pi)||DONE.has(pi^1))return false;
 const a={p:pi,en,txt:PAIRS[pi][en?0:1],ground:true,x:W+40,hp:1},b={p:pi^1,en,txt:PAIRS[pi^1][en?0:1],ground:true,hp:1};size(a);size(b);
 if(Math.random()<.5){[a.txt,b.txt]=[b.txt,a.txt];[a.p,b.p]=[b.p,a.p];size(a);size(b)}
 freeGround(a);b.x=a.x+a.w+14;freeGround(b,a);
 let rp,ren=Math.random()<.5,tries=0;do{rp=Math.random()*PAIRS.length|0;tries++}while(tries<20&&(rp===a.p||rp===b.p||DONE.has(rp)||words.some(q=>q.p===rp&&q.en===ren)));
 const roof={p:rp,en:ren,txt:PAIRS[rp][ren?0:1],ground:false,hp:3,dy:0};size(roof);roof.x=a.x-roof.r*1.2;roof.y=GY-34-55-roof.r-Math.random()*25;
 a.dy=b.dy=0;words.push(a,b,roof);return true}
function spawnFix(){const y=70+Math.random()*(GY-200);if(words.some(q=>q.x>W-300&&!q.ground&&Math.abs(q.y-y)<q.h/2+50))return;fuels.push({x:W+30,y,r:19,fix:true})}
function spawnFuel(){const y=70+Math.random()*(GY-200);if(words.some(q=>q.x>W-300&&!q.ground&&Math.abs(q.y-y)<q.h/2+50))return;fuels.push({x:W+30,y,r:19})}
/* teren: łagodne fale; przy lotnisku płasko */
function gy(sx){let y=GY-(Math.sin((sx+WX)*.006)*6+Math.sin((sx+WX)*.017+1)*3.5+5);
 if(RW){const d=sx<RW.x?RW.x-sx:sx>RW.x+RW.len?sx-(RW.x+RW.len):0,f=Math.min(1,d/180);y=GY+(y-GY)*f}return y}
function boom(px,py,col,n){for(let i=0;i<(n||14);i++){const a=Math.random()*6.28,s=1+Math.random()*3;parts.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:32,c:col})}}
function cx(w){return w.ground?w.x+w.w/2:w.x+w.r}
function inside(w,px,py,pad){pad=pad||0;if(!w.ground){const dx=px-cx(w),dy=py-w.y;return dx*dx+dy*dy<(w.r+pad)*(w.r+pad)}return px>w.x-pad&&px<w.x+w.w+pad&&Math.abs(py-w.y)<w.h/2+pad}
function drop(){if(!target||over||P.mode!=='air')return;const o=target;target=null;o.sel=false;words=words.filter(q=>q!==o);boom(cx(o),o.y,LG,10);FX.sel();let np,k=0;do{np=Math.random()*PAIRS.length|0;k++}while(k<30&&(DONE.has(np)||np===o.p||words.some(q=>q.p===np)));spawnPairNow(np);hud()}
function hit(w){
 if(w.hp>1){w.hp--;w.hurt=8;FX.hit();return}
 if(!target){target=w;w.sel=true;FX.sel();hud();return}
 if(w===target)return;
 if(w.p===target.p&&w.en!==target.en){score++;streak++;fuel=100;DONE.add(w.p);if(DONE.size>=PAIRS.length-2)DONE=new Set();{let np,k=0;do{np=Math.random()*PAIRS.length|0;k++}while(k<30&&(DONE.has(np)||words.some(q=>q.p===np)));spawnPairNow(np)} /* za zestrzeloną parę od razu nowa para */FX.pair();sayEn(w.en?w.txt:target.txt);boom(cx(w),w.y,OK);boom(cx(target),target.y,OK);words=words.filter(q=>q!==w&&q!==target);target=null}
 else{streak=0;fuel-=15;FX.bad();MIST.unshift(target.p,w.p);flash=16;boom(cx(w),w.y,R);words=words.filter(q=>q!==w);target.sel=false;target=null}
 hud()}
function crash(){if(falling)return;falling=true;P.fx=null;FX.crash();boom(P.x,P.y,R,26);flash=20}
let started=false;
function step(){
 if(!started){draw();x.fillStyle='rgba(255,255,255,.88)';x.fillRect(0,0,W,H);x.textAlign='center';x.fillStyle=G;x.font='800 34px HnLit, Georgia, serif';x.fillText('Start',W/2,H/2+10);x.textAlign='left';return}
 if(over){draw();return}
 t++;

 if(!falling&&(P.mode==='gnd'||P.mode==='roll'||P.mode==='quiz')){
  /* NA ZIEMI: rozbieg (→ przyspiesza, ↑ odrywa przy prędkości), dobieg po lądowaniu, postój na naprawę */
  if(P.mode==='gnd'){if(keys.ArrowRight)wspd=Math.min(speed*1.05,wspd+.014);else wspd=Math.max(0,wspd-.004); /* rozbieg: stałe przyspieszenie = liniowo */
   P.v=wspd;P.th=0;P.om=0;P.thr=1;
   if(keys.ArrowUp&&wspd>=speed*.85&&P.ang>-.02){spawnT=0;P.mode='air';P.v=wspd;P.th=-.12;P.om=-.006;P.climb=150;P.y=GY-21}}
  if(P.mode==='roll'){wspd=Math.max(0,wspd-.028);P.v=wspd;P.th=0;P.om=0;if(wspd===0){P.mode='quiz';quizShow()}}
  if(P.mode==='quiz')wspd=0;
  const tl=Math.max(0,1-wspd/(speed*.8));P.ang=-.28*tl;P.y=GY-19-1.3*tl; /* ogon na płycie; z prędkością samolot się poziomuje */
  if(RW&&P.x>RW.x+RW.len-10){P.mode='air';crash()} /* koniec pasa */
 }else if(!falling){
  NEARAP_=(airT<300&&!RW)||(RW&&RW.x>P.x-100);spawnT--;if(spawnT<=0&&spawn())spawnT=(85+Math.random()*50)/0.8; /* przy lotnisku tylko słowa w powietrzu, wysoko */
  FT++;
  wspd+=(speed-wspd)*.01; /* kamera łagodnie dochodzi do prędkości przelotowej */
  airT--;if(airT<=0&&!RW){RW={x:W+120,len:RWLEN};FX.sel()}
  if(RW&&RW.x+RW.len<-40){RW=null;airT=AIRT}
  /* MODEL LOTU (z silnikiem i bez): prędkość v, kąt nosa th z bezwładnością (om), ciąg zależny od gazu.
     Wznoszenie zabiera prędkość, nurkowanie dodaje; opór rośnie z v² i przy małej prędkości; za wolno = przepadanie. */
  if(P.v==null){P.v=speed;P.th=0;P.om=0;P.thr=.5}
  const eng=!P.glide,tgt=eng?(keys.ArrowRight?1:keys.ArrowLeft?.15:.5):0;P.thr+=(tgt-P.thr)*.03;
  if(keys.ArrowUp)P.om-=.0024;else if(keys.ArrowDown)P.om+=.0024;else P.om+=((eng?0:.105)-P.th)*.0045; /* bez sterów nos wraca do lotu poziomego / kąta szybowania */
  P.om*=.88;P.th+=P.om;P.th=Math.max(-.6,Math.min(.75,P.th));
  const stall=eng?1.0:.95;if(P.v<stall)P.om+=(stall-P.v)*.004;
  const climbAid=eng?Math.max(0,-Math.sin(P.th))*.02*.8:0; /* silnik pomaga we wznoszeniu — na silniku wznoszenie kosztuje mało prędkości */
  P.v+=eng?(P.thr*.021+climbAid-.0024*P.v*P.v-.004/(P.v*P.v)+.02*Math.sin(P.th)):(.05*Math.sin(P.th)-.0013*P.v*P.v-.002/(P.v*P.v));P.v-=(eng?0:(keys.ArrowLeft?.01:0));P.v=Math.max(eng?1.35:.3,P.v);
  const mush=Math.max(0,(eng?1.2:1.0)-P.v)*.9;
  let lift=eng?Math.max(-.5,Math.min(.7,(P.v*P.v-3.72)*.18)):0;if(P.climb>0){P.climb--;lift=Math.max(lift,.25);if(eng)P.thr=Math.max(P.thr,.9)} /* po starcie: pełna moc i dodatnia nośna */ /* szybciej niż przelotowo = nośna unosi */
  P.vx=P.v*Math.cos(P.th)-wspd;P.vy=P.v*Math.sin(P.th)+mush-lift;
  P.x=Math.max(40,Math.min(W*.55,P.x+P.vx));P.y=Math.max(24,P.y+P.vy);if(P.y<=24&&P.th<0){P.th=0;P.om=Math.max(0,P.om)}P.ang=P.th;
  fuel-=100/(TANK*60);if(fuel<=0)fuel=0;P.glide=fuel<=0;
  if(P.y>=GY-19&&P.climb>0&&RW&&P.x>RW.x&&P.x<RW.x+RW.len){P.y=GY-19;P.th=Math.min(P.th,-.05)} /* tuż po oderwaniu dotknięcie pasa to nie lądowanie */
  else if(P.y>=gy(P.x)-19){
   if(RW&&P.x>RW.x&&P.x<RW.x+RW.len){ /* LĄDOWANIE */
    const fr=(P.x-RW.x)/RW.len,hard=P.vy>1.1;P.y=GY-19;P.vy=0;P.vx=0;P.ang=0;wspd=P.v*Math.cos(P.th);P.th=0;P.om=0;
    if(hard){P.dmg++;FX.hurt();flash=12;if(P.dmg>=4){crash()}}
    if(!falling){P.mode='roll';P.long=fr>.5;FX.sel();hud()}
   }else{P.y=gy(P.x)-12;crash()}
  }
  P.cool--;P.bcool--;
  if((keys[' ']||P.qs)&&P.cool<=0){P.qs=false;const ca=Math.cos(P.ang),sa=Math.sin(P.ang);shots.push({x:P.x+30*ca,y:P.y+30*sa,vx:12*ca,vy:12*sa});P.cool=13;FX.shot()}
  if((keys.bomb||P.qb)&&P.bcool<=0){P.qb=false;const bb={x:P.x,y:P.y+12,vx:P.v*Math.cos(P.th),vy:P.v*Math.sin(P.th)};bb.wh=whistle();bombs.push(bb);P.bcool=36}
  if(fuel<=0&&P.cans>0&&P.mode==='air'){P.cans--;fuel=100;P.glide=false;P.gv=0;FX.xf();hud()} /* zapasowy bak włącza się sam */
  if(P.inv>0)P.inv--;
  else for(const w of words){if(w.gone||w===target)continue;if(inside(w,P.x+22,P.y,2)||inside(w,P.x-18,P.y,2)||inside(w,P.x,P.y-11,2)||inside(w,P.x,P.y+11,2)){
   P.dmg++;if(P.dmg>=4){crash()}else{P.inv=90;flash=14;FX.hurt();boom(P.x,P.y,R,12);P.om-=.03;hud()}break}}
  if(P.dmg&&t%Math.max(2,8-P.dmg*2)===0){const ca=Math.cos(P.ang),sa=Math.sin(P.ang);smoke.push({x:P.x-26*ca+2*sa,y:P.y-26*sa-2*ca,r:3+Math.random()*2,l:60,dark:P.dmg>=3})}
 }
 if(falling){if(P.fx==null){P.fx=(P.v||speed)*Math.cos(P.th||0)-wspd;P.vy=Math.min(P.vy,(P.v||speed)*Math.sin(P.th||0)+.2)}P.vy=Math.min(3.2,P.vy+.045);P.y+=P.vy;P.fx=P.fx*.995+(-.004);P.x+=P.fx;P.ang+=(Math.atan2(P.vy,(P.v||speed)*.9)-P.ang)*.05;if(t%3===0)smoke.push({x:P.x-20,y:P.y,r:4,l:60,dark:true});if(P.y>gy(P.x)-8){P.y=gy(P.x)-8;over=true;best=Math.max(best,Math.floor(FT/60));report();boom(P.x,GY,R,30);hud()}}
 fuels.forEach(f=>{f.x-=wspd;if(!f.got&&Math.hypot(f.x-P.x,f.y-P.y)<f.r+16){f.got=true;if(f.fix){P.dmg=0;FX.fix()}else{fuel=Math.min(100,fuel+20);FX.xf()}boom(f.x,f.y,Y,16);hud()}});fuels=fuels.filter(f=>!f.got&&f.x>-40);
 WX+=wspd;if(RW)RW.x-=wspd;
 words.forEach(w=>{if(w.ground)w.y=gy(w.x+w.w/2)-w.h/2;w.x-=wspd;w.y+=w.dy;if(!w.ground&&(w.y<40||w.y>GY-90))w.dy*=-1});
 words=words.filter(w=>w.x+w.w>=-20||w===target);target&&(target.gone=target.x+target.w<-20);
 shots.forEach(s=>{s.x+=s.vx==null?12:s.vx;s.y+=s.vy||0});
 shots.forEach(s=>{for(const w of words)if(!w.ground&&w!==target&&!w.gone&&inside(w,s.x,s.y)){s.dead=true;hit(w);break}});shots=shots.filter(s=>s.x<W&&s.y>0&&s.y<GY&&!s.dead);
 // bomba: w świecie leci z prędkością samolotu, na ekranie świat ucieka w lewo z prędkością speed
 bombs.forEach(b=>{b.vy+=.22;b.x+=b.vx-wspd;b.y+=b.vy;b.vx*=.997});
 bombs.forEach(b=>{for(const w of words)if(w.ground&&w!==target&&!w.gone&&inside(w,b.x,b.y,4)){b.dead=true;hit(w);break}if(!b.dead&&b.y>=gy(b.x)){b.dead=true;boom(b.x,gy(b.x),LG,10);FX.boom()}});bombs.forEach(b=>{if(b.dead)whStop(b.wh)});bombs=bombs.filter(b=>!b.dead);
 smoke.forEach(m=>{m.x-=wspd*.92;m.y-=.25;m.r+=.12;m.l--});smoke=smoke.filter(m=>m.l>0);
 parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.08;p.l--});parts=parts.filter(p=>p.l>0);
 if(flash>0)flash--;if(t%10===0)hud();
 gaugeUpd();if(!over&&!falling&&fuel>0&&fuel/100*TANK<=10&&t%60===0)FX.warn();
 engineTick();
 draw()}
function plane(px,py,ang){x.save();x.translate(px,py);x.rotate(ang);x.fillStyle=G;x.strokeStyle=G;x.lineWidth=1.6;
 // kadłub
 x.beginPath();x.moveTo(-26,-3);x.lineTo(14,-5);x.quadraticCurveTo(24,-4,24,1);x.quadraticCurveTo(24,5,14,5);x.lineTo(-24,3);x.closePath();x.fill();
 // ster
 x.beginPath();x.moveTo(-24,-2);x.lineTo(-30,-13);x.lineTo(-23,-13);x.lineTo(-16,-3);x.fill();x.fillRect(-30,-1,10,2.5);
 // dwa płaty
 x.beginPath();x.roundRect(-8,-15,24,4,2);x.fill();x.beginPath();x.roundRect(-10,6,26,4,2);x.fill();
 // zastrzały
 x.beginPath();x.moveTo(-3,-11);x.lineTo(-3,6);x.moveTo(11,-11);x.lineTo(11,6);x.stroke();
 // kabina
 x.fillStyle=Y;x.beginPath();x.ellipse(-6,-5,5,3.2,0,Math.PI,0);x.fill();
 // podwozie i śmigło
 x.fillStyle=G;x.beginPath();x.moveTo(4,10);x.lineTo(2,16);x.stroke();x.beginPath();x.arc(2,17,2.5,0,6.29);x.fill();
 if(P.glide)x.fillRect(24,-3,2,8);else x.fillRect(24,-8+(t%4<2?0:3),2,13);x.restore()}
function draw(){
 x.fillStyle=flash?'#FBEDE8':'#fff';x.fillRect(0,0,W,H);
 x.strokeStyle=G;x.lineWidth=2;x.beginPath();for(let sx=0;sx<=W;sx+=6){const yy=gy(sx);sx?x.lineTo(sx,yy):x.moveTo(sx,yy)}x.stroke();
 if(RW){x.fillStyle=G;x.fillRect(RW.x,GY-2,RW.len,11);x.fillStyle=Y;x.fillRect(RW.x+RW.len/2-3,GY-2,6,11);x.fillRect(RW.x,GY-2,6,11);x.fillRect(RW.x+RW.len-6,GY-2,6,11);
  x.fillStyle='#F5F2E3';for(let k=RW.x+30;k<RW.x+RW.len-30;k+=46)if(Math.abs(k-(RW.x+RW.len/2))>20)x.fillRect(k,GY+2,22,2)}
 words.forEach(w=>{if(w.gone)return;size(w);x.textBaseline='middle';
  if(w.ground){const gb=gy(w.x+w.w/2);w.y=gb-w.h/2;if(!w.sel){x.beginPath();x.roundRect(w.x,gb-w.h,w.w,w.h+6,[6,6,0,0]);x.fillStyle=w.en?EN:'#EAE4D0';x.fill()}x.fillStyle=w.sel?'#4A8CCB':G;x.font=w.en?FEN:FPL;x.textAlign='center';x.fillText(w.txt,w.x+w.w/2,gb-w.h/2+1);x.textAlign='left';return}
  if(w.hurt)w.hurt--;const rr=w.r*(w.hurt?.94:1);if(!w.sel){x.beginPath();x.arc(w.x+w.r,w.y,rr,0,6.29);x.fillStyle=w.hurt?'#F3DDD5':(w.en?EN:'#EAE4D0');x.fill()}x.fillStyle=w.sel?'#4A8CCB':G;x.textAlign='center';x.fillText(w.txt,w.x+w.r,w.y-2);
  if(!w.sel){for(let k=0;k<3;k++){x.fillStyle=k<3-w.hp?G:'rgba(22,74,57,.18)';x.beginPath();x.arc(w.x+w.r-10+k*10,w.y+w.r*.45,3,0,6.29);x.fill()}}
  x.textAlign='left'});
 fuels.forEach(f=>{x.fillStyle=f.fix?'#4A8CCB':R;x.beginPath();x.arc(f.x,f.y,f.r,0,6.29);x.fill();
  if(f.fix){x.save();x.translate(f.x,f.y);x.rotate(-.75);x.strokeStyle='#fff';x.fillStyle='#fff';x.lineWidth=3.2;x.lineCap='round';x.beginPath();x.moveTo(0,-1);x.lineTo(0,9);x.stroke();x.beginPath();x.arc(0,-6,6,0,6.29);x.fill();x.fillStyle='#4A8CCB';x.fillRect(-2,-13,4,7);x.restore();return}x.fillStyle=G;x.textAlign='center';x.fillStyle='#fff';x.font='800 15px HnMon, Arial';x.textBaseline='middle';x.fillText('XF',f.x,f.y+1);x.textAlign='left'});
 shots.forEach(s=>{x.save();x.translate(s.x,s.y);x.rotate(Math.atan2(s.vy||0,s.vx||12));x.fillStyle=G;x.fillRect(0,-1.5,10,3);x.restore()});
 bombs.forEach(b=>{x.save();x.translate(b.x,b.y);x.rotate(Math.atan2(b.vy,b.vx));x.fillStyle=G;x.beginPath();x.ellipse(0,0,6,3.5,0,0,6.29);x.fill();x.fillRect(-9,-3,3,6);x.restore()});
 smoke.forEach(m=>{x.globalAlpha=(m.l/60)*.45;x.fillStyle=m.dark?'#6f7a72':'#a9b2aa';x.beginPath();x.arc(m.x,m.y,m.r,0,6.29);x.fill()});x.globalAlpha=1;
 parts.forEach(p=>{x.globalAlpha=p.l/32;x.fillStyle=p.c;x.fillRect(p.x,p.y,4,4)});x.globalAlpha=1;
 if(!(P.inv>0&&Math.floor(t/5)%2))plane(P.x,P.y,P.ang);
 if(!over&&fuel/100*TANK<=10&&(Math.floor(t/12)%2===0)){x.save();x.translate(P.x,P.y);x.rotate(P.ang);x.fillStyle='#E0402A';x.beginPath();x.arc(-29,-14,3.4,0,6.29);x.fill();x.globalAlpha=.25;x.beginPath();x.arc(-29,-14,8,0,6.29);x.fill();x.restore()}

 if(over){x.fillStyle='rgba(255,255,255,.94)';x.fillRect(0,0,W,H);const ft2=Math.floor(FT/60),fmt=v=>Math.floor(v/60)+':'+String(v%60).padStart(2,'0');
  const cols=[['Czas lotu',fmt(ft2)],['Pary',String(score)],['Rekord',fmt(Math.max(best,ft2))]];x.textAlign='center';
  cols.forEach((c,k)=>{const cx=W/2+(k-1)*230;x.fillStyle='#4c6a5a';x.font='600 13px HnMon, Arial';x.fillText(c[0].toUpperCase().split('').join(String.fromCharCode(8202)),cx,H/2-30);x.fillStyle=G;x.font='800 64px HnLit, Georgia, serif';x.fillText(c[1],cx,H/2+34)});
  x.strokeStyle='rgba(22,74,57,.16)';x.lineWidth=1.5;[-1,1].forEach(k=>{x.beginPath();x.moveTo(W/2+k*115,H/2-50);x.lineTo(W/2+k*115,H/2+40);x.stroke()});x.textAlign='left'}}
const MAPK={w:'ArrowUp',W:'ArrowUp',s:'ArrowDown',S:'ArrowDown',a:'ArrowLeft',A:'ArrowLeft',d:'ArrowRight',D:'ArrowRight'};
on(window,'keydown',e=>{if(e.key==='Escape'){e.preventDefault();opts.onBack&&opts.onBack();return}if(quizOpen)return;if(MAPK[e.key])keys[MAPK[e.key]]=true;if(!started&&(e.key===' '||e.key==='Enter')){started=true;e.preventDefault();return}keys[e.key]=true;if(e.code==='ControlLeft'){keys.bomb=true;e.preventDefault()}if((e.key==='Delete'||e.key==='Backspace')&&!e.repeat){e.preventDefault();drop();return}if(P&&!e.repeat){if(e.code==='ControlLeft')P.qb=true;if(e.key===' ')P.qs=true}if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();if(e.key==='Enter'&&over)reset()});
on(window,'keyup',e=>{keys[e.key]=false;if(e.code==='ControlLeft')keys.bomb=false;if(MAPK[e.key])keys[MAPK[e.key]]=false});
cv.addEventListener('pointerdown',()=>{if(!started){started=true;reset()}au();if(SND.ctx&&SND.ctx.state==='suspended')SND.ctx.resume();cv.focus();window.focus();if(!started){started=true;reset()}});
on(window,'blur',()=>{keys={}});
document.getElementById('new').onclick=()=>{started=true;reset();cv.focus()};
drawHist();reset();let last=performance.now(),acc=0;(function loop(now){acc+=Math.min(250,(now||last)-last);last=now||last;while(acc>=1000/60){step();acc-=1000/60}if(!DEAD)RAF=requestAnimationFrame(loop)})(performance.now());

return{stop(){report();DEAD=true;cancelAnimationFrame(RAF);LST.forEach(([t,e,f])=>t.removeEventListener(e,f));try{speechSynthesis.cancel()}catch(e){}try{SND.ctx&&SND.ctx.close()}catch(e){}},running(){return started&&!over},dbg(s){return eval(s)}}
}};
})();
