/* One offline geographic scene. No shipping paths or volumes are asserted. */
import {
 AmbientLight, DirectionalLight, Group, MathUtils, Mesh, MeshBasicMaterial,
 MeshStandardMaterial, PerspectiveCamera, Scene, SphereGeometry, RingGeometry,
 TextureLoader, Vector2, Vector3, WebGLRenderer, SRGBColorSpace, Raycaster
} from 'three';
const R=1.48;
const rad=MathUtils.degToRad;
const markets={overview:[39,52],iran:[35.84,50.94],turkiye:[39,35],russia:[56,55]};
function at(lat,lon,r=R) {const a=rad(lat),b=rad(lon);return new Vector3(r*Math.cos(a)*Math.sin(b),r*Math.sin(a),r*Math.cos(a)*Math.cos(b));}
function mount(figure) {
 if(!figure)return;
 const stage=figure.querySelector('.trade-stage'), tools=figure.querySelector('.trade-tools'), button=figure.querySelector('.trade-pause');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), forced=matchMedia('(forced-colors: active)');
 if(reduced.matches||forced.matches)return;
 let renderer;
 try{renderer=new WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});}catch{return;}
 renderer.setClearColor(0,0);
 const scene=new Scene(), globe=new Group(), camera=new PerspectiveCamera(35,1,.1,30);
 scene.add(globe,new AmbientLight(0xd0e6ff,2.4));
 const key=new DirectionalLight(0xffe6bc,2.55);key.position.set(-4,5,8);scene.add(key);
 const fill=new DirectionalLight(0xa6c9e8,.9);fill.position.set(6,-2,3);scene.add(fill);
 camera.position.set(0,0,5.75);camera.lookAt(0,0,0);
 const geometry=new SphereGeometry(R,64,48);
 const material=new MeshStandardMaterial({color:0xffffff,roughness:.88,metalness:.05});
 const sphere=new Mesh(geometry,material);sphere.rotation.y=-Math.PI/2;globe.add(sphere);
 const rim=new Mesh(new SphereGeometry(R+.012,64,40),new MeshBasicMaterial({color:0x9cb8cb,wireframe:false,transparent:true,opacity:.025,depthWrite:false}));globe.add(rim);
 const pinMeshes=[], markers=new Map();
 for(const [name,[lat,lon]] of Object.entries(markets)){
  if(name==='overview')continue;
  const pin=new Group(), pos=at(lat,lon,R+.035), n=pos.clone().normalize();pin.position.copy(pos);pin.quaternion.setFromUnitVectors(new Vector3(0,0,1),n);
  const ring=new Mesh(new RingGeometry(.043,.056,32),new MeshBasicMaterial({color:0xf9d58b,transparent:true,opacity:.92,side:2}));
  const center=new Mesh(new SphereGeometry(.027,12,8),new MeshBasicMaterial({color:0xfff0c4}));
  // Invisible, enlarged hit target makes small geographical markers usable.
  const target=new Mesh(new SphereGeometry(.13,12,8),new MeshBasicMaterial({visible:false}));target.userData.market=name;
  pin.add(ring,center,target);globe.add(pin);pinMeshes.push(target);markers.set(name,{ring,center});
 }
 const canvas=renderer.domElement;
 canvas.dataset.map='geographic';canvas.setAttribute('aria-hidden','true');
 stage.append(canvas);
 let active=false, failed=false, paused=false, loaded=false, frame=0, prev=0, zoom=1, scrollTilt=0, pointer=null;
 let pitch=rad(markets.overview[0]), yaw=-rad(markets.overview[1]), target=null;
 let current=window.HF_TRADE.selected(); if(current!=='overview'){pitch=rad(markets[current][0]);yaw=-rad(markets[current][1]);paused=true;}
 const ray=new Raycaster(), ndc=new Vector2();
 function label(){
   button.dataset.paused=String(paused);button.setAttribute('aria-pressed',String(paused));
   if(window.HF_PROFILE)button.textContent=window.HF_PROFILE[document.documentElement.dataset.locale||'en'][paused?11:10];
 }
 function kick(){if(!frame&&loaded&&active&&!failed&&!document.hidden&&!reduced.matches&&!forced.matches)frame=requestAnimationFrame(draw);}
 function draw(ts){
   frame=0;if(!active||failed||document.hidden||reduced.matches||forced.matches){prev=0;return;}
   const dt=prev?Math.min(ts-prev,50):0;prev=ts;
   const box=stage.getBoundingClientRect();
   const desiredScroll=(!paused&&!pointer&&!target)?MathUtils.clamp((innerHeight/2-box.top-box.height/2)/innerHeight,-.6,.6)*.16:0;
   scrollTilt+=(desiredScroll-scrollTilt)*.13;
   if(target){
    const dYaw=Math.atan2(Math.sin(target.yaw-yaw),Math.cos(target.yaw-yaw)), dPitch=target.pitch-pitch;
    yaw+=dYaw*.16;pitch+=dPitch*.16;
    if(Math.abs(dYaw)+Math.abs(dPitch)<.001){yaw=target.yaw;pitch=target.pitch;target=null;}
   }else if(!paused&&!pointer){yaw=(yaw+dt*.000155)%(Math.PI*2);}
   globe.rotation.set(pitch+scrollTilt,yaw,0,'XYZ');globe.scale.setScalar(zoom);
   for(const [name,{ring,center}] of markers){const selected=current===name;ring.scale.setScalar(selected?1.48:1);center.scale.setScalar(selected?1.25:1);}
   renderer.render(scene,camera);stage.dataset.live='';canvas.dataset.pose=yaw.toFixed(5);
   if(target||!paused||Math.abs(desiredScroll-scrollTilt)>.001)kick();
 }
 function resize(){
  const {clientWidth:w,clientHeight:h}=stage;if(!w||!h||failed)return;
  camera.aspect=w/h;
  const narrow=Math.min(1,camera.aspect);camera.position.z=5.75/narrow;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1.5,devicePixelRatio||1));renderer.setSize(w,h,false);kick();
 }
 function select(key){
   current=key;paused=key!=='overview';target={pitch:rad(markets[key][0]),yaw:-rad(markets[key][1])};prev=0;label();kick();
 }
 figure.addEventListener('hf:market',e=>select(e.detail.key));
 window.addEventListener('hf:languagechange',label);
 button.addEventListener('click',()=>{paused=!paused;target=null;prev=0;label();kick();});
 figure.querySelector('[data-map-action="out"]').addEventListener('click',()=>{zoom=Math.max(.78,zoom-.10);kick();});
 figure.querySelector('[data-map-action="in"]').addEventListener('click',()=>{zoom=Math.min(1.13,zoom+.10);kick();});
 figure.querySelector('[data-map-action="reset"]').addEventListener('click',()=>{zoom=1;window.HF_TRADE.select('overview');});
 canvas.addEventListener('pointerdown',e=>{if(e.button!==0||pointer)return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};});
 canvas.addEventListener('pointermove',e=>{
   if(!pointer||e.pointerId!==pointer.id)return;
   const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
   if(!pointer.moved && Math.abs(dx)+Math.abs(dy)<5)return;
   if(!pointer.moved){pointer.moved=true;paused=true;target=null;canvas.setPointerCapture(e.pointerId);label();}
   yaw+=dx*.009;pitch=MathUtils.clamp(pitch+dy*.007,-Math.PI*.48,Math.PI*.48);pointer.x=e.clientX;pointer.y=e.clientY;kick();
 });
 function finish(e){
   if(!pointer||pointer.id!==e.pointerId)return;const moved=pointer.moved;pointer=null;
   if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
   if(!moved&&e.type==='pointerup'){
    const b=canvas.getBoundingClientRect();ndc.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(ndc,camera);
    const planet=ray.intersectObject(sphere,false)[0];const pin=ray.intersectObjects(pinMeshes,false)[0];if(pin&&(!planet||pin.distance<planet.distance))window.HF_TRADE.select(pin.object.userData.market);
   }
   kick();
 }
 canvas.addEventListener('pointerup',finish);canvas.addEventListener('pointercancel',finish);canvas.addEventListener('pointerleave',e=>{if(pointer&&!pointer.moved)finish(e);});
 const observe=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;prev=0;kick();});
 const sizeWatch=new ResizeObserver(resize);observe.observe(stage);sizeWatch.observe(stage);
 function motionChange(){
   if(reduced.matches||forced.matches){delete stage.dataset.live;tools.hidden=true;cancelAnimationFrame(frame);frame=0;prev=0;}
   else if(loaded&&!failed){tools.hidden=false;kick();}
 }
 reduced.addEventListener('change',motionChange);forced.addEventListener('change',motionChange);
 document.addEventListener('visibilitychange',()=>{prev=0;kick();});
 canvas.addEventListener('webglcontextlost',()=>{failed=true;delete stage.dataset.live;tools.hidden=true;cancelAnimationFrame(frame);observe.disconnect();sizeWatch.disconnect();canvas.remove();});
 new TextureLoader().load('./assets/maps/world-map.webp',texture=>{
   if(failed)return;texture.colorSpace=SRGBColorSpace;texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());material.map=texture;material.needsUpdate=true;
   loaded=true;label();resize();motionChange();kick();
 },undefined,()=>{failed=true;tools.hidden=true;observe.disconnect();sizeWatch.disconnect();canvas.remove();renderer.dispose();});
}
mount(document.getElementById('trade-figure'));
