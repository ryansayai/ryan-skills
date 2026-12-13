// ---------- helpers ----------
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), P=(t,s,d)=>cl((t-s)/d), lerp=(a,b,k)=>a+(b-a)*k;
const eo=x=>1-Math.pow(1-x,3), eo5=x=>1-Math.pow(1-x,5);
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const back=x=>{const c1=1.5,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const pop=(t,a)=>{const u=(t-a)/.3;if(u<=0)return 0;if(u<.43)return 1.08*eo(u/.43);if(u<1)return 1.08-.08*eo((u-.43)/.57);return 1};
const fi=(t,a,d=.4)=>eo(P(t,a,d));
const $=id=>document.getElementById(id);
const cue=(arr,t)=>{for(const c of arr) if(t>=c[0]-0.02 && t<c[1]) return c[2]; return ''};
const vis=(el,o)=>{el.style.opacity=o; el.style.visibility=o<=0.001?'hidden':'visible'};
const pad=i=>String(i).padStart(5,'0');
const setImg=(el,src)=>{ if(el.getAttribute('src')!==src){ el.src=src; return el.decode().catch(()=>{});} return null; };
const H=(tag,cls,style,html)=>{const e=document.createElement(tag); if(cls)e.className=cls; if(style)e.style.cssText=style; if(html!==undefined)e.innerHTML=html; return e;};
const popIn=(el,t,a,dy=0)=>{const k=pop(t,a); el.style.transform=`translateY(${(1-cl(k))*dy}px) scale(${k||0.0001})`; vis(el,cl(k*3)); return k;};
const fadeUp=(el,t,a,dy=24,d=.4)=>{const k=fi(t,a,d); el.style.transform=`translateY(${(1-k)*dy}px)`; vis(el,k); return k;};

// ---------- schedule ----------
const BR=[[2.77,14.85,'cv'],[29.2,41.7,'cv'],[45.3,54.4,'dk'],[56.3,63.8,'dk'],[75.1,88.36,'dk'],[90.36,105.7,'cv'],[111.6,123.6,'dk'],[126.3,143.0,'cv'],[146.0,151.35,'cv'],[161.7,166.85,'cv'],[174.9,190.3,'cv']];
const GW={g_s1:[2.77,5.6],g_s2:[5.3,14.85],g_s5:[29.2,41.7],g_s6:[45.3,54.4],g_s7:[56.3,63.8],g_r1:[75.1,88.36],g_r2:[90.36,105.7],g_r3:[111.6,123.6],g_r4:[126.3,143.0],g_r5:[146.0,151.35],g_hal:[161.7,166.85],g_pr:[174.9,190.3]};
const PUNCH=[[17.48,29.2],[65.8,75.1],[157.88,161.7],[169.08,174.9],[190.3,197.5],[203.1,206.4],[211.6,216]];
const CHAP=[[72.6,75.1,1,'配色','Color'],[88.4,90.36,2,'骨架','Layout'],[106.9,111.6,3,'质感','Texture'],[124.4,126.3,4,'口气','Tone'],[143.65,146.0,5,'节奏','Rhythm']];
const segAt=t=>{for(const s of BR) if(t>=s[0]&&t<s[1]) return s; return null};

// ---------- TH annotations ----------
const svg=$('annsvg'), annbox=$('annbox');
const ANN=[];
function addAnn(t0,t1,x,y,html,arrow,align){
  const d=H('div','ann nw',`left:${x}px;top:${y}px;${align==='c'?'width:1080px;text-align:center;':''}`,html); annbox.appendChild(d);
  let p=null; if(arrow){p=document.createElementNS('http://www.w3.org/2000/svg','path'); p.setAttribute('d',arrow); p.setAttribute('fill','none'); p.setAttribute('stroke','#fff'); p.setAttribute('stroke-width','2.6'); p.setAttribute('stroke-linecap','round'); svg.appendChild(p);}
  ANN.push({t0,t1,d,p});
}
const L=(zh,en,fs=48)=>`<div class="kw" style="font-size:${fs}px">${zh}</div><div class="ken" style="font-size:23px;margin-left:4px">(${en})</div>`;
const LC=(zh,en,fs=56)=>`<div class="kw" style="font-size:${fs}px;transform-origin:50% 50%">${zh}</div><div class="ken" style="font-size:23px">(${en})</div>`;
addAnn(19.8,23.1,100,430,L('太标准','Too standard',52));
addAnn(21.97,23.1,540,430,L('太讨好','Too pleasing',52));
const D5=[['配色','Color'],['骨架','Layout'],['质感','Texture'],['口气','Tone'],['节奏','Rhythm']];
D5.forEach((d,k)=>addAnn(68.3+k*0.22,72.35,100+k*179,470,`<div class="nw"><span class="badge">${k+1}</span><span class="kw" style="font-size:40px">${d[0]}</span></div><div class="ken" style="font-size:18px;margin-left:60px">(${d[1]})</div>`));
addAnn(157.95,161.7,100,430,L('最致命','The deadliest',60));
addAnn(166.97,172.4,100,430,L('默认值 → 像 AI','Looks like AI',46));
addAnn(169.08,172.4,540,430,L('编造 → 废品','Turns into junk',46));
addAnn(194.7,200.7,100,430,L('我的去 AI 味 skill','iterated n times',52));

// ---------- S1/S2 ----------
// ---------- S5 ----------
// ---------- S6 thumbs/words ----------
const thumbs=[]; {const g=$('thumbs');
  for(let r=0;r<9;r++) for(let c=0;c<19;c++){const x=130+c*42,y=385+r*34; const b=38+((r*7+c*13)%9)*6;
    const e=H('div','abs',`left:${x}px;top:${y}px;width:34px;height:26px;border-radius:3px;background:rgb(${b},${b},${b+4})`); g.appendChild(e);
    thumbs.push({e,x,y,d:Math.hypot(x+17-540,y+13-538)});}}
const POOL='的一是在不了有和人这中大为上个国我以要他时来用们生到作地于出就分对成会可主发年动同工也能下过子说产种面而方后多定行学法所民得经十三之进着等部度家电力里如水化高自二理起小物现实加量都两体制机当使点从业本去把性好应开它合还因由其些然前外天四日那社义事平形相全表间样与关各重新线内数正心反你明看原又么利比或但质气第向道命此变条只没结解问意建月公无系很情者最立代想已通并提直题程展五果料象员革位入常文总次品式活设及管特件长求老头基资边流路级少图山统接知较将组见计别她手角期根论运农指几九区强放决西被干做必战先回则任取据处府世车';
const words=[]; {const g=$('words'); let s=7;
  for(let r=0;r<6;r++){let txt=''; for(let k=0;k<44;k++){s=(s*1103515245+12345)%2147483648; txt+=POOL[s%POOL.length];}
    const e=H('div','abs nw',`left:130px;top:${835+r*34}px;width:820px;overflow:hidden;font-size:18px;line-height:26px;color:rgba(255,255,255,.34);letter-spacing:.5px`,txt); g.appendChild(e); words.push(e);}}
// bell path
{let d='M140,1000'; for(let x=140;x<=940;x+=8){const y=1000-440*Math.exp(-((x-540)**2)/(2*130*130)); d+=` L${x},${y.toFixed(1)}`;} d+=' L940,1000 Z'; $('bellp').setAttribute('d',d);}
const bellLen=()=>$('bellp').getTotalLength();

// ---------- S7 form rows ----------
const FV=['紫蓝渐变 + 满屏发光','居中标题 + 三张等宽卡','圆角 + 阴影 + 立体','不是……而是……','一、二、三 + 金句'];
const frows=[]; D5.forEach((d,k)=>{const y=90+k*104; const row=H('div','abs',`left:0;top:${y}px;width:860px;height:90px`);
  row.innerHTML=`<div class="abs nw" style="left:40px;top:14px;color:#fff"><span class="kw" style="font-size:40px">${d[0]}</span></div>
   <div class="abs" style="left:220px;top:66px;width:580px;height:0;border-top:2px dashed rgba(255,255,255,.35)"></div>
   <div class="abs nw fv" style="left:228px;top:18px;font-size:32px;color:rgba(255,255,255,.62)"></div>
   <div class="abs caret" style="left:228px;top:22px;background:#fff;display:none"></div>
   <div class="abs nw dft" style="left:676px;top:20px;padding:2px 10px;border:1.5px solid rgba(255,255,255,.45);border-radius:4px;font-family:'Inter';font-weight:700;font-size:16px;letter-spacing:.18em;color:rgba(255,255,255,.6)">DEFAULT</div>`;
  $('frows').appendChild(row); frows.push(row);});

// ---------- R1 chips ----------
['高效','省时','专业'].forEach(s=>{$('pg_chips').appendChild(H('div','pgc nw',`width:140px;height:62px;border-radius:18px;font-size:24px;font-weight:700;color:#fff;text-align:center;line-height:60px;border:1.5px solid rgba(255,255,255,.5)`,s));});
const pgc=[...document.querySelectorAll('.pgc')];

// ---------- R2 cards ----------
const wcards=[], wicons=[]; [30,220,410].forEach((x,k)=>{const c=H('div','abs',`left:${x}px;top:230px;width:160px;height:300px;background:#F0F0F0;border:1.5px solid #DADADA;border-radius:10px`);
  [[24,26],[92,26],[24,94],[92,94]].forEach(([a,b])=>{const i=H('div','abs',`left:${a}px;top:${b}px;width:44px;height:44px;border-radius:10px;background:#C9C9C9`); c.appendChild(i); wicons.push(i);});
  c.appendChild(H('div','abs',`left:24px;top:190px;width:112px;height:12px;background:#D2D2D2;border-radius:2px`));
  c.appendChild(H('div','abs',`left:24px;top:214px;width:80px;height:12px;background:#D2D2D2;border-radius:2px`));
  $('w_cards').appendChild(c); wcards.push(c);});

// ---------- R3 list ----------
const TL=[['圆角','Radius'],['阴影','Shadow'],['立体','Bevel'],['渐变','Gradient'],['发光','Glow'],['动效','Motion']];
const titems=TL.map((d,k)=>{const r=H('div','abs nw',`left:0;top:${k*40}px;height:40px;display:flex;align-items:center;gap:14px;color:#fff`,
  `<div class="cb" style="width:24px;height:24px;border:2px solid rgba(255,255,255,.7);border-radius:3px;position:relative"><div class="ck" style="position:absolute;left:4px;top:4px;width:12px;height:12px;background:#fff"></div></div><span class="kw" style="font-size:28px">${d[0]}</span><span class="ken" style="font-size:16px">(${d[1]})</span><div class="st" style="position:absolute;left:0;top:19px;height:3px;background:#fff"></div>`); $('tlist').appendChild(r); return r;});

// ---------- R5 lines ----------
const l5=[]; [600,520,560].forEach((w,k)=>{const r=H('div','nw',`display:flex;align-items:center;gap:18px;margin-bottom:26px`,`<span style="font-family:'Inter Display','Inter';font-weight:900;font-size:40px;color:#111;width:44px">${k+1}.</span><div style="width:${w}px"><div style="height:18px;background:#D5D5D5;border-radius:2px;margin-bottom:12px"></div><div style="height:18px;width:60%;background:#E3E3E3;border-radius:2px"></div></div>`); $('l5').appendChild(r); l5.push(r);});

// ---------- PROMPT items ----------
const PI=[['1','配色：全屏只留一个强调色，其余黑白灰，不要发光。'],['2','骨架：标题左对齐，四边留安全距离，一屏一件事。'],['3','质感：修饰效果全部清掉，最多留一种，动效尽量少。'],['4','口气：不用「不是…而是」「值得注意的是」「本质上」，改用聊天的短句。'],['5','节奏：一件事讲清楚就停，不凑点数，不硬升华金句。'],['末','<span id="lastl" class="hlt">做完之后向我汇报：你哪几个地方用了默认的做法。</span>']];
const pitems=PI.map(([n,s])=>{const r=H('div','',`display:flex;gap:16px;margin-bottom:18px;align-items:flex-start`,`<div style="flex:none;width:38px;height:38px;border-radius:6px;background:#111;color:#fff;font-family:'Inter Display','Noto Sans CJK SC';font-weight:900;font-size:21px;display:flex;align-items:center;justify-content:center;margin-top:5px">${n}</div><div style="font-size:31px;line-height:1.6;color:#222;font-weight:${n==='末'?700:500}">${s}</div>`); $('plist').appendChild(r); return r;});

// ======================= RENDER =======================
async function renderAt(t,i){
  const f=pad(i+1); const waits=[];
  const seg=segAt(t);
  const prev=BR.find(s=>t>=s[0]&&t<s[0]+(s[2]==='cv'?0.23:0.3));
  const thOn = !seg || !!prev;
  const cvOn = seg && seg[2]==='cv', dkOn = seg && seg[2]==='dk';
  vis($('L_th'),thOn?1:0); vis($('L_cv'),cvOn?1:0); vis($('L_dk'),dkOn?1:0);
  for(const g in GW){const [a,b]=GW[g]; $(g).style.display=(t>=a&&t<b)?'block':'none';}

  // ---------------- TH ----------------
  if(thOn){
    waits.push(setImg($('thimg'),`fr2/${f}.jpg`)); bgAnim('bgTH',t);
    let tx=0,bl=0,br=1,op=1;
    if(prev && prev[2]==='cv'){const u=eio(P(t,prev[0],.22)); tx=-380*u; bl=14*u; op=1-.6*u;}
    if(prev && prev[2]==='dk'){const u=eo(P(t,prev[0],.2)); bl=6*u; br=1-.78*u;}
    const Lth=$('L_th'); Lth.style.transform=`translateX(${tx}px)`; Lth.style.filter=(bl>0||br<1)?`blur(${bl}px) brightness(${br})`:'none'; Lth.style.opacity=op;
    const pu=1+zoomAmp(t);
    $('win').style.transform=`scale(${pu})`;
        for(const A of ANN){const on=t>=A.t0&&t<A.t1; const o=on?fi(t,A.t0)*(1-eo(P(t,A.t1-0.3,.3))):0; vis(A.d,o); A.d.style.transform=`translateY(${(1-eo(P(t,A.t0,.4)))*14}px)`;
      if(A.p){const len=A.p.getTotalLength(); const u=eio(P(t,A.t0+0.12,.45)); A.p.style.strokeDasharray=len; A.p.style.strokeDashoffset=len*(1-u); A.p.style.opacity=on?o:0; A.p.setAttribute('marker-end',u>.92?'url(#ah)':'');}}
    const ch=CHAP.find(c=>t>=c[0]&&t<c[1]);
    if(ch){ $('chapb').textContent=ch[2]; $('chapt').textContent=ch[3]; $('chape').textContent='('+ch[4]+')'; $('chapn').textContent=`0${ch[2]} / 05`; fadeUp($('chap'),t,ch[0],14,.35);} else vis($('chap'),0);
    // comment box
    if(t>=200.8&&t<206.4){ const o=fi(t,200.8,.35)*(1-eo(P(t,206.1,.3))); vis($('cbox'),o); $('cbox').style.transform=`translateY(${(1-fi(t,200.8,.35))*20}px)`;
      const s='我上次一眼看出来，是因为……'; const n=Math.floor(cl((t-201.1)*14,0,s.length)); $('ctxt').innerHTML=s.slice(0,n)+`<span class="caret" style="opacity:${Math.floor(t*2.4)%2?1:0}"></span>`;}
    else vis($('cbox'),0);
  }

  // ---------------- CANVAS ----------------
  if(cvOn){
    let tx=0,bl=0,op=1;
    if(t<seg[0]+0.23){const u=eio(P(t,seg[0],.22)); tx=380*(1-u); bl=14*(1-u); op=.4+.6*u;}
    const Lc=$('L_cv'); Lc.style.transform=`translateX(${tx}px)`; Lc.style.filter=bl>0?`blur(${bl}px)`:'none'; Lc.style.opacity=op;
    // S1
    if(t<5.6){ const go=1-eo(P(t,5.3,.25));
      [['m_ppt',2.85],['m_post',3.0],['m_copy',3.15]].forEach(([id,a])=>{const k=P(t,a,.38); const e=$(id); e.style.transform=`scale(${lerp(.9,1,back(k))})`; vis(e,eo(k)*go);});
      const k3=popIn($('t3s'),t,2.95); vis($('t3s'),cl(k3*3)*go);
      [['y1',3.95],['y2',4.1],['y3',4.25]].forEach(([id,a])=>{const k=pop(t,a); $(id).style.transform=`rotate(-5deg) scale(${k||.0001})`; vis($(id),cl(k*3)*go);});
    }
    // S2
    if(t>=5.3&&t<14.85){
      const kl=fi(t,5.45,.45), kr=fi(t,5.7,.45);
      vis($('cL'),kl); vis($('cR'),kr); vis($('lt'),fi(t,5.6)); vis($('rt'),fi(t,5.85));
      const sL=1+.02*eio(P(t,8.4,.4))*(1-eio(P(t,10.68,.4))), sR=1+.02*eio(P(t,10.68,.4));
      $('cL').style.transform=`translateX(${(1-kl)*-40}px) scale(${sL})`; $('cR').style.transform=`translateX(${(1-kr)*40}px) scale(${sR})`;
      $('dR').style.opacity=.6*eio(P(t,8.4,.4))*(1-eio(P(t,10.68,.4))); $('dL').style.opacity=.6*eio(P(t,10.68,.4));
      [['r1',12.85],['r2',13.05],['r3',13.25]].forEach(([id,a])=>popIn($(id),t,a));
    }
    // S5
    if(t>=29.2&&t<41.7){
      waits.push(setImg($('vHi'),`ev/hud/${pad(Math.min(381,Math.floor((t-29.2)*30)+1))}.jpg`));
      vis($('s5src'),fi(t,29.4));
      const u=eio(P(t,35.3,.55)); const sat=lerp(1-.7*eio(P(t,33.3,2.0)),1,u);
      $('vH').style.transform=`translate(${-230*u}px,${90*u}px) scale(${1-.3333*u})`;
      const late=eio(P(t,39.8,1.2)); const lf=`saturate(${lerp(1,.25,late)}) brightness(${lerp(1,.78,late)})`;
      $('vH').style.filter = t<39.8 ? `saturate(${sat})` : lf;
      if(t>=36.6){ waits.push(setImg($('vFi'),`ev/felix/${pad(Math.min(162,Math.max(1,Math.floor((t-36.75)*30)+1)))}.jpg`), setImg($('vAi'),`ev/adu/${pad(Math.min(162,Math.max(1,Math.floor((t-36.9)*30)+1)))}.jpg`)); }
      popIn($('vF'),t,36.75,20); popIn($('vA'),t,36.9,20); $('vF').style.filter=lf; $('vA').style.filter=lf;
      ['capH','capF','capA'].forEach(id=>vis($(id),fi(t,37.1)));
    }
    // R2
    if(t>=90.36&&t<105.7){
      popIn($('p_r2'),t,90.45);
      const ka=fi(t,90.5,.4); vis($('ab'),ka); $('ab').style.transform=`scale(${lerp(.97,1,ka)})`;
      popIn($('w_t'),t,91.55); popIn($('w_s'),t,91.7);
      vis($('w_cl'),fi(t,91.6,.3)*(1-eo(P(t,93.5,.3))));
      wcards.forEach((c,k)=>popIn(c,t,93.85+k*.15,16));
      wicons.forEach((c,k)=>{const k2=pop(t,95.7+k*.05); c.style.transform=`scale(${k2||.0001})`; vis(c,cl(k2*3));});
      vis($('wf_old'),lerp(1,.22,eio(P(t,97.9,.35)))*(1-eio(P(t,102.3,.4))));
      const kt=eio(P(t,99.4,.5)); vis($('w_t1'),kt); vis($('w_t2'),eio(P(t,99.55,.5)));
      $('w_t1').style.transform=`translateX(${(1-kt)*100}px)`; $('w_t2').style.transform=`translateX(${(1-eio(P(t,99.55,.5)))*150}px)`;
      vis($('w_ll'),fi(t,99.45,.3)*(1-eo(P(t,101.2,.4))));
      const ks=fi(t,100.9,.4); vis($('w_sz'),ks); $('w_sz').style.transform=`scale(${lerp(1.05,1,ks)})`;
      const kb=pop(t,102.4); $('w_big').style.transform=`scale(${(kb||.0001)*(1+.12*eio(P(t,104.55,.5)))})`; vis($('w_big'),cl(kb*3));
      vis($('w_cap'),fi(t,102.65));
    }
    // R4
    if(t>=126.3&&t<143.0){
      popIn($('p_r4'),t,126.4);
      const kd=fadeUp($('doc4'),t,126.45,24); vis($('doc4'),kd*lerp(1,.45,eio(P(t,140.95,.5))));
      const HL=[['h_bu',130.5,134.3],['h_er',130.9,134.5],['h_zd',132.1,134.7],['h_bz',133.3,134.9]];
      for(const [id,a,s] of HL){const e=$(id); const h=100*eio(P(t,a,.35)), st=100*eio(P(t,s,.3));
        e.style.backgroundImage='linear-gradient(#111,#111),linear-gradient(rgba(255,206,48,.75),rgba(255,206,48,.75))';
        e.style.backgroundSize=`${st}% 3px, ${h}% 62%`; e.style.backgroundPosition='0 56%, 0 70%'; e.style.opacity=lerp(1,.3,eio(P(t,135.8,.4)));}
      vis($('sayL'),fi(t,137.0));
      [['bb1',137.15],['bb2',138.1],['bb3',139.0]].forEach(([id,a])=>fadeUp($(id),t,a,16,.35));
    }
    // R5
    if(t>=146.0&&t<151.35){
      popIn($('p_r5'),t,146.1); fadeUp($('doc5'),t,146.12,24);
      l5.forEach((r,k)=>fadeUp(r,t,147.45+k*.5,12,.3));
      const kg=P(t,149.3,.4); $('gold').style.transform=`scale(${lerp(.9,1,back(kg))})`; $('gold').style.transformOrigin='0 50%'; vis($('gold'),eo(kg));
    }
    // HAL
    if(t>=161.7&&t<166.85){
      popIn($('p_hal'),t,161.8); fadeUp($('hcard'),t,161.78,24);
      $('hh1').style.backgroundSize=`${100*eio(P(t,164.25,.45))}% 62%`; $('hh2').style.backgroundSize=`${100*eio(P(t,164.75,.3))}% 62%`;
      const ks=P(t,165.95,.25); const s=lerp(1.8,1,eo(ks)); $('stamp').style.transform=`rotate(-6deg) scale(${s})`; vis($('stamp'),cl(ks*2));
    }
    // PROMPT
    if(t>=174.9&&t<190.3){
      pitems.forEach((r,k)=>{const o=fi(t,175.1+k*.12,.35); vis(r,o*(k<5?lerp(1,.3,eio(P(t,184.3,.5))):1)); r.style.transform=`translateY(${(1-o)*14}px)`;});
      vis($('pcard'),fi(t,174.95,.35));
      popIn($('ch1'),t,179.3); popIn($('ch2'),t,179.45); vis($('llms'),fi(t,180.4));
      $('lastl').style.backgroundSize=`${100*eio(P(t,186.5,3.4))}% 62%`;
    }
  }

  // ---------------- DARK ----------------
  if(dkOn){
    waits.push(setImg($('dkbg'),`bgd/${f}.jpg`));
    $('L_dk').style.opacity=eo(P(t,seg[0]+0.08,.25));
    const cam=(id,s,fy=680)=>{$(id).style.transform=`translate(${540-s*540}px,${fy-s*fy}px) scale(${s})`;};
    // S6
    if(t>=45.3&&t<54.4){
      popIn($('p_s6'),t,45.45); cam('w_s6',1+.035*P(t,45.3,9));
      const u=eio(P(t,49.55,.9)), gone=1-eo(P(t,51.75,.4));
      for(const th of thumbs){const a=45.45+th.d/600*0.9; const k=fi(t,a,.25);
        const tx=(540-(th.x+17))*(1-.18)*u, ty=(690-(th.y+13))*(1-.18)*u;
        th.e.style.transform=`translate(${tx}px,${ty}px) scale(${lerp(1,.45,u)})`; vis(th.e,k*lerp(1,.6,u)*gone);}
      words.forEach((w,k)=>{const a=46.8+k*.12; const r=eio(P(t,a,.55)); w.style.clipPath=`inset(0 ${100-100*r}% 0 0)`;
        w.style.transform=`translate(${(540-540)*u}px,${(690-(835+k*34))*.82*u}px) scale(${lerp(1,.3,u)})`; w.style.transformOrigin='50% 50%'; vis(w,(r>0?1:0)*(1-u));});
      vis($('lab_img'),fi(t,45.6)*(1-u)); vis($('lab_wd'),fi(t,46.9)*(1-u));
      const kn=fi(t,47.95,.4); vis($('nocon'),kn*(1-u)); $('nocon').style.transform=`scale(${lerp(1.03,1,kn)})`; vis($('lab_nc'),fi(t,48.1)*(1-u));
      const ksf=eio(P(t,49.7,.7)); vis($('safe'),ksf*gone); $('safe').style.transform=`scale(${lerp(1.7,1,ksf)})`; vis($('safel'),fi(t,50.2)*gone);
      const bp=$('bellp'); const len=bellLen(); const kb=eio(P(t,51.8,.9)); bp.style.strokeDasharray=len; bp.style.strokeDashoffset=len*(1-kb); bp.style.fillOpacity=eo(P(t,52.3,.5)); vis($('bell'),t>=51.8?1:0);
      vis($('bellc'),fi(t,52.4)); const kd=pop(t,52.55); $('belld').setAttribute('r',10*(kd||0)); vis($('bellx'),fi(t,51.8));
      fadeUp($('sixty'),t,52.7,20,.45);
    }
    // S7
    if(t>=56.3&&t<63.8){
      popIn($('p_s7'),t,56.4); cam('w_s7',1+.03*P(t,56.3,7.5));
      vis($('form'),fi(t,56.4,.35));
      frows.forEach((r,k)=>{fadeUp(r,t,56.5+k*.12,14,.35);
        const fv=r.querySelector('.fv'), car=r.querySelector('.caret'), dft=r.querySelector('.dft');
        const a=61.7+k*.38; const n=Math.floor(cl((t-a)*30,0,FV[k].length)); fv.textContent=FV[k].slice(0,n);
        car.style.display=(k===0&&t>=58.45&&t<61.7&&Math.floor(t*2.4)%2===0)?'block':'none';
        const kd=pop(t,a+FV[k].length/30+0.05); dft.style.transform=`scale(${kd||.0001})`; vis(dft,cl(kd*3));});
      popIn($('robo'),t,59.6,20);
    }
    // R1
    if(t>=75.1&&t<88.36){
      popIn($('p_r1'),t,75.2); vis($('light'),fi(t,75.3));
      cam('w_r1',1+.04*eio(P(t,86.4,1.6)),680);
      vis($('post'),fi(t,75.3,.4));
      const off=eio(P(t,84.9,.6));
      const orb=fi(t,76.0,.5)*(1-off), grid=fi(t,77.0,.5)*(1-off), grad=fi(t,78.25,.6)*(1-eio(P(t,83.4,.8)));
      const glow=fi(t,79.15,.5)*(1-off)*(t<84.9?(.85+.15*Math.sin(t*6)):1), gray=eio(P(t,81.95,.8));
      vis($('pg_orb1'),orb); vis($('pg_orb2'),orb); vis($('pg_grid'),grid*.55); vis($('pg_grad'),grad); vis($('pg_flat'),eio(P(t,83.4,.8)));
      ['pg_orb1','pg_orb2','pg_grid'].forEach(id=>$(id).style.filter=`grayscale(${gray})`);
      $('pg_title').style.textShadow=glow>0.01?`0 0 ${24*glow}px rgba(200,168,255,${glow}),0 0 ${52*glow}px rgba(124,77,255,${.9*glow})`:'none';
      const acc=eio(P(t,82.0,.5)); $('pg_acc').style.color=`rgb(${lerp(255,255,acc)},${lerp(255,206,acc)},${lerp(255,48,acc)})`;
      pgc.forEach(c=>{c.style.boxShadow=`0 0 ${20*glow}px rgba(0,230,255,${.7*glow})`; c.style.background=`rgba(255,255,255,${.14*(1-gray)})`; c.style.filter=`grayscale(${gray})`;});
      const ba=1-eio(P(t,83.4,.8)); const btn=$('pg_btn');
      btn.style.background=`linear-gradient(90deg,rgba(255,79,216,${ba}),rgba(124,77,255,${ba}))`; btn.style.border=`1.5px solid rgba(255,255,255,${1-ba})`;
      btn.style.boxShadow=`0 0 ${24*glow}px rgba(255,80,220,${.8*glow})`; btn.style.filter=`grayscale(${gray})`;
      const kn=eio(P(t,84.9,.25)); $('knob').style.left=(40-34*kn)+'px'; $('knob').style.background=kn>.5?'rgba(255,255,255,.55)':'#fff';
    }
    // R3
    if(t>=111.6&&t<123.6){
      popIn($('p_r3'),t,111.7); cam('w_r3',1+.03*P(t,111.6,12),640);
      const on=(a)=>eio(P(t,a,.3)), offs=k=>eio(P(t,118.85+k*.18,.25));
      const r=on(111.8)*(1-offs(0)), bev=on(112.65)*(1-offs(2)), gr=on(113.3)*(1-offs(3)), gl=on(113.7)*(1-offs(4));
      let sh=on(112.25)*(1-offs(1)); const keep=eio(P(t,120.4,.4));
      const mo=on(114.1)*(1-eio(P(t,121.75,1.0)));
      const puff=.05*fi(t,114.45,.4)*(1-offs(0));
      const b=$('tbtn'); vis(b,fi(t,111.7,.3));
      b.style.borderRadius=(56*r)+'px';
      b.style.background=`linear-gradient(135deg,rgba(124,77,255,${.95*gr}),rgba(255,79,216,${.95*gr})),linear-gradient(180deg,rgba(255,255,255,${.22*bev}),rgba(0,0,0,${.3*bev})),#2a2a2a`;
      b.style.boxShadow=[`0 ${34*sh}px ${80*sh}px rgba(0,0,0,${.75*sh})`,`0 ${18*keep}px ${40*keep}px rgba(0,0,0,${.45*keep})`,`0 0 ${60*gl}px rgba(160,90,255,${.9*gl})`,`inset 0 4px 0 rgba(255,255,255,${.4*bev})`,`inset 0 -10px 18px rgba(0,0,0,${.45*bev})`].join(',');
      b.style.textShadow=`0 3px 0 rgba(0,0,0,${.5*bev}),0 0 ${22*gl}px rgba(255,255,255,${gl})`;
      b.style.transform=`translateY(${-8*mo*Math.sin(t*7)}px) scale(${1+puff+.025*mo*Math.sin(t*5)})`;
      [['sp1',113.5],['sp2',113.6],['newb',113.9]].forEach(([id,a])=>{const k=pop(t,a); $(id).style.transform=`scale(${(k||.0001)*(1+.06*Math.sin(t*6)*mo)})`; vis($(id),cl(k*3)*(1-offs(4)));});
      const ons=[111.8,112.25,112.65,113.3,113.7,114.1];
      titems.forEach((it,k)=>{fadeUp(it,t,ons[k]-.05,10,.3); const ck=it.querySelector('.ck'); ck.style.opacity=on(ons[k]);
        const st=it.querySelector('.st'); let s=k<5?offs(k):eio(P(t,121.8,.25)); if(k===1) s*=(1-keep); st.style.width=(s*(it.scrollWidth||180))+'px';
        ck.style.background=(k===1&&keep>.5)?'#FFCE30':'#fff'; it.style.opacity=(t>=ons[k]-.05?1:0)*lerp(1,.45,s);});
    }
  }

  // ---------------- 阿杜风 subtitles / HUD / footer ----------------
  subs(t);
  const light = cvOn && !(prev && t<prev[0]+0.11);
  hud(t, light);
  $('foot').style.color = light ? 'rgba(17,17,17,.55)' : 'rgba(255,255,255,.55)';
  await Promise.all(waits.filter(Boolean));
}

// ---------- TH background animation (阿杜风 dark: dots + sweep + drifting spots) ----------
function bgAnim(id,t){
  const b=$(id); const sp=b.querySelectorAll('.spot');
  const P3=[[-200,180,.055,'255,255,255',0],[480,820,.045,'150,170,210',2.1],[-120,1300,.05,'255,236,190',4.2]];
  sp.forEach((e,k)=>{const [x,y,a,c,ph]=P3[k]; e.style.left=(x+90*Math.sin(t*.13+ph))+'px'; e.style.top=(y+70*Math.cos(t*.11+ph))+'px';
    e.style.background=`radial-gradient(circle,rgba(${c},${a}) 0%,rgba(${c},${a*.5}) 35%,transparent 68%)`;});
  const sw=b.querySelector('.sweep'); const x=((t*95)%2600)-900;
  sw.style.transform=`translateX(${x}px) rotate(18deg)`;
  sw.style.background='linear-gradient(90deg,transparent,rgba(255,255,255,.035) 40%,rgba(255,255,255,.06) 50%,rgba(255,255,255,.035) 60%,transparent)';
}
// ---------- punch zoom: quick push on emphasis, slow drift back ----------
const ZE=[0.0,17.48,19.8,21.97,26.25,42.68,54.53,65.8,68.25,72.53,88.4,106.88,109.33,124.4,143.65,151.48,153.88,157.88,160.25,166.97,169.08,172.45,190.4,193.2,197.48,200.8,204.6,206.48,209.9,211.6];
const ZA=.06, ZR=.4, ZD=3.4;
function zoomAmp(t){let last=null;
  const val=(L,x)=>{const dt=x-L.t; if(dt<ZR) return lerp(L.v0,ZA,eo(dt/ZR)); return ZA*(1-eio(cl((dt-ZR)/ZD)));};
  for(const e of ZE){ if(e>t) break; const v0=last?val(last,e):0; last={t:e,v0}; }
  return last?val(last,t):0;}
// ---------- HUD: chapter + timecode + segmented progress ----------
const CHS=[[0,'00','AI 味是什么'],[72.53,'01','配色'],[88.36,'02','骨架'],[105.7,'03','质感'],[123.6,'04','口气'],[143.0,'05','节奏'],[157.88,'06','一本正经'],[174.9,'07','提示词']];
const TOT=214.9; const HSEG=[];
{const bar=$('hbar'); const W=880, gap=5; const avail=W-gap*(CHS.length-1); let x=0;
 CHS.forEach((c,k)=>{const t1=k<CHS.length-1?CHS[k+1][0]:TOT; const w=avail*(t1-c[0])/TOT; const e=H('div','hseg',`left:${x}px;width:${w}px`,'<i></i>'); bar.appendChild(e); HSEG.push([e,c[0],t1]); x+=w+gap;});}
const mmss=x=>`${String(Math.floor(x/60)).padStart(2,'0')}:${String(Math.floor(x%60)).padStart(2,'0')}`;
function hud(t,light){
  const fg=light?'17,17,17':'255,255,255';
  let ci=0; CHS.forEach((c,k)=>{if(t>=c[0]) ci=k;});
  $('hch').innerHTML=`<span class="sl">//</span>${CHS[ci][1]}  ${CHS[ci][2]}`; $('hch').style.color=`rgb(${fg})`;
  $('htc').textContent=`${mmss(t)} / ${mmss(TOT)}`; $('htc').style.color=`rgba(${fg},.6)`;
  HSEG.forEach(([e,a,b],k)=>{const fill=e.firstChild;
    e.style.background=`rgba(${fg},${k<ci?.85:.18})`;
    if(k===ci){fill.style.width=(100*cl((t-a)/(b-a)))+'%'; fill.style.background='#FFD23F';} else fill.style.width='0';});
}
// ---------- 阿杜风 subtitles: karaoke 2-char yellow window ----------
let _sc=null, _se=null;
function subs(t){
  const c=CN.find(x=>t>=x[0]-0.02&&t<x[1]);
  const el=$('sCN');
  if(c!==_sc){_sc=c; el.innerHTML=c?[...c[2]].map(ch=>`<span>${ch===' '?'&nbsp;':ch}</span>`).join(''):''; el.style.fontSize='52px';
    if(c){const w=el.scrollWidth; const inner=[...el.children].reduce((a,s)=>a+s.getBoundingClientRect().width,0); if(inner>700) el.style.fontSize=(52*700/inner)+'px';}}
  if(c){const n=c[2].length; const u=cl((t-c[0])/Math.max(.3,(c[1]-c[0])*0.92)); const idx=Math.floor(u*n);
    [...el.children].forEach((s,k)=>{s.style.color=(k>=idx-1&&k<=idx)?'#FFD23F':'#fff';});}
  const e=EN.find(x=>t>=x[0]-0.02&&t<x[1]); const ee=$('sEN');
  if(e!==_se){_se=e; ee.textContent=e?e[2]:''; ee.style.fontSize='25px'; if(e){const sp=document.createElement('span'); sp.textContent=e[2]; ee.textContent=''; ee.appendChild(sp); const w=sp.getBoundingClientRect().width; if(w>720) ee.style.fontSize=(25*720/w)+'px';}}
}
