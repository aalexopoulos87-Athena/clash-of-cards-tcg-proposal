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

var CARDS={"king":{"name":"Barbarian King","role":"Hero · Village War Leader","rarity":"Legendary · COC 001","cost":"2 Dark Elixir","hp":"10 HP","dmg":"4 DMG","trigTitle":"Triggered: Royal Rally","trigText":"When Barbarian King joins a raid, your other melee troops gain +1 DMG this turn.","ultTitle":"Ultimate (Once Per Game): Iron Fist","ultText":"Summon 2 Barbarians, heal 3 HP, and gain +2 DMG for this raid."},"queen":{"name":"Archer Queen","role":"Hero · Ranged Tactician","rarity":"Legendary · COC 002","cost":"2 Dark Elixir","hp":"7 HP","dmg":"4 DMG","trigTitle":"Triggered: X-Bow Volley","trigText":"Ignores Walls when targeting buildings within 2 plots.","ultTitle":"Ultimate (Once Per Game): Royal Cloak","ultText":"Untargetable by Defenses this turn; deal 4 Elixir damage to any building."},"hog":{"name":"Hog Rider","role":"Dark Troop · Wall Leaper","rarity":"Epic · COC 003","cost":"3 Dark Elixir","hp":"6 HP","dmg":"3 DMG","trigTitle":"Triggered: Wall Leap","trigText":"Vaults over Walls and attacks Defense buildings directly.","ultTitle":"Ultimate (Once Per Game): Hog Stampede","ultText":"Ready this unit and deal 3 bonus damage to target Defense."},"pekka":{"name":"P.E.K.K.A.","role":"Elixir Troop · Heavy Armor","rarity":"Epic · COC 004","cost":"6 Elixir","hp":"11 HP","dmg":"5 DMG","trigTitle":"Triggered: Heavy Plate","trigText":"Reduces all incoming Defense damage by 1 (minimum 1).","ultTitle":"Ultimate (Once Per Game): Unstoppable Cleave","ultText":"Deal 6 damage to a building and destroy 1 adjacent Wall."},"inferno":{"name":"Inferno Tower","role":"Defense · Magma Fortress","rarity":"Legendary · COC 005","cost":"5 Elixir + 1 Dark Elixir","hp":"9 HP","dmg":"3 DMG","trigTitle":"Defense: Single / Multi Lock","trigText":"Each raid, choose: deal 4 DMG to 1 attacker, or 1 DMG to up to 3 attackers.","ultTitle":"Ultimate (Once Per Game): Overcharge","ultText":"Double this tower's beam damage this raid; targets cannot heal."}};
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

var PHASES=[{"elixir":"4","dark":"2","stars":0,"active":["p-elx","p-de"],"raided":[],"cap":"Phase 01 (Collect): Harvest Elixir from your Collector and Dark Elixir from your Drill, then draw 2 cards."},{"elixir":"2","dark":"2","stars":0,"active":["p-wall","p-inf","p-th"],"raided":[],"cap":"Phase 02 (Build): Fortify your 8-Plot Village with Walls, Inferno Towers, or upgrade your Town Hall."},{"elixir":"1","dark":"0","stars":1,"active":["p-can","p-at"],"raided":["p-can"],"cap":"Phase 03 (Deploy): Drop Barbarian King, Archer Queen, Hog Rider, and P.E.K.K.A. into raid lanes (50% damage = Star 1)."},{"elixir":"1","dark":"0","stars":2,"active":["p-th","p-inf"],"raided":["p-can","p-wall","p-th"],"cap":"Phase 04 (Raid): Trigger Iron Fist or Royal Cloak to breach Walls and drop the opponent's Town Hall for Star 2."},{"elixir":"5","dark":"3","stars":3,"active":["p-cc","p-th"],"raided":["p-can","p-wall","p-at","p-th","p-inf"],"cap":"Phase 05 (Regroup): Clear all 8 plots for a 3-Star Total Wipeout, or untap defenses and pass Clan Castle reinforcements."}];
var steps=[].slice.call(document.querySelectorAll('.step'));
var plots=[].slice.call(document.querySelectorAll('.plot'));
var vbStars=[].slice.call(document.querySelectorAll('.vb-star'));
var vbElx=document.getElementById('vb-elx');
var vbDe=document.getElementById('vb-de');
var vbCap=document.getElementById('vb-cap');
var manualPhase=false;

function setPhase(idx){
  var ph=PHASES[idx]; if(!ph)return;
  steps.forEach(function(s,i){s.classList.toggle('on',i===idx);});
  plots.forEach(function(p){
    var id=p.id;
    p.classList.toggle('active',ph.active.indexOf(id)!==-1);
    p.classList.toggle('raided',ph.raided.indexOf(id)!==-1);
  });
  vbStars.forEach(function(st,i){st.classList.toggle('lit',i<ph.stars);});
  if(vbElx)vbElx.textContent=ph.elixir;
  if(vbDe)vbDe.textContent=ph.dark;
  if(vbCap)vbCap.textContent=ph.cap;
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
