import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import Login from "@/pages/Login";

import Layout from "@/components/Layout";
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

import SecurityLayout from "@/components/security/SecurityLayout";
import SecurityDashboard from "@/pages/security/SecurityDashboard";
import SecurityComingSoon from "@/pages/security/SecurityComingSoon";
import SecurityProfile from "@/pages/security/SecurityProfile";

function RoleRoute({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) {
    return <Navigate to={user.role === "security" ? "/security" : "/"} replace />;
  }
  return children;
}

function RootRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return user.role === "security" ? <Navigate to="/security" replace /> : <Dashboard />;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" richColors closeButton />
        <Routes>
          <Route path="/login" element={<Login />} />

          {/* Resident portal */}
          <Route
            element={
              <RoleRoute role="resident">
                <Layout />
              </RoleRoute>
            }
          >
            <Route path="/" element={<RootRedirect />} />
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

          {/* Security portal */}
          <Route
            path="/security"
            element={
              <RoleRoute role="security">
                <SecurityLayout />
              </RoleRoute>
            }
          >
            <Route index element={<SecurityDashboard />} />
            <Route path="profile" element={<SecurityProfile />} />
            <Route path="vehicles" element={<SecurityComingSoon title="Vehicles" subtitle="All registered & non-registered vehicles" />} />
            <Route path="residents" element={<SecurityComingSoon title="Residents" subtitle="Property residents directory" />} />
            <Route path="visitors" element={<SecurityComingSoon title="Visitors" subtitle="Live visitor management" />} />
            <Route path="vendors" element={<SecurityComingSoon title="Vendors & Delivery" subtitle="Vendor and delivery access control" />} />
            <Route path="blacklist" element={<SecurityComingSoon title="Blacklist" subtitle="Flagged vehicles and people" />} />
            <Route path="access-logs" element={<SecurityComingSoon title="Access Logs" subtitle="Full gate access history" />} />
            <Route path="analytics" element={<SecurityComingSoon title="Analytics" subtitle="Trends and insights" />} />
            <Route path="reports" element={<SecurityComingSoon title="Reports" subtitle="Daily, weekly, monthly reports" />} />
            <Route path="settings" element={<SecurityComingSoon title="Settings" subtitle="Gate, camera and operator settings" />} />
            <Route path="integrations" element={<SecurityComingSoon title="Integrations" subtitle="ANPR, IoT and 3rd-party hooks" />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
