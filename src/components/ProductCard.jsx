import { ShoppingCart } from "lucide-react";
import { addToCart } from "../services/cartService";

export default function ProductCard({ product }) {
  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, 1);
      alert("Added to cart 🛒");
    } catch {
      alert("Please login to add items to cart");
    }
  };

  return (
    <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition bg-white">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
        <p className="text-gray-600 mb-3">₹ {product.price}</p>

        <button
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
