import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <h2 className="text-lg">E-Commerce</h2>

      <div className="space-x-4">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/profile">Profile</Link>

        <button onClick={logout} className="bg-red-500 px-3 py-1">
          Logout
        </button>
      </div>

      {user && <p className="text-sm">Hi, {user.name}</p>}
    </div>
  );
};

export default Navbar;
