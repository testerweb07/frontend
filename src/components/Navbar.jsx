import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center">
      <div className="font-bold text-lg">HH309 Workflow</div>
      <div className="flex items-center space-x-4">
        <Link to="/dashboard" className="hover:underline">
          Dashboard
        </Link>
        {role === "Faculty" && (
          <Link to="/upload" className="hover:underline">
            Upload
          </Link>
        )}
        <span className="text-sm bg-gray-700 px-2 py-1 rounded">
          {role}
        </span>
        <button
          onClick={handleLogout}
          className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
