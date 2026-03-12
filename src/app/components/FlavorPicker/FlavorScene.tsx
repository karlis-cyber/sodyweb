"use client";

import React, { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, ContactShadows, useGLTF, Center, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useSpring, a } from "@react-spring/three";
import { Perf } from "r3f-perf";
import { FlavorData } from "./index";

// --- Main Mesh Component (Handles Geometry & Materials caching) ---
interface SingleCanProps {
  modelUrl: string;
  labelUrl: string;
  metallicUrl?: string;
  roughnessUrl?: string;
  visible: boolean;
}

function SingleCan({ modelUrl, labelUrl, metallicUrl, roughnessUrl, visible }: SingleCanProps) {
  const { scene } = useGLTF(modelUrl);
  
  // React Suspense cleanly handles this array fetch ONLY ONCE during mount!
  const mapUrls = [labelUrl];
  if (metallicUrl) mapUrls.push(metallicUrl);
  if (roughnessUrl) mapUrls.push(roughnessUrl);
  
  const textures = useTexture(mapUrls);
  
  const clonedScene = useMemo(() => {
    const clone = scene.clone();
    
    const colorMap = textures[0];
    const metallicMap = metallicUrl ? textures[1] : null;
    const roughnessMap = roughnessUrl ? (metallicUrl ? textures[2] : textures[1]) : null;
    
    [colorMap, metallicMap, roughnessMap].filter(Boolean).forEach(map => {
      if (map) {
        map.flipY = false;
        map.anisotropy = 16; // 16 is the hardware maximum
        
        // Force crisp magnification scaling
        map.magFilter = THREE.LinearFilter;
        map.minFilter = THREE.LinearMipMapLinearFilter;
        map.generateMipmaps = true;
        
        map.needsUpdate = true;
      }
    });

    if (colorMap && "colorSpace" in colorMap) {
      (colorMap as any).colorSpace = "srgb";
    }

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        // The GLB has "Mesh_0.007" for the label and "Mesh_0.008" for the bare can.
        // It has Material.001 for label, and Material_0 for the can itself. Let's just check the material name.
        const isLabel = mesh.material && (mesh.material as THREE.Material).name === "Material.001";
        
        if (mesh.material && isLabel) {
          const mat = (mesh.material as THREE.Material).clone() as THREE.MeshStandardMaterial;
          mat.map = colorMap;
          mat.color.set("#ffffff");
          
          if (metallicMap) mat.metalnessMap = metallicMap;
          if (roughnessMap) mat.roughnessMap = roughnessMap;
          
          mat.metalness = 1.0; 
          mat.roughness = 1.0;
          mat.needsUpdate = true;
          
          mesh.material = mat;
        }
      }
    });

    return clone;
  }, [scene, textures, metallicUrl, roughnessUrl]);

  return (
    <group position={[0, -0.065, 0]}>
      <primitive object={clonedScene} visible={visible} />
    </group>
  );
}

function SodaCanGroup({ flavors, flavorIndex, isChanging }: { flavors: FlavorData[], flavorIndex: number, isChanging: boolean }) {
  const meshRef = useRef<THREE.Group>(null);
  const mouseRotationRef = useRef<THREE.Group>(null);
  
  const BASE_ROTATION_Y = -0.3; 
  const BASE_SCALE = 26.0;

  const { rotationY, scale } = useSpring({
    to: {
      rotationY: isChanging ? BASE_ROTATION_Y + Math.PI * 2 : BASE_ROTATION_Y,
      scale: isChanging ? BASE_SCALE * 0.85 : BASE_SCALE,
    },
    config: { mass: 2, tension: 350, friction: 40 },
    immediate: (key) => key === "rotationY" && !isChanging,
  });

  useFrame((state) => {
    if (mouseRotationRef.current) {
      // 10 degrees is approx 0.174 radians
      // 20 degrees is approx 0.349 radians
      const targetRotationX = -state.mouse.y * 0.174; // Max 10 degrees up/down
      const targetRotationY = state.mouse.x * 0.349;  // Max 20 degrees left/right

      // Smooth interpolation (lerp)
      mouseRotationRef.current.rotation.x = THREE.MathUtils.lerp(
        mouseRotationRef.current.rotation.x,
        targetRotationX,
        0.05
      );
      mouseRotationRef.current.rotation.y = THREE.MathUtils.lerp(
        mouseRotationRef.current.rotation.y,
        targetRotationY,
        0.05
      );
    }
  });

  return (
    <group position={[0, 0.70, 0]}>
      {/* Move Float outside the scale so that the Y displacement matches standard world units and syncs cleanly with the background circle */}
      <Float 
        speed={3.8} 
        rotationIntensity={0.13} 
        floatIntensity={1.0} 
        floatingRange={[-0.08, 0.08]}
      >
        <group ref={mouseRotationRef}>
          <a.group 
            ref={meshRef} 
            rotation-y={rotationY} 
            rotation-x={-0.2} 
            rotation-z={-0.2} 
            scale={scale}
          >
            {flavors.map((flavor, index) => (
              <SingleCan 
                key={flavor.name}
                modelUrl={flavor.model_url}
                labelUrl={flavor.label_url}
                metallicUrl={flavor.metallic_url}
                roughnessUrl={flavor.roughness_url}
                visible={index === flavorIndex}
              />
            ))}
          </a.group>
        </group>
      </Float>
    </group>
  );
}

function BackgroundCircle({ color }: { color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  const shaderArgs = useMemo(() => {
    return {
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(color) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform vec3 uColor;

        void main() {
          vec2 center = vUv - 0.5;
          float shine = sin(vUv.x * 2.0 + vUv.y * 1.5 + uTime * 1.2) * 0.5 + 0.5;
          
          vec3 baseColor = uColor;
          vec3 highlightColor = vec3(1.15); 
          vec3 deeperColor = uColor * 0.85; 

          vec3 color = mix(deeperColor, baseColor, shine);
          color = mix(color, highlightColor, pow(shine, 6.0) * 0.5); 

          gl_FragColor = vec4(color, 1.0);
        }
      `,
      transparent: true,
    };
  }, [color]);

  return (
    <Float 
      speed={3.0} 
      rotationIntensity={0.1} 
      floatIntensity={0.8} 
      floatingRange={[-0.05, 0.05]}
    >
      <mesh ref={meshRef} position={[0, 0, -1]}>
        <circleGeometry args={[2.55, 64]} />
        <shaderMaterial ref={materialRef} args={[shaderArgs]} />
      </mesh>
    </Float>
  );
}

function AnimatedLights() {
  const groupRef = useRef<THREE.Group>(null);
  const ambientIntensity = 1.1;
  const orbitSpeed = 1.2;
  
  const spotIntensity = 1.2;
  const spotPos: [number, number, number] = [-20, 10, 10];
  const spotAngle = 0.15;
  const spotPenumbra = 1.0;
  
  const dirIntensity = 1.0;
  const dirPos: [number, number, number] = [5, 5, 5];
  
  const pointIntensity = 2.0;
  const pointPos: [number, number, number] = [0, 5, 5];
  const pointDistance = 20;
  const pointDecay = 2.0;

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime * orbitSpeed;
      groupRef.current.rotation.y = time;
    }
  });

  return (
    <>
      <ambientLight intensity={ambientIntensity} />
      <group ref={groupRef}>
        <spotLight 
          position={spotPos} 
          angle={spotAngle} 
          penumbra={spotPenumbra} 
          intensity={spotIntensity} 
        />
        <directionalLight position={dirPos} intensity={dirIntensity} />
        <pointLight 
          position={pointPos} 
          intensity={pointIntensity} 
          distance={pointDistance} 
          decay={pointDecay} 
        />
      </group>
    </>
  );
}

export function FlavorScene({ 
  flavorIndex, 
  flavors,
  isChanging,
  onNext,
  onPrev
}: { 
  flavorIndex: number; 
  flavors: FlavorData[];
  isChanging: boolean;
  onNext?: () => void;
  onPrev?: () => void;
}) {
  const currentFlavor = flavors[flavorIndex];

  return (
    <div className="w-full h-full relative" style={{ aspectRatio: '1/1', minHeight: 'unset' }}>
      <Canvas 
        shadows 
        camera={{ position: [0, 0, 10], fov: 32 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <AnimatedLights />
        
        <Suspense fallback={null}>
          <Center>
            <Float 
              speed={3.0} 
              rotationIntensity={0.1} 
              floatIntensity={0.8} 
              floatingRange={[-0.15, 0.15]}
            >
              <SodaCanGroup 
                flavors={flavors}
                flavorIndex={flavorIndex}
                isChanging={isChanging}
              />
            </Float>
          </Center>
          <BackgroundCircle color={currentFlavor.color} />
        </Suspense>

        <Environment files="/textures/potsdamer_platz_1k_bw.hdr" />
      </Canvas>

      {/* Mobile Arrows positioned on the circle */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between px-8 md:hidden pointer-events-none">
        <button 
          onClick={onPrev}
          className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-black pointer-events-auto active:scale-95 shadow-lg"
          aria-label="Previous flavor"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button 
          onClick={onNext}
          className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-black pointer-events-auto active:scale-95 shadow-lg"
          aria-label="Next flavor"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

useGLTF.preload("models/Soda-can.gltf");
