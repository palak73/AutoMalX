import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./utils/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import AnalysisDetails from "./pages/AnalysisDetails";
import History from "./pages/History";
import Reports from "./pages/Reports";

export default function App() {
  return (
    <Routes>

      {/* Public */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/upload" element={<Upload />} />

          <Route path="/history" element={<History />} />

          <Route
            path="/analysis/:id"
            element={<AnalysisDetails />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />

        </Route>
      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}