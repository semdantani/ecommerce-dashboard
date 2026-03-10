import { useContext } from "react";
import Navbar from "../components/Navbar";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

const Cart = () => {
  const { cart, removeItem } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <Navbar />

      <div className="p-6">
        <h2 className="text-xl mb-4">Cart</h2>

        {cart.map((item) => (
          <div key={item.id} className="flex justify-between border p-3 mb-2">
            <p>{item.title}</p>

            <p>
              {item.quantity} x ${item.price}
            </p>

            <button
              onClick={() => {
                removeItem(item.id);
                toast.error("Item removed from cart ❌");
              }}
              className="text-red-500"
            >
              Remove
            </button>
          </div>
        ))}

        <h3 className="mt-4 text-lg">Total: ${total.toFixed(2)}</h3>
      </div>
    </div>
  );
};

export default Cart;
