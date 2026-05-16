import { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import TabModel from './TabModel';
import Particles from './Particles';

function SceneCamera({ scrollProgress, mouse }) {
  const { camera } = useThree();

  useFrame(() => {
    const sp = scrollProgress.current;
    const mx = mouse.current.x;
    const my = mouse.current.y;

    // Smooth scroll-linked camera
    camera.position.x += (mx * 0.5 + sp * 1.8 - camera.position.x) * 0.05;
    camera.position.y += (my * 0.3 - sp * 1.2 - camera.position.y) * 0.05;
    camera.position.z += (5 - sp * 1.8 - camera.position.z) * 0.05;
    camera.lookAt(0, -sp * 0.6, 0);
  });

  return null;
}

function Lights() {
  const l1 = useRef();
  const l2 = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (l1.current) {
      l1.current.position.x = Math.sin(t * 0.5) * 7;
      l1.current.position.y = Math.cos(t * 0.35) * 5;
    }
    if (l2.current) {
      l2.current.position.x = -Math.sin(t * 0.4) * 6;
      l2.current.position.z = Math.cos(t * 0.55) * 5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight ref={l1} color="#3A86FF" intensity={4} distance={22} position={[5, 5, 5]} />
      <pointLight ref={l2} color="#00F5D4" intensity={2.5} distance={22} position={[-5, -3, 3]} />
      <pointLight color="#ffffff" intensity={1.5} distance={18} position={[0, -5, 2]} />
    </>
  );
}

export default function Scene({ scrollProgress, mouse }) {
  return (
    <Canvas
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 1,
        pointerEvents: 'none',
      }}
      camera={{ position: [0, 0, 5], fov: 60 }}
      dpr={[1, 2]}
    >
      <SceneCamera scrollProgress={scrollProgress} mouse={mouse} />
      <Lights />
      <TabModel scrollProgress={scrollProgress} mouse={mouse} />
      <Particles count={320} />
    </Canvas>
  );
}
