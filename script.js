import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const stage = document.getElementById('stage');
const loading = document.getElementById('loading');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a1425);
scene.fog = new THREE.Fog(0x0a1425, 10, 24);

const camera = new THREE.PerspectiveCamera(35, stage.clientWidth / stage.clientHeight, 0.1, 100);
camera.position.set(5.2, 3.3, 8.8);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(stage.clientWidth, stage.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;
stage.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 2.15, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 5;
controls.maxDistance = 14;
controls.maxPolarAngle = Math.PI * 0.48;

scene.add(new THREE.HemisphereLight(0x9bcaff, 0x182235, 2.0));
const keyLight = new THREE.DirectionalLight(0xffffff, 3.1);
keyLight.position.set(4, 8, 6); keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.left = -7; keyLight.shadow.camera.right = 7;
keyLight.shadow.camera.top = 9; keyLight.shadow.camera.bottom = -5;
scene.add(keyLight);
const rimLight = new THREE.PointLight(0x27cde8, 28, 12);
rimLight.position.set(-4, 4, -3); scene.add(rimLight);
const fillLight = new THREE.PointLight(0x397bff, 18, 10);
fillLight.position.set(4, 2, 4); scene.add(fillLight);

const floorMat = new THREE.MeshStandardMaterial({color:0x101e32, metalness:.55, roughness:.55});
const floor = new THREE.Mesh(new THREE.PlaneGeometry(200,200), floorMat);
floor.rotation.x = -Math.PI/2; floor.position.y = -0.035; floor.receiveShadow = true; scene.add(floor);
const grid = new THREE.GridHelper(30, 60, 0x286079, 0x1b3048);
grid.position.y = -0.02; grid.material.transparent = true; grid.material.opacity = .38; scene.add(grid);
const ring = new THREE.Mesh(new THREE.TorusGeometry(1.18,.012,8,96), new THREE.MeshBasicMaterial({color:0x2cc8df,transparent:true,opacity:.42}));
ring.rotation.x = Math.PI/2; ring.position.y = .015; ring.scale.set(1.35,1,1); scene.add(ring);

const mats = {
  armor: new THREE.MeshStandardMaterial({color:0xd9e6f4,metalness:.78,roughness:.25}),
  dark: new THREE.MeshStandardMaterial({color:0x263b55,metalness:.72,roughness:.3}),
  blue: new THREE.MeshStandardMaterial({color:0x167da5,metalness:.7,roughness:.25}),
  cyan: new THREE.MeshStandardMaterial({color:0x48e5f1,metalness:.35,roughness:.18,emissive:0x087c91,emissiveIntensity:1.5}),
  black: new THREE.MeshStandardMaterial({color:0x07101c,metalness:.3,roughness:.28}),
  gold: new THREE.MeshStandardMaterial({color:0xe5a64b,metalness:.75,roughness:.24})
};
const robot = new THREE.Group(); scene.add(robot);
const parts = {};
function mesh(geometry, material, parent, pos=[0,0,0], scale=null) {
  const obj = new THREE.Mesh(geometry, material);
  obj.position.set(...pos); if(scale) obj.scale.set(...scale);
  obj.castShadow = true; obj.receiveShadow = true; parent.add(obj); return obj;
}
function box(parent, size, material, pos=[0,0,0], bevel=true) {
  const geometry = new THREE.BoxGeometry(...size);
  return mesh(geometry, material, parent, pos);
}
function sphere(parent, radius, material, pos=[0,0,0], scale=[1,1,1]) {
  return mesh(new THREE.SphereGeometry(radius,32,24),material,parent,pos,scale);
}
function cylinder(parent, r1, r2, h, material, pos=[0,0,0], rot=[0,0,0]) {
  const o=mesh(new THREE.CylinderGeometry(r1,r2,h,24),material,parent,pos);
  o.rotation.set(...rot); return o;
}
function joint(parent, pos) {
  const pivot=new THREE.Group(); pivot.position.set(...pos); parent.add(pivot);
  sphere(pivot,.16,mats.dark);
  sphere(pivot,.085,mats.gold);
  return pivot;
}

// Torso and chest details
const torso = new THREE.Group(); torso.position.y=2.65; robot.add(torso); parts.torso=torso;
box(torso,[1.18,1.35,.62],mats.armor,[0,0,0]);
box(torso,[.83,.57,.12],mats.blue,[0,.22,.365]);
box(torso,[.48,.12,.04],mats.cyan,[0,.24,.438]);
box(torso,[.18,.12,.035],mats.dark,[0,-.13,.44]);
for(let x of [-.43,.43]) {
  sphere(torso,.07,mats.gold,[x,.48,.34],[1,1,.5]);
  box(torso,[.12,.12,.12],mats.dark,[x,-.48,.34]);
}
const abdomen=box(torso,[.72,.36,.48],mats.dark,[0,-.88,0]);
box(torso,[.5,.12,.08],mats.cyan,[0,-.88,.27]);

// Neck and head pivot
cylinder(torso,.18,.2,.25,mats.dark,[0,.79,0]);
const headPivot=new THREE.Group(); headPivot.position.set(0,.96,0); torso.add(headPivot); parts.head=headPivot;
box(headPivot,[.88,.72,.72],mats.armor,[0,.24,0]);
box(headPivot,[.65,.38,.09],mats.dark,[0,.25,.37]);
for(let x of [-.19,.19]) {
  sphere(headPivot,.095,mats.cyan,[x,.27,.43],[1,1,.45]);
  sphere(headPivot,.025,mats.black,[x,.27,.475]);
}
box(headPivot,[.22,.055,.07],mats.gold,[0,-.02,.39]);
for(let x of [-.34,.34]) {
  cylinder(headPivot,.09,.09,.12,mats.blue,[x,.25,0],[0,0,Math.PI/2]);
  sphere(headPivot,.07,mats.cyan,[x*1.12,.25,0]);
}
box(headPivot,[.42,.08,.12],mats.blue,[0,.65,0]);
for(let x of [-.18,0,.18]) sphere(headPivot,.035,mats.cyan,[x,.71,.05]);

// Arms: shoulder -> upper arm -> elbow -> forearm -> hand
function createArm(side) {
  const shoulderX=side*.72;
  const shoulder=joint(torso,[shoulderX,.48,0]);
  const upper= new THREE.Group(); shoulder.add(upper); parts[side<0?'leftArm':'rightArm']=shoulder;
  cylinder(upper,.19,.16,.62,mats.armor,[0,-.34,0]);
  cylinder(upper,.205,.205,.13,mats.blue,[0,-.14,0]);
  box(upper,[.23,.3,.28],mats.armor,[0,-.36,.02]);
  const elbow=joint(upper,[0,-.68,0]); parts[side<0?'leftElbow':'rightElbow']=elbow;
  cylinder(elbow,.145,.13,.58,mats.armor,[0,-.3,0]);
  cylinder(elbow,.16,.16,.12,mats.blue,[0,-.08,0]);
  const hand= new THREE.Group(); hand.position.y=-.63; elbow.add(hand);
  sphere(hand,.16,mats.dark,[0,-.04,0],[.9,1,.75]);
  box(hand,[.24,.22,.2],mats.blue,[0,-.17,.02]);
  for(let i=-1;i<=1;i++) box(hand,[.065,.16,.08],mats.armor,[i*.08,-.31,.06]);
  return {shoulder,elbow};
}
const leftArm=createArm(-1), rightArm=createArm(1);

// Legs: hip -> thigh -> knee -> shin -> foot
function createLeg(side) {
  const hip=joint(robot,[side*.34,1.85,0]);
  const thigh=new THREE.Group(); hip.add(thigh); parts[side<0?'leftLeg':'rightLeg']=hip;
  cylinder(thigh,.22,.18,.72,mats.armor,[0,-.39,0]);
  box(thigh,[.3,.42,.3],mats.blue,[0,-.39,.02]);
  const knee=joint(thigh,[0,-.78,0]);
  cylinder(knee,.17,.15,.68,mats.armor,[0,-.35,0]);
  cylinder(knee,.19,.19,.12,mats.dark,[0,-.1,0]);
  const foot=new THREE.Group(); foot.position.set(0,-.72,.12); knee.add(foot);
  box(foot,[.38,.2,.62],mats.dark,[0,-.08,.12]);
  box(foot,[.32,.08,.42],mats.blue,[0,-.17,.19]);
  box(foot,[.18,.035,.025],mats.cyan,[0,-.12,.43]);
  return {hip,knee,foot};
}
const leftLeg=createLeg(-1), rightLeg=createLeg(1);

// Shoulder caps, waist and backpack accents
for(let x of [-.73,.73]) sphere(torso,.25,mats.blue,[x,.48,0],[1,.8,1]);
box(torso,[.55,.35,.28],mats.dark,[0,.12,-.39]);
for(let x of [-.17,.17]) box(torso,[.08,.22,.1],mats.cyan,[x,.13,-.55]);

// Helpers for smooth control state
const deg = THREE.MathUtils.degToRad;
const controlsMap = {
  head:{obj:headPivot,axis:'y',sign:1},
  leftArm:{obj:leftArm.shoulder,axis:'z',sign:1},
  rightArm:{obj:rightArm.shoulder,axis:'z',sign:-1},
  leftElbow:{obj:leftArm.elbow,axis:'z',sign:1},
  rightElbow:{obj:rightArm.elbow,axis:'z',sign:-1},
  leftLeg:{obj:leftLeg.hip,axis:'x',sign:1},
  rightLeg:{obj:rightLeg.hip,axis:'x',sign:1}
};
const defaults={head:0,leftArm:0,rightArm:0,leftElbow:0,rightElbow:0,leftLeg:0,rightLeg:0};
const values={...defaults};
let walking=false, walkSpeed=1, elapsed=0, last=performance.now(), frameCount=0, fpsTime=0;
function setAxis(obj,axis,value){obj.rotation[axis]=value;}
function bindRange(id,key,unit='deg'){
  const input=document.getElementById(id), out=document.getElementById(id+'Out');
  input.addEventListener('input',()=>{
    const v=Number(input.value); values[key]=v;
    const cfg=controlsMap[key]; setAxis(cfg.obj,cfg.axis,deg(v)*cfg.sign);
    out.textContent=unit==='deg'?`${Math.round(v)}°`:v.toFixed(1);
    if(walking && (key==='leftLeg'||key==='rightLeg')) { walking=false; updateMotionUI(); }
  });
}
Object.keys(controlsMap).forEach(k=>bindRange(k,k));
document.getElementById('translateX').addEventListener('input',e=>{
  robot.position.x=Number(e.target.value); document.getElementById('translateXOut').textContent=Number(e.target.value).toFixed(1);
  updateMotionText();
});
document.getElementById('rotateY').addEventListener('input',e=>{
  robot.rotation.y=deg(Number(e.target.value)); document.getElementById('rotateYOut').textContent=`${e.target.value}°`;
});
document.getElementById('scale').addEventListener('input',e=>{
  const v=Number(e.target.value); robot.scale.setScalar(v); document.getElementById('scaleOut').textContent=`${v.toFixed(2)}×`;
});
document.getElementById('speed').addEventListener('input',e=>{
  walkSpeed=Number(e.target.value); document.getElementById('speedValue').textContent=`${walkSpeed.toFixed(1)}×`;
});
function updateMotionUI(){
  document.getElementById('motionState').textContent=walking?'WALKING':'IDLE';
  document.getElementById('animState').textContent=walking?'RUNNING':'STOPPED';
}
function updateMotionText(){document.getElementById('motionState').textContent=robot.position.x===0?'IDLE':'TRANSLATING';}
document.getElementById('walkBtn').addEventListener('click',()=>{walking=true;updateMotionUI();});
document.getElementById('stopBtn').addEventListener('click',()=>{walking=false;updateMotionUI();});
function resetAll(){
  walking=false; Object.assign(values,defaults);
  Object.entries(controlsMap).forEach(([key,cfg])=>{setAxis(cfg.obj,cfg.axis,0);document.getElementById(key).value=0;document.getElementById(key+'Out').textContent='0°';});
  robot.position.set(0,0,0); robot.rotation.set(0,0,0); robot.scale.setScalar(1);
  [['translateX','0'],['rotateY','0'],['scale','1']].forEach(([id,v])=>{document.getElementById(id).value=v;});
  document.getElementById('translateXOut').textContent='0.0';document.getElementById('rotateYOut').textContent='0°';document.getElementById('scaleOut').textContent='1.00×';
  document.getElementById('speed').value=1;walkSpeed=1;document.getElementById('speedValue').textContent='1.0×';
  leftLeg.knee.rotation.x=0;rightLeg.knee.rotation.x=0;
  updateMotionUI();
}
document.getElementById('resetBtn').addEventListener('click',resetAll);

function setCamera(position){
  camera.position.set(...position); controls.target.set(0,2.15,0); controls.update();
  document.querySelectorAll('.tool-btn').forEach(b=>b.classList.remove('active'));
}
document.getElementById('frontView').addEventListener('click',()=>{setCamera([0,2.9,10]);document.getElementById('frontView').classList.add('active');});
document.getElementById('sideView').addEventListener('click',()=>{setCamera([10,2.9,0]);document.getElementById('sideView').classList.add('active');});
document.getElementById('resetCamera').addEventListener('click',()=>{setCamera([5.2,3.3,8.8]);});
const modal=document.getElementById('infoModal');
document.getElementById('helpBtn').addEventListener('click',()=>modal.classList.remove('hidden'));
document.getElementById('infoLink').addEventListener('click',()=>modal.classList.remove('hidden'));
document.getElementById('closeModal').addEventListener('click',()=>modal.classList.add('hidden'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.add('hidden');});

function animate(now){
  requestAnimationFrame(animate);
  const dt=Math.min((now-last)/1000,.05); last=now; elapsed+=dt; frameCount++; fpsTime+=dt;
  if(walking){
    const t=elapsed*4.2*walkSpeed;
    const swing=Math.sin(t)*.48;
    leftLeg.hip.rotation.x=swing; rightLeg.hip.rotation.x=-swing;
    leftLeg.knee.rotation.x=Math.max(0,-Math.sin(t))*.62;
    rightLeg.knee.rotation.x=Math.max(0,Math.sin(t))*.62;
    leftArm.shoulder.rotation.z=-swing*.72; rightArm.shoulder.rotation.z=swing*.72;
    leftArm.elbow.rotation.z=-.12; rightArm.elbow.rotation.z=.12;
    robot.position.y=Math.abs(Math.sin(t*2))*.055;
  } else {
    // Smoothly settle the walking joints back to the neutral pose.
    const ease=1-Math.exp(-dt*8);
    leftLeg.hip.rotation.x=THREE.MathUtils.lerp(leftLeg.hip.rotation.x,deg(values.leftLeg),ease);
    rightLeg.hip.rotation.x=THREE.MathUtils.lerp(rightLeg.hip.rotation.x,deg(values.rightLeg),ease);
    leftLeg.knee.rotation.x=THREE.MathUtils.lerp(leftLeg.knee.rotation.x,0,ease);
    rightLeg.knee.rotation.x=THREE.MathUtils.lerp(rightLeg.knee.rotation.x,0,ease);
    robot.position.y=THREE.MathUtils.lerp(robot.position.y,0,ease);
    // Restore manually selected arm angles when walk is stopped.
    leftArm.shoulder.rotation.z=THREE.MathUtils.lerp(leftArm.shoulder.rotation.z,deg(values.leftArm),ease);
    rightArm.shoulder.rotation.z=THREE.MathUtils.lerp(rightArm.shoulder.rotation.z,-deg(values.rightArm),ease);
    leftArm.elbow.rotation.z=THREE.MathUtils.lerp(leftArm.elbow.rotation.z,deg(values.leftElbow),ease);
    rightArm.elbow.rotation.z=THREE.MathUtils.lerp(rightArm.elbow.rotation.z,-deg(values.rightElbow),ease);
  }
  controls.update(); renderer.render(scene,camera);
  if(fpsTime>=.5){document.getElementById('fps').textContent=Math.round(frameCount/fpsTime);frameCount=0;fpsTime=0;}
}
requestAnimationFrame(animate);

const resizeObserver=new ResizeObserver(()=>{
  const w=stage.clientWidth,h=stage.clientHeight;
  camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);
});
resizeObserver.observe(stage);
setTimeout(()=>loading.classList.add('hide'),700);
setTimeout(()=>loading.remove(),1200);
