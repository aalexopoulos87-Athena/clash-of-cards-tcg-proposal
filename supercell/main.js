(function(){
'use strict';
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var targets=[].slice.call(document.querySelectorAll('.rv,.tcard.flip,.tape,.road,.hfan'));

function count(n){
  if(n._done)return;n._done=1;if(reduce)return;
  var to=parseFloat(n.getAttribute('data-count')),dec=+n.getAttribute('data-dec')||0,pre=n.getAttribute('data-pre')||'',suf=n.getAttribute('data-suf')||'';
  var t0=null,dur=1400,final=n.textContent;
  function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);n.textContent=pre+(to*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(step);else n.textContent=final;}
  requestAnimationFrame(step);
}
function flipFaces(card){
  var inner=card.querySelector('.flip-in'),front=card.querySelector('.front'),back=card.querySelector('.back');
  if(!inner||!front||!back)return;
  var start=performance.now();
  function finish(){front.style.visibility='';back.style.visibility='';}
  function tick(){
    var tr=window.getComputedStyle(inner).transform;
    var facing=tr==='none'||!tr?1:parseFloat(tr.substring(tr.indexOf('(')+1));
    front.style.visibility=facing>=0?'visible':'hidden';
    back.style.visibility=facing>=0?'hidden':'visible';
    var elapsed=performance.now()-start;
    if(elapsed<2500&&(tr!=='none'||elapsed<100))requestAnimationFrame(tick);
    else finish();
  }
  front.style.visibility='hidden';back.style.visibility='visible';
  requestAnimationFrame(tick);
}
function show(e){
  var flip=!reduce&&e.matches('.tcard.flip')&&!e.classList.contains('in');
  e.classList.add('in');
  if(flip)flipFaces(e);
  [].forEach.call(e.querySelectorAll('[data-count]'),count);
}

if(reduce||!('IntersectionObserver' in window)){targets.forEach(function(e){e.classList.add('in');});}
else{
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){show(en.target);io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.08});
  targets.forEach(function(e){io.observe(e);});
  var io2=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){count(en.target);io2.unobserve(en.target);}});},{threshold:.4});
  document.querySelectorAll('[data-count]').forEach(function(n){io2.observe(n);});
}

var sky=document.querySelector('.sky');
if(sky){
  for(var i=0;i<6;i++){
    var c=document.createElement('div');
    c.className='cloud';
    c.style.top=(8+i*13)+'%';
    c.style.width=(120+((i*53)%90))+'px';
    c.style.animationDuration=(42+i*9)+'s';
    c.style.animationDelay=(-i*11)+'s';
    c.style.opacity=(.45+(i%3)*.18);
    sky.appendChild(c);
  }
}

var CARDS={
  "king":{
    "name":"Barbarian King",
    "role":"Clash Champion · Arena Leader",
    "rarity":"Legendary · CLH 001",
    "cost":"4 Elixir",
    "hp":"10 HP",
    "dmg":"4 DMG",
    "isChampion":true,
    "trigTitle":"On Reveal: Royal Rally",
    "trigText":"When revealed in a lane, your other melee troops here gain +1 DMG this turn.",
    "ultTitle":"Champion Ability (2 Elixir · Once Per Match): Iron Fist",
    "ultText":"Summon 2 Barbarians into this lane, heal 3 HP, and gain +2 DMG this turn."
  },
  "queen":{
    "name":"Archer Queen",
    "role":"Clash Champion · Arena Marksman",
    "rarity":"Legendary · CLH 002",
    "cost":"4 Elixir",
    "hp":"7 HP",
    "dmg":"4 DMG",
    "isChampion":true,
    "trigTitle":"Ongoing: X-Bow Volley",
    "trigText":"May target enemy troops or Towers in an adjacent Arena lane without leaving her lane.",
    "ultTitle":"Champion Ability (2 Elixir · Once Per Match): Royal Cloak",
    "ultText":"Untargetable by enemy Spells and Towers this turn; deal 4 damage to any Princess or King Tower."
  },
  "hog":{
    "name":"Hog Rider",
    "role":"Arena Troop · Bridge Runner",
    "rarity":"Epic · CLH 003",
    "cost":"3 Elixir",
    "hp":"6 HP",
    "dmg":"3 DMG",
    "isChampion":false,
    "trigTitle":"On Reveal: Bridge Leap",
    "trigText":"Bypasses defending ground troops on reveal to strike this lane's Princess or King Tower directly.",
    "ultTitle":"Fast Cycle: Arena Pressure",
    "ultText":"If you hold the Priority token on reveal, deal +1 bonus Tower damage."
  },
  "pekka":{
    "name":"P.E.K.K.A.",
    "role":"Arena Troop · Heavy Tank",
    "rarity":"Epic · CLH 004",
    "cost":"6 Elixir",
    "hp":"11 HP",
    "dmg":"5 DMG",
    "isChampion":false,
    "trigTitle":"Ongoing: Heavy Plate",
    "trigText":"Reduces all incoming combat and Spell damage by 1 (minimum 1).",
    "ultTitle":"On Reveal: Butterfly Strike",
    "ultText":"Deal 2 bonus damage to the highest-HP enemy troop in this lane."
  },
  "inferno":{
    "name":"Inferno Tower",
    "role":"Arena Building · Lane Defender",
    "rarity":"Rare · CLH 005",
    "cost":"5 Elixir",
    "hp":"9 HP",
    "dmg":"2+ DMG",
    "isChampion":false,
    "trigTitle":"Ongoing: Escalating Beam",
    "trigText":"Deals 2 DMG on its first turn in play, +2 DMG each turn it stays locked on (up to 6 DMG) to melt heavy tanks.",
    "ultTitle":"Ongoing: Tower Guard",
    "ultText":"Enemy troops in this lane must target Inferno Tower before damaging your Princess or King Tower."
  },
  "fireball":{
    "name": "Fireball",
    "role": "Arena Spell · Area Damage",
    "rarity": "Rare · CLH 006",
    "cost": "4 Elixir",
    "hp": "Air & Ground",
    "dmg": "Area DMG",
    "isChampion": false,
    "isSpell": true,
    "trigTitle": "Spell: Fireball",
    "trigText": "Incinerates a small area, dealing high damage to air and ground enemies and knocking them back.",
    "ultTitle": "Crown Towers: Reduced Tower Damage",
    "ultText": "Deals reduced damage to Crown Towers."
  }
};

var ciName=document.getElementById('ci-name');
var ciRole=document.getElementById('ci-role');
var ciRarity=document.getElementById('ci-rarity');
var ciCost=document.getElementById('ci-cost');
var ciHp=document.getElementById('ci-hp');
var ciDmg=document.getElementById('ci-dmg');
var ciTrigT=document.getElementById('ci-trig-t');
var ciTrigP=document.getElementById('ci-trig-p');
var ciUltT=document.getElementById('ci-ult-t');
var ciUltP=document.getElementById('ci-ult-p');
var rarFigs=[].slice.call(document.querySelectorAll('.rar figure'));

function selectCard(key){
  var d=CARDS[key]; if(!d||!ciName)return;
  rarFigs.forEach(function(f){f.classList.toggle('active',f.getAttribute('data-card')===key);});
  ciName.textContent=d.name;
  ciRole.textContent=d.role;
  ciRarity.textContent=d.rarity;
  ciCost.textContent=d.cost;
  ciHp.textContent=d.hp;
  var hpLabel=ciHp.parentElement.querySelector('b');
  if(hpLabel)hpLabel.textContent=d.isSpell?'Targets:':'Health:';
  ciDmg.textContent=d.dmg;
  ciTrigT.textContent=d.trigTitle;
  ciTrigP.textContent=d.trigText;
  ciUltT.textContent=d.ultTitle;
  ciUltP.textContent=d.ultText;
  if(ciUltT&&ciUltT.parentElement){ciUltT.parentElement.classList.toggle('ult',!!d.isChampion);}
}

rarFigs.forEach(function(fig){
  var c=fig.querySelector('.card');
  if(c){
    c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--ry',(x*18).toFixed(1)+'deg');c.style.setProperty('--rx',(-y*18).toFixed(1)+'deg');});
    c.addEventListener('pointerleave',function(){c.style.setProperty('--ry','0deg');c.style.setProperty('--rx','0deg');});
  }
  fig.addEventListener('click',function(){selectCard(fig.getAttribute('data-card'));});
});

var PHASES=[
  {
    "turn":"TURN 1 · 1X ELIXIR",
    "isDouble":false,
    "pips":1,
    "elxLabel":"1 / 10 Elixir (Auto-Ramp)",
    "heroLabel":"Barbarian King · Ready · Crown Leader: You",
    "crowns":0,
    "lanes":{
      "left":{"cls":"active","status":"Revealed: Spell Valley"},
      "center":{"cls":"","status":"Opens when a Princess falls"},
      "right":{"cls":"","status":"Flips on Turn 3"}
    },
    "cap":"Step 01 (Elixir Bar & Draw): Advance your 10-Elixir physical purple Elixir Bar automatically each turn (ramping up to 10 with late-game Double Elixir) and draw up to hand limit."
  },
  {
    "turn":"TURN 3 · SECRET FACE-DOWN DEPLOY",
    "isDouble":false,
    "pips":3,
    "elxLabel":"3 / 10 Elixir (Auto-Ramp)",
    "heroLabel":"Barbarian King · Committed Face-Down",
    "crowns":0,
    "lanes":{
      "left":{"cls":"active","status":"Hog Rider + Zap (Face-Down)"},
      "center":{"cls":"active","status":"Barbarian King (Face-Down)"},
      "right":{"cls":"active","status":"Inferno Tower (Face-Down)"}
    },
    "cap":"Step 02 (Secret Face-Down Deploy): Both players secretly place Troops, Buildings, Champions, and prediction Spells face-down across the 3 lanes at the same time."
  },
  {
    "turn":"TURN 4 · SIMULTANEOUS REVEAL",
    "isDouble":false,
    "pips":6,
    "elxLabel":"6 / 10 Elixir · Prediction Spells Flip",
    "heroLabel":"Priority Token Resolves On Reveal!",
    "crowns":1,
    "lanes":{
      "left":{"cls":"claimed","status":"Princess Down (+1 Crown, King Open!)"},
      "center":{"cls":"contested","status":"Face-Down Fireball + The Log Flip!"},
      "right":{"cls":"","status":"Ongoing: Inferno Tower Ramping"}
    },
    "cap":"Step 03 (Simultaneous Reveal & Spells): Flip all lanes together using the Priority / Crown Leader token. Face-down Zap, Fireball, Freeze, Rage, and The Log reward pure prediction and bluffing."
  },
  {
    "turn":"CLASH PHASE · TOWER DAMAGE & CROWNS",
    "isDouble":true,
    "pips":10,
    "elxLabel":"10 / 10 · 2X DOUBLE ELIXIR",
    "heroLabel":"King Tower Destroyed: 3-Crown Win!",
    "crowns":3,
    "lanes":{
      "left":{"cls":"claimed","status":"Princess Down (+1 Crown)"},
      "center":{"cls":"claimed","status":"King Tower Down (Instant 3-Crown!)"},
      "right":{"cls":"active","status":"Contested Bridge"}
    },
    "cap":"Step 04 (Tower Damage & Crowns): Winning a lane damages its Tower. Knock down a Princess Tower for 1 Crown and open the King Tower; destroy the King Tower for an instant 3-Crown win, or hold the Crown lead (Sudden Death on a tie)."
  },
  {
    "turn":"LATE GAME · 2X DOUBLE ELIXIR",
    "isDouble":true,
    "pips":10,
    "elxLabel":"10 / 10 · 2X Double Elixir + Royal Wager",
    "heroLabel":"Champion Ability (2 Elixir): Iron Fist!",
    "crowns":2,
    "lanes":{
      "left":{"cls":"claimed","status":"Princess Down (+1 Crown)"},
      "center":{"cls":"contested","status":"King Tower Open! P.E.K.K.A. Push"},
      "right":{"cls":"contested","status":"Royal Wager: 2x Stakes!"}
    },
    "cap":"Late Game (Double Elixir & Royal Wager): Elixir doubles in the late-game phase for massive Champion Ability and heavy troop swings. Trigger a Royal Wager to double League Crowns on the line (Accept or Retreat)."
  }
];

var steps=[].slice.call(document.querySelectorAll('.step'));
var abTurn=document.getElementById('ab-turn');
var abCrowns=[].slice.call(document.querySelectorAll('.ab-crown'));
var abPips=[].slice.call(document.querySelectorAll('.elx-pip'));
var abElxTxt=document.getElementById('ab-elx-txt');
var abHeroTxt=document.getElementById('ab-hero-txt');
var abCap=document.getElementById('ab-cap');
var laneEls={
  left:document.getElementById('lane-left'),
  center:document.getElementById('lane-center'),
  right:document.getElementById('lane-right')
};
var wagerBtn=document.getElementById('wager-btn');
var wagerStakes=document.getElementById('wager-stakes');
var wagerOn=false;
var manualPhase=false;

function setPhase(idx){
  var ph=PHASES[idx]; if(!ph)return;
  steps.forEach(function(s,i){s.classList.toggle('on',i===idx);});
  if(abTurn){
    abTurn.textContent=ph.turn;
    abTurn.classList.toggle('double',!!ph.isDouble);
  }
  abCrowns.forEach(function(c,i){c.classList.toggle('lit',i<ph.crowns);});
  abPips.forEach(function(p,i){p.classList.toggle('on',i<ph.pips);});
  if(abElxTxt)abElxTxt.textContent=ph.elxLabel;
  if(abHeroTxt)abHeroTxt.textContent=ph.heroLabel;
  if(abCap)abCap.textContent=ph.cap;
  ['left','center','right'].forEach(function(k){
    var el=laneEls[k], cfg=ph.lanes[k];
    if(!el||!cfg)return;
    el.classList.remove('active','contested','claimed');
    if(cfg.cls)el.classList.add(cfg.cls);
    var st=el.querySelector('.lane-status');
    if(st)st.textContent=cfg.status;
  });
}

if(wagerBtn){
  wagerBtn.addEventListener('click',function(){
    wagerOn=!wagerOn;
    wagerBtn.classList.toggle('on',wagerOn);
    wagerBtn.textContent=wagerOn?'Royal Wager Active (2x Crowns)':'Trigger Royal Wager (2x)';
    if(wagerStakes){
      wagerStakes.innerHTML=wagerOn
        ?'Match Stakes: <b>2x League Crowns</b> (Opponent must Accept or Retreat)'
        :'Match Stakes: <b>Standard 1x Crowns</b> (Raise stakes once per match)';
    }
  });
}

steps.forEach(function(s,i){
  s.addEventListener('click',function(){manualPhase=true;setPhase(i);});
});
setPhase(0);

var prog=document.getElementById('progress'),aura=document.querySelector('.aura'),loop=document.getElementById('loop'),ticking=false;
function onScroll(){
  var y=window.scrollY||window.pageYOffset,h=document.documentElement.scrollHeight-window.innerHeight;
  if(prog)prog.style.transform='scaleX('+(h>0?Math.min(1,y/h):0)+')';
  if(!reduce&&aura&&y<window.innerHeight*1.4)aura.style.transform='translate3d(0,'+(y*0.22).toFixed(1)+'px,0) rotate('+(y*0.025).toFixed(2)+'deg)';
  if(loop&&!manualPhase){
    var r=loop.getBoundingClientRect(),vh=window.innerHeight,p=(vh*0.85-r.top)/(r.height+vh*0.25);
    if(p>0.04&&p<1){
      var idx=Math.min(PHASES.length-1,Math.floor(p*PHASES.length));
      setPhase(idx);
    }
  }
  ticking=false;
}
window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
window.addEventListener('resize',onScroll);
onScroll();

/* Touch devices: automatic and tap equivalents of desktop hover effects */
var touchMotion=window.matchMedia&&window.matchMedia('(hover: none), (pointer: coarse)');
var motionPref=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
function touchItems(){return [].slice.call(document.querySelectorAll('.sku-card,.prodrow img,.unl figure,.rar .card,.rw-tile,.wager-btn,.step'));}
var touchRunning=new WeakMap();
function playTouch(el,delay){
  if(!el.animate||(motionPref&&motionPref.matches))return;
  var previous=touchRunning.get(el);
  if(previous)previous.forEach(function(a){try{a.cancel();}catch(e){}});
  var frames;
  if(el.matches('.rar .card')){
    frames=[
      {transform:'perspective(800px) rotateX(0deg) rotateY(0deg)',offset:0},
      {transform:'perspective(800px) rotateX(4deg) rotateY(-8deg)',offset:.3},
      {transform:'perspective(800px) rotateX(-3deg) rotateY(8deg)',offset:.65},
      {transform:'perspective(800px) rotateX(0deg) rotateY(0deg)',offset:1}
    ];
  }else if(el.matches('.prodrow img')){
    frames=[
      {translate:'0 0',rotate:'0deg',offset:0},
      {translate:'0 -8px',rotate:'-2deg',offset:.45},
      {translate:'0 0',rotate:'0deg',offset:1}
    ];
  }else if(el.matches('.wager-btn,.step')){
    frames=[
      {boxShadow:'0 0 0 0 rgba(255,204,0,0)',offset:0},
      {boxShadow:'0 0 0 2px rgba(255,204,0,.55)',offset:.45},
      {boxShadow:'0 0 0 0 rgba(255,204,0,0)',offset:1}
    ];
  }else{
    var lift=el.matches('.unl figure')?-5:-6;
    frames=[
      {translate:'0 0',borderColor:getComputedStyle(el).borderColor,offset:0},
      {translate:'0 '+lift+'px',borderColor:'rgba(255,204,0,.65)',offset:.45},
      {translate:'0 0',borderColor:getComputedStyle(el).borderColor,offset:1}
    ];
  }
  var opts={duration:1200,delay:delay||0,easing:'ease-in-out',fill:'none'};
  var list=[el.animate(frames,opts)];
  if(el.matches('.rw-tile')){
    var im=el.querySelector('.rw-media img');
    if(im)list.push(im.animate([{transform:'scale(1)'},{transform:'scale(1.04)',offset:.45},{transform:'scale(1)'}],opts));
  }
  touchRunning.set(el,list);
  list.forEach(function(a){a.onfinish=function(){};});
}
if(touchMotion&&touchMotion.matches&&!reduce){
  var touchEls=touchItems();
  if('IntersectionObserver' in window){
    var touchObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          playTouch(en.target,900);
          touchObserver.unobserve(en.target);
        }
      });
    },{rootMargin:'0px 0px -8% 0px',threshold:0.1});
    touchEls.forEach(function(el){touchObserver.observe(el);});
  }
  touchEls.forEach(function(el){
    el.addEventListener('click',function(){playTouch(el,0);});
  });
}

/* Keep motion preferences in sync if the visitor changes them while reading */
if(motionPref){
  var syncMotion=function(){
    reduce=motionPref.matches;
    if(reduce){
      targets.forEach(function(e){e.classList.add('in');});
      touchItems().forEach(function(el){
        var list=touchRunning.get(el);
        if(list)list.forEach(function(a){try{a.cancel();}catch(e){}});
      });
    }
  };
  if(motionPref.addEventListener)motionPref.addEventListener('change',syncMotion);
  else if(motionPref.addListener)motionPref.addListener(syncMotion);
}

})();
