import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Stafflayout from "./components/Layout/Stafflayout";
import Adminlayout from "./components/Layout/Adminlayout";
import Patientlayout from "./components/Layout/Patientlayout";
import Doctorlayout from "./components/Layout/Doctorlayout";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import StaffDashboard from "./pages/staff/StaffDashboard";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import PatientDashboard from "./pages/patient/PatientDashboard";
import Login from "./pages/Login";
import AdminAppointment from "./pages/Admin/AdminAppointment";
import AdminBilling from "./pages/Admin/AdminBilling";
import AdminComminucation from "./pages/Admin/AdminComminucation";
import AdminDiagnosisManagement from "./pages/Admin/AdminDiagnosisManagement";
import AdminDoctorsManagement from "./pages/Admin/AdminDoctorsManagement";
import AdminInventoryManagement from "./pages/Admin/AdminInventoryManagement";
import AdminLaboratoryManagement from "./pages/Admin/AdminLaboratoryManagement";
import AdminPatientManagement from "./pages/Admin/AdminPatientManagement";
import AdminReportingAnalytics from "./pages/Admin/AdminReportingAnalytics";
import AdminStaffManagement from "./pages/Admin/AdminStaffManagement";
import AdminSurgeryManagement from "./pages/Admin/AdminSurgeryManagement";
import Diagnosis from "./pages/Admin/diagnosismanagement/Diagnosis";
import Overview from "./pages/Admin/patientmanagement/Overview";
// import { HashRouter as Router, Routes, Route } from "react-router-dom";
const ProtectedRoute = ({ element, allowedRoles }) => {
  const role = localStorage.getItem("role");
  return allowedRoles.includes(role) ? (
    element
  ) : (
    <Navigate to="/unauthorized" />
  );
};
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute
              element={<Adminlayout />}
              allowedRoles={["admin"]}
            />
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="appointment" element={<AdminAppointment />} />
          <Route path="billing" element={<AdminBilling />} />
          <Route path="communication" element={<AdminComminucation />} />
          <Route
            path="diagonosis-management"
            element={<AdminDiagnosisManagement />}
          />
          <Route
            path="doctor-management"
            element={<AdminDoctorsManagement />}
          />
          <Route
            path="inventory-management"
            element={<AdminInventoryManagement />}
          />
          <Route
            path="laboratory-management"
            element={<AdminLaboratoryManagement />}
          />
          <Route
            path="patient-management"
            element={<AdminPatientManagement />}
          />
          <Route
            path="report-analytics"
            element={<AdminReportingAnalytics />}
          />
          <Route path="staff-management" element={<AdminStaffManagement />} />
          <Route
            path="surgery-management"
            element={<AdminSurgeryManagement />}
          />
          <Route path="diagnosis-details" element={<Diagnosis />} />
          <Route path="patient-details" element={<Overview />} />
        </Route>
        <Route
          path="/staff/*"
          element={
            <ProtectedRoute
              element={<Stafflayout />}
              allowedRoles={["staff"]}
            />
          }
        >
          <Route index element={<StaffDashboard />} />
        </Route>
        <Route
          path="/doctor/*"
          element={
            <ProtectedRoute
              element={<Doctorlayout />}
              allowedRoles={["doctor"]}
            />
          }
        >
          <Route index element={<DoctorDashboard />} />
        </Route>
        <Route
          path="/patient/*"
          element={
            <ProtectedRoute
              element={<Patientlayout />}
              allowedRoles={["patient"]}
            />
          }
        >
          <Route index element={<PatientDashboard />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
