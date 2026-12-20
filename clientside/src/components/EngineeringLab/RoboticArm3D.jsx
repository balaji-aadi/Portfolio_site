import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { robotArmManager, ARM_STATES } from "./robotArmManager";

// ==========================================================================
// 6-Axis Precision Laboratory Robotic Arm (Robotics Centerpiece)
// Unmistakable, iconic robotics engineering:
// - Heavy flanged steel pedestal & servo turntable (Axis 1 - Yaw)
// - Articulated ceramic shoulder gantry with chrome hydraulic pistons (Axis 2 - Pitch)
// - Aerodynamic upper boom with carbon-composite conduits & status telemetry
// - Precision harmonic drive elbow joint (Axis 3 - Pitch)
// - Tapered forearm housing with dual pneumatic lines (Axis 4 - Roll)
// - 3-Axis spherical robotic wrist (Axes 5 & 6)
// - Dual-finger parallel robotic gripper with vermilion pads & optical laser
// ==========================================================================
export const RoboticArm3D = ({
  stage = 0,
  isFocusMode = false,
  position = [0, 0, 0],
  scale = 1.0,
}) => {
  const rootRef = useRef();
  const baseTurntableRef = useRef();
  const shoulderRef = useRef();
  const elbowRef = useRef();
  const forearmRollRef = useRef();
  const wristPitchRef = useRef();
  const wristRollRef = useRef();
  const gripperLeftRef = useRef();
  const gripperRightRef = useRef();
  const gripperTipRef = useRef();
  const pistonSleeveRef = useRef();

  // Premium Material Palette:
  // 1. Glossy Automotive Ceramic White Armor
  const whiteArmorMat = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    roughness: 0.12,
    metalness: 0.18,
  });

  // 2. High-Grade Dark Titanium & Chrome Mechanical Actuators
  const darkTitaniumMat = new THREE.MeshStandardMaterial({
    color: "#0f172a",
    roughness: 0.18,
    metalness: 0.92,
  });

  // 3. Polished Mirror Chrome (Pistons & Hydraulic Shafts)
  const chromeMat = new THREE.MeshStandardMaterial({
    color: "#f8fafc",
    roughness: 0.06,
    metalness: 0.98,
  });

  // 4. Precision Technical Vermilion Accent (#E34234)
  const vermilionMat = new THREE.MeshStandardMaterial({
    color: "#E34234",
    emissive: "#E34234",
    emissiveIntensity: 0.6,
    roughness: 0.2,
    metalness: 0.7,
  });

  // 5. Optical Sensor Lens (Glossy Deep Obsidian)
  const lensMat = new THREE.MeshStandardMaterial({
    color: "#020617",
    roughness: 0.04,
    metalness: 0.98,
  });

  // 6. Dynamic Status LED Material (Cyan in Standby, Vermilion when Grabbing/Active)
  const statusLedMat = new THREE.MeshStandardMaterial({
    color: robotArmManager.state !== ARM_STATES.IDLE ? "#E34234" : "#0284c7",
    emissive: robotArmManager.state !== ARM_STATES.IDLE ? "#E34234" : "#0284c7",
    emissiveIntensity: 0.8,
    roughness: 0.2,
  });

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // =========================================================================
    // 1. FOCUS MODE DANCE ANIMATION ROUTINE
    // In Project Focus Mode, the arm sits at the top and dances as a mini companion!
    // =========================================================================
    if (isFocusMode) {
      const danceT = t * 4.2;

      if (baseTurntableRef.current) {
        baseTurntableRef.current.rotation.y = Math.sin(danceT * 0.85) * 0.65;
      }
      if (shoulderRef.current) {
        shoulderRef.current.rotation.z = -0.32 + Math.sin(danceT) * 0.38;
      }
      if (elbowRef.current) {
        elbowRef.current.rotation.z = 0.72 + Math.cos(danceT) * 0.42;
      }
      if (forearmRollRef.current) {
        forearmRollRef.current.rotation.y = Math.sin(danceT * 1.3) * 0.5;
      }
      if (wristPitchRef.current) {
        wristPitchRef.current.rotation.z = -0.38 + Math.sin(danceT * 1.5) * 0.45;
      }
      if (wristRollRef.current) {
        wristRollRef.current.rotation.x = Math.sin(danceT * 1.8) * 0.6;
      }
      if (gripperLeftRef.current && gripperRightRef.current) {
        const clap = 0.035 + Math.abs(Math.sin(danceT * 2.0)) * 0.055;
        gripperLeftRef.current.position.x = -clap;
        gripperRightRef.current.position.x = clap;
      }
      if (rootRef.current) {
        rootRef.current.position.y = position[1] + Math.abs(Math.sin(danceT * 0.85)) * 0.14;
      }
      if (pistonSleeveRef.current) {
        pistonSleeveRef.current.position.y = 0.22 + Math.sin(danceT) * 0.05;
      }
      return;
    }

    // =========================================================================
    // 2. KINEMATIC STATE MACHINE CONTROLLER (BUILT SYSTEMS / INTERACTIVE STAGE)
    // =========================================================================
    robotArmManager.update(delta);

    // Apply synchronized articulated joint angles
    const angles = robotArmManager.jointAngles;

    if (baseTurntableRef.current) {
      baseTurntableRef.current.rotation.y = THREE.MathUtils.lerp(
        baseTurntableRef.current.rotation.y,
        angles.yaw,
        delta * 9.0
      );
    }
    if (shoulderRef.current) {
      shoulderRef.current.rotation.x = THREE.MathUtils.lerp(
        shoulderRef.current.rotation.x,
        angles.shoulder,
        delta * 8.5
      );
    }
    if (elbowRef.current) {
      elbowRef.current.rotation.x = THREE.MathUtils.lerp(
        elbowRef.current.rotation.x,
        angles.elbow,
        delta * 8.5
      );
    }
    if (forearmRollRef.current) {
      forearmRollRef.current.rotation.y = THREE.MathUtils.lerp(
        forearmRollRef.current.rotation.y,
        angles.forearmRoll,
        delta * 8.0
      );
    }
    if (wristPitchRef.current) {
      wristPitchRef.current.rotation.x = THREE.MathUtils.lerp(
        wristPitchRef.current.rotation.x,
        angles.wristPitch,
        delta * 9.0
      );
    }
    if (wristRollRef.current) {
      wristRollRef.current.rotation.y = THREE.MathUtils.lerp(
        wristRollRef.current.rotation.y,
        angles.wristRoll,
        delta * 8.0
      );
    }

    // Gripper finger distance driven directly by state machine clamp
    if (gripperLeftRef.current && gripperRightRef.current) {
      gripperLeftRef.current.position.x = -robotArmManager.gripperWidth;
      gripperRightRef.current.position.x = robotArmManager.gripperWidth;
    }

    // Capture exact world position and orientation of the gripper tip
    // This is the SINGLE SOURCE OF TRUTH for attached project cards!
    if (gripperTipRef.current) {
      gripperTipRef.current.getWorldPosition(robotArmManager.gripperWorldPos);
      gripperTipRef.current.getWorldQuaternion(robotArmManager.gripperWorldQuat);
    }

    // Base root breathing & counter-balance hydraulics
    if (rootRef.current) {
      rootRef.current.position.y = position[1] + (robotArmManager.state === ARM_STATES.IDLE ? Math.sin(t * 0.8) * 0.015 : 0);
    }
    if (pistonSleeveRef.current) {
      pistonSleeveRef.current.position.y = 0.22 + (angles.shoulder + 0.35) * 0.12;
    }
  });

  return (
    <group ref={rootRef} position={position} scale={[scale, scale, scale]}>
      {/* ================= 1. PEDESTAL & GROUND MOUNT BASE ================= */}
      <group position={[0, -1.8, 0]}>
        {/* Heavy Flanged Steel Mounting Base */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[1.35, 1.55, 0.16, 36]} />
          <primitive object={darkTitaniumMat} attach="material" />
        </mesh>

        {/* Circular Bolt Pattern */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const angle = (i / 8) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(angle) * 1.32, 0.18, Math.sin(angle) * 1.32]}>
              <cylinderGeometry args={[0.045, 0.045, 0.06, 12]} />
              <primitive object={chromeMat} attach="material" />
            </mesh>
          );
        })}

        {/* Brushed Stainless Intermediate Riser */}
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[1.05, 1.25, 0.18, 36]} />
          <primitive object={whiteArmorMat} attach="material" />
        </mesh>

        {/* Dynamic Status LED Ring on Pedestal (Cyan in Standby, Vermilion when Picking) */}
        <mesh position={[0, 0.34, 0]}>
          <ringGeometry args={[0.95, 1.02, 36]} />
          <primitive object={statusLedMat} attach="material" />
        </mesh>
      </group>

      {/* ================= 2. ROTATING TURNTABLE GANTRY (AXIS 1 - YAW) ================= */}
      <group ref={baseTurntableRef} position={[0, -1.42, 0]}>
        {/* Revolute Turntable Hub */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.88, 0.98, 0.38, 36]} />
          <primitive object={whiteArmorMat} attach="material" />
        </mesh>

        {/* Central Drive Motor Housing (Dark Titanium) */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.91, 0.91, 0.12, 36]} />
          <primitive object={darkTitaniumMat} attach="material" />
        </mesh>

        {/* Dual Shoulder Upright Towers (Left & Right Gantry Columns) */}
        {[-0.42, 0.42].map((sideX, i) => (
          <group key={i} position={[sideX, 0.65, 0]}>
            {/* White Upright Column */}
            <mesh>
              <boxGeometry args={[0.22, 0.65, 0.55]} />
              <primitive object={whiteArmorMat} attach="material" />
            </mesh>
            {/* Dark Side Accent Insert */}
            <mesh position={[sideX > 0 ? 0.08 : -0.08, 0, 0]}>
              <boxGeometry args={[0.08, 0.45, 0.38]} />
              <primitive object={darkTitaniumMat} attach="material" />
            </mesh>
          </group>
        ))}

        {/* Hydraulic Counter-Balance Base Cylinder */}
        <group position={[0, 0.45, -0.38]} rotation={[-0.35, 0, 0]}>
          <mesh>
            <cylinderGeometry args={[0.11, 0.11, 0.45, 16]} />
            <primitive object={darkTitaniumMat} attach="material" />
          </mesh>
          <mesh ref={pistonSleeveRef} position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.4, 16]} />
            <primitive object={chromeMat} attach="material" />
          </mesh>
        </group>

        {/* ================= 3. SHOULDER JOINT & UPPER BOOM (AXIS 2 - PITCH) ================= */}
        <group ref={shoulderRef} position={[0, 0.95, 0]}>
          {/* Heavy Shoulder Cross-Shaft Axle */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.26, 0.26, 1.08, 28]} />
            <primitive object={darkTitaniumMat} attach="material" />
          </mesh>

          {/* Coaxial Vermilion Caliper Rings on Axle Hubs */}
          {[-0.55, 0.55].map((sideX, i) => (
            <mesh key={i} position={[sideX, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <ringGeometry args={[0.22, 0.28, 24]} />
              <primitive object={vermilionMat} attach="material" />
            </mesh>
          ))}

          {/* Upper Arm Main Structural Boom (Sleek White Ceramic Casing) */}
          <group position={[0, 0.85, 0]}>
            {/* Primary Boom Body */}
            <mesh>
              <boxGeometry args={[0.42, 1.55, 0.46]} />
              <primitive object={whiteArmorMat} attach="material" />
            </mesh>

            {/* Inset Aerodynamic Side Cutouts (Exposing Carbon Fiber Chassis) */}
            {[-0.22, 0.22].map((sideX, i) => (
              <mesh key={i} position={[sideX, 0, 0]}>
                <boxGeometry args={[0.04, 1.15, 0.32]} />
                <primitive object={darkTitaniumMat} attach="material" />
              </mesh>
            ))}

            {/* External Braided Power Cables Running Up the Boom */}
            {[-0.14, 0.14].map((sideX, i) => (
              <mesh key={i} position={[sideX, 0, 0.26]} rotation={[0.05, 0, 0]}>
                <cylinderGeometry args={[0.035, 0.035, 1.45, 12]} />
                <primitive object={darkTitaniumMat} attach="material" />
              </mesh>
            ))}

            {/* Telemetry Status Plate with Red Indicator */}
            <mesh position={[0, 0.45, 0.24]}>
              <boxGeometry args={[0.22, 0.08, 0.02]} />
              <primitive object={vermilionMat} attach="material" />
            </mesh>

            {/* ================= 4. ELBOW JOINT & FOREARM (AXIS 3 - PITCH) ================= */}
            <group ref={elbowRef} position={[0, 0.85, 0]}>
              {/* Elbow Rotary Gear Gantry (Dark Titanium Hub) */}
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.22, 0.22, 0.62, 24]} />
                <primitive object={darkTitaniumMat} attach="material" />
              </mesh>

              {/* Polished Chrome Joint Endcaps */}
              {[-0.32, 0.32].map((sideX, i) => (
                <mesh key={i} position={[sideX, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                  <cylinderGeometry args={[0.18, 0.18, 0.06, 20]} />
                  <primitive object={chromeMat} attach="material" />
                </mesh>
              ))}

              {/* ================= 5. FOREARM ASSEMBLY (AXIS 4 - ROLL) ================= */}
              <group ref={forearmRollRef} position={[0, 0.72, 0]}>
                {/* Tapered Forearm Armored Housing */}
                <mesh position={[0, 0, 0]}>
                  <cylinderGeometry args={[0.18, 0.26, 1.25, 20]} />
                  <primitive object={whiteArmorMat} attach="material" />
                </mesh>

                {/* Sleek Twin Pneumatic Line Tubes */}
                {[-0.12, 0.12].map((sideX, i) => (
                  <mesh key={i} position={[sideX, 0, 0.16]}>
                    <cylinderGeometry args={[0.025, 0.025, 1.15, 10]} />
                    <primitive object={chromeMat} attach="material" />
                  </mesh>
                ))}

                {/* Red Technical Accent Band */}
                <mesh position={[0, 0.25, 0]}>
                  <cylinderGeometry args={[0.205, 0.205, 0.05, 20]} />
                  <primitive object={vermilionMat} attach="material" />
                </mesh>

                {/* ================= 6. 3-AXIS SPHERICAL WRIST (AXES 5 & 6) ================= */}
                <group ref={wristPitchRef} position={[0, 0.68, 0]}>
                  {/* Articulated Wrist Pitch Gimbal */}
                  <mesh rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.14, 0.14, 0.32, 20]} />
                    <primitive object={darkTitaniumMat} attach="material" />
                  </mesh>

                  <group ref={wristRollRef} position={[0, 0.22, 0]}>
                    {/* Tool Mounting Faceplate Flange */}
                    <mesh>
                      <cylinderGeometry args={[0.16, 0.14, 0.12, 24]} />
                      <primitive object={whiteArmorMat} attach="material" />
                    </mesh>

                    {/* Quick-Change Tool Coupling Hub (Chrome) */}
                    <mesh position={[0, 0.08, 0]}>
                      <cylinderGeometry args={[0.11, 0.11, 0.08, 24]} />
                      <primitive object={chromeMat} attach="material" />
                    </mesh>

                    {/* Central Optical Alignment Laser */}
                    <mesh position={[0, 0.13, 0]}>
                      <sphereGeometry args={[0.045, 16, 16]} />
                      <primitive object={lensMat} attach="material" />
                    </mesh>

                    {/* Fine Vermilion Targeting Reticle Dot */}
                    <mesh position={[0, 0.155, 0]}>
                      <circleGeometry args={[0.025, 16]} />
                      <primitive object={vermilionMat} attach="material" />
                    </mesh>

                    {/* ================= 7. PRECISION DUAL-FINGER ROBOTIC GRIPPER ================= */}
                    <group position={[0, 0.16, 0]}>
                      {/* Physical Gripper Tip World Transform Anchor */}
                      <group ref={gripperTipRef} position={[0, 0.28, 0]} />

                      {/* Left Multi-Segment Finger */}
                      <group ref={gripperLeftRef} position={[-0.08, 0, 0]}>
                        {/* Knuckle Base */}
                        <mesh position={[0, 0.08, 0]}>
                          <boxGeometry args={[0.04, 0.14, 0.07]} />
                          <primitive object={darkTitaniumMat} attach="material" />
                        </mesh>
                        {/* Finger Blade */}
                        <mesh position={[0.015, 0.22, 0]} rotation={[0, 0, -0.15]}>
                          <boxGeometry args={[0.03, 0.18, 0.06]} />
                          <primitive object={whiteArmorMat} attach="material" />
                        </mesh>
                        {/* High-Friction Grip Pad */}
                        <mesh position={[0.028, 0.24, 0]}>
                          <boxGeometry args={[0.01, 0.12, 0.045]} />
                          <primitive object={vermilionMat} attach="material" />
                        </mesh>
                      </group>

                      {/* Right Multi-Segment Finger */}
                      <group ref={gripperRightRef} position={[0.08, 0, 0]}>
                        {/* Knuckle Base */}
                        <mesh position={[0, 0.08, 0]}>
                          <boxGeometry args={[0.04, 0.14, 0.07]} />
                          <primitive object={darkTitaniumMat} attach="material" />
                        </mesh>
                        {/* Finger Blade */}
                        <mesh position={[-0.015, 0.22, 0]} rotation={[0, 0, 0.15]}>
                          <boxGeometry args={[0.03, 0.18, 0.06]} />
                          <primitive object={whiteArmorMat} attach="material" />
                        </mesh>
                        {/* High-Friction Grip Pad */}
                        <mesh position={[-0.028, 0.24, 0]}>
                          <boxGeometry args={[0.01, 0.12, 0.045]} />
                          <primitive object={vermilionMat} attach="material" />
                        </mesh>
                      </group>
                    </group>
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};

export default RoboticArm3D;
