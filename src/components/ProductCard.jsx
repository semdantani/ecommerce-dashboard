import { useContext } from "react";
import { toast } from "react-toastify";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white border rounded-lg shadow p-4 flex flex-col h-full hover:shadow-lg transition duration-200">
      <div className="flex justify-center mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-36 sm:h-40 object-contain"
        />
      </div>

      <h3 className="text-sm md:text-base font-medium text-gray-700 line-clamp-2">
        {product.title}
      </h3>

      <p className="font-bold text-indigo-600 mt-2">${product.price}</p>

      <button
        onClick={() => {
          addToCart(product);
          toast.success("Product added to cart 🛒");
        }}
        className="mt-auto bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
