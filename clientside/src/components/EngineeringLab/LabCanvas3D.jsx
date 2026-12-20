import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import CoreMachine3D from "./CoreMachine3D";
import ProjectNodes3D from "./ProjectNodes3D";
import LabBackgroundGeometry3D from "./LabBackgroundGeometry3D";

// Camera Dolly Rig with smooth cinematic interpolation
const CameraRig = ({ activeStage, isFocusMode }) => {
  const targetPos = useRef(new THREE.Vector3(0, 0, 7.5));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    if (isFocusMode) {
      // In Focus Mode, reframe camera slightly to the right to frame the 3D visual nicely
      targetPos.current.set(1.2, 0.1, 7.8);
      targetLookAt.current.set(0.6, 0, 0);
    } else {
      targetLookAt.current.set(0, 0, 0);
      switch (activeStage) {
        case 0: // Software (intimate focus on core)
          targetPos.current.set(0, 0, 7.5);
          break;
        case 1: // Systems (secondary rings assemble)
          targetPos.current.set(0, 0.2, 8.6);
          break;
        case 2: // Built Systems (wide spatial constellation with generous vertical clearance)
          targetPos.current.set(0, 0.15, 13.0);
          break;
        case 3: // Intelligence (perception matrix)
          targetPos.current.set(0, 0, 7.2);
          break;
        case 4: // Robotics (kinematic vision)
          targetPos.current.set(0, 0.7, 9.0);
          break;
        default:
          targetPos.current.set(0, 0, 8.0);
      }
    }

    // Gentle cursor parallax
    const px = state.mouse.x * 0.2;
    const py = state.mouse.y * 0.12;

    state.camera.position.lerp(
      new THREE.Vector3(
        targetPos.current.x + px,
        targetPos.current.y + py,
        targetPos.current.z
      ),
      delta * 2.2
    );

    state.camera.lookAt(targetLookAt.current);
  });

  return null;
};

export const LabCanvas3D = ({
  activeStage = 0,
  projects = [],
  isFocusMode = false,
  selectedProjectId = null,
  hoveredProjectId = null,
  onHoverProject,
  onSelectProject
}) => {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-auto select-none bg-white">
      <Canvas
        camera={{ position: [0, 0, 8.5], fov: 44 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance"
        }}
      >
        <color attach="background" args={["#ffffff"]} />
        <fog attach="fog" args={["#ffffff", 14, 28]} />

        {/* Clean Daylight Studio Lighting */}
        <ambientLight intensity={1.2} color="#ffffff" />
        <directionalLight position={[6, 12, 8]} intensity={1.6} color="#ffffff" />
        <directionalLight position={[-6, -4, -4]} intensity={0.4} color="#cbd5e1" />
        <pointLight
          position={[0, 0, 2]}
          intensity={isFocusMode ? 0.3 : 0.7}
          color="#E34234"
          distance={8}
        />

        {/* Camera Dolly Rig */}
        <CameraRig
          activeStage={activeStage}
          isFocusMode={isFocusMode}
        />

        {/* The Continuous Evolving Machine Core / Robotic Arm */}
        <CoreMachine3D
          stage={activeStage}
          isFocusMode={isFocusMode}
          projects={projects}
          hoveredProjectId={hoveredProjectId}
        />

        {/* Dynamic 3D Laboratory Background Geometry */}
        <LabBackgroundGeometry3D stage={activeStage} />

        {/* Spatial 3D Project Constellation (Built Systems) */}
        <ProjectNodes3D
          projects={projects}
          onSelectProject={onSelectProject}
          hoveredProjectId={hoveredProjectId}
          onHoverProject={onHoverProject}
          activeStage={activeStage}
          isFocusMode={isFocusMode}
        />

        {/* Architectural 3D Precision Coordinate Grid (Light Mode) */}
        <group position={[0, -2.8, 0]}>
          <gridHelper args={[32, 40, "#cbd5e1", "#f1f5f9"]} />
          {/* Subtle concentric compass ring for technical datum */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
            <ringGeometry args={[3.4, 3.42, 64]} />
            <meshBasicMaterial color="#e2e8f0" transparent opacity={0.6} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
            <ringGeometry args={[6.0, 6.03, 64]} />
            <meshBasicMaterial color="#f1f5f9" transparent opacity={0.4} />
          </mesh>
        </group>
      </Canvas>
    </div>
  );
};

export default LabCanvas3D;
