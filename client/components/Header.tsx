import { Link } from "react-router-dom";
import { Instagram, Smartphone, ShoppingCart } from "lucide-react";
import { useState, useEffect } from "react";

export default function Header() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("sa9r-cart") || "[]");
      const count = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
      setCartCount(count);
    };

    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    return () => window.removeEventListener("storage", updateCartCount);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-tight">
            SA9R
          </Link>

          {/* Social Links & Cart */}
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/_sa9r_59_?igsh=MTh2OHNweThiZGl6Nw%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black hover:text-sa9r-red transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://www.tiktok.com/@_sa9r_59_?_r=1&_t=ZS-94fYX1a7FVi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black hover:text-sa9r-red transition-colors duration-300"
              aria-label="TikTok"
            >
              <Smartphone size={20} />
            </a>

            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative text-black hover:text-sa9r-red transition-colors duration-300"
              aria-label="Cart"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-sa9r-red text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
