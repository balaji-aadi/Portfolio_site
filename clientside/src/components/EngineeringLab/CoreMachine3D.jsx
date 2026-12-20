import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import RoboticArm3D from "./RoboticArm3D";

export const CoreMachine3D = ({
  stage = 0,
  isFocusMode = false,
}) => {
  const masterGroupRef = useRef();

  useFrame((state, delta) => {
    if (!masterGroupRef.current) return;
    const t = state.clock.elapsedTime;

    // Positioning and scaling calibrated for 6-Axis Robotic Arm
    let targetX = 0;
    let targetY = -0.3;
    let targetZ = 0;
    let targetScale = 0.95;

    if (isFocusMode) {
      // In Project Focus Mode: Move arm high up to the top, small & playful dancing companion!
      // Leaves the entire bottom and left/right layout 100% unobstructed!
      targetX = 0;
      targetY = 2.45;
      targetZ = -0.8;
      targetScale = 0.38;
    } else {
      switch (stage) {
        case 0: // Stage 01 Software: text on left, robot arm on right
          targetX = 1.45;
          targetY = -0.35 + Math.sin(t * 0.4) * 0.02;
          targetZ = 0;
          targetScale = 0.95;
          break;
        case 1: // Stage 02 Systems: text on left, robot arm on right
          targetX = 1.45;
          targetY = -0.35 + Math.sin(t * 0.4) * 0.02;
          targetZ = 0;
          targetScale = 0.98;
          break;
        case 2: // Stage 03 Built Systems: robot arm in dead center to interact with all 8 projects
          targetX = 0;
          targetY = -0.75;
          targetZ = 0;
          targetScale = 1.05;
          break;
        case 3: // Stage 04 Intelligence: text on left, robot arm on right
          targetX = 1.35;
          targetY = -0.35 + Math.sin(t * 0.4) * 0.02;
          targetZ = 0;
          targetScale = 1.02;
          break;
        case 4: // Stage 05 Robotics: cinematic showcase
          targetX = 0.6;
          targetY = -0.25 + Math.sin(t * 0.4) * 0.02;
          targetZ = 0;
          targetScale = 1.12;
          break;
        default:
          targetX = 0;
          targetY = -0.3;
          targetZ = 0;
          targetScale = 0.95;
      }
    }

    const targetPos = new THREE.Vector3(targetX, targetY, targetZ);
    masterGroupRef.current.position.lerp(targetPos, delta * 3.5);
    masterGroupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      delta * 3.5
    );
  });

  return (
    <group ref={masterGroupRef} position={[0, -0.3, 0]}>
      {/* 6-Axis Precision Laboratory Robotic Arm */}
      <RoboticArm3D
        stage={stage}
        isFocusMode={isFocusMode}
        position={[0, 0, 0]}
        scale={1.0}
      />
    </group>
  );
};

export default CoreMachine3D;
