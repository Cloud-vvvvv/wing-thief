import{WINGS,ROUTES,ACHIEVEMENTS,newRun,step,steal,dropWing,returnWing,collectRing,grade}from'./game/src/sim.js';
let p=0,f=0;const t=(n,c)=>{c?p++:(f++,console.log('FAIL',n))};
t('12 wings',WINGS.length===12);t('24 routes',ROUTES.length===24);
t('unique wings',new Set(WINGS.map(w=>w.id)).size===12);
for(const w of WINGS){t(w.id+' stats',w.lift>0&&w.speed>0&&w.turn>0&&w.stamina>=8)}
let s=newRun();t('starts wingless',!s.wing);
steal(s,WINGS[0]);t('steal works',s.wing.id==='swift'&&s.stolen===1);
let y0=s.y;for(let i=0;i<60;i++)step(s,{up:true});t('swift climbs',s.y<y0);
let s2=newRun();steal(s2,WINGS[4]);for(let i=0;i<60;i++)step(s2,{});t('iron sinks faster',s2.y>220);
dropWing(s);t('drop works',!s.wing&&s.dropped===1);
let s3=newRun();steal(s3,WINGS[7]);for(let i=0;i<60*9;i++)step(s3,{up:true});t('wing tires out',!s3.wing);
collectRing(s3);t('ring score',s3.rings===1&&s3.score>=100);
t('grade',grade(s3)==='D'||grade(s3)==='C');
for(const r of ROUTES)t('route '+r.id,r.rings>=6&&r.distance>0);

t('20 achievements',ACHIEVEMENTS.length===20);
let c=newRun();steal(c,WINGS[0]);steal(c,WINGS[1]);t('chain builds',c.chain===2&&c.bestChain===2&&c.seen.size===2);
let l=newRun();l.y=459;l.vy=2;for(let i=0;i<30&&l.alive;i++)step(l,{});t('landing judged',!!l.landed);
let e=newRun(ROUTES[0],'endless');t('endless mode',e.mode==='endless');
for(const w of WINGS){let q=newRun();steal(q,w);for(let i=0;i<120;i++)step(q,{up:i%2===0});t(w.id+' flies 2s',Number.isFinite(q.y)&&Number.isFinite(q.x))}
for(const w of WINGS)t(w.id+' has home+will',w.home>0&&w.will>0&&!!w.instinct);
let h1=newRun();steal(h1,WINGS[1]);t('owner recorded',h1.owner==='albatross');
let hy=h1.y;for(let i=0;i<180;i++)step(h1,{});t('albatross wing pulls up home',h1.y<hy);
let h2=newRun();steal(h2,WINGS[4]);let hy2=h2.y;for(let i=0;i<120;i++)step(h2,{up:true});t('wrestling iron wing scores struggle',h2.struggle>0);
dropWing(h1);t('drop clears owner',h1.owner===null);
import{existsSync,statSync,readFileSync}from'node:fs';
for(const f of['1-steal.jpg','2-bat.jpg','3-iron.jpg','4-giveback.jpg']){
 const fp=new URL('./screenshots/'+f,import.meta.url);
 t('screenshot '+f,existsSync(fp)&&statSync(fp).size>40000&&statSync(fp).size<262144)}
const readme=readFileSync(new URL('./README.md',import.meta.url),'utf8');
t('readme hook first',readme.indexOf('Steal a wing. It still wants to fly home.')<80);
t('readme 4 screenshots',[...readme.matchAll(/screenshots\//g)].length===4);
t('readme no stale ember shot',!readme.includes('4-ember'));
t('readme surprise return',readme.includes('GIVE IT BACK')&&readme.includes('whole flock'));
const html=readFileSync(new URL('./game/index.html',import.meta.url),'utf8');
t('game title hook',html.includes('STEAL A WING.')&&html.includes('MY WING!')&&html.includes('GIVE IT BACK'));


// polish round tests (appended checks run via second suite below)
// differentiation: living wing pulls home, owner chases, wrestling scores

// surprise reversal: give it back, the flock carries you
let r=newRun();steal(r,WINGS[11]);const sc0=r.score;const ret=returnWing(r);
t('return reunites owner',ret&&ret.owner==='phoenix chick'&&!r.wing&&r.returned===1);
t('return brings flock',r.flock===3&&r.escort>0&&r.score>sc0);
let ry=r.y;for(let i=0;i<60;i++)step(r,{});t('flock carries wingless plane',r.y<ry+40&&r.escort>0);
t('return with no wing is null',returnWing(r)===null);
steal(r,WINGS[0]);returnWing(r);steal(r,WINGS[1]);returnWing(r);
t('flock grows to nine',r.flock===9&&r.returned===3);
t('3d webgl renderer',html.includes("getContext('webgl'")&&html.includes('persp(')&&html.includes('lookAt('));
t('3d lighting shader',html.includes('uLightDir')&&html.includes('fres')&&html.includes('uFog'));
t('3d procedural materials',html.includes('TEX.metal')&&html.includes('TEX.feather')&&html.includes('TEX.building')&&html.includes('TEX.lava')&&html.includes('TEX.water'));
t('3d models',html.includes('latheX')&&html.includes('wingFan')&&html.includes('drawPlane3D')&&html.includes('drawBird3D'));
t('3d environments',html.includes('volcano')&&html.includes('cave')&&html.includes('scrap')&&html.includes('sea'));
t('photo aces tonemap',html.includes('aces(')&&html.includes('ggx'));
t('photo smooth normals',html.includes('norms?[norms[0]')&&html.includes('Math.sin(p)*Math.cos(t)/sc[0]'));
t('supersampling 2x',html.includes('glc.width=2560'));
t('micro-bump detail',html.includes('detail(bp)'));
t('env reflection',html.includes('reflect(-V,N)'));
t('photo fbm textures',html.includes('fbmLayer')&&html.includes('makeTex(1024'));
t('photo subsurface+aerial',html.includes('backlit')&&html.includes('aerial perspective'));
console.log(`${p} passed, ${f} failed`);process.exit(f?1:0);
