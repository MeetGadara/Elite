import { Link } from "wouter";
import { Menu, Search, ShoppingBag } from "lucide-react";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center mix-blend-difference text-white">
      <div className="flex items-center gap-4">
        <Menu className="w-6 h-6 cursor-pointer hover:opacity-70 transition-opacity" />
        <Link href="/" className="font-display font-black text-2xl tracking-tighter uppercase cursor-pointer">
          Velocity
        </Link>
      </div>

      <div className="hidden md:flex gap-12 font-sans text-sm uppercase tracking-widest font-medium">
        {["Collections", "Campaigns", "Maison", "Journal"].map((item) => (
          <a key={item} href="#" className="hover:line-through decoration-primary decoration-2 transition-all">
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-6">
        <Search className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
        <ShoppingBag className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
      </div>
    </nav>
  );
}