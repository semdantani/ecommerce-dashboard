import Navbar from "../components/Navbar";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto p-6">
        {/* Welcome Section */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Welcome, {user?.name} 👋
          </h1>

          <p className="text-gray-600 mt-2">
            Manage your products, cart, and profile from this dashboard.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-lg font-semibold text-gray-700">Products</h2>
            <p className="text-gray-500 mt-2">
              Browse and explore available products.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-lg font-semibold text-gray-700">Cart</h2>
            <p className="text-gray-500 mt-2">
              View and manage items in your cart.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-lg font-semibold text-gray-700">Profile</h2>
            <p className="text-gray-500 mt-2">
              Update your personal information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
