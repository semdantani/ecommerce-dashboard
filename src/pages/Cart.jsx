import { useContext } from "react";
import Navbar from "../components/Navbar";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

const Cart = () => {
  const { cart, removeItem } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-xl md:text-2xl font-bold mb-6">Shopping Cart 🛒</h2>

        {cart.length === 0 ? (
          <div className="bg-white p-6 rounded shadow text-center">
            <p className="text-gray-500">Your cart is empty</p>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded shadow mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
              >
                {/* Product Title */}
                <p className="text-sm md:text-base font-medium text-gray-700">
                  {item.title}
                </p>

                {/* Quantity & Price */}
                <p className="text-gray-600">
                  {item.quantity} × ${item.price}
                </p>

                {/* Remove Button */}
                <button
                  onClick={() => {
                    removeItem(item.id);
                    toast.error("Item removed from cart ❌");
                  }}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 w-full md:w-auto"
                >
                  Remove
                </button>
              </div>
            ))}

            {/* Total */}
            <div className="bg-white p-4 rounded shadow mt-6 flex justify-between items-center">
              <h3 className="text-lg font-semibold">Total</h3>

              <p className="text-xl font-bold text-indigo-600">
                ${total.toFixed(2)}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
