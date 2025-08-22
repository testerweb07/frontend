import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Upload from "./pages/Upload";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public route */}
        <Route path="/" element={<Login />} />

        {/* Faculty only */}
        <Route
          path="/upload"
          element={
            <ProtectedRoute allowedRoles={["Faculty"]}>
              <Upload />
            </ProtectedRoute>
          }
        />

        {/* All logged-in users can see dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["Faculty", "HoD", "Admin"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
