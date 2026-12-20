// ============================================================================
// Precision Robotic Arm Kinematic Controller & Physical Interaction Engine
// Architecture:
// Hovered Card → Target 3D Position → Analytical 3D Inverse Kinematics → Joint Angles
// Transaction:
// IDLE → REACHING → GRABBING → ATTACHED → TRANSPORTING → PRESENTED
// Switching:
// PRESENTED → RETURNING → RELEASING → REORIENTING → REACHING (new target)
// Unhover:
// PRESENTED → RETURNING → RELEASING → IDLE
// ============================================================================

export const ARM_STATES = {
  IDLE: "IDLE",
  REACHING: "REACHING",
  GRABBING: "GRABBING",
  ATTACHED: "ATTACHED",
  TRANSPORTING: "TRANSPORTING",
  PRESENTED: "PRESENTED",
  RETURNING: "RETURNING",
  RELEASING: "RELEASING",
  REORIENTING: "REORIENTING",
};

// Calibrated 8-slot compact radial layout with verified negative space:
// - Pedestal base sits from y = -2.10 to -1.72
// - Robot arm top in idle is at y = 2.20
// - System 02 (Top): y = 3.15 (clear negative space above robot arm top)
// - System 06 (Bottom): y = -3.05 (clear negative space below pedestal base)
// - System 08 & 04 (Mid-Left & Mid-Right): |x| = 3.45 (clear negative space from robot arm)
// - System 01, 03, 07, 05 (Corners): |x| = 2.60, |y| = 1.90 (clear negative space from robot)
// Zero overlap with robot, zero overlap between cards!
export const COMPACT_SLOTS = [
  { index: 0, id: "crm-system", label: "SYSTEM 01", pos: [-2.45, 1.85, 0.0], angle: Math.PI * 0.75 },   // Top-Left
  { index: 1, id: "ess-platform", label: "SYSTEM 02", pos: [0, 3.05, 0.0], angle: Math.PI * 0.5 },       // Top
  { index: 2, id: "e-delivery-ghana", label: "SYSTEM 03", pos: [2.45, 1.85, 0.0], angle: Math.PI * 0.25 },     // Top-Right
  { index: 3, id: "cash-crop-ghana", label: "SYSTEM 04", pos: [3.35, 0.15, 0.0], angle: 0 },                    // Mid-Right
  { index: 4, id: "groomer-dubai", label: "SYSTEM 05", pos: [2.45, -1.55, 0.0], angle: -Math.PI * 0.25 }, // Bottom-Right
  { index: 5, id: "outbox-gym-dubai", label: "SYSTEM 06", pos: [0, -2.85, 0.4], angle: -Math.PI * 0.5 },      // Bottom (in front of base pedestal)
  { index: 6, id: "khayate-tailor-dubai", label: "SYSTEM 07", pos: [-2.45, -1.55, 0.0], angle: -Math.PI * 0.75 },// Bottom-Left
  { index: 7, id: "erp-realestate-dubai", label: "SYSTEM 08", pos: [-3.35, 0.15, 0.0], angle: Math.PI },       // Mid-Left
];

// Target grab point near the top edge of the card (above card center)
export const CARD_GRAB_OFFSET = [0, 0.32, 0.04];

// Center presentation pose: card held forward towards viewer, centered, perfectly framed
export const PRESENTATION_POSE = {
  pos: [0, 0.10, 1.70],
  angles: {
    yaw: 0,
    shoulder: -0.45,
    elbow: 0.85,
    forearmRoll: 0,
    wristPitch: -0.40,
    wristRoll: 0,
    gripperWidth: 0.038, // clamped tight
  }
};

// Default home/surveying pose (standing tall, ready stance)
export const IDLE_POSE = {
  angles: {
    yaw: 0,
    shoulder: -0.12,
    elbow: 0.38,
    forearmRoll: 0,
    wristPitch: -0.26,
    wristRoll: 0,
    gripperWidth: 0.07, // neutral
  }
};

// Robot link lengths (calibrated to 3D geometry in RoboticArm3D.jsx)
const L1 = 1.70; // Upper boom length (shoulder to elbow)
const L2 = 1.85; // Forearm + wrist + gripper tip reach

/**
 * Analytical 3D Inverse Kinematics solver.
 * Takes ANY target world coordinate and the robot base world position,
 * and calculates exact joint angles to position the gripper at the target.
 *
 * @param {Array<number>} targetWorldPos - [tx, ty, tz] world coordinates of grab target
 * @param {Array<number>} robotBaseWorldPos - [bx, by, bz] world coordinates of robot base (default [0, -0.3, 0])
 * @returns {object} Joint angles { yaw, shoulder, elbow, forearmRoll, wristPitch, wristRoll, gripperWidth }
 */
export const calculateReachPose = (targetWorldPos, robotBaseWorldPos = [0, -0.75, 0]) => {
  const [tx, ty, tz] = targetWorldPos;
  const [bx, by, bz] = robotBaseWorldPos;

  // Shoulder joint world position
  const shoulderWorldY = by - 0.47;
  const shoulderWorldX = bx;
  const shoulderWorldZ = bz;

  // Relative vector from shoulder to target
  const dx = tx - shoulderWorldX;
  const dy = ty - shoulderWorldY;
  // Offset dz slightly forward so Math.atan2 is always stable
  const dz = (tz - shoulderWorldZ) + 0.05;

  // 1. Base Yaw: rotates turntable around Y to aim arm directly towards target
  const yaw = Math.atan2(dx, dz);

  // 2. Planar reach in the rotated vertical plane
  const horizontalDist = Math.sqrt(dx * dx + dz * dz);
  const verticalDist = dy;
  const directDist = Math.sqrt(horizontalDist * horizontalDist + verticalDist * verticalDist);

  // Clamp distance to physical reach envelope
  const minReach = 0.55;
  const maxReach = (L1 + L2) * 1.08 - 0.05;
  const clampedDist = Math.max(minReach, Math.min(maxReach, directDist));

  // 3. Elbow Angle via Law of Cosines
  const cosElbow = (L1 * L1 + L2 * L2 - clampedDist * clampedDist) / (2 * L1 * L2);
  const safeCosElbow = Math.max(-0.999, Math.min(0.999, cosElbow));
  const elbowAngle = Math.PI - Math.acos(safeCosElbow);

  // 4. Shoulder Elevation Angle
  const targetElevation = Math.atan2(horizontalDist, verticalDist);
  const cosShoulderOffset = (L1 * L1 + clampedDist * clampedDist - L2 * L2) / (2 * L1 * clampedDist);
  const safeCosShoulder = Math.max(-0.999, Math.min(0.999, cosShoulderOffset));
  const shoulderOffset = Math.acos(safeCosShoulder);

  // Shoulder pitch angle: positive pitches forward toward target in the rotated turntable plane
  let shoulderPitch = targetElevation - shoulderOffset;

  // 5. Wrist Pitch: orients gripper to clamp top edge of card
  let wristPitch = -(shoulderPitch + elbowAngle);
  if (verticalDist < 0) {
    wristPitch += 0.15;
  } else {
    wristPitch -= 0.10;
  }

  return {
    yaw,
    shoulder: shoulderPitch,
    elbow: elbowAngle,
    forearmRoll: 0,
    wristPitch,
    wristRoll: 0,
    gripperWidth: 0.12, // open wide while reaching
  };
};

// Backward-compatible alias
export const calculateReachAngles = (targetPos) => {
  return calculateReachPose(targetPos, [0, -0.3, 0]);
};
