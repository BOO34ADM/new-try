import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye } from "lucide-react";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [showBack, setShowBack] = useState(false);

  return (
    <Link
      to={`/product/${product.id}`}
      className="group cursor-pointer"
    >
      <div className="relative bg-white border border-black overflow-hidden aspect-square">
        {/* Product Image */}
        <img
          src={showBack ? product.backImage : product.frontImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Eye Icon Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setShowBack(!showBack);
          }}
          className="absolute top-4 right-4 bg-white p-2 border border-black hover:bg-sa9r-red hover:border-sa9r-red transition-all duration-300"
          aria-label={showBack ? "View front" : "View back"}
        >
          <Eye size={20} className="text-black group-hover:text-white" />
        </button>

        {/* Image Label */}
        <div className="absolute bottom-4 left-4 bg-black text-white px-3 py-1 text-xs font-semibold">
          {showBack ? "BACK VIEW" : "FRONT VIEW"}
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 space-y-2">
        <h3 className="text-lg font-bold tracking-tight group-hover:text-sa9r-red transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600">{product.price} MAD</p>
      </div>
    </Link>
  );
}
