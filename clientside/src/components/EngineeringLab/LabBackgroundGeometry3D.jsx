import React, { useMemo } from "react";
import * as THREE from "three";

// 1. Subtle Volumetric CAD Laboratory Bounding Brackets (Delicate & Clean)
const VolumetricLabCage = () => {
  const halfW = 8.5;
  const halfH = 4.8;
  const halfD = 3.5;
  const armLen = 0.6;
  const thickness = 0.015;

  const corners = useMemo(() => {
    const arr = [];
    [-1, 1].forEach((sx) => {
      [-1, 1].forEach((sy) => {
        [-1, 1].forEach((sz) => {
          arr.push({
            pos: [sx * halfW, sy * halfH, sz * halfD - 2],
            sx,
            sy,
            sz,
          });
        });
      });
    });
    return arr;
  }, [halfW, halfH, halfD]);

  return (
    <group>
      {/* Corner Brackets */}
      {corners.map((c, i) => (
        <group key={i} position={c.pos}>
          {/* X arm */}
          <mesh position={[-c.sx * armLen * 0.5, 0, 0]}>
            <boxGeometry args={[armLen, thickness, thickness]} />
            <meshBasicMaterial color="#cbd5e1" transparent opacity={0.2} />
          </mesh>
          {/* Y arm */}
          <mesh position={[0, -c.sy * armLen * 0.5, 0]}>
            <boxGeometry args={[thickness, armLen, thickness]} />
            <meshBasicMaterial color="#cbd5e1" transparent opacity={0.2} />
          </mesh>
          {/* Z arm */}
          <mesh position={[0, 0, -c.sz * armLen * 0.5]}>
            <boxGeometry args={[thickness, thickness, armLen]} />
            <meshBasicMaterial color="#cbd5e1" transparent opacity={0.2} />
          </mesh>
        </group>
      ))}

      {/* Floating Datum Horizon Rings (Very faint & elegant in deep background) */}
      <group position={[0, 0, -5.5]}>
        <mesh rotation={[0.4, 0.6, 0]}>
          <ringGeometry args={[7.5, 7.52, 64]} />
          <meshBasicMaterial color="#e2e8f0" transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[-0.5, -0.4, 0]}>
          <ringGeometry args={[10.5, 10.52, 80]} />
          <meshBasicMaterial color="#f1f5f9" transparent opacity={0.15} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
};

// Master Background Geometry Assembly: Uncluttered, Pure, Sophisticated
export const LabBackgroundGeometry3D = () => {
  return (
    <group position={[0, 0, 0]}>
      <VolumetricLabCage />
    </group>
  );
};

export default LabBackgroundGeometry3D;
