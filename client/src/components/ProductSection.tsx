import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import imgSneaker from "@assets/generated_images/luxury_white_sneaker_on_pedestal.png";

const products = [
  {
    id: 1,
    name: "V-1 Structural Coat",
    price: "$2,400",
    image: "bg-red-600", // Fallback color
    category: "Outerwear"
  },
  {
    id: 2,
    name: "Void Runner 01",
    price: "$890",
    image: imgSneaker,
    category: "Footwear"
  },
  {
    id: 3,
    name: "Carbon Shell",
    price: "$1,200",
    image: "bg-neutral-900",
    category: "Tops"
  }
];

export default function ProductSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
        gsap.from(titleRef.current, {
            scrollTrigger: {
                trigger: titleRef.current,
                start: "top 80%",
            },
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        gsap.utils.toArray(".product-card").forEach((card: any, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 90%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.1,
                ease: "power3.out"
            });
        });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-background py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 overflow-hidden">
            <h2 ref={titleRef} className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-[0.8]">
                New <br/> <span className="text-primary italic font-serif tracking-normal">Arrivals</span>
            </h2>
            <div className="mt-8 md:mt-0 max-w-sm">
                <p className="font-sans text-sm text-muted-foreground uppercase tracking-widest leading-relaxed">
                    Designed for the modern vanguard. Our latest collection merges architectural silhouettes with premium performance materials.
                </p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
                <div key={product.id} className="product-card group cursor-pointer">
                    <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden mb-6">
                        {product.id === 2 ? (
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        ) : (
                            <div className={`w-full h-full ${product.image} flex items-center justify-center text-white/20 font-display text-9xl font-bold transition-transform duration-700 group-hover:scale-105`}>
                                V
                            </div>
                        )}
                        
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>

                        {/* Add to cart button appearing */}
                        <div className="absolute bottom-0 left-0 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out bg-black text-white p-4 text-center uppercase text-sm tracking-widest font-medium">
                            Add to Cart
                        </div>
                    </div>
                    
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.category}</p>
                            <h3 className="text-xl font-sans font-medium uppercase tracking-tight">{product.name}</h3>
                        </div>
                        <span className="text-lg font-serif italic">{product.price}</span>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}