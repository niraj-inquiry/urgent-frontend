import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useGetAttendanceByUserIdQuery } from "../../../store/services/attendenceApi";
import { Box, CircularProgress } from "@mui/material";

const StaffAttendance = () => {
  const [param] = useSearchParams();
  const staffId = param.get("staffId");

  const { data: getAttendance, isLoading } = useGetAttendanceByUserIdQuery(
    staffId,
    {
      skip: !staffId,
    }
  );
  console.log({ data: getAttendance?.data?.data });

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
              {isLoading ? (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    width: "100%",
                  }}
                >
                  <CircularProgress />
                </Box>
              ) : getAttendance?.data?.data?.length > 0 ? (
                getAttendance?.data?.data?.map((item, index) => (
                  <tr key={index}>
                    <th scope="row">1</th>
                    <td>John Doe</td>
                    <td>6/27/2025, 09:00 AM</td>
                    <td>6/27/2025, 05:00 PM</td>
                    <td>8 hrs</td>
                  </tr>
                ))
              ) : (
                <span>No Attendence Data Found</span>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default StaffAttendance;
