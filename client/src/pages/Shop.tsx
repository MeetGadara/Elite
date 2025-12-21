import { useState, useRef, useLayoutEffect } from "react";
import { useLocation } from "wouter";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navigation from "@/components/Navigation";
import SmoothScroll from "@/components/SmoothScroll";
import FilterBar from "@/components/FilterBar";
import QuickViewModal from "@/components/QuickViewModal";
import img1 from "@assets/generated_images/avant-garde_fashion_model_in_red_structural_coat.png";
import img2 from "@assets/generated_images/futuristic_fashion_model_in_black_leather_outfit.png";
import img3 from "@assets/generated_images/streetwear_collection_editorial_photo.png";
import img4 from "@assets/generated_images/luxury_white_sneaker_on_pedestal.png";
import img5 from "@assets/generated_images/premium_outerwear_product_shot.png";
import img6 from "@assets/generated_images/luxury_accessories_product_display.png";
import img7 from "@assets/generated_images/avant-garde_dress_editorial_shot.png";

const allProducts = [
  {
    id: 1,
    name: "V-1 Structural Coat",
    price: "$2,400",
    image: img1,
    category: "Outerwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Red", "Black"],
  },
  {
    id: 2,
    name: "Void Runner 01",
    price: "$890",
    image: img4,
    category: "Footwear",
    sizes: ["6", "7", "8", "9", "10", "11", "12", "13"],
    colors: ["White", "Black"],
  },
  {
    id: 3,
    name: "Carbon Shell Top",
    price: "$650",
    image: img2,
    category: "Tops",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black"],
  },
  {
    id: 4,
    name: "Premium Overcoat",
    price: "$1,800",
    image: img5,
    category: "Outerwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "White"],
  },
  {
    id: 5,
    name: "Luxury Accessories",
    price: "$450",
    image: img6,
    category: "Accessories",
    colors: ["Red", "Black", "Gold"],
  },
  {
    id: 6,
    name: "Avant-Garde Dress",
    price: "$1,600",
    image: img7,
    category: "Dresses",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Red"],
  },
  {
    id: 7,
    name: "Urban Streetwear",
    price: "$520",
    image: img3,
    category: "Streetwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Red", "White"],
  },
  {
    id: 8,
    name: "Minimalist Tee",
    price: "$120",
    image: img2,
    category: "Tops",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Black"],
  },
];

export default function Shop() {
  const [location] = useLocation();
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.utils.toArray(".product-card").forEach((card: any, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
          opacity: 0,
          y: 40,
          scale: 0.95,
          duration: 0.7,
          delay: (i % 3) * 0.1,
          ease: "power3.out",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Filter products based on active filters
  const filteredProducts = allProducts.filter((product) => {
    for (const [filterKey, filterValues] of Object.entries(activeFilters)) {
      if (filterValues.length === 0) continue;

      if (filterKey === "category") {
        if (!filterValues.includes(product.category)) return false;
      }
      // Add more filter logic as needed
    }
    return true;
  });

  const openQuickView = (product: any) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <SmoothScroll>
      <Navigation />
      <main ref={containerRef} className="bg-neutral-50 pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-white border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-7xl md:text-9xl font-display font-black uppercase tracking-tighter mb-6">
              Shop
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explore our curated selection of avant-garde pieces designed for the modern vanguard. Every item tells a story of precision and innovation.
            </p>
          </div>
        </section>

        {/* Filter Bar */}
        <FilterBar onFilterChange={setActiveFilters} />

        {/* Products Grid */}
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8 text-sm text-muted-foreground uppercase tracking-widest">
              {filteredProducts.length} products
            </div>

            <div
              ref={gridRef}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="product-card group cursor-pointer"
                  onClick={() => openQuickView(product)}
                >
                  {/* Image Container */}
                  <div className="relative aspect-[3/4] bg-neutral-200 overflow-hidden mb-6 shadow-md group-hover:shadow-xl transition-shadow duration-500">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"></div>

                    {/* Quick View Button */}
                    <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40">
                      <span className="px-8 py-3 bg-primary text-white font-bold uppercase text-xs tracking-widest hover:bg-primary/90 transition-colors">
                        Quick View
                      </span>
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-1">
                          {product.category}
                        </p>
                        <h3 className="text-lg font-bold uppercase tracking-tight leading-tight">
                          {product.name}
                        </h3>
                      </div>
                    </div>
                    <p className="text-xl font-serif italic">{product.price}</p>
                  </div>

                  {/* Hover Action Button */}
                  <button className="w-full mt-4 py-3 border border-primary text-primary font-bold uppercase text-xs tracking-widest hover:bg-primary hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100">
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pagination */}
        <section className="py-12 px-6 border-t border-neutral-200">
          <div className="max-w-7xl mx-auto flex justify-center gap-4">
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                className={`px-6 py-3 font-bold uppercase text-xs tracking-widest transition-all duration-300 ${
                  page === 1
                    ? "bg-foreground text-background"
                    : "border border-foreground text-foreground hover:bg-foreground hover:text-background"
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Quick View Modal */}
      <QuickViewModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </SmoothScroll>
  );
}