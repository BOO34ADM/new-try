import HeroSection from "@/components/HeroSection";
import ProductSections from "@/components/ProductSections";
import BrandStory from "@/components/BrandStory";

export default function Index() {
  return (
    <div className="bg-white">
      <HeroSection />
      <ProductSections />
      <BrandStory />
      
      {/* Footer */}
      <footer className="bg-black text-white border-t border-white/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="font-bold text-lg mb-4">SA9R</h3>
              <p className="text-white/60 text-sm">Premium Moroccan streetwear.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Shop</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><a href="/" className="hover:text-white transition">T-Shirts</a></li>
                <li><a href="/" className="hover:text-white transition">Hoodies</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">About</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><a href="/" className="hover:text-white transition">Our Story</a></li>
                <li><a href="/" className="hover:text-white transition">Quality</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><a href="https://www.instagram.com/_sa9r_59_?igsh=MTh2OHNweThiZGl6Nw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Instagram</a></li>
                <li><a href="https://www.tiktok.com/@_sa9r_59_?_r=1&_t=ZS-94fYX1a7FVi" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">TikTok</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8 text-center text-white/40 text-sm">
            <p>&copy; 2024 SA9R. All rights reserved. Made in Morocco.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
