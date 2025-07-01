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
import StaffAppointment from "./pages/staff/StaffAppointment";
import StaffBilling from "./pages/staff/StaffBilling";
import StaffComminucation from "./pages/staff/StaffComminucation";
import StaffDiagnosisManagement from "./pages/staff/StaffDiagnosisManagement";
import StaffDoctorsManagement from "./pages/staff/StaffDoctorsManagement";
import StaffInventoryManagement from "./pages/staff/StaffInventoryManagement";
import StaffLaboratoryManagement from "./pages/staff/StaffLaboratoryManagement";
import StaffPatientManagement from "./pages/staff/StaffPatientManagement";
import StaffReportingAnalytics from "./pages/staff/StaffReportingAnalytics";
import StaffSurgeryManagement from "./pages/staff/StaffSurgeryManagement";
import DoctorAppointment from "./pages/doctor/DoctorAppointment";
import Diagnosis from "./pages/Admin/diagnosismanagement/Diagnosis";
import Overview from "./pages/Admin/patientmanagement/Overview";
import StaffAttendance from "./pages/Admin/staffmanagement/StaffAttendance";
import Subjective from "./pages/Admin/surgerydetails.js/Subjective";
// import AdminProfile from "./pages/Admin/AdminProfile";
import AdminSetting from "./pages/Admin/AdminSetting";
import NewDoctor from "./pages/Admin/doctormanagement/NewDoctor";
import Unathorised from "./pages/Unathorised";
import PrintHistoryPage from "./pages/Admin/patientmanagement/PrintHistoryPage";
import ProfileAdmin from "./pages/Admin/ProfileAdmin";
import PrintMedicationHistory from "./pages/Admin/diagnosismanagement/PrintMedicationHistory";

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
        <Route path="/unauthorized" element={<Unathorised />} />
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
          <Route path="print-history/:id" element={<PrintHistoryPage />} />
          <Route path="print-medication-history/:id" element={<PrintMedicationHistory />} />

          <Route
            path="report-analytics"
            element={<AdminReportingAnalytics />}
          />
          <Route path="communication" element={<AdminComminucation />} />
          <Route path="staff-management" element={<AdminStaffManagement />} />
          <Route
            path="surgery-management"
            element={<AdminSurgeryManagement />}
          />
          <Route path="diagnosis-details" element={<Diagnosis />} />
          <Route path="patient-details" element={<Overview />} />
          <Route path="surgery-details" element={<Subjective />} />
          <Route path="staff-attendance" element={<StaffAttendance />} />
          <Route path="newdoctor" element={<NewDoctor />} />
          {/* <Route path="admin-profile" element={<AdminProfile />} /> */}
          <Route path="editdoctor/:id" element={<NewDoctor />} />
          <Route path="admin-profile" element={<ProfileAdmin />} />
          <Route path="admin-setting" element={<AdminSetting />} />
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
          <Route path="appointment" element={<StaffAppointment />} />
          <Route path="billing" element={<StaffBilling />} />
          <Route path="communication" element={<StaffComminucation />} />
          <Route
            path="diagonosis-management"
            element={<StaffDiagnosisManagement />}
          />
          <Route
            path="doctor-management"
            element={<StaffDoctorsManagement />}
          />
          <Route
            path="inventory-management"
            element={<StaffInventoryManagement />}
          />
          <Route
            path="laboratory-management"
            element={<StaffLaboratoryManagement />}
          />
          <Route
            path="patient-management"
            element={<StaffPatientManagement />}
          />
          <Route
            path="report-analytics"
            element={<StaffReportingAnalytics />}
          />
          <Route
            path="surgery-management"
            element={<StaffSurgeryManagement />}
          />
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
          <Route path="appointment" element={<DoctorAppointment />} />
          <Route path="billing" element={<AdminAppointment />} />
          <Route path="communication" element={<AdminAppointment />} />
          <Route path="diagonosis-management" element={<AdminAppointment />} />
          <Route path="doctor-management" element={<AdminAppointment />} />
          <Route path="inventory-management" element={<AdminAppointment />} />
          <Route path="laboratory-management" element={<AdminAppointment />} />
          <Route path="patient-management" element={<AdminAppointment />} />
          <Route path="report-analytics" element={<AdminAppointment />} />
          <Route path="surgery-management" element={<AdminAppointment />} />
          {/* <Route path="appointment" element={<AdminAppointment />} /> */}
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
          <Route path="appointment" element={<AdminAppointment />} />
          <Route path="appointment" element={<AdminAppointment />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
