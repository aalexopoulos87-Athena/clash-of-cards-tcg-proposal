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
function show(e){e.classList.add('in');[].forEach.call(e.querySelectorAll('[data-count]'),count);}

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

var CARDS={"king":{"name":"Barbarian King","role":"Champion Hero · Hero Legend Zone","rarity":"Legendary · COC 001","cost":"4 Elixir","hp":"10 HP","dmg":"4 DMG","trigTitle":"Triggered: Royal Rally","trigText":"When Barbarian King enters a Bridge Showdown, your other melee troops in that lane gain +1 DMG this turn.","ultTitle":"Ultimate (Once Per Game): Iron Fist","ultText":"Summon 2 Barbarians into this lane, heal 3 HP, and gain +2 DMG during the Showdown."},"queen":{"name":"Archer Queen","role":"Champion Hero · Hero Legend Zone","rarity":"Legendary · COC 002","cost":"4 Elixir","hp":"7 HP","dmg":"4 DMG","trigTitle":"Triggered: X-Bow Volley","trigText":"May target enemy troops or Towers in an adjacent Arena lane without leaving her bridge.","ultTitle":"Ultimate (Once Per Game): Royal Cloak","ultText":"Untargetable by Reaction Spells and Towers this Showdown; deal 4 damage to any Princess or King Tower."},"hog":{"name":"Hog Rider","role":"Bridge Runner · Fast Striker","rarity":"Epic · COC 003","cost":"3 Elixir","hp":"6 HP","dmg":"3 DMG","trigTitle":"Triggered: Bridge Leap","trigText":"Bypasses defending ground troops on reveal to strike the lane's Princess or King Tower directly.","ultTitle":"Ultimate (Once Per Game): Hog Stampede","ultText":"Move Hog Rider to another Arena lane before Showdown and deal 3 bonus Tower damage."},"pekka":{"name":"P.E.K.K.A.","role":"Heavy Tank · Showdown Anchor","rarity":"Epic · COC 004","cost":"6 Elixir","hp":"11 HP","dmg":"5 DMG","trigTitle":"Triggered: Heavy Plate","trigText":"Reduces all incoming Showdown and Reaction Spell damage by 1 (minimum 1).","ultTitle":"Ultimate (Once Per Game): Unstoppable Cleave","ultText":"Deal 6 damage to an opposing unit or Tower in this lane; excess damage carries straight to the Tower."},"inferno":{"name":"Inferno Tower","role":"Arena Building · Lane Defender","rarity":"Legendary · COC 005","cost":"5 Elixir","hp":"9 HP","dmg":"3 DMG","trigTitle":"Defense: Ramp Beam","trigText":"Each Showdown in this lane, choose: deal 4 DMG to 1 heavy attacker, or 1 DMG to up to 3 attackers.","ultTitle":"Ultimate (Once Per Game): Overcharge","ultText":"Double this building's beam damage for the Showdown; opposing units in this lane cannot heal."}};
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
  ciDmg.textContent=d.dmg;
  ciTrigT.textContent=d.trigTitle;
  ciTrigP.textContent=d.trigText;
  ciUltT.textContent=d.ultTitle;
  ciUltP.textContent=d.ultText;
}

rarFigs.forEach(function(fig){
  var c=fig.querySelector('.card');
  if(c){
    c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--ry',(x*18).toFixed(1)+'deg');c.style.setProperty('--rx',(-y*18).toFixed(1)+'deg');});
    c.addEventListener('pointerleave',function(){c.style.setProperty('--ry','0deg');c.style.setProperty('--rx','0deg');});
  }
  fig.addEventListener('click',function(){selectCard(fig.getAttribute('data-card'));});
});

var PHASES=[{"turn":"TURN 1 · 1X ELIXIR","isDouble":false,"pips":2,"elxLabel":"2 / 6 Elixir Channeled","heroLabel":"Barbarian King · Ready in Zone","crowns":0,"lanes":{"left":{"cls":"active","status":"Revealed: Spell Valley"},"center":{"cls":"","status":"Flips on Turn 2"},"right":{"cls":"","status":"Flips on Turn 3"}},"cap":"Step 01 (Elixir Up): Automatically channel Elixir from your separate 10-card Elixir Deck (zero mana screw) and reveal Turn 1's Arena Modifier."},{"turn":"TURN 3 · ALL 3 LANES LIVE","isDouble":false,"pips":3,"elxLabel":"3 / 6 Elixir Channeled","heroLabel":"Barbarian King · Deployed Center","crowns":0,"lanes":{"left":{"cls":"active","status":"Hog Rider (Face-Down)"},"center":{"cls":"active","status":"Barbarian King Deployed"},"right":{"cls":"active","status":"Inferno Tower Set"}},"cap":"Step 02 (Deploy & Reveal): Commit Troops, Buildings, or your Champion Hero across the 3 bridges simultaneously, then flip face-up for high-tension mind games."},{"turn":"TURN 4 · BRIDGE SHOWDOWN","isDouble":false,"pips":4,"elxLabel":"4 / 6 Elixir · 2 Open for Spells","heroLabel":"Iron Fist Ultimate Triggered!","crowns":1,"lanes":{"left":{"cls":"claimed","status":"Princess Down (+1 Crown)"},"center":{"cls":"contested","status":"Showdown: Zap + Fireball!"},"right":{"cls":"","status":"Held by Inferno Tower"}},"cap":"Step 03 (Bridge Showdown): Contested bridges trigger fast Showdowns where Chiefs fire instant Reaction Spells (Zap, Fireball, Freeze, Rage, The Log) to swing combat."},{"turn":"TURN 6 · FINAL CROWN CHECK","isDouble":true,"pips":6,"elxLabel":"6 / 6 · 2X DOUBLE ELIXIR","heroLabel":"King's Keep Breached!","crowns":3,"lanes":{"left":{"cls":"claimed","status":"Claimed (+1 Crown)"},"center":{"cls":"claimed","status":"King Tower Down (3-Crown!)"},"right":{"cls":"active","status":"Contested Bridge"}},"cap":"Step 04 (Score Crowns): Win 2 of 3 Arena lanes or lead in Crowns after Turn 6, or smash the awakened King Tower for an instant 3-Crown Victory (Sudden Death Overtime on a tie)."},{"turn":"TURNS 5-6 · 2X DOUBLE ELIXIR","isDouble":true,"pips":6,"elxLabel":"2X Elixir Surge + Royal Wager","heroLabel":"Ultimates & High-Cost Push!","crowns":2,"lanes":{"left":{"cls":"claimed","status":"Claimed (+1 Crown)"},"center":{"cls":"contested","status":"King Awakened! P.E.K.K.A. Push"},"right":{"cls":"contested","status":"Royal Wager: 2x Stakes!"}},"cap":"Turns 5 & 6 (Double Elixir & Royal Wager): Elixir generation doubles for huge P.E.K.K.A. and Hero pushes. Trigger a Royal Wager to double the War Crowns on the line (Accept or Retreat)."}];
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
        ?'Match Stakes: <b>2x War Crowns</b> (Opponent must Accept or Retreat)'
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
})();
