import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "../components/layout/Layout";

import Login from "../pages/Login";

import Dashboard from "../pages/dashboard/Dashboard";
import Members from "../pages/members/Members";
import AddMember from "../pages/members/AddMember";
import Payment from "../pages/payment/Payment";
import Expenses from "../pages/expenses/Expenses";
import Atendance from "@/pages/attendance/Atendance";
import Trainers from "@/pages/trainers/Trainers";
import MemberShip from "@/pages/plans/MemberShip";
import Reports from "../pages/reports/Reports";
import Settings from "../pages/settings/Settings";
import WorkoutPlans from "../pages/workout/WorkoutPlans";
import NotFound from "../Notfound";

function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn !== "true") {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AppRouter() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Protected Dashboard */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />

        <Route path="dashboard" element={<Dashboard />} />

        <Route path="members" element={<Members />} />

        <Route path="add-member" element={<AddMember />} />

        <Route path="payment" element={<Payment />} />

        <Route path="expenses" element={<Expenses />} />

        <Route path="attendance" element={<Atendance />} />

        <Route path="trainers" element={<Trainers />} />

        <Route
          path="membership-plans"
          element={<MemberShip />}
        />

        <Route
          path="workout-plans"
          element={<WorkoutPlans />}
        />

        <Route path="reports" element={<Reports />} />

        <Route path="settings" element={<Settings />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRouter;