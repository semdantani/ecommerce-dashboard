import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="bg-gray-800 text-white shadow">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h2 className="text-xl font-bold">E-Commerce</h2>

        <div className="flex flex-wrap items-center gap-3 text-sm md:text-base">
          <Link className="hover:text-gray-300" to="/dashboard">
            Dashboard
          </Link>

          <Link className="hover:text-gray-300" to="/products">
            Products
          </Link>

          <Link className="hover:text-gray-300" to="/cart">
            Cart
          </Link>

          <Link className="hover:text-gray-300" to="/profile">
            Profile
          </Link>

          <button
            onClick={logout}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        {user && <p className="text-sm text-gray-300">Hi, {user.name}</p>}
      </div>
    </div>
  );
};

export default Navbar;
