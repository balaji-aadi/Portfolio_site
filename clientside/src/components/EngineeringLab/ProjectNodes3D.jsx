import React, { useRef, useMemo, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { COMPACT_SLOTS, ARM_STATES } from "./robotArmController";
import { robotArmManager } from "./robotArmManager";

// Pre-computed, compact 8-slot deterministic position generator
export const getDeterministicNodePosition = (index, total, projectId) => {
  if (projectId) {
    const slot = COMPACT_SLOTS.find((s) => s.id === projectId);
    if (slot) return slot.pos;
  }
  if (COMPACT_SLOTS && COMPACT_SLOTS[index]) {
    return COMPACT_SLOTS[index].pos;
  }
  const angle = Math.PI * 0.75 - (index / total) * Math.PI * 2;
  return [Math.cos(angle) * 2.5, Math.sin(angle) * 1.8, 0];
};

// Compact Light-Mode 3D System Marker with Frame-by-Frame Gripper Synchronization
const SystemMarkerItem = ({
  project,
  index,
  total,
  onSelect,
  activeStage,
  isFocusMode
}) => {
  const nodeRef = useRef();
  const groupRef = useRef();
  const [, setRerender] = useState(0);

  // Subscribe to controller state changes for DOM UI updates
  useEffect(() => {
    return robotArmManager.subscribe(() => {
      setRerender((v) => v + 1);
    });
  }, []);

  const basePosition = useMemo(() => {
    return getDeterministicNodePosition(index, total, project.id);
  }, [index, total, project.id]);

  const [px, py, pz] = basePosition;

  useFrame((_, delta) => {
    if (!nodeRef.current || !groupRef.current) return;
    const isVisibleInConstellation = activeStage === 2 && !isFocusMode;
    if (!isVisibleInConstellation) {
      nodeRef.current.scale.set(0.0001, 0.0001, 0.0001);
      return;
    }

    const isAttached = robotArmManager.isCardAttached(project.id);
    const isPresented =
      isAttached &&
      robotArmManager.state === ARM_STATES.PRESENTED &&
      robotArmManager.presentedCardId === project.id;
    const isTargeted = robotArmManager.currentTargetId === project.id;

    // =========================================================================
    // CORE PHYSICAL ATTACHMENT SYNCHRONIZATION:
    // When attached to gripper, the card's 3D position is 100% DRIVEN BY THE GRIPPER.
    // ZERO independent CSS or flying transitions!
    // =========================================================================
    if (isAttached) {
      // The card hangs directly below the finger clamp, facing the camera cleanly
      const targetPos = new THREE.Vector3().copy(robotArmManager.gripperWorldPos);
      targetPos.y -= 0.36;
      targetPos.z += 0.08;

      groupRef.current.position.copy(targetPos);
      groupRef.current.quaternion.slerp(new THREE.Quaternion(), delta * 12.0);

      const targetScale = isPresented ? 1.15 : 1.05;
      nodeRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        delta * 6.0
      );
    } else {
      // When not attached, card is at rest at its preserved home slot
      groupRef.current.position.lerp(
        new THREE.Vector3(px, py, pz),
        delta * 6.0
      );
      groupRef.current.quaternion.slerp(new THREE.Quaternion(), delta * 6.0);

      const targetScale = isTargeted ? 1.05 : 1.0;
      nodeRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        delta * 5.0
      );
    }
  });

  // 3D Connection Line to Core (subtle technical blueprint guideline)
  const linePoints = useMemo(() => {
    return [new THREE.Vector3(0, -0.3, 0), new THREE.Vector3(px, py, pz)];
  }, [px, py, pz]);

  const lineGeometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(linePoints);
  }, [linePoints]);

  const handlePointerEnter = (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    robotArmManager.requestTarget(project.id);
  };

  if (activeStage !== 2 || isFocusMode) {
    return null;
  }

  const isAttached = robotArmManager.isCardAttached(project.id);
  const isPresented =
    isAttached &&
    robotArmManager.state === ARM_STATES.PRESENTED &&
    robotArmManager.presentedCardId === project.id;
  const isTargeted = robotArmManager.currentTargetId === project.id;

  return (
    <group ref={groupRef} position={[px, py, pz]}>
      {/* 3D Blueprint Guideline to Center Base */}
      <primitive
        object={
          new THREE.Line(
            lineGeometry,
            new THREE.LineBasicMaterial({
              color: isPresented ? "#E34234" : isTargeted ? "#f97316" : "#e2e8f0",
              transparent: true,
              opacity: isPresented ? 0.85 : isTargeted ? 0.6 : 0.25,
              linewidth: 1,
            })
          )
        }
        position={[-px, -py, -pz]}
      />

      {/* 3D System Marker */}
      <group
        ref={nodeRef}
        onPointerOver={handlePointerEnter}
        onClick={() => onSelect(project.id)}
      >
        {/* Physical Marker Anchor Ring */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.035, 24]} />
          <meshStandardMaterial
            color={isPresented ? "#E34234" : isTargeted ? "#f97316" : "#f1f5f9"}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>

        {/* Inner Vermilion Indicator Dot */}
        <mesh position={[0, 0, 0.025]}>
          <circleGeometry args={[0.07, 16]} />
          <meshBasicMaterial color="#E34234" />
        </mesh>

        {/* Grab Alignment Tab on Top Edge (Visual cues for gripper clamp) */}
        <mesh position={[0, 0.32, 0.02]}>
          <boxGeometry args={[0.22, 0.05, 0.02]} />
          <meshStandardMaterial
            color={isAttached ? "#E34234" : "#94a3b8"}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Compact System Identifier Surface (Light Mode, 165px Width) */}
        <Html
          transform
          distanceFactor={5.2}
          position={[0, 0, 0.04]}
          className="select-none pointer-events-auto"
          style={{ width: "165px" }}
        >
          <div
            onClick={() => onSelect(project.id)}
            onMouseEnter={handlePointerEnter}
            className={`p-2 rounded-xl text-left transition-all duration-200 cursor-pointer ${
              isPresented
                ? "bg-white border-2 border-[#E34234] shadow-[0_16px_36px_rgba(227,66,52,0.35)] scale-102"
                : isTargeted
                ? "bg-white border border-[#E34234] shadow-md scale-101"
                : "bg-white/95 border border-slate-200 shadow-sm hover:border-slate-300"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
              <span className="text-[8.5px] font-mono font-black tracking-wider text-[#E34234] uppercase flex items-center gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${isPresented ? "bg-[#E34234] animate-ping" : "bg-[#E34234]"}`} />
                {project.id === "crm-system" ? "SYSTEM 01 • CRM" : `SYSTEM 0${index + 1}`}
              </span>
              <span className="text-[7.5px] font-mono font-bold text-slate-500 uppercase truncate max-w-[70px]">
                {project.metadata?.type || "System"}
              </span>
            </div>

            {/* Title */}
            <h4 className="text-[11px] font-extrabold text-slate-900 uppercase tracking-tight font-sans mt-1 leading-tight line-clamp-2">
              {project.title}
            </h4>

            {/* Subtitle / Category */}
            <p className="text-[8px] font-mono font-semibold text-slate-500 uppercase tracking-wider mt-0.5 truncate">
              {project.tags || project.metadata?.type}
            </p>

            {/* Active Presentation Prompt */}
            {isPresented ? (
              <div className="mt-1.5 pt-1 border-t border-rose-200 bg-rose-50/80 -mx-0.5 px-1 py-0.5 rounded text-[7.5px] font-mono">
                <span className="text-[#E34234] font-black block tracking-wider">
                  ROBOTIC PRESENTATION ACTIVE
                </span>
                <span className="text-slate-900 font-bold block mt-0.5">
                  CLICK TO VIEW FULL ARCHITECTURE →
                </span>
              </div>
            ) : isTargeted ? (
              <div className="mt-1 text-[7.5px] font-mono font-bold text-amber-600">
                <span>REACHING TARGET...</span>
              </div>
            ) : null}
          </div>
        </Html>
      </group>
    </group>
  );
};

export const ProjectNodes3D = ({
  projects,
  onSelectProject,
  activeStage,
  isFocusMode
}) => {
  return (
    <group>
      {/* Invisible Canvas Backdrop to detect unhovering all cards */}
      {activeStage === 2 && !isFocusMode && (
        <mesh
          position={[0, 0, -1.0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            robotArmManager.requestTarget(null);
          }}
          visible={false}
        >
          <planeGeometry args={[50, 30]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>
      )}

      {projects.map((project, idx) => (
        <SystemMarkerItem
          key={project.id}
          project={project}
          index={idx}
          total={projects.length}
          onSelect={onSelectProject}
          activeStage={activeStage}
          isFocusMode={isFocusMode}
        />
      ))}
    </group>
  );
};

export default ProjectNodes3D;
