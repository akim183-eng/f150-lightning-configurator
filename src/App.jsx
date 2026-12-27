
import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";

function Wheel({x,z,rim}) {
  return (
    <group position={[x,0.72,z]} rotation={[0,0,Math.PI/2]}>
      <mesh>
        <cylinderGeometry args={[0.62,0.62,0.32,40]}/>
        <meshStandardMaterial color="#17191b" roughness={0.9}/>
      </mesh>
      <mesh position={[0,0.18,0]}>
        <cylinderGeometry args={[0.38,0.38,0.04,32]}/>
        <meshStandardMaterial color={rim} metalness={0.8}/>
      </mesh>
    </group>
  );
}

function Truck({paint,rim,lift}) {
  return (
    <group position={[0,lift*0.06,0]}>
      <mesh position={[0,1.25,0]}>
        <boxGeometry args={[2.1,0.7,4.8]}/>
        <meshStandardMaterial color={paint} metalness={0.35}/>
      </mesh>
      <mesh position={[0,2.05,-0.75]}>
        <boxGeometry args={[1.95,1.15,2.15]}/>
        <meshStandardMaterial color={paint} metalness={0.3}/>
      </mesh>
      <mesh position={[0,2.08,0.34]}>
        <boxGeometry args={[1.8,0.72,1.8]}/>
        <meshStandardMaterial color="#172b38" roughness={0.2}/>
      </mesh>
      <mesh position={[0,1.6,2.48]}>
        <boxGeometry args={[2,0.7,0.15]}/>
        <meshStandardMaterial color="#171b1e"/>
      </mesh>
      <mesh position={[0,1.65,2.57]}>
        <boxGeometry args={[1.1,0.2,0.03]}/>
        <meshStandardMaterial color="#303a40"/>
      </mesh>
      {[-1,1].map(s=>[-1.65,1.65].map(z=>
        <Wheel key={s+"-"+z} x={s*1.05} z={z} rim={rim}/>
      ))}
      <mesh position={[0,0.85,2.55]}>
        <boxGeometry args={[2.2,0.2,0.25]}/>
        <meshStandardMaterial color="#252b2e"/>
      </mesh>
    </group>
  );
}

export default function App() {
  const [paint,setPaint]=useState("#f1f1ed");
  const [rim,setRim]=useState("#aeb5b8");
  const [lift,setLift]=useState(2);

  return (
    <main style={{
      background:"#101719",color:"white",minHeight:"100vh",
      fontFamily:"Arial",padding:20
    }}>
      <h1>LIGHTNING LAB</h1>
      <p>2025 F-150 Lightning Platinum</p>
      <div style={{height:420,borderRadius:12,overflow:"hidden"}}>
        <Canvas camera={{position:[6,4,7],fov:40}}>
          <color attach="background" args={["#dce2e5"]}/>
          <ambientLight intensity={1}/>
          <directionalLight position={[5,8,5]} intensity={2}/>
          <Environment preset="city"/>
          <Truck paint={paint} rim={rim} lift={lift}/>
          <ContactShadows position={[0,0.05,0]} opacity={0.4}/>
          <OrbitControls enablePan={false} minDistance={5} maxDistance={14}/>
        </Canvas>
      </div>

      <h2>Customize your truck</h2>

      <h3>Body color</h3>
      {["#f1f1ed","#17191b","#68777b","#273c4c"].map(c=>
        <button key={c} onClick={()=>setPaint(c)}
          style={{background:c,width:42,height:42,
          borderRadius:"50%",marginRight:12,
          border:"2px solid white"}}/>
      )}

      <h3>Wheel finish</h3>
      {["#17191b","#aeb5b8","#a77c50"].map(c=>
        <button key={c} onClick={()=>setRim(c)}
          style={{background:c,width:42,height:42,
          borderRadius:"50%",marginRight:12,
          border:"2px solid white"}}/>
      )}

      <h3>Lift: {lift.toFixed(1)} inches</h3>
      <input type="range" min="0" max="4" step="0.5"
        value={lift} onChange={e=>setLift(Number(e.target.value))}
        style={{width:"100%"}}/>

      <p style={{color:"#9bb7b0",marginTop:30}}>
        LIGHTNING LAB · INTERACTIVE 3D PROTOTYPE
      </p>
    </main>
  );
}
