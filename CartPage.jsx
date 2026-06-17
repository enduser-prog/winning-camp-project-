import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">M</span>
              </div>
              <span className="font-display font-bold text-xl">MiniMart</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A curated selection of everyday essentials, delivered to your door.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-3 text-gray-200">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-white transition">All Products</Link></li>
              <li><Link to="/?category=Electronics" className="hover:text-white transition">Electronics</Link></li>
              <li><Link to="/?category=Fashion" className="hover:text-white transition">Fashion</Link></li>
              <li><Link to="/?category=Home" className="hover:text-white transition">Home & Living</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold mb-3 text-gray-200">Info</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Free shipping over ₹999</li>
              <li>30-day returns</li>
              <li>24/7 support</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} MiniMart — College Project. Built with React, Node.js &amp; MongoDB.
        </div>
      </div>
    </footer>
  );
}
