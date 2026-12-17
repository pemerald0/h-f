/* Regional illustration only. Points and arcs are not operational routes. */
import {
 AmbientLight, BufferGeometry, Color, DirectionalLight, Group, Line,
 LineBasicMaterial, MathUtils, Mesh, MeshBasicMaterial, MeshPhongMaterial,
 PerspectiveCamera, Scene, SphereGeometry, TorusGeometry, Vector3, WebGLRenderer
} from 'three';

const radius = 1.48;
function at(lat, lon, r = radius) {
 const t = MathUtils.degToRad(lat), p = MathUtils.degToRad(lon - 53);
 return new Vector3(r * Math.cos(t) * Math.sin(p), r * Math.sin(t), r * Math.cos(t) * Math.cos(p));
}
const sample = (count, fn) => Array.from({length:count}, (_,i) => fn(i / (count-1)));

function mount(figure) {
 const stage = figure.querySelector('.trade-stage');
 const button = figure.querySelector('.trade-pause');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 if (reduced.matches) return;
 let renderer;
 try { renderer = new WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'}); } catch { return; }
 renderer.setClearColor(0,0);
 const scene = new Scene(), globe = new Group();
 const camera = new PerspectiveCamera(33,1,.1,30);
 camera.position.set(0,.12,6.45);
 camera.lookAt(0,0,0);
 scene.add(globe, new AmbientLight(0xc4def8,1.15));
 const key = new DirectionalLight(0xffdfac,2.5); key.position.set(-3,4,5); scene.add(key);
 globe.add(new Mesh(new SphereGeometry(radius,48,32),
  new MeshPhongMaterial({color:0x203c55,shininess:34,specular:0x4f687a})));
 function line(parent, points, color, opacity) {
  parent.add(new Line(new BufferGeometry().setFromPoints(points),
    new LineBasicMaterial({color,opacity,transparent:true})));
 }
 for (let lat=-75;lat<=75;lat+=15) line(globe,sample(73,t=>at(lat,t*360,radius+.005)),0xdbe8ef,.24);
 for (let lon=0;lon<360;lon+=20) line(globe,sample(45,t=>at(-90+t*180,lon,radius+.005)),0xdbe8ef,.24);
 const home = at(33,53).normalize();
 for (const [lat,lon] of [[25,42],[39,35],[62,71]]) {
  const other=at(lat,lon).normalize();
  line(globe,sample(40,t=>home.clone().lerp(other,t).normalize()
   .multiplyScalar(radius+.025+.27*Math.sin(t*Math.PI))),0xe5bc72,.95);
 }
 for (const [lat,lon,size] of [[33,53,.062],[25,42,.045],[39,35,.047],[62,71,.047]]) {
  const dot=new Mesh(new SphereGeometry(size,16,12),new MeshBasicMaterial({color:new Color(0xffe0a0)}));
  dot.position.copy(at(lat,lon,radius+.026)); globe.add(dot);
 }
 const orbit=new Mesh(new TorusGeometry(1.96,.009,8,100),new MeshBasicMaterial({color:0xb99a60,transparent:true,opacity:.5}));
 orbit.rotation.set(1.11,.38,-.12); scene.add(orbit);
 stage.append(renderer.domElement);
 button.hidden = false;
 let active=false, failed=false, paused=false, id=0, angle=0, previous=0, tilt=0;
 function label() {
  button.dataset.paused=String(paused);
  button.textContent=window.HF_PROFILE[document.documentElement.dataset.locale || 'en'][paused ? 11 : 10];
 }
 function draw(ts) {
  id=0;
  if(!active || failed || document.hidden || reduced.matches) {previous=0; return;}
  const bounds=stage.getBoundingClientRect();
  if(!paused) {
   if(previous) angle=(angle+Math.min(40,ts-previous)*.00019)%(Math.PI*2);
   const target=MathUtils.clamp((innerHeight/2-bounds.top-bounds.height/2)/Math.max(innerHeight,1),-.83,.83);
   tilt += (target-tilt)*.09;
  }
  previous=ts;
  globe.rotation.set(.23+tilt*.32,angle-.05+tilt*.56,-.10);
  renderer.render(scene,camera);
  renderer.domElement.dataset.pose=globe.rotation.y.toFixed(4);
  stage.dataset.live='';
  if(!paused) id=requestAnimationFrame(draw);
 }
 function kick() {if(!id && active && !failed && !reduced.matches && !document.hidden) id=requestAnimationFrame(draw);}
 function resize() {
  const {clientWidth:w,clientHeight:h}=stage;
  if(!w || !h || failed) return;
  camera.aspect=w/h; camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(1.65,devicePixelRatio || 1));
  renderer.setSize(w,h,false); kick();
 }
 function syncMotion() {
  if(reduced.matches) {delete stage.dataset.live; button.hidden=true; previous=0;}
  else if(!failed) {button.hidden=false;kick();}
 }
 function visibility() {previous=0;kick();}
 button.addEventListener('click',()=>{paused=!paused;previous=0;label();kick();});
 const observe=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;previous=0;kick();});
 observe.observe(stage);
 const resizeWatch=new ResizeObserver(resize);resizeWatch.observe(stage);
 reduced.addEventListener('change',syncMotion);
 document.addEventListener('visibilitychange',visibility);
 renderer.domElement.addEventListener('webglcontextlost',()=>{
  failed=true;delete stage.dataset.live;button.hidden=true;
  cancelAnimationFrame(id);observe.disconnect();resizeWatch.disconnect();
  reduced.removeEventListener('change',syncMotion);
  document.removeEventListener('visibilitychange',visibility);
 });
 label();resize();
}

mount(document.getElementById("trade-figure"));
