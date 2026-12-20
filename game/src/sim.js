// WING THIEF — steal a wing. It still wants to fly home. The wing is alive and fights you.
export const WINGS=[
 {id:'swift',name:'Swift Wing',from:'swallow',lift:1.25,speed:1.35,turn:1.3,stamina:14,color:'#2ec4b6',desc:'Fast, twitchy, tires quickly',home:120,will:.55,instinct:'zigzags toward the rooftops it nested on'},
 {id:'albatross',name:'Albatross Wing',from:'albatross',lift:1.5,speed:0.95,turn:0.65,stamina:30,color:'#f4f1de',desc:'Huge glide, lazy turns',home:80,will:.35,instinct:'climbs for the open sea'},
 {id:'bat',name:'Bat Wing',from:'bat',lift:1.05,speed:1.1,turn:1.6,stamina:18,color:'#6d597a',desc:'Turns on a coin, hates headwind',home:360,will:.6,instinct:'swoops back to its cave'},
 {id:'paper',name:'Paper Wing',from:'lost kite',lift:0.9,speed:0.8,turn:1.1,stamina:10,color:'#ffd166',desc:'Floats forever, rain ruins it',home:200,will:.25,instinct:'drifts wherever the wind sighs'},
 {id:'iron',name:'Iron Wing',from:'scrap drone',lift:0.7,speed:1.5,turn:0.5,stamina:40,color:'#adb5bd',desc:'Heavy, unstoppable downhill',home:440,will:.7,instinct:'drags you down to the scrapyard'},
 {id:'moth',name:'Moth Wing',from:'giant moth',lift:1.15,speed:0.85,turn:1.4,stamina:16,color:'#e5989b',desc:'Silent, drifts toward light',home:90,will:.5,instinct:'pulls toward every lamp'},
 {id:'eagle',name:'Eagle Wing',from:'eagle',lift:1.4,speed:1.2,turn:0.9,stamina:26,color:'#bc6c25',desc:'Climbs thermals like stairs',home:70,will:.45,instinct:'spirals up to its eyrie'},
 {id:'humming',name:'Humming Wing',from:'hummingbird',lift:1.0,speed:1.0,turn:2.0,stamina:8,color:'#06d6a0',desc:'Can hover. Briefly.',home:240,will:.65,instinct:'jitters in place, refusing to cruise'},
 {id:'leaf',name:'Leaf Wing',from:'autumn leaf',lift:0.85,speed:0.75,turn:1.2,stamina:12,color:'#90be6d',desc:'Falls beautifully, slowly',home:420,will:.3,instinct:'settles toward the forest floor'},
 {id:'sail',name:'Sail Wing',from:'ship sail',lift:1.3,speed:1.05,turn:0.7,stamina:34,color:'#e9c46a',desc:'Wind is fuel, calm is death',home:180,will:.4,instinct:'leans into the wind, home to harbour'},
 {id:'glass',name:'Glass Wing',from:'dragonfly',lift:1.1,speed:1.25,turn:1.5,stamina:11,color:'#90e0ef',desc:'Invisible, fragile, precise',home:300,will:.5,instinct:'darts low over the marsh'},
 {id:'ember',name:'Ember Wing',from:'phoenix chick',lift:1.35,speed:1.3,turn:1.0,stamina:20,color:'#ef476f',desc:'Burns brighter the faster you fall',home:110,will:.55,instinct:'dives for the volcano vent'},
];
export const ROUTES=Array.from({length:24},(_,i)=>({id:i+1,name:['Dawn Roofs','Harbour Thermals','Paper Kite Alley','Bat Cave Exit','Iron Yard','Moth Lanterns','Eagle Stair','Humming Garden','Leaf Fall','Sail Wind','Glass Marsh','Ember Ridge'][i%12]+(i>=12?' II':''),rings:6+((i*7)%9),distance:900+i*180,wind:((i%5)-2)*0.4,need:WINGS[i%12].id}));
export const ACHIEVEMENTS=['First Theft','Swift Hands','Iron Will','Bat Turn','Paper Heart','Ember Trail','Wing Collector','Chain x3','Chain x5','Ring Runner','Perfect Landing','Soft Landing','No-Wing Glide','Route Clear','S Grade','All 12 Wings','Endless 60s','Storm Sailor','Give It Back','Flock Carrier'];
export function newRun(route=ROUTES[0],mode='route'){return{x:0,y:220,vx:6,vy:0,wing:null,wingAge:0,rings:0,score:0,stolen:0,dropped:0,time:0,alive:true,route,mode,chain:0,bestChain:0,seen:new Set(),landed:null,comboTimer:0,struggle:0,owner:null,returned:0,flock:0,escort:0}}
export function steal(s,wing){const old=s.wing;s.wing=wing;s.owner=wing.from;s.wingAge=0;s.stolen++;s.chain=s.comboTimer>0?s.chain+1:1;s.bestChain=Math.max(s.bestChain,s.chain);s.comboTimer=6;s.seen.add(wing.id);s.score+=50*s.chain+(s.route.need===wing.id?75:0);return old}
export function returnWing(s){if(!s.wing||!s.owner)return null;const w=s.wing,owner=s.owner;s.wing=null;s.owner=null;s.returned++;s.flock=Math.min(9,s.flock+3);s.escort=12;s.score+=150+50*s.returned;return{wing:w,owner,flock:s.flock}}
export function dropWing(s){if(!s.wing)return null;const w=s.wing;s.wing=null;s.owner=null;s.dropped++;return w}
export function step(s,input={},dt=1/60){
 if(!s.alive)return s;s.time+=dt;
 const w=s.wing, lift=w?w.lift:(s.escort>0?1.25:0.45), speed=w?w.speed:(s.escort>0?1.05:0.7), turn=w?w.turn:0.6; if(s.escort>0)s.escort=Math.max(0,s.escort-dt);
 if(w){s.wingAge+=dt; if(s.wingAge>w.stamina){dropWing(s);s.score=Math.max(0,s.score-20)}}
 const pitch=(input.up?-1:0)+(input.down?1:0);
 s.vy+= (9.8*(1.15-lift) + pitch*14*turn)*dt*3;
 if(w){ // the stolen wing is alive: it pulls toward home, you fight it
  const pull=(w.home-s.y)*w.will*dt*0.55 + Math.sin(s.time*2.2)*w.will*dt*2.2;
  s.vy+=pull;
  if(pitch!==0&&Math.sign(pitch)!==Math.sign(w.home-s.y))s.struggle+=dt; // wrestling it your way scores
 }
 s.vy*=0.985; s.vx+=(7*speed - s.vx)*dt*1.2 + (s.route.wind||0)*dt;
 s.x+=s.vx*dt*10; s.y+=s.vy*dt*10;
 if(s.y>460){s.y=460;s.alive=false;s.landed=Math.abs(s.vy)<1.2?'PERFECT':Math.abs(s.vy)<2.5?'SOFT':'HARD';if(s.landed==='PERFECT')s.score+=200;else if(s.landed==='SOFT')s.score+=80} if(s.y<20){s.y=20;s.vy=Math.max(s.vy,0)}
 s.comboTimer=Math.max(0,s.comboTimer-dt);if(s.comboTimer===0)s.chain=0;s.score+=dt*s.vx+ (w?dt*w.will*4:0); return s;
}
export function collectRing(s){s.rings++;s.score+=100;return s.rings}
export function grade(s){const r=s.rings/Math.max(1,s.route.rings);return r>=1?'S':r>=0.75?'A':r>=0.5?'B':r>=0.25?'C':'D'}
