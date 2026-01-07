import { useEffect, useState } from "react";
import {
  getCart,
  updateQuantity,
  removeFromCart,
} from "../services/cartService";
import { placeOrder } from "../services/orderService";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadCart = async () => {
    try {
      const res = await getCart();
      setCart(res.data);
    } catch {
      alert("Please login to view cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleQtyChange = async (id, qty) => {
    if (qty < 1) return;
    await updateQuantity(id, qty);
    loadCart();
  };

  const handleRemove = async (id) => {
    await removeFromCart(id);
    loadCart();
  };

  const handleCheckout = async () => {
  try {
    await placeOrder();
    alert("Order placed successfully 🎉");
    setCart([]);
  } catch {
    alert("Checkout failed");
  }
};


  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (loading) {
    return <div className="text-center py-20">Loading cart...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold mb-8">Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border p-4 rounded"
              >
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-gray-600">₹ {item.price}</p>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() =>
                      handleQtyChange(item.id, item.quantity - 1)
                    }
                    className="px-2 border"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      handleQtyChange(item.id, item.quantity + 1)
                    }
                    className="px-2 border"
                  >
                    +
                  </button>

                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-red-500"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-right mt-8">
            <h3 className="text-xl font-bold">
              Total: ₹ {total}
            </h3>

            <button 
             onClick={handleCheckout}
             className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700">
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}
