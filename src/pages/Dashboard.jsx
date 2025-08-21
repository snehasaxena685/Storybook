import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  // Get logged-in user email from localStorage
  const registeredEmail = localStorage.getItem("registeredEmail");

  useEffect(() => {
    // If user is not logged in, redirect to login
    if (!registeredEmail) {
      navigate("/login");
    }
  }, [registeredEmail, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("registeredEmail");
    localStorage.removeItem("registeredPassword");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center">
      {/* Header */}
      <header className="w-full bg-indigo-600 text-white p-4 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">Dashboard</h1>
        <div className="flex items-center space-x-4">
          <span className="font-medium">{registeredEmail}</span>
          <button 
            onClick={handleLogout}
            className="py-1 px-4 bg-red-500 hover:bg-red-600 rounded transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center mt-16 w-full px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome to Your Dashboard</h2>
        <p className="text-gray-600 text-center max-w-lg">
          Here you can access all your job-related details, track progress, and manage your profile.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
          {/* Example Job Cards */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="font-semibold text-lg mb-2">Project Management</h3>
            <p className="text-gray-600 text-sm">
              Track your projects, deadlines, and team tasks efficiently.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="font-semibold text-lg mb-2">Task Tracker</h3>
            <p className="text-gray-600 text-sm">
              Keep an overview of your assigned tasks and progress.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="font-semibold text-lg mb-2">Profile Settings</h3>
            <p className="text-gray-600 text-sm">
              Update your personal info, password, and preferences.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
