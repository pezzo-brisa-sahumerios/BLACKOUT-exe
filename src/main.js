import * as THREE from 'three';

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const state={difficulty:'normal',infection:0,inventory:[],evidence:[],completed:[],room:'hub',started:false,sound:true,failed:false};
let scene,camera,renderer,clock,player,move={x:0,z:0},yaw=0,pitch=0,keys={},interactables=[],monster,monsterState='OBSERVACIÓN',lastMonsterMove=0,exitUnlocked=false;

const difficultyConfig={easy:{light:1.35,monster:0.35,steps:1,startingTime:150},normal:{light:.72,monster:.7,steps:2,startingTime:110},hard:{light:.38,monster:1,steps:3,startingTime:75}};

function toast(text){const el=$('#toast');el.textContent=text;el.classList.add('visible');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('visible'),2200)}
function setScreen(id){$$('.screen').forEach(e=>e.classList.remove('active'));if(id)$('#'+id).classList.add('active')}

$('#start-btn').onclick=()=>{setScreen('difficulty')};
$('#difficulty-back').onclick=()=>setScreen('menu');
$$('[data-difficulty]').forEach(b=>b.onclick=()=>{state.difficulty=b.dataset.difficulty;$$('[data-difficulty]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');setTimeout(startGame,180)});
$('#controls-btn').onclick=()=>showModal('<h3>CONTROLES</h3><p>WASD / flechas: movimiento<br>Ratón: mirar<br>E: interactuar<br>I: inventario<br>L: evidencias<br>ESC: menú de pausa</p>');
$('#sound-btn').onclick=()=>{state.sound=!state.sound;$('#sound-btn b').textContent=state.sound?'ON':'OFF'};
$('#modal-close').onclick=()=>setScreen(null);

function showModal(html){$('#modal-content').innerHTML=html;setScreen('modal')}

function startGame(){setScreen(null);$('#menu').style.display='none';$('#hud').classList.add('visible');$('#crosshair').classList.add('visible');state.started=true;initWorld();}

function mat(color,rough=.8,emissive=0){return new THREE.MeshStandardMaterial({color,roughness:rough,metalness:.15,emissive,emissiveIntensity:emissive?1:0})}
function box(w,h,d,x,y,z,m,parent=scene){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.receiveShadow=o.castShadow=true;parent.add(o);return o}

function initWorld(){
  scene=new THREE.Scene();scene.background=new THREE.Color(0x05070a);scene.fog=new THREE.FogExp2(0x05070a,.035);
  camera=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.05,100);camera.rotation.order='YXZ';
  renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;$('#game').appendChild(renderer.domElement);
  clock=new THREE.Clock();player={x:0,z:18,y:1.65,rx:0};camera.position.set(0,1.65,18);
  const amb=new THREE.AmbientLight(0x66808a,.18*difficultyConfig[state.difficulty].light);scene.add(amb);
  const red=new THREE.PointLight(0xff1d12,3,22);red.position.set(0,5,0);scene.add(red);
  buildHub();buildRansomware();buildTrojan();buildWorm();buildMonster();bindControls();animate();toast('SISTEMA COMPROMETIDO');
}

function floorRoom(name,x,z,w,d,color=0x15191b){box(w,.12,d,x,-.06,z,mat(color));for(let i=-w/2;i<w/2;i+=4)box(.03,.01,d,x+i,.01,z,mat(0x252b2c))}

function wallsAround(cx,cz,w,d){
  box(w,5,.25,cx,2.5,cz-d/2,mat(0x202426));box(w,5,.25,cx,2.5,cz+d/2,mat(0x202426));box(.25,5,d,cx-w/2,2.5,cz,mat(0x202426));box(.25,5,d,cx+w/2,2.5,cz,mat(0x202426));
}

function buildHub(){floorRoom('hub',0,0,30,36);wallsAround(0,0,30,36);
  box(30,.15,.12,0,4.7,18,mat(0x111416));
  // corridor separators and doors
  [-9,9].forEach(x=>{box(.25,4,12,x,2,-10,mat(0x161a1c));box(5,.25,.25,x,4,-16,mat(0x1b2022));});
  makeDoor('ransomware',-12,-14,'A',2,4);makeDoor('trojan',0,-14,'B',2,4);makeDoor('worm',12,-14,'C',2,4);
  // hub screens
  for(let i=-2;i<=2;i++){box(2.2,1.25,.12,i*3,2.5,17.7,mat(0x090b0c));let screen=box(1.9,.95,.02,i*3,2.5,17.62,mat(0x261116,0.4,0x4c0808));screen.userData={} }
  for(let i=0;i<6;i++){let light=new THREE.PointLight(i%2?0x3fc9d6:0xff352d,i?1:.1,9);light.position.set((i-3)*4,4,10);scene.add(light)}
  addTerminal('hub-console',-6,3,10,'{ system: "CORROMPIDO" }','{ "status":"instalación aislada","amenaza":"desconocida" }');
}

function makeDoor(room,x,z,label,w,h){const d=box(w,h,.18,x,h/2,z,mat(0x291214,.5,0x220707));d.userData={type:'door',room,label};interactables.push(d);box(w+.5,.18,.35,x,h+.2,z,mat(0x3a1f20));}

function buildRansomware(){floorRoom('ransom',-14,0,18,22,0x181718);wallsAround(-14,0,18,22);
  addTerminal('ransom-terminal',-14,1,-8,'ARCHIVOS CIFRADOS','Identifica el archivo que pide rescate y restaura una copia limpia.');
  // puzzle objects
  ['REPORT.txt','FACTURA.pdf','sistema_core.dll','FOTO_FAMILIA.jpg'].forEach((name,i)=>{let x=-20+i*4,z=-2+(i%2)*5;let o=box(.9,.1,.7,x,.55,z,mat(i===2?0x7a2420:0x353b3c));o.userData={type:'evidence',room:'ransomware',name};interactables.push(o)});
  let vault=box(3,2.5,.5,-14,1.25,-9.8,mat(0x2e3435,.4,0x260707));vault.userData={type:'puzzle',room:'ransomware'};interactables.push(vault);
}

function buildTrojan(){floorRoom('trojan',14,0,18,22,0x151a1b);wallsAround(14,0,18,22);
  addTerminal('trojan-terminal',14,1,-8,'PROCESOS SOSPECHOSOS','Compara aplicaciones, procesos y conexiones antes de aislar el programa falso.');
  ['CAMARA.exe','backup.exe','JUEGO.exe','UPDATE.dll'].forEach((name,i)=>{let o=box(.8,.7,.08,8+i*4,1.2,-2,mat(i===2?0x20393a:0x3a3030));o.userData={type:'evidence',room:'trojan',name};interactables.push(o)});
  let cameraFeed=box(4,2,.15,14,2,-9.8,mat(0x1b2527,.3,0x0b2225));cameraFeed.userData={type:'puzzle',room:'trojan'};interactables.push(cameraFeed);
}

function buildWorm(){floorRoom('worm',0,-28,22,18,0x17191a);wallsAround(0,-28,22,18);
  addTerminal('worm-terminal',0,1,-36,'TOPOLOGÍA DE RED','Localiza el dispositivo que inició la propagación y corta sus conexiones.');
  ['SERVIDOR_A','NODO_B','SERVIDOR_C','PC_ADMIN'].forEach((name,i)=>{let x=-7+i*4.5,z=-25+(i%2)*-4;let o=box(1.2,.9,.8,x,.45,z,mat(i===3?0x173c3c:0x34393a));o.userData={type:'evidence',room:'worm',name};interactables.push(o)});
  let node=box(3,2,.5,0,1,-36.8,mat(0x263f40,.4,0x081b1c));node.userData={type:'puzzle',room:'worm'};interactables.push(node);
}

function addTerminal(name,x,y,z,title,text){let t=box(2.5,1.8,.35,x,y,z,mat(0x101718));let s=box(2.15,1.45,.05,x,y,z+.19,mat(0x0c1618,.2,0x092e32));s.userData={type:'document',name,title,text};interactables.push(s)}

function buildMonster(){
  const g=new THREE.Group();
  const body=new THREE.Mesh(new THREE.CapsuleGeometry(.55,1.8,4,8),mat(0x08090a,.4,0x120101));body.position.y=1.8;g.add(body);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.48,12,8),mat(0x090909));head.position.y=3.25;g.add(head);
  for(let i=-1;i<=1;i++){let arm=new THREE.Mesh(new THREE.CylinderGeometry(.06,.12,2.4,6),mat(0x090909));arm.position.set(i*1.05,1.7,(i===0?.35:0));arm.rotation.z=i*.35;g.add(arm)}
  g.position.set(-7,0,-6);g.visible=false;scene.add(g);monster=g;
}

function bindControls(){
  addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE')interact();if(e.code==='KeyI')toggleAside('inventory');if(e.code==='KeyL')toggleAside('evidence')});
  addEventListener('keyup',e=>keys[e.code]=false);
  renderer.domElement.addEventListener('click',()=>renderer.domElement.requestPointerLock?.());
  addEventListener('mousemove',e=>{if(document.pointerLockElement===renderer.domElement){yaw-=e.movementX*.0025;pitch-=e.movementY*.0025;pitch=Math.max(-1.45,Math.min(1.45,pitch))}});
  $('#mobile-interact').ontouchstart=e=>{e.prevent.preventDefault?.();interact()};
}

function toggleAside(id){const el=$('#'+id);el.classList.toggle('visible');renderInventory()}
function renderInventory(){const inv=$('#inventory-items');inv.innerHTML=state.inventory.length?state.inventory.map(x=>`<div class="item"><b>${x}</b></div>`).join(''):'<div class="item">Sin objetos</div>';const ev=$('#evidence-items');ev.innerHTML=state.evidence.length?state.evidence.map(x=>`<div class="evidence-item"><b>${x}</b><br>Evidencia registrada</div>`).join(''):'<div class="evidence-item locked">Sin evidencias</div>'}

function addEvidence(name){if(!state.evidence.includes(name)){state.evidence.push(name);renderInventory();toast('EVIDENCIA REGISTRADA: '+name)}}

function interact(){
  const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(0,0),camera);const hits=ray.intersectObjects(interactables,false);if(!hits.length||hits[0].distance>3.5)return;
  const o=hits[0].object,u=o.userData;
  if(u.type==='document'){showDocument(u.title,u.text)}
  else if(u.type==='evidence'){addEvidence(u.name);state.inventory.push(u.name);renderInventory();interactables=interactables.filter(x=>x!==o);o.visible=false}
  else if(u.type==='puzzle')openPuzzle(u.room)
  else if(u.type==='door')enterRoom(u.room,u.label)
}

function showDocument(title,text){showModal(`<h3>${title}</h3><p>${text}</p><p><small>Archivist: “Los sistemas nunca se rompen solos.”</small></p>`)}

function openPuzzle(room){
  if(state.completed.includes(room)){toast('SALA YA CONTENIDA');return}
  let html='';
  if(room==='ransomware')html='<h3>ISOLATION: RANSOMWARE</h3><p>Selecciona el elemento que representa mejor la acción maliciosa principal.</p><button class="p-answer" data-ok="0">sistema_core.dll — ejecutable legítimo</button><button class="p-answer" data-ok="1">Mensaje que cifra archivos y exige rescate</button><button class="p-answer" data-ok="0">FOTO_FAMILIA.jpg — archivo de imagen</button>';
  if(room==='trojan')html='<h3>ISOLATION: TROYANO</h3><p>¿Qué aplicación parece disfrazar actividad sospechosa?</p><button class="p-answer" data-ok="1">JUEGO.exe — solicita permisos inusuales</button><button class="p-answer" data-ok="0">backup.exe — inicia solo una copia segura</button><button class="p-answer" data-ok="0">CAMARA.exe — transmite sin almacenar</button>';
  if(room==='worm')html='<h3>ISOLATION: GUSANO</h3><p>¿Qué dispositivo debería aislarse primero para frenar la propagación lateral?</p><button class="p-answer" data-ok="1">PC_ADMIN — genera conexiones a varios nodos</button><button class="p-answer" data-ok="0">SERVIDOR_A — tráfico estable</button><button class="p-answer" data-ok="0">SERVIDOR_C — sin actividad externa</button>';
  showModal(html);
  $$('.p-answer').forEach(b=>b.onclick=()=>resolvePuzzle(room,b.dataset.ok==='1'));
}

function resolvePuzzle(room,success){
  if(!success){increaseInfection(state.difficulty==='hard'?24:16);showModal(`<h3>DECISIÓN INCORRECTA</h3><p>${education(room,'error')}</p><p><b>Medida preventiva:</b> aislar el punto sospechoso y verificar evidencias antes de ejecutar acciones.</p>`);return}
  state.completed.push(room);state.infection=Math.max(0,state.infection-15);addEvidence(room.toUpperColor?room.toUpperColor():room.toUpperCase());updateHub();showModal(`<h3>CONTENCIÓN COMPLETADA</h3><p>${education(room,'success')}</p>`);
  if(state.completed.length===3)setTimeout(finalSequence,1500);
}

function education(room,type){const map={ransomware:'El ransomware cifra o bloquea información y suele exigir rescate. La copia de seguridad limpia y el aislamiento son claves.',trojan:'Un troyano se presenta como una aplicación útil mientras realiza acciones ocultas. Los permisos y procesos permiten detectarlo.',worm:'Un gusano se replica a través de conexiones. Separar el nodo afectado reduce la propagación lateral.'};return map[room]+(type==='success'?' Así se evitó que consumiera más sectores.':' Revisar registros y contrastar señales habría permitido evitar la infección.');}

function enterRoom(room,label){if(room==='hub')return;const open=state.completed.includes(room);if(open){toast('ACCESO: '+label+' ACTIVO');}else{toast('ENTRANDO: SECTOR '+label);teleportToRoom(room)}}

function teleportToRoom(room){if(room==='ransomware')camera.position.set(-14,1.65,8);if(room==='trojan')camera.position.set(14,1.65,8);if(room==='worm')camera.position.set(0,1.65,-21);state.room=room;$('#location').textContent='SECTOR // '+room.toUpperCase()}

function increaseInfection(amount){state.infection=Math.min(100,state.infection+amount);$('#infection-bar').style.width=state.infection+'%';$('#infection-value').textContent=state.infection+'%';$('#damage').style.opacity='.7';setTimeout(()=>$('#damage').style.opacity='0',180);if(state.infection>=100)failure()}

function failure(){state.failed=true;showModal(`<h3>INFECCIÓN CRÍTICA</h3><p>La criatura ha vuelto visible. El sistema consumió el entorno antes de que pudiera aislarse.</p><p><b>Lección:</b> ${education(state.room,'error')}</p>`)}

function updateHub(){const count=state.completed.length;scene.fog.density=.035/(1+count*.35);if(count>=1)toast('ENERGÍA RESTAURADA // ACCESO ABIERTO');if(count>=2)toast('EL ARCHIVIST: “Hay amenazas que prefieren que las invites a entrar.”');if(count===3){exitUnlocked=true;toast('NÚCLEO RESTAURADO // SYSTEM RESTORED')};
}

function finalSequence(){showModal('<h3>SYSTEM RESTORED</h3><p>Las alarmas se detienen. La salida está abierta. Todo parece haber terminado.</p>');setTimeout(()=>{renderer.domElement.style.filter='invert(1)';$('#damage').style.opacity='.35';toast('UNKNOWN MESSAGE: “¿REALMENTE ELIMINASTE TODAS LAS AMENAZAS?”');setTimeout(()=>{renderer.domElement.style.filter='';monster.visible=true;monster.position.set(0,0,4);setTimeout(()=>showModal('<h3>FIN DE LA SIMULACIÓN</h3><p>BLACKOUT.exe continúa activo en algún sector desconocido.</p><p>Los sistemas nunca se rompen solos.</p>'),2200)},900)},2800)}

function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);updateMovement(dt);updateMonster(dt);renderer.render(scene,camera)}

function updateMovement(dt){if(!state.started)return;const forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);const strafe=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);if(forward||strafe){const speed=(keys.ShiftLeft?5.2:3.1)*(state.difficulty==='hard'?1.08:1);const fx=-Math.sin(yaw),fz=-Math.cos(yaw);const rx=Math.cos(yaw),rz=-Math.sin(yaw);camera.position.x+= (fx*forward+rx*strafe)*speed*dt;camera.position.z+=(fz*forward+rz*strafe)*speed*dt;camera.position.x=Math.max(-13,Math.min(13,camera.position.x));camera.position.z=Math.max(-37,Math.min(18,camera.position.z));}
  camera.rotation.y=yaw;camera.rotation.x=pitch;
  let closest=null,dist=Infinity;const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(0,0),camera);for(const o of interactables){if(!o.visible)continue;const h=ray.intersectObject(o,false)[0];if(h&&h.distance<3.5&&h.distance<dist){dist=h.distance;closest=o}}$('#interaction').classList.toggle('visible',!!closest)
}

function updateMonster(dt){if(!monster||!state.started)return;const cfg=difficultyConfig[state.difficulty];if(state.completed.length>=3)return;if(performance.now()-lastMonsterMove<10000/cfg.monster){return}lastMonsterMove=performance.now();const roll=Math.random();monster.visible=roll<(.55*cfg.monster);if(monster.visible){monsterState=roll<.25?'ACECHO':roll<.5?'OBSERVACIÓN':'APARICIÓN';const spots=[[-7,-6],[7,-6],[0,-12],[10,-2],[-10,5]];const s=spots[Math.floor(Math.random()*spots.length)];monster.position.set(s[0],0,s[1]);monster.lookAt(camera.position.x,1,camera.position.z)}else{monsterState='DESAPARICIÓN'}
}

// Return camera and objectives to a stable state on resize
addEventListener('resize',()=>{if(renderer&&camera){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)}});

$('#objectives').innerHTML='OBJETIVO // Investiga las tres salas y contiene las amenazas<br>ACCESOS // RANSOMWARE · TROYANO · GUSANO';
