import { useContext } from "react";
import { toast } from "react-toastify";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="border p-4 rounded shadow">
      <img src={product.image} className="h-40 mx-auto" />

      <h3 className="mt-2 text-sm">{product.title}</h3>

      <p className="font-bold mt-1">${product.price}</p>

      <button
        onClick={() => {
          addToCart(product);
          toast.success("Product added to cart 🛒");
        }}
        className="mt-3 w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
