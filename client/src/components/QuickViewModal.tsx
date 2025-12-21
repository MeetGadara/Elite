import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { X, ShoppingBag } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  sizes?: string[];
  colors?: string[];
}

export default function QuickViewModal({
  product,
  isOpen,
  onClose,
}: {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      gsap.to(overlayRef.current, {
        opacity: 1,
        pointerEvents: "auto",
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to(modalRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "back.out",
      });

      document.body.style.overflow = "hidden";
    } else {
      gsap.to(overlayRef.current, {
        opacity: 0,
        pointerEvents: "none",
        duration: 0.2,
      });

      gsap.to(modalRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.3,
      });

      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  if (!product) return null;

  return (
    <div
      ref={overlayRef}
      onClick={onClose}
      className="fixed inset-0 bg-black/40 z-50 opacity-0 pointer-events-none backdrop-blur-sm"
    >
      <div className="flex items-center justify-center min-h-screen px-4">
        <div
          ref={modalRef}
          onClick={(e) => e.stopPropagation()}
          className="bg-white w-full max-w-2xl opacity-0 translate-y-5"
        >
          <div className="flex flex-col md:flex-row gap-8 p-8">
            {/* Image */}
            <div className="md:w-1/2 flex-shrink-0">
              <div className="aspect-[3/4] bg-neutral-100 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="md:w-1/2 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  {product.category}
                </p>
                <h2 className="text-4xl font-display font-bold uppercase tracking-tighter mb-2">
                  {product.name}
                </h2>
                <p className="text-2xl font-serif italic mb-6">{product.price}</p>

                <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                  Premium crafted piece from our latest collection. Features architectural silhouettes and premium materials.
                </p>

                {/* Size Selection */}
                {product.sizes && (
                  <div className="mb-6">
                    <p className="text-xs uppercase tracking-widest font-bold mb-3">Size</p>
                    <div className="flex gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          className="border border-neutral-300 px-4 py-2 text-sm font-medium hover:border-primary hover:text-primary transition-all"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Color Selection */}
                {product.colors && (
                  <div className="mb-8">
                    <p className="text-xs uppercase tracking-widest font-bold mb-3">Color</p>
                    <div className="flex gap-3">
                      {product.colors.map((color) => (
                        <button
                          key={color}
                          className="w-8 h-8 rounded-full border-2 border-transparent hover:border-foreground transition-all"
                          style={{
                            backgroundColor: color.toLowerCase() === "red" ? "#DC2626" : 
                                           color.toLowerCase() === "black" ? "#000000" : 
                                           color.toLowerCase() === "white" ? "#FFFFFF" : "#E5E7EB",
                            borderColor: color.toLowerCase() === "white" ? "#E5E7EB" : "transparent"
                          }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <button className="flex-1 bg-primary text-white py-4 font-bold uppercase tracking-wider text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-4 border border-neutral-300 hover:border-primary hover:text-primary transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}