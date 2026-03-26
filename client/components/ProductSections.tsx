import ProductCard from "./ProductCard";
import { products } from "@/data/products";

export default function ProductSections() {
  const tshirts = products.filter((p) => p.category === "tshirts");
  const hoodies = products.filter((p) => p.category === "hoodies");

  return (
    <section className="bg-white">
      {/* T-Shirts Section */}
      <div className="border-t border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-32">
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-2 tracking-tight">
            T-Shirts
          </h2>
          <p className="text-gray-600 mb-8 md:mb-12 text-base md:text-lg">
            Timeless essentials for the modern streetwear enthusiast.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 lg:gap-6">
            {tshirts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      {/* Hoodies Section */}
      <div className="border-t border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-32">
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-2 tracking-tight">
            Hoodies
          </h2>
          <p className="text-gray-600 mb-8 md:mb-12 text-base md:text-lg">
            Luxury comfort meets streetwear style.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 lg:gap-6">
            {hoodies.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
