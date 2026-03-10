import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem("user", JSON.stringify(user));
    setEditMode(false);
    alert("Profile updated successfully");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-md mx-auto px-4 py-8">
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl md:text-2xl font-bold mb-6 text-gray-800">
            User Profile
          </h2>

          <input
            className="border rounded p-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={user.name}
            disabled={!editMode}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />

          <input
            className="border rounded p-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={user.email}
            disabled={!editMode}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />

          <input
            type="password"
            className="border rounded p-2 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={user.password}
            disabled={!editMode}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
          />

          {editMode ? (
            <button
              onClick={handleSave}
              className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => setEditMode(true)}
              className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
