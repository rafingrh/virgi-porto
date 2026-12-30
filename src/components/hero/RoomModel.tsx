"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export const SCENE_BASE_YAW = 0.16;
export const SCENE_YAW_RANGE = 0.5;
export const SCENE_PITCH_RANGE = 0.06;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export class SceneMotionController {
  yaw = SCENE_BASE_YAW;
  pitch = 0.012;
  dragging = false;
  phase = 0;

  private resumeAt = 0;
  private startYaw = SCENE_BASE_YAW;
  private startPitch = 0.012;

  beginDrag() {
    this.startYaw = this.yaw;
    this.startPitch = this.pitch;
    this.dragging = true;
  }

  drag(dx: number, dy: number) {
    this.yaw = clamp(this.startYaw + dx * 1.6, SCENE_BASE_YAW - SCENE_YAW_RANGE, SCENE_BASE_YAW + SCENE_YAW_RANGE);
    this.pitch = clamp(this.startPitch + dy * 0.28, -SCENE_PITCH_RANGE, SCENE_PITCH_RANGE);
  }

  endDrag(now: number) {
    this.dragging = false;
    this.resumeAt = now + 1600;
  }

  step(delta: number, reducedMotion: boolean) {
    if (!this.dragging && !reducedMotion && performance.now() >= this.resumeAt) {
      this.phase += delta;
      this.yaw = SCENE_BASE_YAW + Math.sin(this.phase * 0.38) * 0.22;
      this.pitch = Math.sin(this.phase * 0.29) * 0.025;
    }
  }
}

const C = {
  wall: "#ece4d8",
  wallEdge: "#d9cdbd",
  floor: "#c9b49b",
  seam: "#b7a188",
  base: "#6d5947",
  baseBottom: "#554334",
  brass: "#c49a5f",
  walnut: "#6f513b",
  oak: "#b48e69",
  oakLight: "#c8a482",
  sofa: "#ded2c2",
  sofaLight: "#e8dfd2",
  sofaShade: "#cdbfad",
  terracotta: "#b56d4e",
  olive: "#7d8269",
  cream: "#eee5d8",
  ink: "#37322c",
  leafDark: "#5f7356",
  leaf: "#738568",
} as const;

type Vec3 = [number, number, number];

type BlockProps = {
  position: Vec3;
  size: Vec3;
  color: string;
  radius?: number;
  rotation?: Vec3;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
};

function Block({
  position,
  size,
  color,
  radius = 0.05,
  rotation,
  roughness = 0.85,
  metalness = 0,
  emissive,
  emissiveIntensity = 0,
}: BlockProps) {
  const r = Math.max(0.004, Math.min(radius, Math.min(...size) / 2 - 0.002));

  return (
    <RoundedBox
      args={size}
      radius={r}
      smoothness={3}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
      />
    </RoundedBox>
  );
}

type BoxProps = {
  position: Vec3;
  size: Vec3;
  color: string;
  rotation?: Vec3;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  opacity?: number;
  castShadow?: boolean;
};

function Box({
  position,
  size,
  color,
  rotation,
  roughness = 0.85,
  metalness = 0,
  emissive,
  emissiveIntensity = 0,
  opacity,
  castShadow = true,
}: BoxProps) {
  return (
    <mesh position={position} rotation={rotation} castShadow={castShadow} receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        transparent={opacity !== undefined}
        opacity={opacity ?? 1}
      />
    </mesh>
  );
}

function RoomShell() {
  const seams = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2];

  return (
    <group>
      {/* Diorama plinth and floor */}
      <Block position={[-0.03, -0.35, -0.05]} size={[7.06, 0.16, 5.36]} color={C.base} radius={0.045} />
      <Box position={[-0.03, -0.44, -0.05]} size={[6.92, 0.035, 5.22]} color={C.baseBottom} castShadow={false} />
      <Block position={[0, -0.13, 0]} size={[6.6, 0.28, 5.04]} color={C.floor} radius={0.03} roughness={0.78} />
      {seams.map((z) => (
        <Box key={z} position={[0, 0.004, z]} size={[6.56, 0.008, 0.012]} color={C.seam} opacity={0.5} castShadow={false} />
      ))}

      {/* Back and left walls, kept open toward the viewer */}
      <Block position={[0, 1.5, -2.59]} size={[7.06, 3, 0.18]} color={C.wall} radius={0.025} roughness={0.95} />
      <Block position={[-3.39, 1.5, 0]} size={[0.18, 3, 5.04]} color={C.wall} radius={0.025} roughness={0.95} />
      <Box position={[0, 3.006, -2.59]} size={[7.06, 0.025, 0.196]} color={C.wallEdge} roughness={0.95} />
      <Box position={[-3.39, 3.006, 0]} size={[0.196, 0.025, 5.04]} color={C.wallEdge} roughness={0.95} />
      <Box position={[0, 0.075, -2.477]} size={[6.58, 0.15, 0.045]} color={C.cream} />
      <Box position={[-3.277, 0.075, 0]} size={[0.045, 0.15, 4.95]} color={C.cream} />

      {/* Brass plaque on the front of the plinth */}
      <Box position={[2.55, -0.35, 2.635]} size={[0.56, 0.085, 0.02]} color={C.brass} roughness={0.35} metalness={0.65} />
    </group>
  );
}

function Plant() {
  const leaves: Array<{ position: Vec3; rotation: Vec3; scale: Vec3; color: string }> = [
    { position: [0.18, 1.16, 0.06], rotation: [0.2, 0.35, -0.65], scale: [0.23, 0.035, 0.44], color: C.leafDark },
    { position: [-0.19, 1.38, 0.04], rotation: [-0.15, -0.5, 0.61], scale: [0.22, 0.035, 0.42], color: C.leaf },
    { position: [0.08, 1.56, -0.16], rotation: [0.55, 0.15, -0.18], scale: [0.25, 0.035, 0.46], color: C.leafDark },
    { position: [0.28, 1.88, 0.08], rotation: [0.22, 0.6, -0.74], scale: [0.23, 0.035, 0.45], color: C.leaf },
    { position: [-0.16, 2.02, 0.1], rotation: [0.12, -0.55, 0.55], scale: [0.22, 0.035, 0.43], color: C.leafDark },
    { position: [0.02, 2.28, -0.02], rotation: [0.2, 0.1, -0.08], scale: [0.25, 0.035, 0.5], color: C.leaf },
  ];

  const stems: Array<{ position: Vec3; rotation: Vec3; length: number }> = [
    { position: [0.08, 1.02, 0.02], rotation: [0.12, 0, -0.62], length: 0.62 },
    { position: [-0.07, 1.12, 0.02], rotation: [-0.08, 0, 0.56], length: 0.58 },
    { position: [0.01, 1.26, -0.04], rotation: [0.38, 0, -0.06], length: 0.62 },
    { position: [0.05, 1.55, 0.01], rotation: [0.03, 0, -0.34], length: 0.62 },
  ];

  return (
    <group position={[2.56, 0, -1.74]}>
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.25, 0.32, 0.5, 24]} />
        <meshStandardMaterial color={C.terracotta} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.29, 0.28, 0.06, 24]} />
        <meshStandardMaterial color="#a45f43" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.535, 0]} receiveShadow>
        <cylinderGeometry args={[0.24, 0.24, 0.02, 24]} />
        <meshStandardMaterial color="#584636" roughness={1} />
      </mesh>
      <mesh position={[0.02, 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.028, 0.04, 0.86, 8]} />
        <meshStandardMaterial color="#6a5b45" roughness={0.9} />
      </mesh>
      {stems.map((stem, index) => (
        <mesh key={index} position={stem.position} rotation={stem.rotation} castShadow>
          <cylinderGeometry args={[0.012, 0.018, stem.length, 6]} />
          <meshStandardMaterial color="#6a6047" roughness={0.9} />
        </mesh>
      ))}
      {leaves.map((leaf, index) => (
        <mesh key={index} position={leaf.position} rotation={leaf.rotation} scale={leaf.scale} castShadow receiveShadow>
          <sphereGeometry args={[1, 16, 10]} />
          <meshStandardMaterial color={leaf.color} roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

function WallArt() {
  return (
    <group>
      {/* Large abstract piece above the sofa */}
      <Block position={[-0.55, 2.05, -2.455]} size={[2.12, 1, 0.07]} color={C.walnut} radius={0.015} />
      <Box position={[-0.55, 2.05, -2.418]} size={[1.98, 0.86, 0.018]} color={C.cream} />
      <mesh position={[-1.12, 2.06, -2.405]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.016, 32]} />
        <meshStandardMaterial color={C.terracotta} roughness={0.9} />
      </mesh>
      <Box position={[-1.12, 1.85, -2.405]} size={[0.4, 0.34, 0.016]} color={C.terracotta} castShadow={false} />
      <mesh position={[-0.5, 2.15, -2.405]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.016, 32]} />
        <meshStandardMaterial color={C.olive} roughness={0.9} />
      </mesh>
      <Box position={[-0.5, 1.87, -2.405]} size={[0.34, 0.44, 0.016]} color={C.olive} castShadow={false} />
      <mesh position={[0.08, 1.96, -2.405]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.016, 32]} />
        <meshStandardMaterial color="#c7a886" roughness={0.9} />
      </mesh>
      <mesh position={[0.33, 2.23, -2.405]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.065, 0.065, 0.016, 24]} />
        <meshStandardMaterial color={C.brass} roughness={0.35} metalness={0.55} />
      </mesh>
      <Box position={[-0.5, 1.71, -2.404]} size={[1.35, 0.022, 0.012]} color={C.walnut} castShadow={false} />

      {/* Framed abstract arch on the left wall */}
      <Block position={[-3.265, 1.95, 0.5]} size={[0.06, 1.02, 0.92]} color={C.walnut} radius={0.015} />
      <Box position={[-3.228, 1.95, 0.5]} size={[0.018, 0.86, 0.76]} color={C.cream} />
      <mesh position={[-3.21, 2.07, 0.38]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.16, 0.018, 32]} />
        <meshStandardMaterial color={C.terracotta} roughness={0.9} />
      </mesh>
      <Box position={[-3.21, 1.89, 0.38]} size={[0.018, 0.34, 0.32]} color={C.terracotta} castShadow={false} />
      <Box position={[-3.21, 1.96, 0.68]} size={[0.018, 0.5, 0.14]} color={C.olive} rotation={[0.22, 0, 0]} castShadow={false} />
      <mesh position={[-3.2, 2.18, 0.69]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.065, 0.065, 0.02, 24]} />
        <meshStandardMaterial color={C.brass} roughness={0.35} metalness={0.55} />
      </mesh>
    </group>
  );
}

function Rug() {
  return (
    <group>
      <Block position={[0.05, 0.022, 0.15]} size={[4.4, 0.04, 2.8]} color="#aa8065" radius={0.04} roughness={1} />
      <Block position={[0.05, 0.048, 0.15]} size={[4.12, 0.026, 2.52]} color="#e8ded0" radius={0.035} roughness={1} />
      <Box position={[0.05, 0.064, 0.15]} size={[3.72, 0.006, 2.12]} color="#d3c2ae" opacity={0.4} castShadow={false} />
    </group>
  );
}

function Sofa() {
  const seatXs = [-1.41, -0.55, 0.31];
  const legs: Vec3[] = [
    [-1.9, 0.08, -1.5],
    [0.8, 0.08, -1.5],
    [-1.9, 0.08, -2.2],
    [0.8, 0.08, -2.2],
  ];

  return (
    <group>
      {legs.map((position) => (
        <mesh key={position.join("-")} position={position} castShadow>
          <cylinderGeometry args={[0.036, 0.03, 0.16, 8]} />
          <meshStandardMaterial color={C.walnut} roughness={0.75} />
        </mesh>
      ))}
      <Block position={[-0.55, 0.32, -1.86]} size={[3.25, 0.34, 0.98]} color={C.sofaShade} radius={0.11} />
      <Block position={[-0.55, 0.96, -2.2]} size={[3.25, 0.74, 0.24]} color={C.sofaShade} radius={0.11} rotation={[-0.06, 0, 0]} />
      {seatXs.map((x, index) => (
        <Block
          key={`seat-${x}`}
          position={[x, 0.54, -1.66]}
          size={[0.86, 0.18, 0.68]}
          color={index === 1 ? C.sofa : C.sofaLight}
          radius={0.09}
        />
      ))}
      {seatXs.map((x) => (
        <Block
          key={`back-${x}`}
          position={[x, 1, -2.02]}
          size={[0.84, 0.55, 0.2]}
          color={C.sofa}
          radius={0.09}
          rotation={[-0.12, 0, 0]}
        />
      ))}
      {[-2.04, 0.94].map((x) => (
        <Block key={x} position={[x, 0.55, -1.86]} size={[0.26, 0.7, 0.98]} color={C.sofaShade} radius={0.11} />
      ))}
      <Block position={[-1.62, 0.94, -1.75]} size={[0.44, 0.44, 0.16]} color={C.terracotta} radius={0.11} rotation={[-0.24, 0.19, 0.16]} />
      <Block position={[-0.82, 0.89, -1.72]} size={[0.52, 0.3, 0.15]} color={C.cream} radius={0.1} rotation={[-0.22, 0.05, -0.05]} />
      <Block position={[0.54, 0.94, -1.76]} size={[0.42, 0.42, 0.16]} color={C.olive} radius={0.11} rotation={[-0.24, -0.2, -0.15]} />
    </group>
  );
}

function CoffeeTable() {
  return (
    <group position={[-0.35, 0, -0.25]}>
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.47, 0.06, 32]} />
        <meshStandardMaterial color={C.walnut} roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.23, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.25, 0.31, 0.34, 24]} />
        <meshStandardMaterial color="#7b5c44" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.44, 0]} scale={[1.15, 1, 0.78]} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.72, 0.07, 48]} />
        <meshStandardMaterial color={C.oak} roughness={0.62} />
      </mesh>

      <Block position={[-0.12, 0.493, -0.03]} size={[0.64, 0.026, 0.36]} color={C.walnut} radius={0.025} roughness={0.7} />
      <mesh position={[-0.27, 0.67, -0.04]} scale={[0.105, 0.16, 0.105]} castShadow>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial color={C.cream} roughness={0.55} />
      </mesh>
      <mesh position={[-0.27, 0.88, -0.04]} castShadow>
        <cylinderGeometry args={[0.04, 0.052, 0.13, 16]} />
        <meshStandardMaterial color={C.cream} roughness={0.55} />
      </mesh>
      {[
        { position: [-0.3, 1.02, -0.04] as Vec3, rotation: [0.04, 0, -0.2] as Vec3 },
        { position: [-0.24, 1.03, -0.02] as Vec3, rotation: [-0.08, 0, 0.18] as Vec3 },
        { position: [-0.29, 1.01, -0.08] as Vec3, rotation: [0.18, 0, 0.02] as Vec3 },
      ].map((stem, index) => (
        <mesh key={index} position={stem.position} rotation={stem.rotation} castShadow>
          <cylinderGeometry args={[0.006, 0.008, 0.36, 5]} />
          <meshStandardMaterial color="#a78d69" roughness={1} />
        </mesh>
      ))}
      {[
        [-0.335, 1.17, -0.045],
        [-0.2, 1.2, -0.01],
        [-0.285, 1.16, -0.105],
      ].map((position, index) => (
        <mesh key={index} position={position as Vec3} scale={[0.036, 0.08, 0.036]} castShadow>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color="#d9c5a6" roughness={1} />
        </mesh>
      ))}

      <Block position={[0.12, 0.5, 0.04]} size={[0.34, 0.045, 0.24]} color={C.terracotta} radius={0.012} rotation={[0, 0.08, 0]} />
      <Block position={[0.11, 0.541, 0.04]} size={[0.3, 0.035, 0.21]} color={C.cream} radius={0.01} rotation={[0, -0.16, 0]} />
      <mesh position={[0.34, 0.51, 0.12]} castShadow>
        <cylinderGeometry args={[0.075, 0.06, 0.07, 24]} />
        <meshStandardMaterial color={C.olive} roughness={0.9} />
      </mesh>
    </group>
  );
}

function SideTableLamp() {
  return (
    <group position={[1.58, 0, -1.72]}>
      <mesh position={[0, 0.53, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.31, 0.31, 0.05, 28]} />
        <meshStandardMaterial color={C.walnut} roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.285, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.04, 0.46, 10]} />
        <meshStandardMaterial color={C.ink} roughness={0.4} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.035, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.21, 0.23, 0.04, 24]} />
        <meshStandardMaterial color={C.ink} roughness={0.45} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0.578, 0]} castShadow>
        <cylinderGeometry args={[0.095, 0.105, 0.045, 20]} />
        <meshStandardMaterial color={C.brass} roughness={0.35} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.74, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.045, 0.28, 12]} />
        <meshStandardMaterial color={C.walnut} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.93, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.235, 0.27, 28, 1, true]} />
        <meshStandardMaterial color="#f1e1c8" roughness={0.85} emissive="#ffd3a0" emissiveIntensity={0.36} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.88, 0]}>
        <sphereGeometry args={[0.055, 16, 12]} />
        <meshStandardMaterial color="#fff0d4" emissive="#ffd196" emissiveIntensity={1.4} />
      </mesh>
      <pointLight position={[0, 0.94, 0.08]} intensity={1.1} distance={2.2} decay={2} color="#ffd1a0" />
    </group>
  );
}

function Armchair() {
  const legs: Vec3[] = [
    [-0.31, 0.08, 0.27],
    [0.31, 0.08, 0.27],
    [-0.31, 0.08, -0.27],
    [0.31, 0.08, -0.27],
  ];

  return (
    <group position={[2.05, 0, 1.05]} rotation={[0, -0.585, 0]}>
      {legs.map((position) => (
        <mesh key={position.join("-")} position={position} castShadow>
          <cylinderGeometry args={[0.032, 0.026, 0.16, 8]} />
          <meshStandardMaterial color={C.walnut} roughness={0.75} />
        </mesh>
      ))}
      <Block position={[0, 0.29, 0]} size={[0.82, 0.3, 0.78]} color="#ad6d50" radius={0.1} />
      <Block position={[0, 0.5, 0.04]} size={[0.62, 0.16, 0.58]} color="#c48766" radius={0.09} />
      <Block position={[0, 0.82, -0.34]} size={[0.82, 0.76, 0.22]} color="#ad6d50" radius={0.12} rotation={[-0.12, 0, 0]} />
      {[-0.385, 0.385].map((x) => (
        <Block key={x} position={[x, 0.5, -0.03]} size={[0.15, 0.6, 0.7]} color="#b77557" radius={0.08} />
      ))}
      <Block position={[0, 0.76, -0.17]} size={[0.45, 0.32, 0.14]} color={C.cream} radius={0.1} rotation={[-0.2, 0, 0]} />
    </group>
  );
}

function Sideboard() {
  const doors = [-0.19, 0.5, 1.19];

  return (
    <group>
      <Block position={[-3.04, 0.37, 0.5]} size={[0.48, 0.72, 2.1]} color={C.oak} radius={0.035} />
      <Block position={[-3.02, 0.745, 0.5]} size={[0.56, 0.05, 2.18]} color={C.walnut} radius={0.025} />
      {doors.map((z, index) => (
        <group key={z}>
          <Block position={[-2.78, 0.37, z]} size={[0.038, 0.56, 0.65]} color={index === 1 ? C.oakLight : "#c39c77"} radius={0.02} />
          <Box position={[-2.754, 0.38, z + 0.23]} size={[0.024, 0.17, 0.024]} color={C.brass} roughness={0.35} metalness={0.6} />
        </group>
      ))}

      <mesh position={[-3.0, 0.91, -0.1]} scale={[0.105, 0.17, 0.105]} castShadow>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial color="#e7dbcb" roughness={0.65} />
      </mesh>
      <mesh position={[-3.0, 1.12, -0.1]} castShadow>
        <cylinderGeometry args={[0.04, 0.052, 0.16, 16]} />
        <meshStandardMaterial color="#e7dbcb" roughness={0.65} />
      </mesh>
      <mesh position={[-3.01, 1.32, -0.12]} rotation={[0.05, 0, 0.22]} castShadow>
        <cylinderGeometry args={[0.007, 0.009, 0.34, 5]} />
        <meshStandardMaterial color="#8e7657" roughness={1} />
      </mesh>
      <mesh position={[-3.01, 1.32, -0.08]} rotation={[-0.08, 0, -0.18]} castShadow>
        <cylinderGeometry args={[0.007, 0.009, 0.34, 5]} />
        <meshStandardMaterial color="#8e7657" roughness={1} />
      </mesh>
      <mesh position={[-3.05, 1.47, -0.13]} scale={[0.034, 0.075, 0.034]} castShadow>
        <sphereGeometry args={[1, 10, 8]} />
        <meshStandardMaterial color="#d3be9d" roughness={1} />
      </mesh>
      <mesh position={[-2.96, 1.48, -0.06]} scale={[0.034, 0.075, 0.034]} castShadow>
        <sphereGeometry args={[1, 10, 8]} />
        <meshStandardMaterial color="#d3be9d" roughness={1} />
      </mesh>

      <Block position={[-3.0, 0.792, 0.42]} size={[0.28, 0.045, 0.36]} color={C.terracotta} radius={0.012} rotation={[0, 0.08, 0]} />
      <Block position={[-3.0, 0.833, 0.42]} size={[0.25, 0.035, 0.31]} color={C.cream} radius={0.01} rotation={[0, -0.1, 0]} />
      <mesh position={[-3.0, 0.79, 1.12]} scale={[0.13, 0.055, 0.13]} castShadow>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color={C.olive} roughness={0.9} />
      </mesh>
    </group>
  );
}

export function RoomDiorama({
  motion,
  reducedMotion,
}: {
  motion: SceneMotionController;
  reducedMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05);
    motion.step(d, reducedMotion);

    if (group.current) {
      const damping = motion.dragging ? 18 : 4;
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, motion.yaw, damping, d);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, motion.pitch, damping, d);
    }
  });

  return (
    <group ref={group} position={[0, 0, -0.05]} rotation={[0, SCENE_BASE_YAW, 0]}>
      <RoomShell />
      <WallArt />
      <Rug />
      <Sofa />
      <CoffeeTable />
      <SideTableLamp />
      <Armchair />
      <Sideboard />
      <Plant />
    </group>
  );
}
