"use client";

import React, { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, useGLTF, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useSpring, a } from "@react-spring/three";
import type { MotionValue } from "motion/react";
import { FlavorData } from "./index";

// --- Main Mesh Component ---
interface SingleCanProps {
  modelUrl: string;
  labelUrl: string;
  metallicUrl?: string;
  roughnessUrl?: string;
  visible: boolean;
}

function SingleCan({ modelUrl, labelUrl, metallicUrl, roughnessUrl, visible }: SingleCanProps) {
  const { scene } = useGLTF(modelUrl);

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
        map.anisotropy = 16;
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

// canX drives the group's world-space x position each frame via MotionValue.get()
// canRotateZ drives a Z-axis tumble as the can exits
function SodaCanGroup({ flavors, flavorIndex, isChanging, canX, canRotateZ }: {
  flavors: FlavorData[];
  flavorIndex: number;
  isChanging: boolean;
  canX?: MotionValue<number>;
  canRotateZ?: MotionValue<number>;
}) {
  const canGroupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Group>(null);
  const mouseRotationRef = useRef<THREE.Group>(null);

  const BASE_ROTATION_Y = 0.1;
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
    // Sync can world-x and roll from scroll-driven MotionValues
    if (canGroupRef.current) {
      if (canX) canGroupRef.current.position.x = canX.get();
      if (canRotateZ) canGroupRef.current.rotation.y = canRotateZ.get();
    }

    if (mouseRotationRef.current) {
      const targetRotationX = -state.mouse.y * 0.174;
      const targetRotationY = state.mouse.x * 0.349;
      mouseRotationRef.current.rotation.x = THREE.MathUtils.lerp(
        mouseRotationRef.current.rotation.x, targetRotationX, 0.05
      );
      mouseRotationRef.current.rotation.y = THREE.MathUtils.lerp(
        mouseRotationRef.current.rotation.y, targetRotationY, 0.05
      );
    }
  });

  return (
    // Outer group: x is controlled each frame by canX MotionValue
    <group ref={canGroupRef}>
      <group position={[0, -0.20, 0]}>
        <Float speed={3.8} rotationIntensity={0.13} floatIntensity={1.0} floatingRange={[-0.08, 0.08]}>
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
    </group>
  );
}

// bgScale drives the mesh's uniform scale each frame. bgOffsetX sets its initial x position.
function BackgroundCircle({ color, bgScale, bgOffsetX = 0 }: {
  color: string;
  bgScale?: MotionValue<number>;
  bgOffsetX?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (meshRef.current && bgScale) {
      meshRef.current.scale.setScalar(bgScale.get());
    }
  });

  const shaderArgs = useMemo(() => ({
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

        vec3 color = baseColor;
        color = mix(color, highlightColor, pow(shine, 6.0) * 0.5);

        gl_FragColor = vec4(color, 1.0);
      }
    `,
    transparent: true,
  }), [color]);

  return (
    <mesh ref={meshRef} position={[bgOffsetX, 0, -1]}>
      <circleGeometry args={[2.55, 64]} />
      <shaderMaterial ref={materialRef} args={[shaderArgs]} />
    </mesh>
  );
}

function AnimatedLights() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 1.2;
    }
  });

  return (
    <>
      <ambientLight intensity={1.1} />
      <group ref={groupRef}>
        <spotLight position={[-20, 10, 10]} angle={0.15} penumbra={1.0} intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={1.0} />
        <pointLight position={[0, 5, 5]} intensity={2.0} distance={20} decay={2.0} />
      </group>
    </>
  );
}

export function FlavorScene({
  flavorIndex,
  flavors,
  isChanging,
  onNext,
  onPrev,
  canX,
  canRotateZ,
  bgScale,
  bgOffsetX = 0,
  fullscreen = false,
}: {
  flavorIndex: number;
  flavors: FlavorData[];
  isChanging: boolean;
  onNext?: () => void;
  onPrev?: () => void;
  // Scroll-driven MotionValues for the expanding transition
  canX?: MotionValue<number>;
  canRotateZ?: MotionValue<number>;
  bgScale?: MotionValue<number>;
  // Horizontal offset for the circle's resting position (world units)
  bgOffsetX?: number;
  // When true, the canvas fills its parent (use inside an absolute inset-0 container)
  fullscreen?: boolean;
}) {
  const currentFlavor = flavors[flavorIndex];

  return (
    <div
      className="w-full h-full relative"
      style={fullscreen ? {} : { aspectRatio: '1/1', minHeight: 'unset' }}
    >
      <Canvas
        shadows
        camera={{ position: [0, 0, 10], fov: 32 }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
        dpr={[1, 2]}
        style={fullscreen ? { pointerEvents: 'none' } : undefined}
      >
        <AnimatedLights />

        <Suspense fallback={null}>
          <SodaCanGroup
            flavors={flavors}
            flavorIndex={flavorIndex}
            isChanging={isChanging}
            canX={canX}
            canRotateZ={canRotateZ}
          />
          <BackgroundCircle
            color={currentFlavor.color}
            bgScale={bgScale}
            bgOffsetX={bgOffsetX}
          />
        </Suspense>

        <Environment files="/textures/potsdamer_platz_1k_bw.hdr" />
      </Canvas>

      {/* Mobile nav arrows (only shown when handlers are provided) */}
      {onNext && onPrev && (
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
      )}
    </div>
  );
}

useGLTF.preload("models/Soda-can.gltf");
