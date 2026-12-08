import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import Scene3D from './Scene3D'

export default function SceneCanvas({ scrollP, isMobile }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 50 }}
      frameloop={prefersReducedMotion ? 'demand' : 'always'}
      dpr={[1, isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2)]}
      performance={{ min: 0.5 }}
    >
      <Scene3D scrollP={scrollP} isMobile={isMobile} />
    </Canvas>
  )
}
