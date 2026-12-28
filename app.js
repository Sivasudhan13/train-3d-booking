const $=id=>document.getElementById(id),C=[['S1 Sleeper',250,0x1f5fa8],['B1 AC 3 Tier',650,0xb8322c],['A1 AC 2 Tier',950,0x2e7d4f],['C1 Chair Car',200,0xd98b12]];
let booked={};try{booked=JSON.parse(localStorage.getItem('pb2')||'{}')}catch(e){}
let seatWin=false,lv=0,step='trip',cur=0,sel=new Set(),inside=0,who='',err='',ride=0,film=false,built=-1,toilet=false;
const RIDES=['Side view','Driver seat','Window seat','Drone view'];
const per=()=>cur===2?6:8,kind=n=>(cur===3?['W','M','A','W','W','M','A','W']:cur===2?['L','U','L','U','SL','SU']:['L','M','U','L','M','U','SL','SU'])[(n-1)%per()],bayOf=n=>Math.floor((n-1)/per()),label=n=>n+' '+kind(n),price=()=>sel.size*C[cur][1],taken=n=>n%7===0||n%5===0||(booked[cur]||[]).includes(n);
function btn(text,fn,cls){const b=document.createElement('button');b.textContent=text;b.onclick=fn;if(cls)b.className=cls;return b}
function el(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function go(s){seatWin=false;if(window.resetOrbit)resetOrbit();if(s==='lift'&&window.liftStart)liftStart();film=false;toilet=false;step=s;err='';if(s==='trip'||s==='coach'){sel.clear();inside=0}render()}
function enter(){sel.clear();inside=per()+1;go('berth')}
function toggle(n){if(taken(n))return;if(sel.has(n)){sel.delete(n)}else{sel.add(n);if(inside)inside=n};render()}
let ac,vol,beat,playing=false;
function noise(sec){const b=ac.createBuffer(1,ac.sampleRate*sec,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const n=ac.createBufferSource();n.buffer=b;return n}
function hit(t,freq,level,len){const n=noise(len),f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.value=freq;g.gain.setValueAtTime(level,t);g.gain.exponentialRampToValueAtTime(.001,t+len);n.connect(f).connect(g).connect(vol);n.start(t)}
function horn(){const t=ac.currentTime;[311,370].forEach(hz=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.value=hz;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.1);g.gain.setValueAtTime(.09,t+1.3);g.gain.linearRampToValueAtTime(0,t+1.6);o.connect(g).connect(vol);o.start(t);o.stop(t+1.7)})}
$('snd').onclick=()=>{
 if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();vol=ac.createGain();vol.gain.value=+opt.vol;vol.connect(ac.destination);
  const n=noise(3),f=ac.createBiquadFilter(),g=ac.createGain();n.loop=true;f.type='lowpass';f.frequency.value=160;g.gain.value=.35;n.connect(f).connect(g).connect(vol);n.start()}
 playing=!playing;clearInterval(beat);
 $('snd').textContent=playing?'🔊 Sound off pannu':'🔇 Sound on pannu';$('snd').setAttribute('aria-pressed',playing);
 if(!playing){ac.suspend();return}
 ac.resume();horn();let count=0;
 beat=setInterval(()=>{const t=ac.currentTime+.05;[0,.13,.42,.55].forEach(o=>hit(t+o,900,.5,.09));if(++count%14===0)horn()},1100);
};
const opt={time:'eve',vol:.8,vendor:true,people:true,shake:true,shadow:true};
try{Object.assign(opt,JSON.parse(localStorage.getItem('pbo')||'{}'))}catch(e){}
$('gear').onclick=()=>$('opts').hidden=!$('opts').hidden;
const markMode=()=>[...$('modes').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===opt.time));
[...$('modes').children].forEach(b=>b.onclick=()=>{$('o_time').value=b.dataset.m;$('o_time').oninput();markMode()});
for(const k in opt){const i=$('o_'+k),box_=i.type==='checkbox';if(box_)i.checked=opt[k];else i.value=opt[k];
 i.oninput=()=>{opt[k]=box_?i.checked:i.value;try{localStorage.setItem('pbo',JSON.stringify(opt))}catch(e){}if(vol)vol.gain.value=+opt.vol;if(window.apply)apply()}}
function render(){markMode();
 const p=$('panel'),row=el('div','','row'),keep=p.dataset.step===step?p.scrollTop:0;p.dataset.step=step;p.textContent='';setTimeout(()=>p.scrollTop=keep);$('hero').hidden=step!=='trip';
 const add=(...a)=>p.append(...a);
 if(step==='trip'){add(el('h2','Chennai Egmore to Rameswaram'),el('p','Berth-a paathutu apram book pannunga.'),btn('Book a berth',()=>go('coach'),'go'),' ',btn('🚢 Palam thirakkum kaatchi',()=>{go('lift')}),' ',btn('Realistic train experience',()=>{ride=1;go('exp')}))}
 if(step==='exp'){add(el('h2','Realistic train experience'),el('p','Palam mela payanam pannunga. View-a maathunga.'));
  RIDES.forEach((n,i)=>{const b=btn(n,()=>{ride=i;film=false;render()});b.setAttribute('aria-pressed',i===ride);row.append(b)});
  row.append(btn('🎬 Cinematic',()=>{film=true;render()},'go'));
  add(row,btn('Horn adi',()=>{if(!playing)$('snd').click();else horn()},'go'),' ',btn('Back',()=>go('trip')))}
 if(step==='lift'){const st=el('p','');st.id='st';add(el('h2','Pamban lift palam'),st);
  ['Full view','Ship view','Train view'].forEach((n,i)=>{const b=btn(n,()=>{lv=i;render()});b.setAttribute('aria-pressed',i===lv);row.append(b)});
  row.append(btn('🌅 Sunset',()=>{opt.time=opt.time==='sunset'?'eve':'sunset';$('o_time').value=opt.time;render()}));
  add(row,btn('Marubadiyum paaru',()=>window.liftStart&&liftStart(),'go'),' ',btn('Back',()=>go('trip')))}
 if(step==='coach'){add(el('h2','Coach select pannunga'));
  C.forEach((c,i)=>{const b=btn(c[0]+' ₹'+c[1],()=>{cur=i;render()});b.setAttribute('aria-pressed',i===cur);row.append(b)});
  add(row,btn(C[cur][0]+' kulla po',enter,'go'),' ',btn('Back',()=>go('trip')))}
 if(step==='berth'){add(el('h2',C[cur][0]+(cur===3?', seat':', berth')+' select pannunga'));
  const g=el('div','','grid');g.style.gridTemplateColumns='repeat('+(per()===8?4:3)+',1fr)';for(let n=1;n<=per()*6;n++){const b=btn(label(n),()=>toggle(n));b.disabled=taken(n);b.setAttribute('aria-pressed',sel.has(n));g.append(b)}
  if(inside&&!toilet)add(el('p','Window-a thottaa window seat view varum.'));add(g);
  const bay=bayOf(inside||per()+1),walk=k=>{inside=k*per()+1;render()};
  if(inside){const a=btn('◀ Munnadi',()=>walk(bay-1)),z=btn('Adutha bay ▶',()=>walk(bay+1));a.disabled=bay===0;z.disabled=bay===5;row.append(a,z)}
  row.append(btn(inside?'Top view':'Ulla po',()=>{inside=inside?0:per()+1;render()}));
  if(sel.size)row.append(btn('Continue ₹'+price(),()=>go('pass'),'go'));
  if(seatWin){p.textContent='';row.textContent='';row.append(btn('Coach-ku thirumbu',()=>{seatWin=false;render()},'go'));add(el('h2','Window seat'),el('p','Viral-a izhuthu suthi paarunga.'),row);return window.sync&&sync()}
  row.append(btn(toilet?'Berth-ku thirumbu':'Indian toilet paaru',()=>{toilet=!toilet;seatWin=false;render()}),btn('Back',()=>go('coach')));p.insertBefore(row,g)}
 if(step==='pass'){add(el('h2','Passenger details'));
  const name=el('input');name.placeholder='Unga peyar';name.setAttribute('aria-label','Passenger name');name.value=who;name.oninput=()=>who=name.value;
  const age=el('input');age.type='number';age.min=1;age.placeholder='Age';age.setAttribute('aria-label','Age');
  row.append(btn('Book ticket ₹'+price(),()=>{
   if(!who.trim()||!(age.value>0)){err.textContent='Peyar-um age-um type pannunga.';return}
   booked[cur]=(booked[cur]||[]).concat([...sel]);try{localStorage.setItem('pb2',JSON.stringify(booked))}catch(e){}
   built=-1;go('ticket')},'go'),btn('Back',()=>go('berth')));
  err=el('p');add(name,age,row,err)}
 if(step==='ticket'){const t=el('div','','ticket');t.append(el('h2','Demo ticket'),el('p',who),el('p','Chennai Egmore to Rameswaram, '+C[cur][0]),el('p','Berth: '+[...sel].map(label).join(', ')),el('p','Total ₹'+price()+' (real payment illa)'));
  add(t,el('p'),btn('Innoru ticket',()=>go('trip'),'go'))}
 $('cine').hidden=!film;
 if(window.sync)sync();
}
try{
const view=$('view'),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.1,500),r=new THREE.WebGLRenderer({antialias:true,alpha:true});
r.setPixelRatio(Math.min(devicePixelRatio,2));view.append(r.domElement);scene.fog=new THREE.Fog(0xcfeaf3,40,140);
scene.add(new THREE.HemisphereLight(0xffffff,0x3a6070,1));const sun=new THREE.DirectionalLight(0xfff0d0,.5);sun.position.set(5,10,8);scene.add(sun);
function box(w,h,d,col,x,y,z,par=scene){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:col}));m.position.set(x,y,z);par.add(m);return m}
const tex=(n,draw)=>{const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
const ripple=tex(256,(g,n)=>{g.fillStyle='#b9d4d8';g.fillRect(0,0,n,n);for(let i=0;i<650;i++){g.strokeStyle=i%3?'rgba(40,90,110,.3)':'rgba(255,255,255,.7)';g.lineWidth=1+i%2;const x=Math.random()*n,y=Math.random()*n,w=6+Math.random()*16;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+w/2,y-3,x+w,y);g.stroke()}});
ripple.repeat.set(24,16);
const seaGeo=new THREE.PlaneGeometry(400,280,110,80);seaGeo.rotateX(-Math.PI/2);
const sea=new THREE.Mesh(seaGeo,new THREE.MeshPhongMaterial({color:0x1b8c9e,map:ripple,specular:0xbfefff,shininess:70}));sea.position.y=-4.6;scene.add(sea);
const foam=[];for(let x=-96;x<=96;x+=6){const f=new THREE.Mesh(new THREE.RingGeometry(1.3,2.1,20),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.4}));f.rotation.x=-Math.PI/2;f.position.set(x,-4.2,0);scene.add(f);foam.push(f)}
function swell(t){const v=seaGeo.attributes.position,k=t/1000;for(let i=0;i<v.count;i++){const x=v.getX(i),z=v.getZ(i);v.setY(i,Math.sin(x*.35+k*1.4)*.22+Math.sin(z*.5+k*1.9)*.16+Math.sin((x+z)*.9+k*2.6)*.07)}v.needsUpdate=true;seaGeo.computeVertexNormals();ripple.offset.set(k*.012,k*.02);foam.forEach((f,i)=>f.scale.setScalar(1+Math.sin(k*2+i)*.12))}
swell(0);
box(121,.4,3.4,0x9a948a,-39.5,-.2,0);box(67,.4,3.4,0x9a948a,66.5,-.2,0);
for(let x=-96;x<=96;x+=6){if(x>21&&x<33)continue;box(1.3,4.6,2.6,0xbdb3a1,x,-2.7,0);box(2,.5,3.8,0x8d8576,x,-.6,0)}
[-.7,.7].forEach(z=>{box(121,.1,.12,0x3a3330,-39.5,.05,z);box(67,.1,.12,0x3a3330,66.5,.05,z)});
for(let x=-60;x<60;x+=1.2)if(x<21||x>33)box(.3,.08,2.2,0x5c4a3a,x,0,0);
const span=new THREE.Group();scene.add(span);box(12,.4,3.4,0x8a9399,27,-.2,0,span);[-.7,.7].forEach(z=>box(12,.1,.12,0x3a3330,27,.05,z,span));for(let x=21.6;x<33;x+=1.2)box(.3,.08,2.2,0x5c4a3a,x,0,0,span);
[-1.8,1.8].forEach(z=>{box(12,.25,.2,0xc9472f,27,.5,z,span);for(let x=21.5;x<=33;x+=1.83){const d=box(.14,1.3,.14,0xc9472f,x,.1,z,span);d.rotation.z=(Math.round((x-21.5)/1.83)%2?1:-1)*.6}});
[20.4,33.6].forEach(x=>{[-2.2,2.2].forEach(z=>box(.6,19,.6,0xd9d5cc,x,4.8,z));box(1.4,1.2,5.2,0xc9472f,x,14.5,0)});
const train=new THREE.Group();scene.add(train);
const spin=[],mat=(c,sh=40)=>new THREE.MeshPhongMaterial({color:c,shininess:sh,specular:0x444444});
function cyl(rad,len,col,x,y,z,par,axis='z'){const m=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,len,18),mat(col,70));if(axis==='z')m.rotation.x=Math.PI/2;if(axis==='x')m.rotation.z=Math.PI/2;m.position.set(x,y,z);par.add(m);return m}
function wheels(g){[-2.6,2.6].forEach(c=>{
 [-.55,.55].forEach(dx=>[-.75,.75].forEach(z=>{const w=new THREE.Group();w.position.set(c+dx,.45,z);g.add(w);spin.push(w);cyl(.36,.14,0x2b2b2b,0,0,0,w);cyl(.25,.17,0x6d6f72,0,0,0,w);box(.4,.06,.2,0x2b2b2b,0,0,0,w);box(.06,.4,.2,0x2b2b2b,0,0,0,w)}));
 [-.92,.92].forEach(z=>{box(1.8,.14,.08,0x23272a,c,.58,z,g);[-.55,.55].forEach(dx=>box(.2,.2,.12,0x3b3f42,c+dx,.45,z,g));[-.12,0,.12].forEach(o=>cyl(.1,.04,0x9a9da0,c,.45+o,z,g,'y'))})})}
const lab=(text,w,h,px,py,pz,par,bg,fg)=>{const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*h/w);const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,256,c.height);g.fillStyle=fg;g.font='bold '+Math.round(c.height*.72)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,128,c.height/2);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(px,py,pz);par.add(m)};
const roof=(len,px,y,par)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(1.22,1.22,len,20,1,false,0,Math.PI),new THREE.MeshLambertMaterial({color:0x8d959b}));m.rotation.z=Math.PI/2;m.scale.x=.45;m.position.set(px,y,0);par.add(m);return m};
function side(name){const c=document.createElement('canvas');c.width=1024;c.height=230;const g=c.getContext('2d'),f=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 f('#1d4e9e',0,0,1024,230);f('#9ec9e8',0,42,1024,92);f('#f2c230',0,172,1024,8);f('#f2c230',0,14,1024,4);
 for(let x=130;x<880;x+=84){f('#d5dade',x-4,52,70,66);f('#122330',x,56,62,58);f('rgba(160,210,235,.35)',x,56,62,20);g.fillStyle='#c5cbd0';for(let y=66;y<112;y+=11)g.fillRect(x,y,62,3);f('#d5dade',x+30,56,3,58)}
 [26,926].forEach(x=>{f('#0f2f66',x-4,26,80,204);f('#1a468f',x,30,72,196);f('#122330',x+14,52,44,58);f('#e8e8e8',x-12,60,4,120);f('#e8e8e8',x+80,60,4,120)});
 g.textAlign='center';f('#f2c230',402,138,220,30);g.fillStyle='#10233f';g.font='bold 24px sans-serif';g.fillText(name,512,161);
 g.fillStyle='#fff';g.font='bold 20px sans-serif';g.fillText('SR 26'+name.length+'47',190,160);g.fillText('MS - RMM',830,160);
 for(let x=8;x<1024;x+=21){f('rgba(255,255,255,.3)',x,30,3,3);f('rgba(0,0,0,.35)',x,190,3,3)}
 for(let x=120;x<900;x+=168)f('rgba(0,0,0,.18)',x,0,2,230);
 const d=g.createLinearGradient(0,180,0,230);d.addColorStop(0,'rgba(90,60,35,0)');d.addColorStop(1,'rgba(90,60,35,.55)');g.fillStyle=d;g.fillRect(0,180,1024,50);
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function body(len,col,par){const h=new THREE.Shape();h.moveTo(-1.2,.9);h.lineTo(1.2,.9);h.lineTo(1.2,2.65);h.quadraticCurveTo(1.05,3.25,0,3.3);h.quadraticCurveTo(-1.05,3.25,-1.2,2.65);h.closePath();
 const m=new THREE.Mesh(new THREE.ExtrudeGeometry(h,{depth:len,bevelEnabled:false,curveSegments:14}),[mat(0x1d4e9e),mat(col,60)]);m.rotation.y=Math.PI/2;m.position.x=-len/2;par.add(m);return m}
const cars=C.map((c,i)=>{const g=new THREE.Group(),shell=new THREE.Group();g.position.x=-i*8.5;train.add(g);g.add(shell);
 const hit=[body(7.9,0x1d4e9e,shell)],map=side(c[0]);
 [1,-1].forEach(d=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(7.9,1.77),new THREE.MeshPhongMaterial({map,shininess:45}));m.position.set(0,1.785,d*1.212);if(d<0)m.rotation.y=Math.PI;shell.add(m);hit.push(m)});
 box(7.7,.12,1.3,0x8d959b,0,3.28,0,shell);for(let x=-3;x<=3;x+=1.2)cyl(.16,.1,0x6f767b,x,3.36,0,shell,'y');
 hit.forEach(m=>m.userData.coach=i);box(8,.2,2.3,0x252b30,0,.8,0,g);
 cyl(.28,2.2,0x23272a,0,.58,.55,g,'x');box(1.5,.45,.8,0x2c3135,.2,.55,-.55,g);
 box(.55,2,1.7,0x151515,4.22,1.9,0,g);[-.7,.7].forEach(z=>cyl(.12,.5,0x55585b,4.25,.9,z,g,'x'));wheels(g);return{g,shell,hit}});
const eng=new THREE.Group();eng.position.x=8;train.add(eng);
const paint=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return new THREE.CanvasTexture(c)};
const panel=(map,w,h,x,y,z,ry=0)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshPhongMaterial({map,shininess:50}));m.position.set(x,y,z);m.rotation.y=ry;eng.add(m)};
const hood=paint(1024,300,g=>{g.fillStyle='#7a1f24';g.fillRect(0,0,1024,300);g.fillStyle='#f2c230';g.fillRect(0,190,1024,42);
 for(let x=8;x<1024;x+=102){g.strokeStyle='#3b0d10';g.lineWidth=4;g.strokeRect(x,20,92,260);g.fillStyle='#2a080b';for(let y=36;y<150;y+=12)g.fillRect(x+10,y,72,5);g.fillStyle='#c9cdd0';g.fillRect(x+76,165,6,18)}
 const d=g.createLinearGradient(0,220,0,300);d.addColorStop(0,'rgba(20,10,5,0)');d.addColorStop(1,'rgba(20,10,5,.65)');g.fillStyle=d;g.fillRect(0,220,1024,80)});
const cab=paint(256,340,g=>{g.fillStyle='#7a1f24';g.fillRect(0,0,256,340);g.fillStyle='#f2c230';g.fillRect(0,230,256,45);[20,136].forEach(x=>{g.fillStyle='#ddd';g.fillRect(x-5,45,110,110);g.fillStyle='#14303f';g.fillRect(x,50,100,100);g.fillStyle='rgba(180,220,240,.4)';g.fillRect(x,50,100,28)});g.fillStyle='#fff';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText('WDM 3A 14127',128,215)});
const nose=paint(256,180,g=>{g.fillStyle='#f2c230';g.fillRect(0,0,256,180);g.fillStyle='#7a1f24';for(let x=-200;x<300;x+=56){g.beginPath();g.moveTo(x,180);g.lineTo(x+28,180);g.lineTo(x+128,80);g.lineTo(x+100,80);g.fill()}g.fillStyle='#111';g.font='bold 40px sans-serif';g.textAlign='center';g.fillText('14127',128,55)});
box(7.8,.22,2.4,0x1d1f21,0,.92,0,eng);
box(4.3,1.35,1.5,0x7a1f24,-1.2,1.7,0,eng);roof(4.3,-1.2,2.37,eng).scale.set(.3,1,.63);
[1,-1].forEach(d=>panel(hood,4.3,1.3,-1.2,1.69,d*.756,d<0?Math.PI:0));
box(1.6,2.1,2.3,0x7a1f24,1.75,2.08,0,eng);roof(1.75,1.75,3.12,eng).scale.z=.95;
[1,-1].forEach(d=>panel(cab,1.6,2.1,1.75,2.08,d*1.156,d<0?Math.PI:0));
[-.55,.55].forEach(z=>box(.04,.5,.8,0x14303f,2.56,2.75,z,eng));
box(1.2,1.25,1.7,0x7a1f24,3.15,1.66,0,eng);panel(nose,1.7,1.2,3.756,1.64,0,Math.PI/2);
cyl(.17,.12,0xfff6c0,3.8,2.42,0,eng,'x');[-.6,.6].forEach(z=>{cyl(.09,.08,0xfff6c0,3.8,2.1,z,eng,'x');cyl(.07,.35,0x8b8f93,4,.92,z,eng,'x');cyl(.2,.08,0x555a5e,4.2,.92,z,eng,'x')});
for(let i=0;i<4;i++){const bar=box(.06,.08,2.2-i*.1,0xf2c230,3.95+i*.04,.66-i*.14,0,eng)}
[-1.15,1.15].forEach(z=>{box(4.8,.04,.04,0xf5f5f5,-1.35,1.82,z,eng);for(let x=-3.7;x<=1;x+=.78)box(.035,.8,.035,0xf5f5f5,x,1.43,z,eng);[.55,.3].forEach(y=>box(.6,.04,.28,0x777777,2.9,y,z,eng));[2.5,3.7].forEach(x=>box(.035,1.1,.035,0xf5f5f5,x,1.6,z,eng))});
[-2.6,-1.2,.1].forEach(x=>{cyl(.45,.1,0x2c2f32,x,2.67,0,eng,'y');for(let j=0;j<3;j++){const f=box(.8,.02,.07,0x777b7e,x,2.73,0,eng);f.rotation.y=j*1.05}});
cyl(.18,.35,0x222222,.65,2.8,0,eng,'y');[-.2,.2].forEach(z=>cyl(.07,.4,0xc9ccce,2.1,3.45,z,eng,'x'));
cyl(.45,2.3,0x23272a,0,.55,0,eng,'x');wheels(eng);
[-2.6,2.6].forEach(c=>[-.75,.75].forEach(z=>{const w=new THREE.Group();w.position.set(c,.45,z);eng.add(w);spin.push(w);cyl(.25,.17,0x6d6f72,0,0,0,w);box(.4,.06,.2,0x2b2b2b,0,0,0,w)}));
const puffs=Array.from({length:14},(_,i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.35,10,8),new THREE.MeshLambertMaterial({color:0x777d82,transparent:true}));scene.add(m);return m});
const room=new THREE.Group(),lid=new THREE.Group(),lidEnds=new THREE.Group();let berths=[];const fans=[];
const breathers=[];
function person(n,side,t){const g=new THREE.Group(),skin=[0xb97a55,0x9c6644,0xcf9a70][n%3],shirt=[0x9e2a2b,0x2d6a4f,0xc77d0e,0x6a3d8f,0x1d6f87][n%5],pant=[0x2b3448,0x4d3d30][n%2],hair=0x120c09,woman=n%2===1;
 const soft=c=>new THREE.MeshStandardMaterial({color:c,roughness:.75});
 const ball=(rad,col,x,y,z,par=g,sc)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(rad,20,16),soft(col));m.position.set(x,y,z);if(sc)m.scale.set(...sc);par.add(m);return m};
 const limb=(a,b,r1,r2,col,par=g)=>{const u=new THREE.Vector3(...a),v=new THREE.Vector3(...b),d=v.clone().sub(u),m=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,d.length(),14),soft(col));m.position.copy(u).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());par.add(m);ball(r1,col,...a,par);ball(r2,col,...b,par)};
 const torso=()=>{const m=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[.1,0],[.085,.12],[.12,.26],[.105,.33],[.035,.37],[0,.37]].map(q=>new THREE.Vector2(...q)),20),soft(shirt));m.scale.z=.68;g.add(m);return m};
 const head=()=>{const h=new THREE.Group();g.add(h);ball(.085,skin,0,0,0,h,[.95,1.15,1]);ball(.092,hair,0,.022,-.018,h,[1,1.08,1]);
  [-.03,.03].forEach(x=>{ball(.009,0x1a120e,x,.008,.082,h);box(.028,.006,.008,hair,x,.032,.083,h)});ball(.014,skin,0,-.018,.087,h);box(.035,.007,.008,0x7a3b34,0,-.05,.079,h);
  [-.083,.083].forEach(x=>ball(.018,skin,x,0,0,h,[.5,1,.7]));if(woman){ball(.055,hair,0,-.04,-.09,h);ball(.006,0xc0262c,0,.048,.084,h)}else box(.04,.009,.008,hair,0,-.035,.085,h);return h};
 const sit=t==='SIT'||t==='SL'&&n%2===1;
 if(sit){const chest=torso();chest.position.y=.1;breathers.push(chest);
  limb([0,.45,0],[0,.52,0],.033,.032,skin);head().position.set(0,.6,.005);
  [-.065,.065].forEach(x=>{limb([x,.11,0],[x,.12,.31],.065,.048,pant);limb([x,.12,.31],[x,-.25,.34],.046,.033,pant);ball(.045,0x1d1d1d,x,-.29,.38,g,[1,.6,1.7])});
  [-.13,.13].forEach(x=>{limb([x,.4,0],[x*1.15,.25,.05],.038,.03,shirt);limb([x*1.15,.25,.05],[x*.4,.17,.22],.028,.02,skin);ball(.026,skin,x*.35,.165,.24,g,[1,.7,1.2])});
  if(woman){limb([-.1,.42,.07],[.09,.14,.09],.025,.05,0xd9a441);limb([0,.13,.04],[0,.1,.25],.12,.1,shirt)}}
 else{const h=head();h.position.set(0,.11,-.5);h.rotation.x=-Math.PI/2;box(.3,.07,.2,0xf2efe6,0,.03,-.52,g);
  const chest=torso();chest.rotation.x=-Math.PI/2;chest.position.set(0,.09,-.01);breathers.push(chest);
  [-.06,.06].forEach(x=>{limb([x,.07,-.02],[x,.07,.55],.055,.035,pant);ball(.026,skin,x,.06,.59,g,[1,1,1.5])});
  const cloth=[0xded6bf,0x7e2b36,0x355f7d][n%3],q=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.68,24,1,false,Math.PI/2,Math.PI),soft(cloth));q.rotation.x=Math.PI/2;q.scale.z=.62;q.position.set(0,.07,.2);g.add(q);q.rotation.set(Math.PI/2,0,0);breathers.push(q);
  limb([.12,.13,-.3],[.05,.21,-.1],.03,.022,skin);if(side){g.rotation.y=Math.PI/2;g.scale.z=.9}}
 g.userData.sit=sit;return g}
function openWall(c){
 box(8,.63,.06,c,0,1.205,-1.2,room);box(8,.48,.06,c,0,2.32,-1.2,room);
 for(let k=0;k<=6;k++){const x=-3.9+k*1.3;box(k%6?.3:.45,.56,.06,c,x,1.8,-1.2,room);}
 for(let k=0;k<6;k++){const x=-3.25+k*1.3;[1.52,2.08].forEach(y=>box(1.08,.05,.1,0x8f989d,x,y,-1.18,room));[-.52,0,.52].forEach(o=>box(.035,.56,.08,0x8f989d,x+o,1.8,-1.18,room))}
 [-2.6,0,2.6].forEach(x=>{const l=new THREE.PointLight(0xffdfae,.28,4.5);l.position.set(x,2.35,.2);room.add(l)});
}
function finish(){
 [...room.children,...lid.children].forEach(o=>{if(!o.isMesh||!o.material.color)return;const hex=o.material.color.getHex();
  if(hex===0xa9dcf2){o.material.transparent=true;o.material.opacity=.1;o.material.depthWrite=false;o.castShadow=false}
  if(hex===0xdfe3e0)o.material=new THREE.MeshBasicMaterial({color:0xe6e2d4})});
}
function chair(){
 const wall=0xe9e4d2;openWall(wall);box(8,.05,2.4,0x6d7a70,0,.93,0,room);box(8,.3,.06,wall,0,1.05,1.2,room);
 box(8,1.35,.06,wall,0,1.88,1.22,lid);box(8,.06,2.45,0xdfe3e0,0,2.58,0,lid);
 [-1.16,1.185].forEach((z,w)=>{for(let k=0;k<6;k++){const x=-3.25+k*1.3,par=w?lid:room;box(1.05,.55,.03,0xa9dcf2,x,1.8,z,par);[1.64,1.8,1.96].forEach(y=>box(1.05,.022,.03,0xaeb6bb,x,y,z+(w?-.02:.02),par))}});
 [-.95,.95].forEach(z=>{box(7.8,.03,.34,0xaeb6bb,0,2.3,z,room);for(let k=0;k<7;k++)box(.36,.16,.28,[0x6b2330,0x1f3a5f,0x333333][k%3],-3.4+k*1.1,2.4,z,room)});
 for(let k=0;k<6;k++)box(.5,.03,.1,0xffffe8,-3.25+k*1.3,2.54,0,lid);
 for(let n=1;n<=48;n++){const j=(n-1)%8,x=-3.25+bayOf(n)*1.3+(j<4?-.32:.33),z=[-.93,-.48,-.03,.95][j%4];
  const m=box(.42,.12,.4,0x1f4f86,x,1.3,z,room);m.userData={n,x,y:1.3,side:z>0};berths.push(m);
  const part=(w,h,d,dx,dy,c)=>{const q=box(w,h,d,c||0x1f4f86,dx,dy,0,m);if(!c)q.material=m.material};
  part(.1,.66,.4,-.23,.36);part(.11,.16,.26,-.21,.72,0xf4f4f0);part(.34,.05,.04,0,.2,0x333333);part(.05,.34,.3,0,-.22,0x555a5e);
  if(taken(n)){const who=person(n,false,'SIT');who.position.set(x-.08,1.32,z);who.rotation.y=who.userData.base=Math.PI/2;who.scale.setScalar(.92);room.add(who)}}
}
let linen,wool;
function bedding(m,side){
 if(!linen){linen=tex(128,(g,n)=>{g.fillStyle='#f6f5ef';g.fillRect(0,0,n,n);for(let i=0;i<70;i++){g.strokeStyle=i%2?'rgba(120,120,110,.13)':'rgba(255,255,255,.8)';g.lineWidth=1+i%3;const x=Math.random()*n,y=Math.random()*n;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+14,y+6,x+30,y+(i%5)-2);g.stroke()}g.fillStyle='#7d9bc4';g.fillRect(0,8,n,3);g.fillRect(0,n-11,n,3)});
  wool=tex(128,(g,n)=>{g.fillStyle='#6e3b32';g.fillRect(0,0,n,n);for(let i=0;i<1800;i++){g.fillStyle=i%2?'rgba(0,0,0,.18)':'rgba(255,220,190,.14)';g.fillRect(Math.random()*n,Math.random()*n,2,2)}g.fillStyle='#d9b48a';g.fillRect(0,20,n,6);g.fillRect(0,34,n,3)})}
 const set=new THREE.Group();set.name='bed';m.add(set);
 const cloth=map=>new THREE.MeshStandardMaterial({map,roughness:.95});
 const slab=(w,h,d,map,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),cloth(map));o.position.set(x,y,z);o.receiveShadow=true;set.add(o)};
 const pillow=(x,z)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(.5,24,16),cloth(linen));o.scale.set(side?.22:.34,.1,side?.34:.22);o.position.set(x,.11,z);set.add(o)};
 if(side){slab(.94,.014,.36,linen,0,.062,0);pillow(-.47,0);slab(.2,.04,.34,wool,.45,.09,0);slab(.19,.035,.33,wool,.45,.128,0)}
 else{slab(.33,.014,1.16,linen,0,.062,0);slab(.012,.09,1.16,linen,.205,.015,0);pillow(0,-.55);slab(.32,.04,.24,wool,0,.09,.55);slab(.31,.035,.23,wool,0,.128,.55)}
}
function build(){const made=built!==cur;buildCoach();if(made&&cur!==3)finish()}
function buildCoach(){
 if(built===cur)return;built=cur;room.clear();breathers.length=0;lid.clear();berths=[];room.add(lid);lid.add(lidEnds);fans.length=0;
 if(cur===3){chair();finish();return}
 for(let k=0;k<6;k++){const x=-3.25+k*1.3;
  box(.2,.14,.02,0xd9d5c4,x+.3,1.5,-1.16,room);[-.05,.05].forEach(o=>box(.04,.05,.02,0x2a2a2a,x+.3+o,1.5,-1.15,room));
  box(.34,.24,.5,[0x6b2330,0x1f3a5f,0x333333][k%3],x-.38,1.07,-.3,room);box(.14,.03,.1,0x111111,x-.38,1.21,-.3,room);box(.42,.18,.4,0x8a6a3b,x+.4,1.04,-.6,room);
  const bottle=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.18,12),new THREE.MeshPhongMaterial({color:0x9fd8ef,transparent:true,opacity:.75}));bottle.position.set(x+.05,1.53,-.92);room.add(bottle);box(.04,.03,.04,0x1d5fb4,x+.05,1.64,-.92,room);
  [-.09,.09].forEach(o=>box(.022,1.2,.022,0xc3c9cc,x+.65+o*.2,1.65,.3+o,room));for(let q=0;q<4;q++)box(.02,.02,.2,0xc3c9cc,x+.65,1.25+q*.28,.3,room);
  const plate=(text,w,px,py,pz,ry)=>{lab(text,w,.11,px,py,pz,room,'#1d3f72','#ffffff');room.children[room.children.length-1].rotation.y=ry};
  const f=k*per()+1,half=per()/2;plate(f+'-'+(f+half-1),.34,x-.6,2.42,.305,0);plate((f+half)+'-'+(f+2*half-1),.34,x+.6,2.42,.305,0);
  if(cur===2)[-.62,.62].forEach(o=>{for(let q=0;q<5;q++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.03,.035,1.45,8),mat(q%2?0x7d2e3a:0x8f3a47,5));c.position.set(x+o*.92+q*.035*(o<0?1:-1),1.75,.34);room.add(c)}});
 }
 box(.3,.1,.02,0xc0262c,0,2.3,-1.16,room);lab('CHAIN PULL',.5,.09,0,2.18,-1.155,room,'#f4f1e6','#a01c1c');
 const floorMap=tex(128,(g,n)=>{g.fillStyle='#6d7a70';g.fillRect(0,0,n,n);for(let i=0;i<900;i++){g.fillStyle=['#8d998f','#55605a','#b7b9a8'][i%3];g.fillRect(Math.random()*n,Math.random()*n,2,2)}});floorMap.repeat.set(12,4);
 const floorMesh=box(7.98,.012,2.38,0xffffff,0,.962,0,room);floorMesh.material.map=floorMap;
 const lam=tex(128,(g,n)=>{g.fillStyle='#e8e6da';g.fillRect(0,0,n,n);for(let i=0;i<500;i++){g.fillStyle='rgba(90,120,110,.14)';g.fillRect(Math.random()*n,Math.random()*n,3,1)}});

 const wall=0xe9e4d2,steel=0xaeb6bb,blue=0x1f4f86;
 const grain=tex(128,(g,n)=>{g.fillStyle='#eee';g.fillRect(0,0,n,n);for(let i=0;i<1400;i++){g.fillStyle=i%2?'rgba(0,0,0,.08)':'rgba(255,255,255,.5)';g.fillRect(Math.random()*n,Math.random()*n,1.5,1.5)}g.strokeStyle='rgba(0,0,0,.35)';g.setLineDash([5,4]);g.strokeRect(9,9,n-18,n-18);g.beginPath();g.moveTo(0,n/3);g.lineTo(n,n/3);g.moveTo(0,n*2/3);g.lineTo(n,n*2/3);g.stroke()});
 const windowAt=(x,w,z,d,par)=>{box(w,.55,.03,0xa9dcf2,x,1.8,z,par);[1.62,1.74,1.86,1.98].forEach(y=>box(w,.022,.03,steel,x,y,z+d,par))};
 openWall(wall);box(8,.05,2.4,0x6f7d82,0,.93,0,room);box(8,.3,.06,wall,0,1.05,1.2,room);
 box(8,1.35,.06,wall,0,1.88,1.22,lid);box(8,.06,2.45,0xdfe3e0,0,2.58,0,lid);
 for(let k=0;k<=6;k++)box(.05,1.65,1.48,0xc9d6d2,-3.9+k*1.3,1.73,-.44,room);
 for(let k=0;k<6;k++){const x=-3.25+k*1.3;
  windowAt(x,1,-1.17,.02,room);box(.3,.04,.4,steel,x,1.42,-.95,room);
  windowAt(x,.8,1.185,-.02,lid);
  [-.32,.32].forEach(fx=>{const ring=(rad,y)=>{const o=new THREE.Mesh(new THREE.TorusGeometry(rad,.008,6,24),mat(0x8b9296,60));o.rotation.x=Math.PI/2;o.position.set(x+fx,y,-.3);lid.add(o)};ring(.19,2.42);ring(.11,2.4);ring(.19,2.5);
   for(let q=0;q<4;q++){const w=box(.38,.008,.008,0x8b9296,x+fx,2.41,-.3,lid);w.rotation.y=q*.785}
   const blades=new THREE.Group();blades.position.set(x+fx,2.46,-.3);lid.add(blades);for(let q=0;q<3;q++){const h=new THREE.Group();h.rotation.y=q*2.09;blades.add(h);box(.14,.008,.06,0x4a5054,.08,0,0,h)}fans.push(blades)});
  box(.5,.03,.1,0xffffe8,x,2.54,.5,lid);
  [-.42,.42].forEach(dx=>{box(.02,1.1,.02,steel,x+dx*.55,1.95,.24,room)});room.children.forEach(o=>{if(o.geometry&&o.geometry.parameters&&o.geometry.parameters.width===.05&&o.geometry.parameters.height===1.65)o.material.map=lam});
  for(let j=0;j<per();j++){const n=k*per()+j+1,t=kind(n),side=t[0]==='S',y={L:1.25,M:1.72,U:2.17}[t.slice(-1)];
   const dx=(j<per()/2?-.42:.42),bx=side?x:x+dx,z=side?.95:-.45;
   const m=box(side?1.2:.4,.11,side?.44:1.45,blue,bx,y,z,room);m.userData={n,x:bx,y,side};berths.push(m);
   m.material.map=grain;bedding(m,side);
   if(taken(n)){m.getObjectByName('bed').children.slice(-2).forEach(o=>o.visible=false);const who3=person(n,side,t);if(who3.userData.sit)m.getObjectByName('bed').children.forEach(o=>o.visible=false);if(who3.userData.sit){who3.position.set(bx,y+.01,.86);who3.rotation.y=who3.userData.base=Math.PI}else who3.position.set(bx,y+.065,z);room.add(who3)}
   const roll=(len,ax,px,pz)=>{const r=new THREE.Mesh(new THREE.CylinderGeometry(.062,.062,len,14),m.material);r.rotation[ax]=Math.PI/2;r.position.set(px,0,pz);m.add(r)};
   if(side){roll(1.2,'z',0,-.22);roll(1.2,'z',0,.22)}else{roll(1.45,'x',-.2,0);roll(1.45,'x',.2,0)}
   if(!side&&t!=='L')[-.6,.2].forEach(cz=>box(.018,2.55-y,.018,0x777f85,bx+(dx<0?.21:-.21),(2.55+y)/2,cz,room));
   if(!side&&t==='L')box(.07,.55,1.45,0x1a426f,x+dx*1.45,y+.3,z,room);
   }
 }
}
r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
sun.color.set(0xffd9a0);sun.intensity=.9;sun.castShadow=true;sun.shadow.mapSize.set(2048,1024);sun.shadow.bias=-.001;Object.assign(sun.shadow.camera,{left:-35,right:35,top:20,bottom:-20,near:1,far:80});scene.add(sun.target);
train.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});scene.children.forEach(o=>{if(o.isMesh&&o!==sea){o.receiveShadow=true}});
const skyMap=tex(1024,(g,n)=>{const d=g.createLinearGradient(0,0,0,n/2);d.addColorStop(0,'#2f7fc4');d.addColorStop(.65,'#9fd0ee');d.addColorStop(1,'#ffdcae');g.fillStyle=d;g.fillRect(0,0,n,n);for(let i=0;i<500;i++){const k=i%25,x=(k*173)%n+Math.random()*90,y=170+(k*59)%230+Math.random()*18,R=8+Math.random()*22,c=g.createRadialGradient(x,y,0,x,y,R);c.addColorStop(0,'rgba(255,255,255,.35)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(x-R,y-R,R*2,R*2)}});
const sky=new THREE.Mesh(new THREE.SphereGeometry(300,32,20),new THREE.MeshBasicMaterial({map:skyMap,side:THREE.BackSide,fog:false}));scene.add(sky);
function island(x,z,rad){const m=new THREE.Mesh(new THREE.CylinderGeometry(rad*.8,rad,1.4,24),mat(0xd9bd83,5));m.position.set(x,-4.3,z);scene.add(m);
 for(let i=0;i<9;i++){const a=i*2.4,px=x+Math.cos(a)*rad*.6*(i%3+1)/3,pz=z+Math.sin(a)*rad*.6*(i%3+1)/3;cyl(.18,3.4,0x7a5a34,px,-2,pz,scene,'y');for(let j=0;j<6;j++){const leaf=box(1.9,.06,.4,0x2e7d3a,0,0,0);leaf.position.set(px+Math.cos(j)*.8,-.4,pz-Math.sin(j)*.8);leaf.rotation.set(0,j,-.35,'YZX')}}}
island(56,-34,11);island(-55,-42,14);island(70,30,9);
[[0xf6c667,2.6],[0xc75b39,2.1],[0xf6e3b0,1.6],[0xd98b12,1.1]].forEach((t,i)=>box(t[1]*1.6,1.3,t[1],t[0],56,-3+i*1.25,-34));
const boats=[[14,-18],[-22,-26],[-8,22],[30,26]].map((q,i)=>{const b=new THREE.Group();b.position.set(q[0],-4.3,q[1]);scene.add(b);box(3,.5,1,[0x1f6fb2,0xb8322c][i%2],0,0,0,b);box(.08,2,.08,0x5c4a3a,0,1.1,0,b);box(1,1.1,.04,0xf4f1e6,.55,1.4,0,b);
 const bow=new THREE.Mesh(new THREE.ConeGeometry(.5,1,4),mat([0x1f6fb2,0xb8322c][i%2]));bow.rotation.z=-Math.PI/2;bow.scale.x=.5;bow.position.x=2;b.add(bow);
 const wake=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[0,0],[-7,1.6],[-6,0],[-7,-1.6]].map(v=>new THREE.Vector2(...v)))),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.45,depthWrite:false}));wake.rotation.x=-Math.PI/2;wake.position.set(-1.4,.14,0);b.add(wake);
 b.userData={x:q[0],v:(i%2?-1:1)*(1.6+i*.4)};b.rotation.y=i%2?Math.PI:0;return b});
const birds=Array.from({length:14},(_,i)=>{const b=new THREE.Group();scene.add(b);
 const white=new THREE.MeshLambertMaterial({color:0xf7f7f4,side:THREE.DoubleSide}),grey=new THREE.MeshLambertMaterial({color:0x8d969e,side:THREE.DoubleSide});
 const oval=(r_,sx,sy,sz,x,y,m)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r_,12,10),m);o.scale.set(sx,sy,sz);o.position.set(x,y,0);b.add(o)};
 const tri=(pts,m,par)=>{const o=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts.map(q=>new THREE.Vector2(...q)))),m);o.rotation.x=Math.PI/2;par.add(o)};
 oval(.14,2.4,.9,.9,0,0,white);oval(.09,1.1,1,1,.36,.06,white);oval(.035,2.6,.7,.7,.5,.05,new THREE.MeshLambertMaterial({color:0xe8a020}));
 tri([[-.26,.05],[-.6,.18],[-.52,0],[-.6,-.18],[-.26,-.05]],white,b);
 b.userData.w=[1,-1].map(d=>{const inner=new THREE.Group(),outer=new THREE.Group();inner.position.z=d*.08;b.add(inner);outer.position.z=d*.5;inner.add(outer);
  tri([[.18,0],[.12,d*.5],[-.14,d*.5],[-.2,0]],white,inner);tri([[.12,0],[-.02,d*.45],[-.2,d*.75],[-.14,0]],grey,outer);return[inner,outer,d]});
 b.scale.setScalar(.85+(i%4)*.12);return b});
{const Z=-80;box(150,.8,10,0xdfc089,0,-4.4,Z);box(150,1.1,3,0xcdb183,0,-4,Z-6);box(150,.3,1.2,0xffffff,0,-4.25,Z+5.3);box(150,.4,2,0x55585c,0,-3.3,Z-6);
 for(let x=-70;x<=70;x+=4.6){const h=3+Math.abs(Math.sin(x*3.7))*5;box(3.4,h,2.5,[0xe9dcc4,0xc98d6b,0xd8d8d0,0xb4573f,0xf0e6d2][Math.abs(Math.round(x))%5],x,-3.4+h/2,Z-10);for(let y=-2.4;y<h-3.8;y+=1)box(2.8,.3,.05,0x40505c,x,y,Z-8.7)}
 for(let i=0;i<10;i++)box(2.3,1.1,2.3,i%2?0xf4f1e8:0xc0362c,18,-3.4+i*1.1,Z-4);box(1.6,1,1.6,0x23333d,18,8,Z-4);box(2,.3,2,0xc0362c,18,8.7,Z-4);
 for(let i=0;i<24;i++){const x=-69+i*6;const um=new THREE.Mesh(new THREE.ConeGeometry(1,.6,10),mat([0xd1342f,0x1f6fb2,0xf2c230,0x2e7d4f][i%4]));um.position.set(x,-2.7,Z+1+(i%3));scene.add(um);box(.1,1.2,.1,0x555555,x,-3.4,Z+1+(i%3));
  box(.3,.9,.3,[0xb8322c,0x1f4f86,0xd98b12][i%3],x+1.7,-3.55,Z+2);box(.3,.3,.3,0xa86f4b,x+1.7,-2.95,Z+2);cyl(.14,3,0x7a5a34,x+3,-2.5,Z-3,scene,'y');
  for(let j=0;j<5;j++){const l=box(1.7,.08,.4,0x2e6f38,0,0,0);l.position.set(x+3+Math.cos(j*1.26)*.7,-1,Z-3-Math.sin(j*1.26)*.7);l.rotation.set(0,j*1.26,-.35,'YZX')}}
 lab('MARINA BEACH',11,1.4,0,-1.7,Z+4,scene,'#10406a','#ffffff')}
const ship=new THREE.Group();ship.visible=false;ship.position.set(27,-4.4,-50);scene.add(ship);
const hull=(w,h,top,col,k=1)=>{const H=new THREE.Shape();H.moveTo(-w*.85,-9*k);H.lineTo(w*.85,-9*k);H.lineTo(w,-6);H.lineTo(w,6);H.quadraticCurveTo(w*.8,11*k,0,13.5*k);H.quadraticCurveTo(-w*.8,11*k,-w,6);H.lineTo(-w,-6);H.closePath();
 const m=new THREE.Mesh(new THREE.ExtrudeGeometry(H,{depth:h,bevelEnabled:true,bevelSize:.15,bevelThickness:.15,curveSegments:20}),mat(col,50));m.rotation.x=Math.PI/2;m.position.y=top;ship.add(m)};
hull(2.8,.7,.6,0x8e1f1a,.97);hull(3,1.45,2.05,0x18243a);hull(3.05,.1,2.22,0xf2f2ee);hull(2.85,.06,2.3,0x6b3f35,.98);
for(let z=-8.5;z<=7;z+=.9)[-2.95,2.95].forEach(x=>{box(.05,.55,.05,0xf2f2ee,x,2.6,z,ship)});[-2.95,2.95].forEach(x=>{box(.05,.05,15.5,0xf2f2ee,x,2.87,-.75,ship);box(.12,.6,.5,0x0c0f14,x*1.02,1.4,8,ship)});
const crate=c=>tex(128,(g,n)=>{g.fillStyle=c;g.fillRect(0,0,n,n);for(let i=0;i<n;i+=11){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(i,6,4,n-12);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(i+4,6,2,n-12)}g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=7;g.strokeRect(3,3,n-6,n-6)});
const crates=['#b4512f','#1f5f99','#2e6d48','#c27f14','#7d858b'].map(c=>new THREE.MeshPhongMaterial({map:crate(c)}));
for(let i=0;i<5;i++)for(let j=0;j<3;j++)for(let k=0;k<1+(i*3+j)%3;k++){const m=box(1.65,.82,2,0xffffff,(j-1)*1.72,2.75+k*.84,-3+i*2.1,ship);m.material=crates[(i+j*2+k*3)%5]}
const shipPanes=tex(256,(g,n)=>{g.fillStyle='#eeeee8';g.fillRect(0,0,n,n);for(let y=30;y<n;y+=62)for(let x=14;x<n-20;x+=34){g.fillStyle='#ffd98a';g.fillRect(x,y,20,24);g.fillStyle='#1b3242';g.fillRect(x+2,y+2,16,20)}});
const house=box(4.4,3,2.4,0xffffff,0,3.8,-6.4,ship);house.material=new THREE.MeshPhongMaterial({map:shipPanes,emissiveMap:shipPanes,emissive:0x333322});
box(6,.25,1.8,0xf2f2ee,0,5.45,-6.2,ship);box(4.6,.7,1.6,0x14303f,0,5.9,-6.2,ship);box(4.9,.15,1.9,0xf2f2ee,0,6.35,-6.2,ship);
cyl(.55,1.8,0xc9472f,0,6.2,-8,ship,'y');cyl(.58,.35,0x111111,0,7.2,-8,ship,'y');[[0,4.8,8.6],[0,8,-6.2]].forEach(q=>{cyl(.07,3.2,0xdddddd,...q,ship,'y');box(1.6,.06,.06,0xdddddd,q[0],q[1]+1,q[2],ship)});
const foamS=new THREE.Mesh(new THREE.PlaneGeometry(9,14),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false}));foamS.rotation.x=-Math.PI/2;foamS.position.set(0,.3,-13);ship.add(foamS);
ship.traverse(o=>{if(o.isMesh&&o!==foamS)o.castShadow=true});
let began=0,phase=-1;
const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
window.liftStart=()=>{began=performance.now();phase=-1};
const loo=new THREE.Group();loo.position.y=40;loo.visible=false;scene.add(loo);
{const steel=new THREE.MeshStandardMaterial({color:0xc9d0d4,metalness:.55,roughness:.35}),china=new THREE.MeshStandardMaterial({color:0xf4f3ec,roughness:.12,side:THREE.DoubleSide});
 const tiles=(base,line,cell,rx,ry)=>{const t=tex(256,(g,n)=>{g.fillStyle=base;g.fillRect(0,0,n,n);for(let i=0;i<2500;i++){g.fillStyle=i%2?'rgba(90,80,60,.07)':'rgba(255,255,255,.14)';g.fillRect(Math.random()*n,Math.random()*n,2,2)}g.strokeStyle=line;g.lineWidth=4;for(let k=0;k<=n;k+=cell){g.beginPath();g.moveTo(k,0);g.lineTo(k,n);g.moveTo(0,k);g.lineTo(n,k);g.stroke()}});t.repeat.set(rx,ry);return new THREE.MeshStandardMaterial({map:t,roughness:.3})};
 const slab=(w,h,d,m,x,y,z)=>{const o=box(w,h,d,0xffffff,x,y,z,loo);o.material=m;return o};
 const wall=tiles('#dfe4da','#a9b2aa',64,2,3),floor=tiles('#7f8a8d','#565f62',42,2,2);
 slab(2,.1,2.4,floor,0,-.05,0);slab(2,2.6,.08,wall,0,1.3,-1.2);slab(2,2.6,.08,wall,0,1.3,1.2);slab(.08,2.6,2.4,wall,-1,1.3,0);slab(.08,2.6,2.4,wall,1,1.3,0);slab(2,.08,2.4,china,0,2.6,0);
 [-1,1].forEach(x=>slab(.04,.9,2.3,steel,x*.95,.45,0));slab(1.9,.9,.04,steel,0,.45,-1.15);
 const bowl=new THREE.Mesh(new THREE.LatheGeometry([[.07,.012],[.18,.03],[.27,.07],[.32,.13],[.38,.135],[.4,.1]].map(q=>new THREE.Vector2(...q)),48),china);bowl.scale.set(.8,1,1.3);bowl.position.z=-.25;loo.add(bowl);
 const hole=cyl(.09,.02,0x0c0f10,0,.02,-.52,loo,'y');hole.scale.z=1.2;
 const water=cyl(.14,.005,0x9fc4cc,0,.035,-.25,loo,'y');water.scale.set(.8,1,1.3);water.material.transparent=true;water.material.opacity=.5;
 [-.46,.46].forEach(x=>{slab(.23,.07,.56,china,x,.11,-.15);for(let i=0;i<7;i++)box(.19,.018,.028,0x99a3a7,x,.152,-.38+i*.078,loo)});
 box(.58,.55,.02,0x8b9499,0,1.9,-1.15,loo);box(.5,.47,.02,0xe6f6ff,0,1.9,-1.135,loo);[1.75,1.85,1.95,2.05].forEach(y=>cyl(.008,.52,0x6f777b,0,y,-1.11,loo,'x'));
 const pipe=(rad,len,x,y,z,ax)=>{const o=cyl(rad,len,0xffffff,x,y,z,loo,ax);o.material=steel;return o};
 pipe(.025,1.1,.8,.85,-1.08,'y');pipe(.03,.22,.7,.55,-1.06,'x');pipe(.045,.07,.62,.62,-1.06,'y');box(.14,.02,.03,0xc0392b,.62,.67,-1.06,loo);
 const mug=new THREE.Mesh(new THREE.CylinderGeometry(.11,.09,.22,24,1,true),steel);mug.material.side=THREE.DoubleSide;mug.position.set(.62,.26,-.9);loo.add(mug);pipe(.012,.12,.48,.3,-.9,'x');
 for(let i=0;i<16;i++){const k=new THREE.Mesh(new THREE.TorusGeometry(.016,.004,6,10),steel);k.position.set(.66,.38+i*.022,-.93-i*.009);k.rotation.y=i%2*1.57;loo.add(k)}
 pipe(.028,.9,-.91,1.05,-.35,'z');
 const basin=new THREE.Mesh(new THREE.SphereGeometry(.24,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2),steel);basin.scale.y=.6;basin.position.set(.72,1.05,-.25);loo.add(basin);pipe(.02,.16,.9,1.14,-.25,'x');
 box(.02,.5,.4,0x9fb8c4,.94,1.6,-.25,loo);
 const lamp=new THREE.PointLight(0xffe6bd,.55,5);lamp.position.set(-.3,2.3,.3);loo.add(lamp);box(.5,.04,.18,0xfff6da,-.3,2.54,.3,loo);
}
[-3.98,3.98].forEach(x=>{box(.06,1.65,.95,0xd8d2bd,x,1.75,.75,lidEnds);box(.08,1.3,.55,0x6d7f86,x,1.6,.75,lidEnds)});
const vendor=new THREE.Group();scene.add(vendor);let legs=[];
{const part=(w,h,d,c,x,y,z,par=vendor)=>box(w,h,d,c,x,y,z,par);
 const round=(r1,r2,h,c,x,y,z,par=vendor)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,16),mat(c,10));m.position.set(x,y,z);par.add(m);return m};
 const ball=(rad,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(rad,18,14),mat(c,10));m.position.set(x,y,z);vendor.add(m)};
 [-.07,.07].forEach(z=>{const leg=new THREE.Group();leg.position.set(0,.5,z);vendor.add(leg);round(.055,.04,.5,0x333a4a,0,-.25,0,leg);part(.16,.05,.09,0x222222,.04,-.5,0,leg);legs.push(leg)});
 round(.13,.1,.42,0xf0ead8,0,.73,0);round(.035,.035,.07,0xa86f4b,0,.97,0);ball(.09,0xa86f4b,0,1.08,0);ball(.093,0x15100c,-.015,1.105,0);[-.03,.03].forEach(z=>ball(.01,0x15100c,.085,1.09,z));part(.015,.012,.07,0x15100c,.087,1.045,0);
 [-.16,.16].forEach(z=>{round(.03,.03,.28,0xf0ead8,.06,.8,z).rotation.z=.9;ball(.03,0xa86f4b,.18,.72,z)});
 part(.28,.04,.42,0x9a9da0,.24,.69,0);for(let i=0;i<6;i++)round(.035,.028,.07,[0xf4f1e6,0xd98b12][i%2],.18+(i%2)*.11,.75,-.14+Math.floor(i/2)*.14);
 round(.09,.09,.26,0xc9ced1,-.02,.7,.24);part(.03,.5,.02,0x7a3b20,0,.82,.14)}
let oy=0,op=0,zm=1,pinch=0,yaw=0,pitch=-.2,drag=null,dragged=false,lastBerth=0,lastCall=0;
const cv=r.domElement,touches=new Map(),spread=()=>{const[a,b]=[...touches.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
const zoomBy=f=>zm=Math.max(.35,Math.min(2.2,zm*f)),indoors=()=>toilet||seatWin||inside&&(step==='berth'||step==='pass');
window.faceWindow=()=>{yaw=0;pitch=-.05};
window.resetOrbit=()=>{oy=op=0;zm=1};
cv.addEventListener('wheel',e=>{e.preventDefault();zoomBy(e.deltaY>0?1.08:.92)},{passive:false});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,e=>{touches.delete(e.pointerId);pinch=0}));
cv.addEventListener('pointerdown',e=>touches.set(e.pointerId,[e.clientX,e.clientY]));
cv.addEventListener('pointermove',e=>{if(!touches.has(e.pointerId))return;touches.set(e.pointerId,[e.clientX,e.clientY]);if(touches.size===2){const d=spread();if(pinch)zoomBy(pinch/d);pinch=d;dragged=true}});
cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];dragged=false;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.abs(dx)+Math.abs(dy)>4)dragged=true;if(!dragged||touches.size>1)return;if(indoors()){yaw-=dx*.007;pitch=Math.max(-1,Math.min(.8,pitch+dy*.005))}else{oy-=dx*.008;op=Math.max(-.7,Math.min(1,op+dy*.005))}drag=[e.clientX,e.clientY]};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
window.berthList=()=>berths;
window.apply=()=>{const t=opt.time,night=t==='night',dusk=t==='sunset',dawn=t==='sunrise';moon.visible=night;
 disc.visible=path.visible=dusk||dawn;disc.position.x=path.position.x=65;if(dawn){disc.position.x=-70;path.position.x=-48}path.rotation.y=dawn?.28:-.28;const map=dusk?duskMap:dawn?dawnMap:night?nightMap:skyMap;if(sky.material.map!==map){sky.material.map=map;sky.material.needsUpdate=true}
 scene.fog.color.set(dawn?0xf3c9bd:dusk?0xe98c62:night?0x16213f:0xcfeaf3);sea.material.color.set(dawn?0x4a8098:dusk?0x3d5a78:night?0x10405a:0x1b8c9e);sea.material.specular.set(dusk?0xffa860:0xbfefff);$('view').style.background=night?'#101c3c':dawn?'#f3c9bd':dusk?'#e98c62':'';
 r.toneMappingExposure=night?.75:1.15;sun.color.set(dawn?0xffc48a:dusk?0xff7a30:t==='eve'?0xffd9a0:night?0x8fa8ff:0xffffff);sun.intensity=night?.25:.9;sun.castShadow=opt.shadow;
 scene.children.forEach(o=>{if(o.isHemisphereLight){o.intensity=night?.55:dusk?.65:1;o.color.set(dusk?0xffb48a:0xffffff)}});
 sky.material.color.set(t==='day'?0xdcefff:0xffffff);
 room.children.forEach(o=>{if(o.userData.sit!==undefined)o.visible=opt.people})};
const duskMap=tex(1024,(g,n)=>{const d=g.createLinearGradient(0,0,0,n/2);[[0,'#1d2b5c'],[.45,'#6b4a8a'],[.72,'#e0675a'],[.88,'#ff9a45'],[1,'#ffd27a']].forEach(c=>d.addColorStop(...c));g.fillStyle=d;g.fillRect(0,0,n,n);for(let i=0;i<260;i++){const x=Math.random()*n,y=250+Math.random()*220;g.fillStyle=i%3?'rgba(120,50,90,.14)':'rgba(255,170,110,.22)';g.beginPath();g.ellipse(x,y,25+Math.random()*60,3+Math.random()*6,0,0,7);g.fill()}});
const glow=tex(256,(g,n)=>{const c=g.createRadialGradient(128,128,0,128,128,128);c.addColorStop(0,'#fffbe0');c.addColorStop(.18,'#ffd060');c.addColorStop(.22,'rgba(255,140,50,.55)');c.addColorStop(1,'rgba(255,90,40,0)');g.fillStyle=c;g.fillRect(0,0,n,n)});
const disc=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,fog:false,depthWrite:false}));disc.scale.set(85,85,1);disc.position.set(65,12,-225);scene.add(disc);
const streak=tex(256,(g,n)=>{for(let i=0;i<420;i++){const y=Math.random()*n,half=8+(y/n)*70,x=128+(Math.random()-.5)*half*2;g.fillStyle='rgba(255,'+(150+Math.random()*90|0)+',70,'+(.25+Math.random()*.6)+')';g.fillRect(x,y,4+Math.random()*16,1.6)}});
const path=new THREE.Mesh(new THREE.PlaneGeometry(45,190),new THREE.MeshBasicMaterial({map:streak,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));path.rotation.order='YXZ';path.rotation.set(-Math.PI/2,-.28,0);path.position.set(45,-4.1,-92);scene.add(path);
const cabin=new THREE.Group();cabin.visible=false;
{const wall=0xe4dfcc,blue=0x1f4f86,b=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,cabin);
 b(.75,1.7,.08,wall,-1.02,1.75,-1.2);b(.75,1.7,.08,wall,1.02,1.75,-1.2);b(1.3,.55,.08,wall,0,1.175,-1.2);b(1.3,.35,.08,wall,0,2.425,-1.2);
 [-.68,.68].forEach(x=>b(.08,.92,.12,0x9aa3a8,x,1.85,-1.18));[1.43,2.27].forEach(y=>b(1.44,.08,.12,0x9aa3a8,0,y,-1.18));[1.62,1.8,1.98,2.16].forEach(y=>cyl(.012,1.3,0x8b9296,0,y,-1.2,cabin,'x'));
 b(.5,.035,.34,0xb9bfc2,0,1.38,-.99);const bottle=cyl(.04,.2,0x9fd8ef,.15,1.5,-1,cabin,'y');bottle.material.transparent=true;bottle.material.opacity=.7;
 b(2.8,.08,2.5,0x6d7a70,0,.92,0);b(2.8,.08,2.5,0xdfe3e0,0,2.62,0);b(2.8,1.7,.08,wall,0,1.75,1.22);
 [-1,1].forEach(d=>{b(.06,1.7,1.7,0xc9d6d2,d*1.38,1.75,-.35);b(.55,.14,1.6,blue,d*1.05,1.3,-.38);b(.12,.55,1.6,0x1a426f,d*1.31,1.65,-.38);b(.55,.1,1.6,blue,d*1.05,2.3,-.38)});
 const mate=person(1,false,'SIT');mate.position.set(1.05,1.33,-.4);mate.rotation.y=-Math.PI/2;cabin.add(mate);breathers.pop()}
const dawnMap=tex(1024,(g,n)=>{const d=g.createLinearGradient(0,0,0,n/2);[[0,'#4f78b8'],[.55,'#a9b8e0'],[.8,'#f7b9b0'],[1,'#ffe9b0']].forEach(c=>d.addColorStop(...c));g.fillStyle=d;g.fillRect(0,0,n,n);for(let i=0;i<200;i++){g.fillStyle=i%2?'rgba(255,255,255,.2)':'rgba(255,170,170,.18)';g.beginPath();g.ellipse(Math.random()*n,270+Math.random()*190,20+Math.random()*55,3+Math.random()*6,0,0,7);g.fill()}});
const nightMap=tex(1024,(g,n)=>{const d=g.createLinearGradient(0,0,0,n/2);d.addColorStop(0,'#030718');d.addColorStop(1,'#1d2d55');g.fillStyle=d;g.fillRect(0,0,n,n);for(let i=0;i<900;i++){g.fillStyle='rgba(255,255,255,'+(.25+Math.random()*.75)+')';const z=Math.random()<.08?2.5:1.2;g.fillRect(Math.random()*n,Math.random()*n*.48,z,z)}});
const moon=new THREE.Mesh(new THREE.SphereGeometry(7,24,18),new THREE.MeshBasicMaterial({color:0xf4f1dc,fog:false}));moon.position.set(-60,55,-210);scene.add(moon);
let goal=new THREE.Vector3(),look=new THREE.Vector3(),at=new THREE.Vector3(),x=0,last=0;
window.sync=()=>{cabin.visible=seatWin;if(seatWin)cars[cur].g.add(cabin);if(window.berthList)berthList().forEach(b=>{const q=b.getObjectByName('bed');if(q)q.visible=!sel.has(b.userData.n)});loo.visible=toilet;build();apply();room.visible=!seatWin;berths.forEach(b=>{const q=b.getObjectByName('bed');if(q)q.visible=!sel.has(b.userData.n)});lid.visible=!!inside;
 const open=step==='berth'||step==='pass';
 cars.forEach((c,i)=>c.shell.visible=!(open&&i===cur));
 if(open)cars[cur].g.add(room);else if(room.parent)room.parent.remove(room);
 berths.forEach(b=>b.material.color.set(taken(b.userData.n)?0x777777:sel.has(b.userData.n)?0xff6b35:0x1f4f86));
};
const ray=new THREE.Raycaster(),pt=new THREE.Vector2();
r.domElement.onclick=e=>{const q=r.domElement.getBoundingClientRect();
 pt.set((e.clientX-q.left)/q.width*2-1,1-(e.clientY-q.top)/q.height*2);ray.setFromCamera(pt,cam);
 if(dragged)return;
 if(seatWin)return;
 if(inside&&step==='berth'&&!toilet){const panes=[...room.children,...lid.children].filter(o=>o.isMesh&&o.material.color&&o.material.color.getHex()===0xa9dcf2),w=ray.intersectObjects([...panes,...berths])[0];if(w&&panes.includes(w.object)){seatWin=true;toilet=false;yaw=0;pitch=-.05;render();return}}
 if(step==='berth'&&!toilet){const h=ray.intersectObjects(berths)[0];if(h)toggle(h.object.userData.n)}
 else if(step==='trip'||step==='coach'){const h=ray.intersectObjects(cars.flatMap(c=>c.hit))[0];if(h){cur=h.object.userData.coach;enter()}}};
const size=()=>{r.setSize(view.clientWidth,view.clientHeight);cam.aspect=view.clientWidth/view.clientHeight;cam.updateProjectionMatrix()};
new ResizeObserver(size).observe(view);size();
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function loop(t){const dt=Math.min(t-last,50);last=t;
 const d=Math.max(1,1.1/cam.aspect),cx=x-cur*8.5;
 if(!still){swell(t);if(step==='trip'||step==='exp'){x+=dt*(step==='exp'?.006:.004);if(x>35)x=-20}}
 if(seatWin){x+=dt*.006;if(x>35)x=-20}else if(step!=='trip'&&step!=='exp'&&step!=='lift')x+=(0-x)*.08;
 const moved=x-train.position.x;if(Math.abs(moved)<2)spin.forEach(w=>w.rotation.z-=moved/.36);
 train.position.x=x;
 puffs.forEach((m,i)=>{const k=(t/1600+i/14)%1;m.visible=!still&&(step==='trip'||step==='coach'||step==='lift'||(step==='exp'&&ride!==1));m.position.set(x+8-.4-k*6,3+k*2.6,Math.sin(i*5+k*4)*.4);m.scale.setScalar(.5+k*2);m.material.opacity=.55*(1-k)});
 if(seatWin){const wx=x-cur*8.5-.12,shake=still||!opt.shake?0:Math.sin(t/90)*.008;goal.set(wx,1.92+shake,-.55);cam.position.copy(goal);look.set(wx+Math.sin(yaw)*Math.cos(pitch),goal.y+Math.sin(pitch),goal.z-Math.cos(yaw)*Math.cos(pitch));at.copy(look)}
 else if(toilet){goal.set(0,42,1.05);look.set(0,40.15,-.45);cam.position.copy(goal);at.copy(look)}
 else if(step==='lift'){
  const q=(t-began)/1000%38;
  x=q<7?-32+39*(1-Math.pow(1-Math.max(0,q)/7,2)):q<29?7:7+(q-29)**2*.8;
  span.position.y=12*(ease((q-7)/5)-ease((q-23)/5));
  ship.position.z=-48+96*Math.max(0,Math.min(1,(q-9)/16));
  const ph=q<7?0:q<12?1:q<23?2:q<29?3:4,el_=$('st');
  if(el_)el_.textContent=['Train palam kitta varudhu...','Train nikkudhu. Palam mela thirakkudhu.','Periya ship palathukku keezha pogudhu.','Palam keezha irangudhu.','Vazhi clear. Train kelambudhu!'][ph];
  if(ph!==phase){phase=ph;if(playing&&(ph===1||ph===4))horn()}
  if(lv===0){goal.set(2,11*d,34*d);look.set(24,3,0)}
  else if(lv===1){goal.set(31,3,ship.position.z-22);look.set(27,3,ship.position.z+6)}
  else{goal.set(x+13,4,7);look.set(27,4+span.position.y*.3,0)}}
 else if(step==='exp'){
  if(ride===0){goal.set(x-4,3,13*d);look.set(x-4,1.6,0)}
  else if(ride===1){goal.set(x+12.4,3.4,0);look.set(x+30,1,0)}
  else if(ride===2){goal.set(x-8.5,2.4,-1.5);look.set(x-3,-1,-16)}
  else{goal.set(x+Math.cos(t/5000)*20*d,10*d,Math.sin(t/5000)*20*d);look.set(x-4,0,0)}
  if(film){const shot=Math.floor(t/6000)%4,k=(t%6000)/6000;
   if(shot===0){goal.set(x+20-k*5,.9,7);look.set(x+6,2,0)}
   else if(shot===1){goal.set(x-22+k*12,4+k,9*d);look.set(x-6,1.5,0)}
   else if(shot===2){goal.set(x+10+k*2,1.3,3.2);look.set(x+6,1.2,0)}
   else{goal.set(x-4,8+k*14,(16+k*10)*d);look.set(x-4,0,0)}}
  cam.position.copy(goal);at.copy(look)}
 else if(step==='trip'){goal.set(12*d,7*d,17*d);look.set(-3,0,0)}
 else if(step==='coach'||step==='ticket'){goal.set(cx+5*d,6*d,11*d);look.set(cx,1,0)}
 else if(inside&&berths[inside-1]){const u=berths[inside-1].userData,bx=cx-3.25+bayOf(inside)*1.3;
  if(lastBerth!==inside){lastBerth=inside;yaw=u.side?Math.PI:0;pitch=-.2}
  const cz=u.side?-.25:.7;goal.set(bx,1.92,cz);look.set(bx+Math.sin(yaw)*Math.cos(pitch),1.92+Math.sin(pitch),cz-Math.cos(yaw)*Math.cos(pitch));at.copy(look)}
 else{goal.set(cx,8*d,5.5*d);look.set(cx,1,0)}
 if(!indoors()){const seat=step==='exp'&&(ride===1||ride===2),from=seat?goal:look,to=seat?look:goal,v=to.clone().sub(from),len=v.length(),h=Math.atan2(v.x,v.z)+oy,el_=Math.max(seat?-1:.03,Math.min(1.4,Math.asin(v.y/len)+(seat?-op:op))),R=seat?len:len*zm;
  to.set(from.x+Math.sin(h)*Math.cos(el_)*R,from.y+Math.sin(el_)*R,from.z+Math.cos(h)*Math.cos(el_)*R);if(step==='exp'){cam.position.copy(goal);at.copy(look)}}
 const wide=toilet||seatWin?80:inside&&step!=='coach'?88:50;if(cam.fov!==wide){cam.fov=wide;cam.updateProjectionMatrix()}
 cam.position.lerp(goal,.07);at.lerp(look,.07);
 breathers.forEach((m,i)=>m.scale.x=still?1:1+Math.sin(t/650+i)*.025);
 if(!still){cars.forEach((c,i)=>c.g.rotation.x=step==='trip'||step==='exp'?Math.sin(t/230+i*1.7)*.006:0);
  if(step==='exp'&&(ride===1||ride===2)&&opt.shake){cam.position.y+=Math.sin(t/85)*.018+Math.sin(t/37)*.008;cam.position.z+=Math.sin(t/190)*.015}
  boats.forEach((b,i)=>{const u=b.userData;b.position.x=((u.x+u.v*t/1000+60)%120+120)%120-60;b.position.y=-4.15+Math.sin(t/600+i)*.15;b.rotation.z=Math.sin(t/800+i)*.07});
  birds.forEach((b,i)=>{b.position.set(((t/300+i*5.7)%80)-40,5+(i%5)+Math.sin(t/900+i*2)*.8,-9-(i*3.7)%30);b.rotation.z=Math.sin(t/900+i*2)*.12;
   const flap=Math.sin(t/120+i*1.9)*Math.max(0,Math.sin(t/1400+i)+.55);b.userData.w.forEach(([u,o,d])=>{u.rotation.x=-d*(flap*.55+.08);o.rotation.x=-d*(Math.sin(t/120+i*1.9-.7)*.35-.12)})})}
 sun.target.position.set(cam.position.x*0+x-8,0,0);opt.time==='sunset'?sun.position.set(x+14,8,-24):opt.time==='sunrise'?sun.position.set(x-18,8,-22):sun.position.set(x+4,18,12);
 cam.lookAt(at);ship.visible=step==='lift';if(step!=='lift')span.position.y=0;boats.forEach(b=>b.visible=step!=='lift');if(!still)fans.forEach((f,i)=>f.rotation.y=t/45+i);
 const aboard=!seatWin&&!!inside&&(step==='berth'||step==='pass')&&!toilet;vendor.visible=aboard&&opt.vendor;
 if(vendor.visible){const k=(t/9000)%2,fwd=k<1;vendor.position.set(cx-3.5+(fwd?k:2-k)*7,.96+Math.abs(Math.sin(t/190))*.02,.47);vendor.rotation.y=fwd?0:Math.PI;legs.forEach((l,i)=>l.rotation.z=Math.sin(t/190+i*Math.PI)*.45);vendor.visible=Math.abs(vendor.position.x-cam.position.x)>.75;
  if(playing&&t-lastCall>7000&&window.speechSynthesis){lastCall=t;const u=new SpeechSynthesisUtterance('Chai, chai! Samosa, vada!');u.volume=+opt.vol;u.lang='en-IN';speechSynthesis.speak(u)}}
 if(aboard&&!still)room.children.forEach((g,i)=>{if(g.userData.sit)g.rotation.y=(g.userData.base||0)+Math.sin(t/1700+i)*.12});
 r.render(scene,cam);requestAnimationFrame(loop)}
cam.position.set(20,12,28);requestAnimationFrame(loop);
}catch(e){$('view').append('3D load aagala, keela irukkura buttons use pannunga.')}
render();
