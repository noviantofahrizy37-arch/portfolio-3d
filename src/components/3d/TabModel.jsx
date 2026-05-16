import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function TabModel({ scrollProgress, mouse }) {
  const groupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const edgesRef = useRef();
  const glowRef = useRef();

  // Screen UI line geometry (memoized)
  const screenLines = useMemo(() => {
    const yPositions = [-0.42, -0.27, -0.12, 0.03, 0.18];
    const widths = [1.2, 0.85, 0.95, 0.65, 0.75];
    return yPositions.map((y, i) => {
      const points = [
        new THREE.Vector3(-widths[i] / 2, y, 0.09),
        new THREE.Vector3(widths[i] / 2, y, 0.09),
      ];
      return new THREE.BufferGeometry().setFromPoints(points);
    });
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const sp = scrollProgress.current;
    const mx = mouse.current.x;
    const my = mouse.current.y;

    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.15 + mx * 0.35;
      groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.15 + my * 0.2;
      groupRef.current.rotation.z = Math.sin(t * 0.08) * 0.05;
      groupRef.current.position.y = Math.sin(t * 0.4) * 0.1 - sp * 0.3;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.22;
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.16;
    if (edgesRef.current) {
      edgesRef.current.material.opacity = 0.4 + Math.sin(t * 1.5) * 0.22;
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.06 + Math.sin(t * 0.9) * 0.04;
      const s = 1 + Math.sin(t * 0.9) * 0.04;
      glowRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main body */}
      <mesh castShadow>
        <boxGeometry args={[2.4, 1.5, 0.14, 2, 2, 1]} />
        <meshPhysicalMaterial
          color="#1a1a1e"
          metalness={0.92}
          roughness={0.08}
          reflectivity={1}
        />
      </mesh>

      {/* Edge wireframe */}
      <lineSegments ref={edgesRef}>
        <edgesGeometry args={[new THREE.BoxGeometry(2.4, 1.5, 0.14)]} />
        <lineBasicMaterial color="#3A86FF" transparent opacity={0.5} />
      </lineSegments>

      {/* Screen surface */}
      <mesh position={[0, 0, 0.08]}>
        <planeGeometry args={[2.1, 1.25]} />
        <meshBasicMaterial color="#0B0B0C" transparent opacity={0.92} />
      </mesh>

      {/* Glow plane behind object */}
      <mesh ref={glowRef} position={[0, 0, -0.2]}>
        <planeGeometry args={[3.5, 2.5]} />
        <meshBasicMaterial color="#3A86FF" transparent opacity={0.07} side={THREE.BackSide} />
      </mesh>

      {/* Screen UI lines */}
      {screenLines.map((geo, i) => (
        <line key={i} geometry={geo}>
          <lineBasicMaterial
            color={i === 0 ? '#00F5D4' : '#3A86FF'}
            transparent
            opacity={i === 0 ? 0.7 : 0.35}
          />
        </line>
      ))}

      {/* Corner accents */}
      {[[-1.1, 0.68], [1.1, 0.68], [-1.1, -0.68], [1.1, -0.68]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.08]}>
          <boxGeometry args={[0.07, 0.07, 0.1]} />
          <meshBasicMaterial color={i < 2 ? '#00F5D4' : '#3A86FF'} />
        </mesh>
      ))}

      {/* Orbit ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[2.2, 0.005, 16, 100]} />
        <meshBasicMaterial color="#3A86FF" transparent opacity={0.3} />
      </mesh>

      {/* Orbit ring 2 */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[2.85, 0.003, 16, 100]} />
        <meshBasicMaterial color="#00F5D4" transparent opacity={0.25} />
      </mesh>

      {/* Orbit ring 3 — accent */}
      <mesh rotation={[Math.PI / 1.8, Math.PI / 6, 0]}>
        <torusGeometry args={[3.3, 0.002, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

export default TabModel;
