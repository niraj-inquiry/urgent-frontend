// import React from 'react'
// import "../style/adminDashboard.css"
// import { Link } from "react-router-dom"
// import { useGetAllStaffQuery } from '../../store/services/stffApi';

// const AdminDashboard = () => {
//     const { data, error, isLoading } = useGetAllStaffQuery();
//     console.log(data?.data?.data)

//     return (
//         <>
//             {/* Main Dashboard Template (cleaned: no functions or dynamic data) */}
//             <div className="mt-5 py-4" id="mainContent">
//                 {/* Alert */}
//                 <div
//                     className="alert alert-danger d-flex align-items-center d-none"
//                     role="alert"
//                     id="clockOutAlert"
//                 >
//                     <i className="bi bi-exclamation-triangle-fill me-2" />
//                     <div>You are clocked-out</div>
//                 </div>
//                 {/* Header */}
//                 <div className="d-flex justify-content-between align-items-center mb-4">
//                     <h3 className="mb-0">Dashboard</h3>
//                 </div>
//                 {/* Stats Cards */}
//                 <div className="row g-3 mb-4">
//                     <div className="col-12 col-sm-6 col-lg-3">
//                         <div className="card h-100 dashboard-stats-card">
//                             <Link to="/admin/appointment" className='text-decoration-none text-dark'>
//                                 <div className="card-body border">
//                                     <div className="d-flex align-items-center">
//                                         <div className="dashboard-stats-icon bg-warning-subtle text-warning">
//                                             <i className="bi bi-calendar-check" />
//                                         </div>
//                                         <div className="ms-3">
//                                             <h6 className="mb-1">Total Appointments</h6>
//                                             <h3 className="mb-0">0</h3>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </Link>
//                         </div>
//                     </div>
//                     <div className="col-12 col-sm-6 col-lg-3">
//                         <div className="card h-100 dashboard-stats-card">
//                             <Link to="/admin/appointment" className='text-decoration-none text-dark'>
//                                 <div className="card-body border">
//                                     <div className="d-flex align-items-center">
//                                         <div className="dashboard-stats-icon bg-success-subtle text-success">
//                                             <i className="bi bi-calendar-check" />
//                                         </div>
//                                         <div className="ms-3">
//                                             <h6 className="mb-1">Upcoming</h6>
//                                             <h3 className="mb-0">0</h3>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </Link>
//                         </div>
//                     </div>
//                     <div className="col-12 col-sm-6 col-lg-3">
//                         <div className="card h-100 dashboard-stats-card">
//                             <Link to="/admin/diagonosis-management" className='text-decoration-none text-dark'>
//                                 <div className="card-body border">
//                                     <div className="d-flex align-items-center">
//                                         <div className="dashboard-stats-icon bg-warning-subtle text-warning">
//                                             <i className="fa-solid fa-users" />
//                                         </div>
//                                         <div className="ms-3">
//                                             <h6 className="mb-1">Doctors</h6>
//                                             <h3 className="mb-0">0</h3>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </Link>
//                         </div>
//                     </div>
//                     <div className="col-12 col-sm-6 col-lg-3">
//                         <div className="card h-100 dashboard-stats-card">
//                             <Link to="/admin/patient-management" className='text-decoration-none text-dark'>
//                                 <div className="card-body border">
//                                     <div className="d-flex align-items-center">
//                                         <div className="dashboard-stats-icon bg-success-subtle text-success">
//                                             <i className="fa-solid fa-users" />
//                                         </div>
//                                         <div className="ms-3">
//                                             <h6 className="mb-1">Patients</h6>
//                                             <h3 className="mb-0">0</h3>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </Link>
//                         </div>
//                     </div>
//                 </div>
//                 {/* Main Content Section */}
//                 <div className="row g-4">
//                     {/* Schedule Section */}
//                     <div className="col-12 col-lg-8">
//                         <div className="card">
//                             <div className="card-body">
//                                 <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-4">
//                                     <h5 className="card-title mb-3 mb-sm-0">Today's Schedule</h5>
//                                     <Link to="/admin/appointment" className='text-decoration-none text-dark'>
//                                         <button
//                                             className="btn btn-sm fw-bold"
//                                             style={{ backgroundColor: "#4a90a4", color: "#f6f2ea" }}
//                                         >
//                                             + New Appointment
//                                         </button>
//                                     </Link>
//                                 </div>
//                                 <input
//                                     type="text"
//                                     className="form-control mb-3"
//                                     placeholder="Search..."
//                                 />
//                                 <div className="table-responsive">
//                                     <table className="table table-hover">
//                                         <thead>
//                                             <tr>
//                                                 <th scope="col">Time</th>
//                                                 <th scope="col">Patient</th>
//                                                 <th scope="col">Appointment Type</th>
//                                                 <th scope="col">Status</th>
//                                             </tr>
//                                         </thead>
//                                         <tbody>
//                                             <tr>
//                                                 <td>--</td>
//                                                 <td>--</td>
//                                                 <td>--</td>
//                                                 <td>--</td>
//                                             </tr>
//                                         </tbody>
//                                     </table>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                     {/* Right Sidebar */}
//                     <div className="col-12 col-lg-4">
//                         {/* Staff Availability */}
//                         <div className="card mb-4">
//                             <div className="card-body">
//                                 <h5 className="card-title mb-4">Staff Availability</h5>
//                                 <div className="dashboard-staff-list">

//                                     {isLoading ? <>Loading ....</> : <> {data?.data?.data?.map((item)=>{
//                                         return(
//                                     <div className="dashboard-staff-item d-flex justify-content-between align-items-center mb-3 p-2 border-bottom">
//                                         <div className="d-flex align-items-center">
//                                             {/* <div
//                                                 className="rounded-circle border border-dark bg-secondary"
//                                                 style={{ width: 40, height: 40 }}
//                                             /> */}
//                                             <img src={item.staff_image} className='rounded-circle' style={{ width: 40, height: 40 }} />
//                                             <div className="staff-info ms-3">
//                                                 <h6 className="mb-0">{item.name}</h6>
//                                                 <span className="text-muted small">{item?.staff_id}</span>
//                                             </div>
//                                         </div>
//                                         <span className="badge bg-success">Available</span>
//                                     </div>
//                                         )
//                                     })}</>}
                                   
//                                 </div>
//                             </div>
//                         </div>
//                         {/* Quick Actions */}
//                         <div className="card">
//                             <div className="card-body">
//                                 <h5 className="card-title mb-4">Quick Actions</h5>
//                                 <div className="row g-2">
//                                     <div className="col-6">
//                                         <Link to="/admin/appointment" className='text-decoration-none text-dark'>
//                                             <button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
//                                                 <i className="bi bi-calendar mb-2 fs-4" />
//                                                 Schedule
//                                             </button>
//                                         </Link>
//                                     </div>
//                                     <div className="col-6">
//                                         <Link to="/admin/communication" className='text-decoration-none text-dark'>
//                                             <button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
//                                                 <i className="bi bi-bell mb-2 fs-4" />
//                                                 Notify
//                                             </button>
//                                         </Link>
//                                     </div>
//                                     <div className="col-12">
//                                         <Link to="/admin/report-analytics" className='text-decoration-none text-dark'>
//                                             <button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
//                                                 <i className="bi bi-file-text mb-2 fs-4" />
//                                                 Reports
//                                             </button>
//                                         </Link>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//               </Link>
//             </div>
//           </div>
//           <div className="col-12 col-sm-6 col-lg-3">
//             <div className="card h-100 dashboard-stats-card">
//               <Link
//                 to="/admin/appointment"
//                 className="text-decoration-none text-dark"
//               >
//                 <div className="card-body border">
//                   <div className="d-flex align-items-center">
//                     <div className="dashboard-stats-icon bg-success-subtle text-success">
//                       <i className="bi bi-calendar-check" />
//                     </div>
//                     <div className="ms-3">
//                       <h6 className="mb-1">Upcoming</h6>
//                       <h3 className="mb-0">0</h3>
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             </div>
//           </div>
//           <div className="col-12 col-sm-6 col-lg-3">
//             <div className="card h-100 dashboard-stats-card">
//               <Link
//                 to="/admin/diagonosis-management"
//                 className="text-decoration-none text-dark"
//               >
//                 <div className="card-body border">
//                   <div className="d-flex align-items-center">
//                     <div className="dashboard-stats-icon bg-warning-subtle text-warning">
//                       <i className="fa-solid fa-users" />
//                     </div>
//                     <div className="ms-3">
//                       <h6 className="mb-1">Doctors</h6>
//                       <h3 className="mb-0">0</h3>
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             </div>
//           </div>
//           <div className="col-12 col-sm-6 col-lg-3">
//             <div className="card h-100 dashboard-stats-card">
//               <Link
//                 to="/admin/patient-management"
//                 className="text-decoration-none text-dark"
//               >
//                 <div className="card-body border">
//                   <div className="d-flex align-items-center">
//                     <div className="dashboard-stats-icon bg-success-subtle text-success">
//                       <i className="fa-solid fa-users" />
//                     </div>
//                     <div className="ms-3">
//                       <h6 className="mb-1">Patients</h6>
//                       <h3 className="mb-0">0</h3>
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             </div>
//           </div>
//         </div>
//         {/* Main Content Section */}
//         <div className="row g-4">
//           {/* Schedule Section */}
//           <div className="col-12 col-lg-8">
//             <div className="card">
//               <div className="card-body">
//                 <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-4">
//                   <h5 className="card-title mb-3 mb-sm-0">Today's Schedule</h5>
//                   <Link
//                     to="/admin/appointment"
//                     className="text-decoration-none text-dark"
//                   >
//                     <button
//                       className="btn btn-sm fw-bold"
//                       style={{ backgroundColor: "#4a90a4", color: "#f6f2ea" }}
//                     >
//                       + New Appointment
//                     </button>
//                   </Link>
//                 </div>
//                 <input
//                   type="text"
//                   className="form-control mb-3"
//                   placeholder="Search..."
//                 />
//                 <div className="table-responsive">
//                   <table className="table table-hover">
//                     <thead>
//                       <tr>
//                         <th scope="col">Time</th>
//                         <th scope="col">Patient</th>
//                         <th scope="col">Appointment Type</th>
//                         <th scope="col">Status</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       <tr>
//                         <td>--</td>
//                         <td>--</td>
//                         <td>--</td>
//                         <td>--</td>
//                       </tr>
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           </div>
//           {/* Right Sidebar */}
//           <div className="col-12 col-lg-4">
//             {/* Staff Availability */}
//             <div className="card mb-4">
//               <div className="card-body">
//                 <h5 className="card-title mb-4">Staff Availability</h5>
//                 <div className="dashboard-staff-list">
//                   <div className="dashboard-staff-item d-flex justify-content-between align-items-center mb-3 p-2 border-bottom">
//                     <div className="d-flex align-items-center">
//                       <div
//                         className="rounded-circle border border-dark bg-secondary"
//                         style={{ width: 40, height: 40 }}
//                       />
//                       <div className="staff-info ms-3">
//                         <h6 className="mb-0">Staff Name</h6>
//                         <span className="text-muted small">ST-000</span>
//                       </div>
//                     </div>
//                     <span className="badge bg-success">Available</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             {/* Quick Actions */}
//             <div className="card">
//               <div className="card-body">
//                 <h5 className="card-title mb-4">Quick Actions</h5>
//                 <div className="row g-2">
//                   <div className="col-6">
//                     <Link
//                       to="/admin/appointment"
//                       className="text-decoration-none text-dark"
//                     >
//                       <button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
//                         <i className="bi bi-calendar mb-2 fs-4" />
//                         Schedule
//                       </button>
//                     </Link>
//                   </div>
//                   <div className="col-6">
//                     <Link
//                       to="/admin/communication"
//                       className="text-decoration-none text-dark"
//                     >
//                       <button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
//                         <i className="bi bi-bell mb-2 fs-4" />
//                         Notify
//                       </button>
//                     </Link>
//                   </div>
//                   <div className="col-12">
//                     <Link
//                       to="/admin/report-analytics"
//                       className="text-decoration-none text-dark"
//                     >
//                       <button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
//                         <i className="bi bi-file-text mb-2 fs-4" />
//                         Reports
//                       </button>
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <CommonModal open={open} setOpen={setOpen} width={500}>
//         <h1>kjeskhgkjs</h1>
//       </CommonModal>
//     </>
//   );
// };

// export default AdminDashboard;
import React from 'react'
import "../style/adminDashboard.css"
import { Link } from "react-router-dom"
import { useGetAllStaffQuery } from '../../store/services/stffApi';

const AdminDashboard = () => {
    const { data, error, isLoading } = useGetAllStaffQuery();
    console.log(data?.data?.data)

    return (
        <>
            {/* Main Dashboard Template (cleaned: no functions or dynamic data) */}
            <div className="mt-5 py-4" id="mainContent">
                {/* Alert */}
                <div
                    className="alert alert-danger d-flex align-items-center d-none"
                    role="alert"
                    id="clockOutAlert"
                >
                    <i className="bi bi-exclamation-triangle-fill me-2" />
                    <div>You are clocked-out</div>
                </div>
                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="mb-0">Dashboard</h3>
                </div>
                {/* Stats Cards */}
                <div className="row g-3 mb-4">
                    <div className="col-12 col-sm-6 col-lg-3">
                        <div className="card h-100 dashboard-stats-card">
                            <Link to="/admin/appointment" className='text-decoration-none text-dark'>
                                <div className="card-body border">
                                    <div className="d-flex align-items-center">
                                        <div className="dashboard-stats-icon bg-warning-subtle text-warning">
                                            <i className="bi bi-calendar-check" />
                                        </div>
                                        <div className="ms-3">
                                            <h6 className="mb-1">Total Appointments</h6>
                                            <h3 className="mb-0">0</h3>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                    <div className="col-12 col-sm-6 col-lg-3">
                        <div className="card h-100 dashboard-stats-card">
                            <Link to="/admin/appointment" className='text-decoration-none text-dark'>
                                <div className="card-body border">
                                    <div className="d-flex align-items-center">
                                        <div className="dashboard-stats-icon bg-success-subtle text-success">
                                            <i className="bi bi-calendar-check" />
                                        </div>
                                        <div className="ms-3">
                                            <h6 className="mb-1">Upcoming</h6>
                                            <h3 className="mb-0">0</h3>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                    <div className="col-12 col-sm-6 col-lg-3">
                        <div className="card h-100 dashboard-stats-card">
                            <Link to="/admin/diagonosis-management" className='text-decoration-none text-dark'>
                                <div className="card-body border">
                                    <div className="d-flex align-items-center">
                                        <div className="dashboard-stats-icon bg-warning-subtle text-warning">
                                            <i className="fa-solid fa-users" />
                                        </div>
                                        <div className="ms-3">
                                            <h6 className="mb-1">Doctors</h6>
                                            <h3 className="mb-0">0</h3>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                    <div className="col-12 col-sm-6 col-lg-3">
                        <div className="card h-100 dashboard-stats-card">
                            <Link to="/admin/patient-management" className='text-decoration-none text-dark'>
                                <div className="card-body border">
                                    <div className="d-flex align-items-center">
                                        <div className="dashboard-stats-icon bg-success-subtle text-success">
                                            <i className="fa-solid fa-users" />
                                        </div>
                                        <div className="ms-3">
                                            <h6 className="mb-1">Patients</h6>
                                            <h3 className="mb-0">0</h3>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
                {/* Main Content Section */}
                <div className="row g-4">
                    {/* Schedule Section */}
                    <div className="col-12 col-lg-8">
                        <div className="card">
                            <div className="card-body">
                                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-4">
                                    <h5 className="card-title mb-3 mb-sm-0">Today's Schedule</h5>
                                    <Link to="/admin/appointment" className='text-decoration-none text-dark'>
                                        <button
                                            className="btn btn-sm fw-bold"
                                            style={{ backgroundColor: "#4a90a4", color: "#f6f2ea" }}
                                        >
                                            + New Appointment
                                        </button>
                                    </Link>
                                </div>
                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    placeholder="Search..."
                                />
                                <div className="table-responsive">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th scope="col">Time</th>
                                                <th scope="col">Patient</th>
                                                <th scope="col">Appointment Type</th>
                                                <th scope="col">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>--</td>
                                                <td>--</td>
                                                <td>--</td>
                                                <td>--</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Right Sidebar */}
                    <div className="col-12 col-lg-4">
                        {/* Staff Availability */}
                        <div className="card mb-4">
                            <div className="card-body">
                                <h5 className="card-title mb-4">Staff Availability</h5>
                                <div className="dashboard-staff-list">

                                    {isLoading ? <>Loading ....</> : <> {data?.data?.data?.map((item)=>{
                                        return(
                                    <div className="dashboard-staff-item d-flex justify-content-between align-items-center mb-3 p-2 border-bottom">
                                        <div className="d-flex align-items-center">
                                            {/* <div
                                                className="rounded-circle border border-dark bg-secondary"
                                                style={{ width: 40, height: 40 }}
                                            /> */}
                                            <img src={item.staff_image} className='rounded-circle' style={{ width: 40, height: 40 }} />
                                            <div className="staff-info ms-3">
                                                <h6 className="mb-0">{item.name}</h6>
                                                <span className="text-muted small">{item?.staff_id}</span>
                                            </div>
                                        </div>
                                        <span className="badge bg-success">Available</span>
                                    </div>
                                        )
                                    })}</>}
                                   
                                </div>
                            </div>
                        </div>
                        {/* Quick Actions */}
                        <div className="card">
                            <div className="card-body">
                                <h5 className="card-title mb-4">Quick Actions</h5>
                                <div className="row g-2">
                                    <div className="col-6">
                                        <Link to="/admin/appointment" className='text-decoration-none text-dark'>
                                            <button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
                                                <i className="bi bi-calendar mb-2 fs-4" />
                                                Schedule
                                            </button>
                                        </Link>
                                    </div>
                                    <div className="col-6">
                                        <Link to="/admin/communication" className='text-decoration-none text-dark'>
                                            <button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
                                                <i className="bi bi-bell mb-2 fs-4" />
                                                Notify
                                            </button>
                                        </Link>
                                    </div>
                                    <div className="col-12">
                                        <Link to="/admin/report-analytics" className='text-decoration-none text-dark'>
                                            <button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
                                                <i className="bi bi-file-text mb-2 fs-4" />
                                                Reports
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>


    )
};

export default AdminDashboard;