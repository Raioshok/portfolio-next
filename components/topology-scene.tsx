"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const nodePoints: [number, number, number][] = [[-3,1,0],[-1.2,2,-.4],[1.5,1.7,0],[3,-.1,-.5],[1,-1.4,.2],[-1.8,-1.3,-.3],[-3.4,-.3,.1]];
const links = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[1,5],[2,4]];

export function TopologyScene(){
  const mountRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const mount=mountRef.current;if(!mount)return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));renderer.setClearColor(0x000000,0);mount.appendChild(renderer.domElement);
    const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,0,8);
    scene.add(new THREE.AmbientLight(0xffffff,1.8));const light=new THREE.DirectionalLight(0xffffff,2.7);light.position.set(4,5,6);scene.add(light);
    const group=new THREE.Group();group.rotation.set(-.12,-.18,.02);scene.add(group);const vectors=nodePoints.map((point)=>new THREE.Vector3(...point));
    links.forEach(([a,b])=>{const from=vectors[a],to=vectors[b],midpoint=from.clone().add(to).multiplyScalar(.5),length=from.distanceTo(to);const mesh=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,length,6),new THREE.MeshBasicMaterial({color:0x50766c,transparent:true,opacity:.6}));mesh.position.copy(midpoint);mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),to.clone().sub(from).normalize());group.add(mesh)});
    vectors.forEach((point,index)=>{const holder=new THREE.Group();holder.position.copy(point);const size=index===2 ? .75 : .48;holder.add(new THREE.Mesh(new THREE.BoxGeometry(size,size,size),new THREE.MeshStandardMaterial({color:index===2?0xb6ff52:0xd8e3de,roughness:.35,metalness:.2})));const edge=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(size*1.35,size*1.35,size*1.35)),new THREE.LineBasicMaterial({color:index===2?0xb6ff52:0x75998e,transparent:true,opacity:.45}));holder.add(edge);group.add(holder)});
    const particles=links.slice(0,7).map((_,index)=>{const particle=new THREE.Mesh(new THREE.SphereGeometry(.07,12,12),new THREE.MeshBasicMaterial({color:index%2?0x46d8bd:0xb6ff52}));group.add(particle);return particle});
    let pointerX=0,pointerY=0,frame=0;const onPointer=(event:PointerEvent)=>{pointerX=(event.clientX/window.innerWidth-.5)*.18;pointerY=(event.clientY/window.innerHeight-.5)*.1};window.addEventListener("pointermove",onPointer,{passive:true});
    const resize=()=>{const {width,height}=mount.getBoundingClientRect();renderer.setSize(width,height,false);camera.aspect=width/Math.max(height,1);camera.updateProjectionMatrix()};const observer=new ResizeObserver(resize);observer.observe(mount);resize();
    const started=performance.now();const animate=(now:number)=>{const elapsed=(now-started)/1000;if(!reduced){group.rotation.y=Math.sin(elapsed*.16)*.12+pointerX;group.rotation.x=Math.cos(elapsed*.12)*.035-pointerY;particles.forEach((particle,index)=>{const [a,b]=links[index];particle.position.lerpVectors(vectors[a],vectors[b],(elapsed*(.18+index*.015)+index*.19)%1)})}else{particles.forEach((particle,index)=>{const [a,b]=links[index];particle.position.lerpVectors(vectors[a],vectors[b],.45)})}renderer.render(scene,camera);frame=requestAnimationFrame(animate)};frame=requestAnimationFrame(animate);
    return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener("pointermove",onPointer);scene.traverse((object)=>{if(object instanceof THREE.Mesh||object instanceof THREE.LineSegments){object.geometry.dispose();const material=object.material;if(Array.isArray(material))material.forEach((item)=>item.dispose());else material.dispose()}});renderer.dispose();renderer.domElement.remove()};
  },[]);
  return <div ref={mountRef} className="topology" aria-hidden="true"/>;
}
