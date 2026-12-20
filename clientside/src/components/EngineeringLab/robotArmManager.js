import * as THREE from "three";
import {
  ARM_STATES,
  COMPACT_SLOTS,
  CARD_GRAB_OFFSET,
  PRESENTATION_POSE,
  IDLE_POSE,
  calculateReachPose
} from "./robotArmController";

export {
  ARM_STATES,
  COMPACT_SLOTS,
  CARD_GRAB_OFFSET,
  PRESENTATION_POSE,
  IDLE_POSE,
  calculateReachPose
};

// ============================================================================
// Authoritative Robotic Arm Interaction State Machine & Physics Coordinator
// Enforces:
// 1. Transactional card handling (Only 1 card attached at any time)
// 2. Exact home position restoration on release
// 3. Dynamic target-driven Inverse Kinematics
// 4. Continuous gripper-following during attachment
// ============================================================================

class RoboticArmInteractionManager {
  constructor() {
    this.state = ARM_STATES.IDLE;
    this.currentTargetId = null;    // Card currently being reached, grabbed, held, or returned
    this.attachedCardId = null;     // Card physically locked to the gripper
    this.requestedTargetId = null;  // Latest pointer hover request
    this.presentedCardId = null;    // Card currently in presentation pose

    // Immutable home transforms map for exact return [cardId -> { pos: [x,y,z], quat: [x,y,z,w] }]
    this.homeTransforms = new Map();
    for (const slot of COMPACT_SLOTS) {
      this.homeTransforms.set(slot.id, {
        pos: [...slot.pos],
        quat: [0, 0, 0, 1]
      });
    }

    // High-frequency 3D coordinates (tracked without React re-renders)
    this.gripperWorldPos = new THREE.Vector3(0, 0, 0);
    this.gripperWorldQuat = new THREE.Quaternion();

    // Gripper finger distance (0.038 = clamped, 0.12 = open)
    this.gripperWidth = IDLE_POSE.angles.gripperWidth;

    // Current interpolated joint angles
    this.jointAngles = { ...IDLE_POSE.angles };

    // State transition timers & progress [0 -> 1]
    this.transitionProgress = 0;
    this.stateTimer = 0;

    // Listeners for React components needing state notifications
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    for (const listener of this.listeners) {
      listener({
        state: this.state,
        currentTargetId: this.currentTargetId,
        attachedCardId: this.attachedCardId,
        presentedCardId: this.presentedCardId,
      });
    }
  }

  // Called when user hovers a card (or leaves all cards)
  requestTarget(cardId) {
    if (this.requestedTargetId === cardId) return;
    this.requestedTargetId = cardId;

    // If currently IDLE, immediately begin REACHING for the requested target
    if (this.state === ARM_STATES.IDLE && cardId) {
      this.currentTargetId = cardId;
      this.state = ARM_STATES.REACHING;
      this.transitionProgress = 0;
      this.stateTimer = 0;
      this.notify();
    }
  }

  // Get exact world grab point for a card (near its top edge)
  getCardGrabPoint(cardId) {
    const home = this.homeTransforms.get(cardId);
    if (!home) return [0, 0, 0];
    return [
      home.pos[0] + CARD_GRAB_OFFSET[0],
      home.pos[1] + CARD_GRAB_OFFSET[1],
      home.pos[2] + CARD_GRAB_OFFSET[2],
    ];
  }

  // Main per-frame update loop called inside useFrame
  update(delta) {
    this.stateTimer += delta;

    switch (this.state) {
      // -----------------------------------------------------------------------
      // 1. IDLE: Arm sits at ready stance awaiting a target request
      // -----------------------------------------------------------------------
      case ARM_STATES.IDLE: {
        this.interpolateJoints(IDLE_POSE.angles, delta * 3.5);
        this.gripperWidth = THREE.MathUtils.lerp(this.gripperWidth, IDLE_POSE.angles.gripperWidth, delta * 4.0);

        if (this.requestedTargetId) {
          this.currentTargetId = this.requestedTargetId;
          this.state = ARM_STATES.REACHING;
          this.transitionProgress = 0;
          this.stateTimer = 0;
          this.notify();
        }
        break;
      }

      // -----------------------------------------------------------------------
      // 2. REACHING: Arm articulates toward hovered card's grab point
      // -----------------------------------------------------------------------
      case ARM_STATES.REACHING: {
        // If user changed hover while reaching (before grab), pivot directly
        if (this.requestedTargetId !== this.currentTargetId) {
          if (!this.requestedTargetId) {
            this.currentTargetId = null;
            this.state = ARM_STATES.IDLE;
            this.notify();
            break;
          }
          this.currentTargetId = this.requestedTargetId;
          this.transitionProgress = 0;
          this.stateTimer = 0;
        }

        const grabPoint = this.getCardGrabPoint(this.currentTargetId);
        const targetAngles = calculateReachPose(grabPoint);

        // Gripper opens wide as it approaches
        this.gripperWidth = THREE.MathUtils.lerp(this.gripperWidth, 0.12, delta * 7.0);
        this.interpolateJoints(targetAngles, delta * 4.5);

        this.transitionProgress += delta * 1.8;
        if (this.transitionProgress >= 1.0) {
          this.state = ARM_STATES.GRABBING;
          this.stateTimer = 0;
          this.notify();
        }
        break;
      }

      // -----------------------------------------------------------------------
      // 3. GRABBING: End effector clamps onto card's top edge
      // -----------------------------------------------------------------------
      case ARM_STATES.GRABBING: {
        const grabPoint = this.getCardGrabPoint(this.currentTargetId);
        const targetAngles = calculateReachPose(grabPoint);
        this.interpolateJoints(targetAngles, delta * 8.0);

        // Gripper fingers close firmly on card
        this.gripperWidth = THREE.MathUtils.lerp(this.gripperWidth, 0.038, delta * 10.0);

        // Allow mechanical clamp duration (200ms)
        if (this.stateTimer >= 0.20) {
          // ATTACHMENT LOCK: Gripper now owns card transform!
          this.attachedCardId = this.currentTargetId;
          this.state = ARM_STATES.ATTACHED;
          this.transitionProgress = 0;
          this.stateTimer = 0;
          this.notify();
        }
        break;
      }

      // -----------------------------------------------------------------------
      // 4. ATTACHED: Instant handover to TRANSPORTING
      // -----------------------------------------------------------------------
      case ARM_STATES.ATTACHED: {
        this.state = ARM_STATES.TRANSPORTING;
        this.transitionProgress = 0;
        this.notify();
        break;
      }

      // -----------------------------------------------------------------------
      // 5. TRANSPORTING: Arm carries clamped card to center presentation view
      // -----------------------------------------------------------------------
      case ARM_STATES.TRANSPORTING: {
        this.gripperWidth = 0.038; // remain firmly clamped
        this.interpolateJoints(PRESENTATION_POSE.angles, delta * 3.8);

        this.transitionProgress += delta * 1.6;
        if (this.transitionProgress >= 1.0) {
          this.state = ARM_STATES.PRESENTED;
          this.presentedCardId = this.currentTargetId;
          this.notify();
        }
        break;
      }

      // -----------------------------------------------------------------------
      // 6. PRESENTED: Card held proudly in front-center with subtle breathing
      // -----------------------------------------------------------------------
      case ARM_STATES.PRESENTED: {
        this.gripperWidth = 0.038;
        const breathAngles = {
          ...PRESENTATION_POSE.angles,
          wristPitch: PRESENTATION_POSE.angles.wristPitch + Math.sin(this.stateTimer * 1.4) * 0.012,
        };
        this.interpolateJoints(breathAngles, delta * 4.0);

        // When user hovers a different card or leaves all cards:
        if (this.requestedTargetId !== this.currentTargetId) {
          this.state = ARM_STATES.RETURNING;
          this.transitionProgress = 0;
          this.stateTimer = 0;
          this.presentedCardId = null;
          this.notify();
        }
        break;
      }

      // -----------------------------------------------------------------------
      // 7. RETURNING: Arm carries held card back to its exact home slot
      // -----------------------------------------------------------------------
      case ARM_STATES.RETURNING: {
        this.gripperWidth = 0.038; // keep clamped during return flight

        const grabPoint = this.getCardGrabPoint(this.currentTargetId);
        const targetAngles = calculateReachPose(grabPoint);
        this.interpolateJoints(targetAngles, delta * 4.2);

        this.transitionProgress += delta * 1.8;
        if (this.transitionProgress >= 1.0) {
          this.state = ARM_STATES.RELEASING;
          this.stateTimer = 0;
          this.notify();
        }
        break;
      }

      // -----------------------------------------------------------------------
      // 8. RELEASING: Gripper opens, detaching card safely at its home slot
      // -----------------------------------------------------------------------
      case ARM_STATES.RELEASING: {
        // Hold arm steady while fingers open
        this.gripperWidth = THREE.MathUtils.lerp(this.gripperWidth, 0.12, delta * 9.0);

        if (this.stateTimer >= 0.18) {
          // ATTACHMENT UNLOCK: Card is now detached and back in home slot
          this.attachedCardId = null;
          const finishedCardId = this.currentTargetId;
          this.currentTargetId = null;

          // If a new target was requested, transition sequentially
          if (this.requestedTargetId && this.requestedTargetId !== finishedCardId) {
            this.currentTargetId = this.requestedTargetId;
            this.state = ARM_STATES.REORIENTING;
            this.transitionProgress = 0;
            this.stateTimer = 0;
          } else {
            // Unhovered -> return to idle
            this.state = ARM_STATES.IDLE;
          }
          this.notify();
        }
        break;
      }

      // -----------------------------------------------------------------------
      // 9. REORIENTING: Smooth intermediate transition before reaching new card
      // -----------------------------------------------------------------------
      case ARM_STATES.REORIENTING: {
        this.gripperWidth = 0.12;
        this.transitionProgress += delta * 6.0;
        if (this.transitionProgress >= 1.0) {
          this.state = ARM_STATES.REACHING;
          this.transitionProgress = 0;
          this.stateTimer = 0;
          this.notify();
        }
        break;
      }

      default:
        break;
    }
  }

  // Smoothly interpolate all joint angles towards target
  interpolateJoints(targetAngles, speed) {
    for (const key of Object.keys(targetAngles)) {
      if (key !== "gripperWidth") {
        this.jointAngles[key] = THREE.MathUtils.lerp(
          this.jointAngles[key],
          targetAngles[key],
          speed
        );
      }
    }
  }

  // Check if a specific card is currently attached to the gripper
  isCardAttached(cardId) {
    return this.attachedCardId === cardId;
  }
}

// Global singleton instance shared across 3D canvas components
export const robotArmManager = new RoboticArmInteractionManager();
if (typeof window !== "undefined") {
  window.robotArmManager = robotArmManager;
}
export default robotArmManager;
