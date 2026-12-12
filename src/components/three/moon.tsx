'use client';

import {useTexture} from '@react-three/drei';
import {useFrame, useThree} from '@react-three/fiber';
import {useMemo, useRef} from 'react';
import * as THREE from 'three';
import {pointer, scroll} from '@/lib/live';
import {desktopPoses, mobilePoses} from './poses';

const orbitPhases = [2.35, 4.85, 0.9];
type Mission = 'Chandrayaan-2' | 'Orion' | 'Apollo';

function SolarWing({angle, length = 0.45}: {angle: number; length?: number}) {
  const segment = length / 3;
  return (
    <group rotation={[0, angle, 0]}>
      <mesh position={[0.16, 0, 0]}>
        <boxGeometry args={[0.12, 0.028, 0.035]} />
        <meshStandardMaterial color="#9da8b5" roughness={0.55} />
      </mesh>
      <mesh position={[0.2 + length / 2, 0, 0]}>
        <boxGeometry args={[length, 0.014, 0.125]} />
        <meshStandardMaterial color="#8495ad" roughness={0.52} />
      </mesh>
      {[0, 1, 2].map(i => (
        <mesh key={i} position={[0.2 + (i + 0.5) * segment, 0.009, 0]}>
          <boxGeometry args={[segment - 0.009, 0.008, 0.11]} />
          <meshStandardMaterial color="#244771" roughness={0.38} metalness={0.28} />
        </mesh>
      ))}
    </group>
  );
}

function Chandrayaan() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[0.28, 0.27, 0.25]} />
        <meshStandardMaterial color="#c09a42" metalness={0.28} roughness={0.48} />
      </mesh>
      <mesh position={[0, 0.015, 0.131]}>
        <boxGeometry args={[0.2, 0.19, 0.018]} />
        <meshStandardMaterial color="#d7d9d4" roughness={0.72} />
      </mesh>
      <mesh position={[0.062, 0.055, 0.17]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.053, 0.061, 0.09, 16]} />
        <meshStandardMaterial color="#a47d3c" roughness={0.48} />
      </mesh>
      <mesh position={[0.062, 0.055, 0.218]}>
        <circleGeometry args={[0.039, 16]} />
        <meshStandardMaterial color="#161b24" roughness={0.35} />
      </mesh>
      <SolarWing angle={0} length={0.31} />
      <SolarWing angle={Math.PI} length={0.31} />
    </group>
  );
}

function CrewedSpacecraft({orion}: {orion: boolean}) {
  const bodyLength = orion ? 0.25 : 0.38;
  const aft = -bodyLength / 2;
  const forward = bodyLength / 2;
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.135, 0.135, bodyLength, 24]} />
        <meshStandardMaterial color={orion ? '#d5d7da' : '#b5bec8'} metalness={0.28} roughness={0.45} />
      </mesh>
      <mesh position={[0, forward + 0.086, 0]}>
        <cylinderGeometry args={[0.042, 0.138, 0.17, 24]} />
        <meshStandardMaterial color={orion ? '#efeee9' : '#a8b1bd'} metalness={0.22} roughness={0.45} />
      </mesh>
      <mesh position={[0, forward, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.133, 0.008, 6, 24]} />
        <meshStandardMaterial color="#464951" roughness={0.6} />
      </mesh>
      <mesh position={[0, aft - 0.047, 0]}>
        <cylinderGeometry args={[0.042, 0.087, 0.1, 16, 1, true]} />
        <meshStandardMaterial color="#3c4048" metalness={0.32} roughness={0.64} side={THREE.DoubleSide} />
      </mesh>
      {orion ? (
        [0, 1, 2, 3].map(i => <SolarWing key={i} angle={(i + 0.5) * Math.PI / 2} />)
      ) : (
        <group position={[0.21, aft, 0.06]} rotation={[0.48, -0.36, 0]}>
          <mesh position={[-0.06, 0, 0]}>
            <boxGeometry args={[0.15, 0.015, 0.015]} />
            <meshStandardMaterial color="#9ca3ad" roughness={0.55} />
          </mesh>
          {[-0.033, 0.033].flatMap(x => [-0.033, 0.033].map(y => (
            <mesh key={`${x}:${y}`} position={[x, y, 0.016]} rotation={[Math.PI / 2, 0, 0]}>
              <sphereGeometry args={[0.031, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
              <meshStandardMaterial color="#e0ded2" roughness={0.55} side={THREE.DoubleSide} />
            </mesh>
          )))}
        </group>
      )}
    </group>
  );
}

/** Interpretive orbits and enlarged spacecraft keep the details visible. */
function Spacecraft({mission, index}: {mission: Mission; index: number}) {
  const craft = useRef<THREE.Group>(null!);
  const radius = 1.45 + index * 0.22;
  const path = useMemo(() => new THREE.BufferGeometry().setFromPoints(
    Array.from({length: 128}, (_, i) => {
      const angle = i / 128 * Math.PI * 2;
      return new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    })
  ), [radius]);

  useFrame(({clock}) => {
    const angle = clock.elapsedTime * (0.055 + index * 0.012) + orbitPhases[index];
    craft.current.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    craft.current.rotation.set(0.25, -angle, 0.35 + 0.12 * Math.sin(angle));
  });

  return (
    <group rotation={[0.55 + index * 0.45, 0, 0.3 + index * 0.65]}>
      <lineLoop geometry={path}>
        <lineBasicMaterial color="#8495ae" transparent opacity={0.13} depthWrite={false} />
      </lineLoop>
      <group ref={craft} scale={0.62} name={mission}>
        {mission === 'Chandrayaan-2' ? <Chandrayaan /> : <CrewedSpacecraft orion={mission === 'Orion'} />}
      </group>
    </group>
  );
}

export default function Moon({detail}: {detail: number}) {
  const group = useRef<THREE.Group>(null!);
  const surface = useRef<THREE.Mesh>(null!);
  const material = useRef<THREE.MeshStandardMaterial>(null!);
  const size = useThree(s => s.size);
  const [color, height] = useTexture(['/space/moon-color.jpg', '/space/moon-height.jpg']);
  useMemo(() => {
    color.colorSpace = THREE.SRGBColorSpace;
    color.anisotropy = 4;
  }, [color]);

  useFrame(({clock}, delta) => {
    const poses = size.width < 768 ? mobilePoses : desktopPoses;
    const chapter = Math.max(0, Math.min(poses.length - 1, scroll.chapter));
    const i = Math.floor(chapter);
    const a = poses[i];
    const b = poses[Math.min(i + 1, poses.length - 1)];
    const blend = THREE.MathUtils.smoothstep(chapter - i, 0.55, 1);
    const k = 1 - Math.exp(-Math.min(delta, 0.05) * 3);
    const g = group.current;
    const t = clock.elapsedTime;
    g.position.x += (THREE.MathUtils.lerp(a.pos[0], b.pos[0], blend) + pointer.nx * 0.08 - g.position.x) * k;
    g.position.y += (THREE.MathUtils.lerp(a.pos[1], b.pos[1], blend) + Math.sin(t * 0.3) * 0.045 - g.position.y) * k;
    g.position.z += (THREE.MathUtils.lerp(a.pos[2], b.pos[2], blend) - g.position.z) * k;
    const scale = THREE.MathUtils.lerp(a.scale, b.scale, blend);
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, scale, k));
    const rotation = 2.8 + scroll.progress * Math.PI * 2;
    surface.current.rotation.y = THREE.MathUtils.lerp(surface.current.rotation.y, rotation, k);
    const brightness = THREE.MathUtils.lerp(a.intensity, b.intensity, blend);
    material.current.color.setScalar(brightness);
  });

  return (
    <group ref={group} position={desktopPoses[0].pos}>
      <mesh ref={surface} rotation={[0.1, 2.8, 0.12]}>
        <sphereGeometry args={[1, detail, detail]} />
        <meshStandardMaterial ref={material} map={color} bumpMap={height} bumpScale={0.035} roughness={1} metalness={0} />
      </mesh>
      <Spacecraft mission="Chandrayaan-2" index={0} />
      <Spacecraft mission="Orion" index={1} />
      <Spacecraft mission="Apollo" index={2} />
    </group>
  );
}
