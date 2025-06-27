import React from 'react'
import {Link} from "react-router-dom"

const StaffAttendance = () => {
    return (
        <>
            <div className="d-flex justify-content-end mb-3 mt-5">
                <Link to="/admin/staff-management">
                    <button
                        type="button"
                        className="btn text-white"
                        style={{ backgroundColor: "#b8b9b9" }}
                    >
                        <i className="fa-solid fa-arrow-left me-2" />
                        Back
                    </button>
                </Link>
            </div>
            <div className="container card shadow-sm p-3">
                <div className="d-flex justify-content-between mb-4">
                    <h4>Staff Attendance</h4>
                    <button
                        type="button"
                        className="btn text-white"
                        style={{ backgroundColor: "#4a90a4" }}
                    >
                        <i className="fa-solid fa-arrow-down me-2" />
                        Export
                    </button>
                </div>
                <div className="table table-responsive">
                    <table className="table table-hover table-bordered">
                        <thead>
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Staff Name</th>
                                <th scope="col">Clock-In</th>
                                <th scope="col">Clock-Out</th>
                                <th scope="col">Total Hours</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row">1</th>
                                <td>John Doe</td>
                                <td>6/27/2025, 09:00 AM</td>
                                <td>6/27/2025, 05:00 PM</td>
                                <td>8 hrs</td>
                            </tr>
                            <tr>
                                <th scope="row">2</th>
                                <td>Jane Smith</td>
                                <td>6/27/2025, 09:15 AM</td>
                                <td>6/27/2025, 05:10 PM</td>
                                <td>7 hrs 55 mins</td>
                            </tr>
                            <tr>
                                <th scope="row">3</th>
                                <td>Michael Brown</td>
                                <td>6/27/2025, 08:45 AM</td>
                                <td>6/27/2025, 04:30 PM</td>
                                <td>7 hrs 45 mins</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>

    )
}

export default StaffAttendance
