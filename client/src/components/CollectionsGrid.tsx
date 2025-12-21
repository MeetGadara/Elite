import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronRight } from "lucide-react";
import img1 from "@assets/generated_images/avant-garde_fashion_model_in_red_structural_coat.png";
import img2 from "@assets/generated_images/futuristic_fashion_model_in_black_leather_outfit.png";
import img3 from "@assets/generated_images/streetwear_collection_editorial_photo.png";

const collections = [
  {
    id: 1,
    title: "New Arrivals",
    subtitle: "Spring 2025",
    image: img1,
    href: "/shop?collection=new-arrivals",
    size: "lg" // large
  },
  {
    id: 2,
    title: "Streetwear",
    subtitle: "Urban Edge",
    image: img3,
    href: "/shop?collection=streetwear",
    size: "sm" // small
  },
  {
    id: 3,
    title: "Outerwear",
    subtitle: "Architectural",
    image: img2,
    href: "/shop?collection=outerwear",
    size: "md" // medium
  }
];

export default function CollectionsGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.utils.toArray(".collection-card").forEach((card: any, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
          opacity: 0,
          y: 60,
          duration: 1,
          delay: i * 0.15,
          ease: "power3.out"
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-white py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-7xl md:text-9xl font-display font-black uppercase tracking-tighter leading-none mb-4">
            Collections
          </h2>
          <p className="text-sm uppercase tracking-widest text-muted-foreground font-medium">
            Curated selections from our latest drops
          </p>
        </div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px] md:auto-rows-[400px]">
          {collections.map((collection, i) => (
            <a
              key={collection.id}
              href={collection.href}
              className={`collection-card group relative overflow-hidden bg-neutral-100 flex items-end justify-start p-6 cursor-pointer
                ${collection.size === 'lg' ? 'md:col-span-2 md:row-span-2' : ''}
                ${collection.size === 'md' ? 'md:col-span-2' : ''}
              `}
            >
              {/* Background Image with Parallax */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                />
              </div>

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Content */}
              <div className="relative z-10 transform transition-all duration-500 group-hover:translate-y-[-10px]">
                <div className="flex items-start justify-between w-full gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/70 mb-2 font-medium">
                      {collection.subtitle}
                    </p>
                    <h3 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-tighter leading-none">
                      {collection.title}
                    </h3>
                  </div>
                  <div className="flex-shrink-0 bg-primary text-white w-12 h-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Animated Underline */}
              <div className="absolute bottom-6 left-6 right-6 h-[2px] bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}