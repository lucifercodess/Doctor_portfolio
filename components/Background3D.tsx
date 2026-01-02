'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function FloatingParticles() {
  const ref = useRef<THREE.Points>(null)
  
  const particles = useMemo(() => {
    const count = 3000
    const positions = new Float32Array(count * 3)
    
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 60
    }
    
    return positions
  }, [])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.03
      ref.current.rotation.y -= delta * 0.02
    }
  })

  return (
    <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ffe44f"
        size={0.08}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  )
}

function RotatingSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15
      meshRef.current.rotation.y += delta * 0.25
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -15]}>
      <icosahedronGeometry args={[4, 1]} />
      <meshStandardMaterial
        color="#ffe44f"
        emissive="#ffd91a"
        emissiveIntensity={0.4}
        wireframe
        opacity={0.25}
        transparent
      />
    </mesh>
  )
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.2} color="#ffe44f" />
        <pointLight position={[-10, -10, -10]} intensity={0.6} color="#ffd91a" />
        <pointLight position={[0, 10, -5]} intensity={0.8} color="#ffe44f" />
        <FloatingParticles />
        <RotatingSphere />
      </Canvas>
    </div>
  )
}

