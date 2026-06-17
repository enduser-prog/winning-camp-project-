import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import StarRating from "./StarRating";

export default function ProductCard({ product }) {
  const { add }     = useCart();
  const [added, setAdded] = useState(false);

  async function handleAdd(e) {
    e.preventDefault(); // Don't navigate to product page
    await add(product._id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <Link to={`/product/${product._id}`} className="block group">
      <div className="card card-hover h-full flex flex-col">
        {/* Product image */}
        <div className="relative overflow-hidden bg-gray-50 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {/* Category badge */}
          <span className="absolute top-3 left-3 badge bg-white/90 text-ink-muted shadow-sm">
            {product.category}
          </span>
        </div>

        {/* Info */}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-semibold text-ink line-clamp-2 mb-1 group-hover:text-brand-600 transition-colors">
            {product.name}
          </h3>

          <div className="flex items-center gap-1.5 mb-3">
            <StarRating rating={product.rating} size="sm" />
            <span className="text-xs text-ink-muted">({product.reviews.toLocaleString()})</span>
          </div>

          <div className="mt-auto flex items-center justify-between">
            <span className="text-xl font-bold text-ink">
              ${product.price.toFixed(2)}
            </span>

            <button
              onClick={handleAdd}
              className={`btn-primary py-1.5 px-3 text-sm transition-all ${
                added ? "bg-brand-700 scale-95" : ""
              }`}
            >
              {added ? (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="m5 12 5 5L20 7"/>
                  </svg>
                  Added
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                  Add
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
