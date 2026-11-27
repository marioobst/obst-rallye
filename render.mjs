import {clamp,roadCenter,roadHeight,roadSlope} from './engine.mjs';
const TAU=Math.PI*2;
const round=(c,x,y,w,h,r=8)=>{c.beginPath();c.roundRect(x,y,w,h,r);};
function poly(c,fill,points){c.fillStyle=fill;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
function ellipse(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();}
export function van(c,x,y,size,driver='mario',lean=0){
 c.save();c.translate(x,y);c.rotate(lean);c.scale(size/100,size/100);
 ellipse(c,0,4,53,11,'#172e3440');
 c.fillStyle='#24343e';round(c,-46,-66,17,66,7);c.fill();round(c,29,-66,17,66,7);c.fill();
 c.fillStyle=driver==='aik'?'#41b6ca':'#ef715f';round(c,-44,-106,88,106,16);c.fill();
 c.fillStyle=driver==='aik'?'#91dae0':'#ffac8c';round(c,-41,-104,82,31,14);c.fill();
 c.fillStyle='#1f5260';round(c,-33,-95,66,35,9);c.fill();
 poly(c,'#bfe7e1',[[-29,-89],[0,-89],[-18,-66],[-29,-66]]);
 c.fillStyle='#f8edc9';round(c,-25,-52,50,34,5);c.fill();
 c.strokeStyle='#bf9060';c.lineWidth=2;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-21,-44+i*9);c.lineTo(21,-44+i*9);c.stroke();}
 fruit(c,-14,-50,14,'berry');fruit(c,3,-54,16,'lemon');fruit(c,17,-49,13,'orange');
 c.fillStyle='#fff3d8';round(c,-39,-13,78,10,3);c.fill();
 c.fillStyle='#fff6d8';round(c,-36,-29,11,9,2);c.fill();round(c,25,-29,11,9,2);c.fill();
 c.fillStyle='#d75b53';c.fillRect(-36,-27,11,3);c.fillRect(25,-27,11,3);
 c.fillStyle='#31474e';round(c,-13,-12,26,8,2);c.fill();
 c.fillStyle='#ffffff72';round(c,-39,-68,5,29,2);c.fill();
 c.restore();
}
export function fruit(c,x,y,size,type){
 c.save();c.translate(x,y);c.scale(size/32,size/32);
 if(type==='lemon'){ellipse(c,0,0,16,11,'#ffe365');poly(c,'#f8d34c',[[-18,0],[-11,-9],[-11,9]]);poly(c,'#f8d34c',[[18,0],[11,-9],[11,9]]);}
 else if(type==='orange'){ellipse(c,0,0,14,14,'#ffad55');ellipse(c,-5,-5,3,4,'#ffd583');}
 else{c.fillStyle='#f36e6b';c.beginPath();c.moveTo(-14,-8);c.bezierCurveTo(-22,5,-5,19,0,21);c.bezierCurveTo(8,18,23,-1,14,-9);c.closePath();c.fill();c.fillStyle='#ffe4a5';for(const [a,b] of [[-7,0],[6,0],[0,9]]){ellipse(c,a,b,1.3,2.2,'#ffe4a5');}}
 poly(c,'#327963',[[-10,-10],[-4,-16],[0,-12],[6,-17],[9,-10],[0,-7]]);c.restore();
}
export function driverIcon(driver){return driver==='mario'?'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#ffdfc4"/><path d="M12 61Q14 44 32 45Q51 45 53 61" fill="#e97765"/><ellipse cx="32" cy="28" rx="17" ry="20" fill="#efc7a1"/><path d="M15 26Q12 8 32 8Q51 8 49 25L43 15Q29 11 18 23" fill="#b2aca0"/><path d="M18 34Q32 52 46 34Q44 51 32 52Q20 50 18 34" fill="#a6a69c"/><g fill="none" stroke="#b54b49" stroke-width="4"><rect x="14" y="24" width="16" height="11" rx="4"/><rect x="34" y="24" width="16" height="11" rx="4"/><path d="M30 28h4"/></g></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#d5eff0"/><path d="M10 61 15 45 31 38 49 46 55 61" fill="#2793b8"/><path d="m14 16 18-9 18 12-2 23-17 9-17-12Z" fill="#6cc4de"/><path d="m32 7-3 20 21-8-18 22-1 10-17-12 15-12-15-11" fill="#b2e7ee"/><path d="m32 7 18 12-21 8Z" fill="#338cb2"/><circle cx="23" cy="29" r="3" fill="#183c54"/><circle cx="40" cy="29" r="3" fill="#183c54"/><path d="M25 37q7 6 13-1" fill="none" stroke="#183c54" stroke-width="2.5" stroke-linecap="round"/></svg>';}
export function drawScene(canvas,state,{driver='mario',calm=false,now=0}={}){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,t=state.track;
 c.clearRect(0,0,w,h);let sky=c.createLinearGradient(0,0,0,h*.65);sky.addColorStop(0,t.sky[0]);sky.addColorStop(1,t.sky[1]);c.fillStyle=sky;c.fillRect(0,0,w,h);
 const horizon=h*.34,sunX=w*.79,sunY=h*.16;
 ellipse(c,sunX,sunY,w*.07,w*.07,t.id==='markt'?'#ffcf9d':'#fff5c9');
 c.globalAlpha=.45;for(let i=0;i<5;i++){const x=((i*.28+(calm?0:now*.000003))*w)%(w*1.3)-w*.13;ellipse(c,x,h*(.10+(i%3)*.045),w*.055,h*.012,'#fffdf1');ellipse(c,x+w*.025,h*(.095+(i%3)*.045),w*.04,h*.018,'#fffdf1');}c.globalAlpha=1;
 for(let layer=0;layer<2;layer++){
  c.fillStyle=layer?t.mountain:'#a8c9ad';c.beginPath();c.moveTo(0,horizon+h*.1);
  for(let i=0;i<=45;i++){const xx=w*i/45,yy=horizon+layer*h*.035-Math.sin(i*.21+state.distance*.0009+layer)*h*.04-Math.sin(i*.54+layer)*h*.025;c.lineTo(xx,yy);}c.lineTo(w,h);c.lineTo(0,h);c.fill();
 }
 const cam=state.distance,base=roadCenter(t,cam),slope=roadSlope(t,cam),height=roadHeight(t,cam);
 function project(ahead,lateral=0){const z=ahead+7,scale=.95/z;return {x:w*.5+(roadCenter(t,cam+ahead)-base-slope*ahead+lateral*3.6-state.x*1.08)*scale*w*.5,y:horizon+(5.5+height-roadHeight(t,cam+ahead))*scale*h*.65,r:3.6*scale*w*.5,scale};}
 const segments=[];
 for(let i=0;i<90;i++){const a=-2+i*3,b=a+3;segments.push({a,b,near:project(a),far:project(b)});}
 // Far to near: near road and hills naturally cover distant objects.
 for(let i=segments.length-1;i>=0;i--){const {a,b,near:n,far:f}=segments[i];if(n.y<0||f.y>h||n.y<f.y)continue;const stripe=Math.floor((cam+a)/12)%2;
  poly(c,t.grass[stripe],[[0,f.y],[w,f.y],[w,n.y+1],[0,n.y+1]]);
  poly(c,stripe?t.edge:t.accent,[[f.x-f.r*1.08,f.y],[f.x+f.r*1.08,f.y],[n.x+n.r*1.08,n.y+1],[n.x-n.r*1.08,n.y+1]]);
  poly(c,t.road,[[f.x-f.r,f.y],[f.x+f.r,f.y],[n.x+n.r,n.y+1],[n.x-n.r,n.y+1]]);
  if(stripe)for(const lane of [-.34,.34])poly(c,'#f6edcfb0',[[f.x+f.r*(lane-.012),f.y],[f.x+f.r*(lane+.012),f.y],[n.x+n.r*(lane+.012),n.y+1],[n.x+n.r*(lane-.012),n.y+1]]);
 }
 // Place objects and roadside decoration in a single depth-sorted pass.
 const sprites=[];
 for(let n=Math.floor(cam/24);n<Math.floor(cam/24)+12;n++){const ahead=n*24-cam;for(const side of [-1,1])sprites.push({ahead,x:side*(1.45+(n%3)*.14),type:t.id==='markt'&&n%3===0?'stall':'tree',seed:n+side});}
 for(let i=state.cursor;i<state.objects.length;i++){const o=state.objects[i],ahead=o.distance-cam;if(ahead>260)break;if(ahead>=-3)sprites.push({ahead,x:o.x,type:o.type,seed:o.id});}
 if(state.track.length-cam<260)sprites.push({ahead:state.track.length-cam,x:0,type:'finish',seed:0});
 sprites.sort((a,b)=>b.ahead-a.ahead);
 for(const obj of sprites){const p=project(obj.ahead,obj.x);if(p.y<horizon-15||p.y>h+50)continue;const size=clamp(p.scale*w*.7,1,w*.48),x=p.x,y=p.y;c.save();
  if(obj.type==='tree'){
   ellipse(c,x,y,size*.38,size*.10,'#264c3b25');c.fillStyle='#867450';c.fillRect(x-size*.055,y-size*.95,size*.11,size*.95);
   ellipse(c,x,y-size*.92,size*.40,size*.52,t.id==='markt'?'#3d6e67':'#407e66');ellipse(c,x-size*.22,y-size*.80,size*.24,size*.30,t.id==='markt'?'#4e8873':'#5b9c71');
   for(let j=0;j<3;j++)fruit(c,x+(j-1)*size*.18,y-size*(.68+(j%2)*.35),size*.13,t.fruit);
  }else if(obj.type==='stall'){
   c.fillStyle='#b38263';round(c,x-size*.6,y-size*.55,size*1.2,size*.5,size*.03);c.fill();
   c.fillStyle='#f8dcaa';c.fillRect(x-size*.55,y-size*1.02,size*.04,size*.57);c.fillRect(x+size*.51,y-size*1.02,size*.04,size*.57);
   poly(c,'#ed916d',[[x-size*.7,y-size*.97],[x+size*.7,y-size*.97],[x+size*.5,y-size*1.3],[x-size*.5,y-size*1.3]]);
   for(let j=-2;j<=2;j++){fruit(c,x+j*size*.18,y-size*.57,size*.15,'orange');ellipse(c,x+j*size*.21,y-size*1.05,size*.035,size*.035,'#ffe5ac');}
  }else if(obj.type==='fruit'){
   ellipse(c,x,y,size*.24,size*.08,'#233d3f25');fruit(c,x,y-size*.3,size*.68,t.fruit);
  }else if(obj.type==='puddle'){
   ellipse(c,x,y,size*.55,size*.13,'#354e6577');ellipse(c,x,y-size*.015,size*.45,size*.08,'#b6e0e0');ellipse(c,x-size*.1,y-size*.02,size*.20,size*.02,'#f4f1d9');
  }else if(obj.type==='crate'){
   ellipse(c,x,y,size*.46,size*.1,'#233e4433');c.fillStyle='#b97c51';round(c,x-size*.42,y-size*.53,size*.84,size*.53,size*.04);c.fill();poly(c,'#d6a875',[[x-size*.42,y-size*.53],[x-size*.29,y-size*.67],[x+size*.49,y-size*.67],[x+size*.42,y-size*.53]]);c.strokeStyle='#efc798';c.lineWidth=Math.max(1,size*.035);for(let j=1;j<3;j++){c.beginPath();c.moveTo(x-size*.4,y-size*.17*j);c.lineTo(x+size*.4,y-size*.17*j);c.stroke();}c.beginPath();c.moveTo(x-size*.38,y-size*.48);c.lineTo(x+size*.36,y-size*.06);c.stroke();
  }else if(obj.type==='finish'){
   const r=p.r;c.fillStyle='#fff1d3';c.fillRect(x-r*1.03,y-size*1.3,size*.045,size*1.3);c.fillRect(x+r*.98,y-size*1.3,size*.045,size*1.3);
   for(let j=0;j<10;j++)for(let row=0;row<2;row++){c.fillStyle=(j+row)%2?'#284a53':'#fff3d9';c.fillRect(x-r+j*r*.2,y-size*1.3+row*size*.12,r*.2+1,size*.12+1);}
  }c.restore();
 }
 const playerX=w*.5+state.x*w*.171,playerY=h*.926;
 const lean=calm?0:clamp((state.x-(drawScene.lastX??state.x))*.8,-.06,.06);drawScene.lastX=state.x;
 van(c,playerX,playerY,Math.min(w*.17,h*.22),driver,lean);
 if(Math.abs(state.x)>1&&!calm){c.globalAlpha=.4;for(let i=0;i<5;i++)ellipse(c,playerX+(Math.sin(now*.005+i)*w*.03),playerY+i*3,w*.01*(1+i*.15),h*.006,'#e9d7aa');c.globalAlpha=1;}
 if(state.invulnerable>0&&!calm){c.fillStyle='#ed68571c';c.fillRect(0,0,w,h);}
 // Subtle vignette keeps attention on the road.
 const vignette=c.createLinearGradient(0,h*.8,0,h);vignette.addColorStop(0,'#163e4700');vignette.addColorStop(1,'#163e4740');c.fillStyle=vignette;c.fillRect(0,h*.8,w,h*.2);
}
