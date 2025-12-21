import { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture, Image as DreiImage, Text } from "@react-three/drei";
import { useScroll, useTransform } from "framer-motion";
import * as THREE from "three";
import { gsap } from "gsap";

// Import generated images
import img1 from "@assets/generated_images/avant-garde_fashion_model_in_red_structural_coat.png";
import img2 from "@assets/generated_images/futuristic_fashion_model_in_black_leather_outfit.png";
import img3 from "@assets/generated_images/abstract_red_flowing_silk_fabric_texture.png";

function CarouselItem({ url, index, activeIndex }: { url: string; index: number; activeIndex: number }) {
  const ref = useRef<any>(null);
  const { viewport } = useThree();
  
  // Calculate position based on index relative to active
  // This is a simple circular layout logic
  const spacing = 3.5;
  const positionX = (index - activeIndex) * spacing;
  
  useFrame((state, delta) => {
    if (ref.current) {
      // Smoothly interpolate position
      ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, positionX, delta * 2);
      
      // Add subtle floating motion
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.1;
      
      // Scale effect for active item
      const dist = Math.abs(index - activeIndex);
      const scale = Math.max(1 - dist * 0.2, 0.8);
      ref.current.scale.x = THREE.MathUtils.lerp(ref.current.scale.x, scale * 3, delta * 2);
      ref.current.scale.y = THREE.MathUtils.lerp(ref.current.scale.y, scale * 5, delta * 2); // 9:16 aspect mostly
      
      // Opacity/Grayscale for non-active
      if (ref.current.material) {
        ref.current.material.grayscale = THREE.MathUtils.lerp(
          ref.current.material.grayscale, 
          dist > 0.5 ? 1 : 0, 
          delta * 2
        );
      }
    }
  });

  return (
    <DreiImage 
      ref={ref} 
      url={url} 
      transparent 
      side={THREE.DoubleSide}
      position={[positionX, 0, 0]}
    />
  );
}

function Carousel() {
  const [activeIndex, setActiveIndex] = useState(1);
  const images = [img3, img1, img2]; // img1 is center

  // Auto rotate every few seconds
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const index = Math.floor(t / 4) % images.length;
    if (index !== activeIndex) {
        // Just a simple auto-play for the mockup to show movement
        // In a real app we'd bind this to scroll or drag
        // setActiveIndex(index); 
    }
  });

  // Manual scroll trigger simulation (or just leave it static centered for now with parallax)
  // Let's actually make it follow mouse x slightly for interaction
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if(groupRef.current) {
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, (state.pointer.x * Math.PI) / 10, 0.1);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, (-state.pointer.y * Math.PI) / 20, 0.1);
    }
  });

  return (
    <group ref={groupRef}>
        <CarouselItem url={img3} index={0} activeIndex={1} />
        <CarouselItem url={img1} index={1} activeIndex={1} />
        <CarouselItem url={img2} index={2} activeIndex={1} />
    </group>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-black overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-neutral-900">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        {/* 3D Scene */}
        <div className="absolute inset-0 z-10">
            <Canvas camera={{ position: [0, 0, 6], fov: 40 }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
                <Carousel />
            </Canvas>
        </div>

        {/* Overlay Text */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none mix-blend-difference text-white">
            <h1 className="text-[12vw] leading-none font-display font-black tracking-tighter text-center">
                VELOCITY
            </h1>
            <p className="text-sm md:text-lg font-sans tracking-[0.5em] uppercase mt-4">
                Redefining Structure
            </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white mix-blend-difference flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest">Scroll</span>
            <div className="w-[1px] h-12 bg-white/50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-bounce"></div>
            </div>
        </div>
    </section>
  );
}