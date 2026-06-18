import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Vehicles from "@/pages/Vehicles";
import Visitors from "@/pages/Visitors";
import PreApprovals from "@/pages/PreApprovals";
import Deliveries from "@/pages/Deliveries";
import AccessLogs from "@/pages/AccessLogs";
import Notices from "@/pages/Notices";
import Amenities from "@/pages/Amenities";
import Support from "@/pages/Support";
import Profile from "@/pages/Profile";
import Layout from "@/components/Layout";

function PrivateRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" richColors closeButton />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }
          >
            <Route path="/" element={<Dashboard />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/visitors" element={<Visitors />} />
            <Route path="/pre-approvals" element={<PreApprovals />} />
            <Route path="/deliveries" element={<Deliveries />} />
            <Route path="/access-logs" element={<AccessLogs />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/amenities" element={<Amenities />} />
            <Route path="/support" element={<Support />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
