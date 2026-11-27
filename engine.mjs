// Original, deterministic distance-based race simulation. No rendering or browser APIs.
export const TRACKS = Object.freeze([
  {id:'erdbeer',name:'Erdbeerfelder',subtitle:'Sonne im Gepäck.',length:12800,seed:17,curve:3.2,hill:1.2,par:104,sky:['#79ced5','#e6f5dc'],grass:['#89b66d','#95c379'],road:'#6e8286',edge:'#fff3d6',accent:'#ed6857',mountain:'#66a591',fruit:'berry'},
  {id:'zitrone',name:'Zitronenhain',subtitle:'Eine Kurve voller Sommer.',length:14400,seed:83,curve:5.2,hill:2.3,par:117,sky:['#7bb7df','#fff4cd'],grass:['#9fb966','#b4c672'],road:'#778482',edge:'#fff4c8',accent:'#f1c452',mountain:'#759e8e',fruit:'lemon'},
  {id:'markt',name:'Abendmarkt',subtitle:'Die letzte Lieferung leuchtet.',length:15600,seed:139,curve:4.1,hill:1.7,par:127,sky:['#534f8d','#f3ac97'],grass:['#718a77','#829782'],road:'#646a7a',edge:'#f9dbab',accent:'#ec956d',mountain:'#63688d',fruit:'orange'}
]);
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const trackById=id=>TRACKS.find(t=>t.id===id)||TRACKS[0];
export function roadCenter(t,d){return t.curve*(Math.sin(d/165+t.seed)+.36*Math.sin(d/77));}
export function roadSlope(t,d){return t.curve*(Math.cos(d/165+t.seed)/165+.36*Math.cos(d/77)/77);}
export function roadHeight(t,d){return t.hill*(Math.sin(d/142)+.35*Math.sin(d/61));}
export function makeObjects(track){
  let seed=track.seed;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const list=[];let id=0;
  for(let d=180;d<track.length-120;d+=160){
    const blocked=Math.floor(random()*3)-1;
    list.push({id:id++,distance:d,x:blocked*.68,type:random()<.3?'puddle':'crate'});
    const safe=[-1,0,1].filter(x=>x!==blocked)[Math.floor(random()*2)];
    for(let k=0;k<3;k++)list.push({id:id++,distance:d+38+k*23,x:safe*.68,type:'fruit'});
  }
  return list.sort((a,b)=>a.distance-b.distance);
}
export function createRace(trackId='erdbeer'){
  const track=trackById(trackId);
  return {track,objects:makeObjects(track),passed:new Set(),cursor:0,distance:0,x:0,speed:0,time:0,fruits:0,crashes:0,combo:0,bestCombo:0,invulnerable:0,finished:false};
}
export function medalFor(time,crashes,track){return time<=track.par&&crashes<=2?'Gold':time<=track.par+17&&crashes<=7?'Silber':'Bronze';}
export function raceResult(state){return {time:Math.round(state.time*100)/100,fruits:state.fruits,crashes:state.crashes,medal:medalFor(state.time,state.crashes,state.track)};}
export function advanceRace(s,targetX,seconds){
  if(s.finished||!Number.isFinite(seconds)||seconds<=0)return [];
  // Fixed-step caller; cap protects against accidental jumps after suspension.
  const dt=Math.min(seconds,.05),events=[];
  s.invulnerable=Math.max(0,s.invulnerable-dt);
  const target=Number.isFinite(targetX)?clamp(targetX,-1.22,1.22):s.x;
  s.x+=(target-s.x)*(1-Math.exp(-9*dt));
  const offroad=Math.abs(s.x)>1;
  const wanted=offroad?76:142;
  s.speed+=(wanted-s.speed)*(1-Math.exp(-(s.speed>wanted?3:1.1)*dt));
  const remaining=s.track.length-s.distance;
  const actualDt=Math.min(dt,remaining/Math.max(s.speed,.001));
  s.time+=actualDt;s.distance=Math.min(s.track.length,s.distance+s.speed*actualDt);
  while(s.cursor<s.objects.length&&s.objects[s.cursor].distance<=s.distance){
    const obj=s.objects[s.cursor++];s.passed.add(obj.id);
    if(Math.abs(s.x-obj.x)>(obj.type==='fruit'?.27:.29))continue;
    if(obj.type==='fruit'){s.fruits++;s.combo++;s.bestCombo=Math.max(s.bestCombo,s.combo);events.push('fruit');}
    else if(s.invulnerable===0){s.crashes++;s.combo=0;s.speed*=obj.type==='puddle'?.66:.43;s.invulnerable=.8;events.push('bump');}
  }
  if(s.distance>=s.track.length){s.finished=true;events.push('finish');}
  return events;
}
