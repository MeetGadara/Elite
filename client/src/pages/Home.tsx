import { Link } from "wouter";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProductSection from "@/components/ProductSection";
import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import imgTexture from "@assets/generated_images/abstract_red_flowing_silk_fabric_texture.png";

export default function Home() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    // Infinite Marquee
    if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
            xPercent: -50,
            repeat: -1,
            duration: 10,
            ease: "linear",
        });
    }
  }, []);

  return (
    <SmoothScroll>
      <Navigation />
      <main className="bg-background min-h-screen">
        <Hero />
        
        {/* Marquee Section */}
        <div className="py-12 bg-primary overflow-hidden whitespace-nowrap border-y border-black">
            <div ref={marqueeRef} className="inline-flex">
                {Array(10).fill("VELOCITY // AUTUMN WINTER 2025 // REDEFINING LUXURY // ").map((text, i) => (
                    <span key={i} className="text-4xl md:text-6xl font-display font-black text-white italic tracking-tighter mx-4">
                        {text}
                    </span>
                ))}
            </div>
        </div>

        <ProductSection />

        {/* CTA Section */}
        <section className="py-24 px-6 bg-black text-white">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="flex flex-col justify-center">
                    <h2 className="text-6xl md:text-7xl font-display font-black uppercase tracking-tighter mb-6">
                        Explore
                    </h2>
                    <p className="text-lg text-neutral-300 mb-8">
                        Discover our curated collections and premium product selection.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4">
                        <Link href="/collections">
                            <a className="px-8 py-4 bg-primary text-white font-bold uppercase tracking-widest text-sm hover:opacity-90 transition-opacity text-center">
                                View Collections
                            </a>
                        </Link>
                        <Link href="/shop">
                            <a className="px-8 py-4 border-2 border-white text-white font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-colors text-center">
                                Shop All
                            </a>
                        </Link>
                    </div>
                </div>
                <div className="relative h-[400px] overflow-hidden">
                    <img src={imgTexture} alt="Texture" className="w-full h-full object-cover" />
                </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="bg-black text-white py-20 px-6 border-t border-neutral-800">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-4xl font-display font-black tracking-tighter mb-6">VELOCITY</h2>
                    <p className="max-w-md text-neutral-400 font-sans text-sm leading-relaxed">
                        A digital-first luxury fashion house merging avant-garde aesthetics with structural engineering.
                    </p>
                </div>
                <div>
                    <h3 className="font-bold uppercase tracking-widest text-xs mb-6 text-neutral-500">Shop</h3>
                    <ul className="space-y-4 text-sm font-medium">
                        <li><a href="#" className="hover:text-primary transition-colors">New Arrivals</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Ready to Wear</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Footwear</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Accessories</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold uppercase tracking-widest text-xs mb-6 text-neutral-500">Legal</h3>
                    <ul className="space-y-4 text-sm font-medium">
                        <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Shipping</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Returns</a></li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-600 uppercase tracking-widest">
                <p>© 2025 Velocity Studios.</p>
                <p>Designed in the Metaverse.</p>
            </div>
        </footer>

      </main>
    </SmoothScroll>
  );
}