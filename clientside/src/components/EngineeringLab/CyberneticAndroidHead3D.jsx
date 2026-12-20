import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ==========================================================================
// Cybernetic Android Mecha Head 3D Component
// Inspired directly by the user's reference image:
// - Glossy automotive porcelain white helmet & cheek armor plating
// - Deep obsidian/chrome cervical spine, hydraulic pistons, and jaw actuators
// - Circular temporal optical camera gimbal with multi-tiered rings
// ==========================================================================
export const CyberneticAndroidHead3D = ({
  stage = 0,
  isFocusMode = false,
  position = [0, 0, 0],
  scale = 1.0,
}) => {
  const headGroupRef = useRef();
  const opticalSensorRef = useRef();
  const neckHydraulicsRef = useRef();
  const jawPistonRef = useRef();

  // Materials directly matched to reference:
  // 1. Glossy Automotive Porcelain White Armor Plate
  const whiteArmorMat = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    roughness: 0.12,
    metalness: 0.18,
  });

  // 2. High-Polished Chrome / Dark Titanium Mechanical Actuators
  const chromeMechMat = new THREE.MeshStandardMaterial({
    color: "#0f172a",
    roughness: 0.15,
    metalness: 0.95,
  });

  // 3. Technical Vermilion Optical Accent
  const vermilionMat = new THREE.MeshStandardMaterial({
    color: "#E34234",
    emissive: "#E34234",
    emissiveIntensity: 0.5,
    roughness: 0.2,
    metalness: 0.7,
  });

  // 4. Optical Camera Lens (Glossy Deep Obsidian)
  const lensMat = new THREE.MeshStandardMaterial({
    color: "#020617",
    roughness: 0.05,
    metalness: 0.98,
  });

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (headGroupRef.current) {
      // Smooth lifelike cybernetic posture & scanning motion
      const lookY = Math.sin(t * 0.3) * 0.22 + (stage === 4 ? 0.3 : 0.05);
      const lookX = Math.cos(t * 0.25) * 0.06 - 0.04;
      headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.y,
        lookY,
        delta * 2.0
      );
      headGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.x,
        lookX,
        delta * 2.0
      );
      headGroupRef.current.position.y = position[1] + Math.sin(t * 0.6) * 0.04;
    }

    if (opticalSensorRef.current) {
      // Subtle optical lens focus breathing
      const irisPulse = 1 + Math.sin(t * 2.0) * 0.035;
      opticalSensorRef.current.scale.set(irisPulse, irisPulse, 1);
    }

    if (neckHydraulicsRef.current) {
      neckHydraulicsRef.current.rotation.z = Math.sin(t * 0.3) * 0.05;
    }

    if (jawPistonRef.current) {
      jawPistonRef.current.position.y = -0.15 + Math.sin(t * 0.6) * 0.02;
    }
  });

  return (
    <group ref={headGroupRef} position={position} scale={[scale, scale, scale]}>
      {/* ================= 1. CRANIAL DOME & HELMET PLATING ================= */}
      {/* Main Cranial Dome Shell (Glossy White Porcelain) */}
      <mesh position={[0, 0.65, -0.12]}>
        <sphereGeometry args={[0.98, 36, 28, 0, Math.PI * 2, 0, Math.PI * 0.68]} />
        <primitive object={whiteArmorMat} attach="material" />
      </mesh>

      {/* Rear Occipital Cowling Plate (Back of head contour) */}
      <mesh position={[0, 0.48, -0.52]} rotation={[0.42, 0, 0]}>
        <sphereGeometry args={[0.9, 28, 24, 0, Math.PI, 0, Math.PI * 0.72]} />
        <primitive object={whiteArmorMat} attach="material" />
      </mesh>

      {/* Forehead Aerodynamic Brow Plating */}
      <mesh position={[0, 0.76, 0.48]} rotation={[-0.32, 0, 0]}>
        <boxGeometry args={[0.96, 0.38, 0.48]} />
        <primitive object={whiteArmorMat} attach="material" />
      </mesh>

      {/* Sleek Forehead Recessed Ridge Line */}
      <mesh position={[0, 0.85, 0.4]}>
        <boxGeometry args={[0.06, 0.3, 0.65]} />
        <primitive object={chromeMechMat} attach="material" />
      </mesh>

      {/* ================= 2. VISOR & FACE-SHIELD SCULPTURE ================= */}
      <group position={[0, 0.2, 0.64]} rotation={[-0.18, 0, 0]}>
        {/* Main Visor Face Shield Plate */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.84, 0.78, 0.38]} />
          <primitive object={whiteArmorMat} attach="material" />
        </mesh>

        {/* Lower Chin / Mandible Taper Plate */}
        <mesh position={[0, -0.45, 0.06]} rotation={[0.38, 0, 0]}>
          <boxGeometry args={[0.64, 0.38, 0.3]} />
          <primitive object={whiteArmorMat} attach="material" />
        </mesh>

        {/* Chin Apex Mechanical Port */}
        <mesh position={[0, -0.62, 0.1]}>
          <cylinderGeometry args={[0.12, 0.07, 0.2, 20]} />
          <primitive object={chromeMechMat} attach="material" />
        </mesh>
      </group>

      {/* ================= 3. TEMPORAL OPTICAL CAMERA EYE (EAR/TEMPLE) ================= */}
      {/* Both Left and Right Temporal Optical Gimbal Rings from Reference Image */}
      {[-0.88, 0.88].map((sideX, i) => (
        <group
          key={i}
          position={[sideX, 0.3, -0.04]}
          rotation={[0, sideX > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
        >
          {/* Outer Chrome Gimbal Housing */}
          <mesh>
            <cylinderGeometry args={[0.42, 0.46, 0.16, 36]} />
            <primitive object={chromeMechMat} attach="material" />
          </mesh>

          {/* Stepped White Porcelain Inset Bezel */}
          <mesh position={[0, 0.09, 0]}>
            <cylinderGeometry args={[0.35, 0.38, 0.09, 36]} />
            <primitive object={whiteArmorMat} attach="material" />
          </mesh>

          {/* Titanium Sub-Bezel */}
          <mesh position={[0, 0.13, 0]}>
            <cylinderGeometry args={[0.26, 0.28, 0.05, 32]} />
            <primitive object={chromeMechMat} attach="material" />
          </mesh>

          {/* High-Gloss Curved Camera Lens */}
          <mesh ref={i === 0 ? opticalSensorRef : null} position={[0, 0.14, 0]}>
            <sphereGeometry args={[0.24, 28, 28]} />
            <primitive object={lensMat} attach="material" />
          </mesh>

          {/* Technical Vermilion Status Sensor Ring */}
          <mesh position={[0, 0.155, 0]}>
            <ringGeometry args={[0.23, 0.26, 36]} />
            <primitive object={vermilionMat} attach="material" />
          </mesh>
        </group>
      ))}

      {/* ================= 4. CHEEK & JAW HYDRAULIC INTAKES ================= */}
      {[-0.54, 0.54].map((sideX, i) => (
        <group
          key={i}
          position={[sideX, -0.06, 0.26]}
          rotation={[0.1, sideX > 0 ? 0.32 : -0.32, 0]}
        >
          {/* Porcelain Cheek Plating */}
          <mesh>
            <boxGeometry args={[0.3, 0.52, 0.44]} />
            <primitive object={whiteArmorMat} attach="material" />
          </mesh>

          {/* Chrome Internal Hydraulic Piston visible through jaw opening */}
          <mesh
            ref={i === 0 ? jawPistonRef : null}
            position={[sideX > 0 ? -0.11 : 0.11, -0.12, -0.12]}
            rotation={[0.32, 0, 0]}
          >
            <cylinderGeometry args={[0.065, 0.065, 0.42, 16]} />
            <primitive object={chromeMechMat} attach="material" />
          </mesh>
        </group>
      ))}

      {/* ================= 5. CERVICAL SPINE & NECK HYDRAULICS ================= */}
      <group ref={neckHydraulicsRef} position={[0, -0.68, -0.16]}>
        {/* Central Cervical Vertebrae Column (Dark Chrome) */}
        {[-0.14, -0.36, -0.58].map((yOffset, idx) => (
          <mesh key={idx} position={[0, yOffset, 0]}>
            <cylinderGeometry args={[0.35 - idx * 0.02, 0.38 - idx * 0.02, 0.15, 28]} />
            <primitive object={chromeMechMat} attach="material" />
          </mesh>
        ))}

        {/* Dual Hydraulic Piston Actuators (Left & Right) */}
        {[-0.34, 0.34].map((pX, idx) => (
          <group key={idx} position={[pX, -0.32, 0.12]}>
            {/* Outer Hydraulic Cylinder */}
            <mesh>
              <cylinderGeometry args={[0.075, 0.075, 0.48, 16]} />
              <primitive object={chromeMechMat} attach="material" />
            </mesh>
            {/* Inner Polished Chrome Piston Rod */}
            <mesh position={[0, 0.24, 0]}>
              <cylinderGeometry args={[0.048, 0.048, 0.36, 16]} />
              <primitive object={whiteArmorMat} attach="material" />
            </mesh>
          </group>
        ))}

        {/* Pneumatic Conduit Tubes Running into Collar */}
        {[-0.22, 0.22].map((cX, idx) => (
          <mesh key={idx} position={[cX, -0.42, -0.22]} rotation={[0.2, 0, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.5, 12]} />
            <primitive object={chromeMechMat} attach="material" />
          </mesh>
        ))}

        {/* Aerodynamic Lower Collar Cowling */}
        <mesh position={[0, -0.78, 0.12]}>
          <cylinderGeometry args={[0.9, 1.15, 0.28, 36]} />
          <primitive object={whiteArmorMat} attach="material" />
        </mesh>
      </group>
    </group>
  );
};

export default CyberneticAndroidHead3D;
