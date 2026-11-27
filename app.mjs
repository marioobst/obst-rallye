import './site.mjs';
import {TRACKS,createRace,advanceRace,raceResult,clamp} from './engine.mjs';
import {drawScene} from './render.mjs';
import {readRecords,writeRecords,eraseRecords} from './storage.mjs';
const $=id=>document.getElementById(id),canvas=$('race-canvas'),stage=$('race-stage');
const format=seconds=>{const n=Math.round(seconds*100);return Math.floor(n/6000)+':'+String(Math.floor(n/100)%60).padStart(2,'0')+'.'+String(n%100).padStart(2,'0');};
let race=createRace(),driver='mario',phase='ready',target=0,held=new Set(),drag=null,raf=0,last=0,acc=0,count=0,noticeUntil=0;
let records={},remember=false,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,sound=false,audio;
try{const loaded=readRecords(localStorage);if(loaded){records=loaded;remember=true;}}catch{}
$('remember-records').checked=remember;$('calm-effects').checked=calm;
function playTone(type){if(!sound)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume();const o=audio.createOscillator(),g=audio.createGain(),at=audio.currentTime;o.type=type==='bump'?'triangle':'sine';o.frequency.setValueAtTime(type==='fruit'?740:type==='bump'?100:520,at);o.frequency.exponentialRampToValueAtTime(type==='fruit'?1100:180,at+.12);g.gain.setValueAtTime(.045,at);g.gain.exponentialRampToValueAtTime(.001,at+.16);o.connect(g);g.connect(audio.destination);o.start();o.stop(at+.18);}catch{}}
function render(){drawScene(canvas,race,{driver,calm,now:performance.now()});}
function resize(){const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.6);canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);render();}
new ResizeObserver(resize).observe(canvas);
function hud(){
 $('hud-time').textContent=format(race.time);$('hud-fruits').textContent=race.fruits;$('hud-speed').textContent=Math.round(race.speed*.7);
 const progress=Math.min(100,Math.floor(race.distance/race.track.length*100));$('progress-fill').style.width=progress+'%';document.querySelector('.progress-track').setAttribute('aria-valuenow',progress);
 if(performance.now()>noticeUntil)$('race-message').textContent='';
}
function recordView(){const r=records[race.track.id];$('record-time').textContent=r?format(r.time):'Noch freie Fahrt.';$('record-detail').textContent=r?`${r.medal} · ${r.fruits} Obstkörbe · ${r.crashes} Zusammenstöße`:`Deine Bestzeiten ${remember?'werden in diesem Browser gespeichert.':'gelten für diese Sitzung.'}`;}
function lockOptions(locked){for(const input of document.querySelectorAll('.route-options input,.driver-options input'))input.disabled=locked;}
function stopLoop(){cancelAnimationFrame(raf);raf=0;last=0;acc=0;held.clear();drag=null;}
function notice(text){$('race-message').textContent=text;noticeUntil=performance.now()+1600;}
function overlay(tag,title,description,button,secondary=false){$('overlay-tag').textContent=tag;$('overlay-title').innerHTML=title;$('overlay-description').innerHTML=description;$('start-button').textContent=button;$('overlay-secondary').hidden=!secondary;$('race-overlay').hidden=false;}
function ready(){
 stopLoop();noticeUntil=0;phase='ready';race=createRace(document.querySelector('[name=route]:checked').value);target=0;$('countdown').hidden=true;$('pause-button').disabled=true;$('pause-button').setAttribute('aria-label','Rennen pausieren');$('start-hint').hidden=false;
 lockOptions(false);$('current-route').textContent=race.track.name+' · '+(driver==='mario'?'Mario':'Aik')+' am Steuer';
 overlay('DEINE NÄCHSTE KLEINE AUSZEIT','Der Sommer<br>fährt mit.','Obstkörbe sammeln. Kisten und Pfützen ausweichen.<br>Du lenkst. Wir geben Gas.','Los geht’s');hud();recordView();render();
}
function start(){
 stopLoop();race=createRace(document.querySelector('[name=route]:checked').value);target=0;phase='countdown';count=3;lockOptions(true);$('race-overlay').hidden=true;$('countdown').textContent='3';$('countdown').hidden=false;$('pause-button').disabled=false;$('pause-button').setAttribute('aria-label','Rennen pausieren');canvas.focus({preventScroll:true});last=0;raf=requestAnimationFrame(frame);playTone('start');
}
function pause(){if(phase!=='running'&&phase!=='countdown')return;phase='paused';stopLoop();$('race-message').textContent='';$('countdown').hidden=true;overlay('DIE LIEFERUNG KANN WARTEN.','Kleine Pause.','Deine Runde bleibt hier. Bereit für die nächste Kurve?','Weiterfahren',true);$('start-hint').hidden=true;$('pause-button').setAttribute('aria-label','Rennen fortsetzen');$('race-status').textContent='Rennen pausiert.';}
function resume(){phase='countdown';count=3;$('race-overlay').hidden=true;$('countdown').textContent='3';$('countdown').hidden=false;$('pause-button').setAttribute('aria-label','Rennen pausieren');canvas.focus({preventScroll:true});last=0;raf=requestAnimationFrame(frame);}
function finish(){
 phase='finished';stopLoop();race.speed=0;$('race-message').textContent='';lockOptions(false);$('pause-button').disabled=true;const result=raceResult(race),old=records[race.track.id],best=!old||result.time<old.time;
 if(best){records[race.track.id]=result;if(remember){let saved=false;try{saved=writeRecords(localStorage,records);}catch{}if(!saved){remember=false;$('remember-records').checked=false;$('settings-status').textContent='Speichern ist in diesem Browser nicht möglich. Bestzeiten bleiben in dieser Sitzung.';}}}
 recordView();overlay(result.medal.toUpperCase()+' · '+race.track.name.toUpperCase(),'Frisch ins Ziel!','<span class="result-time">'+format(result.time)+'</span><span class="result-facts">'+result.fruits+' Obstkörbe · '+result.crashes+' Zusammenstöße</span><span class="result-note">'+(best?'Deine neue Bestzeit auf dieser Strecke.':'Eine gute Lieferung. Die nächste Kurve wartet.')+'</span>','Noch eine Runde',true);$('restart-button').hidden=true;$('start-hint').hidden=true;
 $('race-status').textContent=`Ziel erreicht! ${result.medal}. Zeit ${format(result.time)}. ${result.fruits} Obstkörbe. ${result.crashes} Zusammenstöße.`;playTone('finish');render();
}
function frame(time){
 const dt=last?Math.min((time-last)/1000,.05):0;last=time;
 if(phase==='countdown'){count-=dt;const n=Math.ceil(count);$('countdown').textContent=n>0?String(n):'Los!';if(count<=0){phase='running';$('countdown').hidden=true;$('race-status').textContent='Das Rennen läuft.';}}
 else if(phase==='running'){
  acc+=dt;while(acc>=1/60&&phase==='running'){
   const steer=(held.has('right')?1:0)-(held.has('left')?1:0);if(steer)target=clamp(target+steer*2.1/60,-1.22,1.22);
   for(const event of advanceRace(race,target,1/60)){playTone(event);if(event==='fruit'&&race.combo%9===0)notice('Fruchtige Linie! '+race.combo+' am Stück.');if(event==='bump')notice('Kurzer Ruck. Weiter geht’s!');if(event==='finish')finish();}acc-=1/60;
  }
 }
 hud();render();if(phase==='running'||phase==='countdown')raf=requestAnimationFrame(frame);
}
$('start-button').addEventListener('click',()=>{if(phase==='paused')resume();else{$('restart-button').hidden=false;start();}});
$('pause-button').addEventListener('click',()=>{if(phase==='paused')resume();else pause();});
$('restart-button').addEventListener('click',start);$('choose-button').addEventListener('click',()=>{ready();document.querySelector('[name=route]:checked').focus();});
for(const input of document.querySelectorAll('[name=route],[name=driver]'))input.addEventListener('change',()=>{driver=document.querySelector('[name=driver]:checked').value;ready();});
canvas.addEventListener('pointerdown',e=>{if(phase!=='running')return;canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,start:e.clientX,target};});
canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;target=clamp(drag.target+(e.clientX-drag.start)/canvas.getBoundingClientRect().width*3,-1.22,1.22);});
for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,()=>drag=null);
for(const [id,direction] of [['steer-left','left'],['steer-right','right']]){
 const b=$(id);b.addEventListener('pointerdown',e=>{if(phase!=='running')return;b.setPointerCapture(e.pointerId);held.add(direction);});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(name,()=>held.delete(direction));
 // Keyboard/screen-reader activation also makes a discrete, predictable move.
 b.addEventListener('click',e=>{if(e.detail===0&&phase==='running')target=clamp(target+(direction==='left'?-.5:.5),-1.22,1.22);});
}
const directionFor=key=>['ArrowLeft','a','A'].includes(key)?'left':['ArrowRight','d','D'].includes(key)?'right':null;
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]'))return;
 if(e.key==='Escape'&&stage.classList.contains('expanded')){e.preventDefault();toggleExpanded(false);return;}
 if((e.key==='p'||e.key==='P'||e.key==='Escape')&&(phase==='running'||phase==='countdown'||phase==='paused')){e.preventDefault();if(phase==='paused'&&e.key!=='Escape')resume();else pause();return;}
 const dir=directionFor(e.key);if(dir&&stage.contains(document.activeElement)&&(phase==='running'||phase==='countdown')){e.preventDefault();held.add(dir);}
 if(e.key==='Escape'&&stage.classList.contains('expanded'))toggleExpanded(false);
});
document.addEventListener('keyup',e=>{const dir=directionFor(e.key);if(dir)held.delete(dir);});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});window.addEventListener('blur',()=>pause());window.addEventListener('pagehide',()=>{pause();stopLoop();});
document.addEventListener('click',e=>{if(e.target.closest('[data-open]'))pause();},true);
document.addEventListener('focusin',e=>{if((phase==='running'||phase==='countdown')&&!stage.contains(e.target)&&!e.target.closest('#sound-toggle'))pause();});
function toggleExpanded(on=!stage.classList.contains('expanded')){pause();stage.classList.toggle('expanded',on);document.body.classList.toggle('race-expanded',on);$('expand-button').setAttribute('aria-label',on?'Großansicht schließen':'Großansicht öffnen');resize();}
$('expand-button').addEventListener('click',()=>toggleExpanded());
$('sound-toggle').addEventListener('click',()=>{sound=!sound;$('sound-toggle').setAttribute('aria-pressed',sound);$('sound-toggle').setAttribute('aria-label',sound?'Ton ausschalten':'Ton einschalten');$('sound-label').textContent=sound?'Ton an':'Ton aus';if(sound)playTone('start');});
$('calm-effects').addEventListener('change',e=>{calm=e.target.checked;render();});
$('remember-records').addEventListener('change',e=>{
 remember=e.target.checked;let ok=false;try{ok=remember?writeRecords(localStorage,records):eraseRecords(localStorage);}catch{}
 if(!ok){if(remember){remember=false;e.target.checked=false;}$('settings-status').textContent='Dein Browser erlaubt diese Speicheraktion gerade nicht. Bitte nutze gegebenenfalls seine Website-Datenverwaltung.';}
 else $('settings-status').textContent=remember?'Bestzeiten werden jetzt auf diesem Gerät gespeichert.':'Gespeicherte Bestzeiten entfernt. Die aktuelle Sitzung kann weiterlaufen.';recordView();
});
$('delete-records').addEventListener('click',()=>{let ok=false;try{ok=eraseRecords(localStorage);}catch{}if(ok){remember=false;records={};$('remember-records').checked=false;recordView();}$('settings-status').textContent=ok?'Gespeicherte Bestzeiten gelöscht.':'Löschen ist im Browser blockiert. Bitte seine Website-Datenverwaltung verwenden.';});
ready();resize();
