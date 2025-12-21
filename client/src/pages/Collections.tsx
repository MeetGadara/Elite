import Navigation from "@/components/Navigation";
import SmoothScroll from "@/components/SmoothScroll";
import CollectionsGrid from "@/components/CollectionsGrid";

export default function Collections() {
  return (
    <SmoothScroll>
      <Navigation />
      <main className="bg-white pt-20">
        <section className="h-screen flex items-center justify-center relative overflow-hidden bg-neutral-950">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="relative z-10 text-center text-white">
            <h1 className="text-8xl md:text-9xl font-display font-black tracking-tighter leading-none mb-6">
              Discover
            </h1>
            <p className="text-xl tracking-widest uppercase font-light">
              Shop our featured collections
            </p>
          </div>
        </section>

        <CollectionsGrid />
      </main>
    </SmoothScroll>
  );
}