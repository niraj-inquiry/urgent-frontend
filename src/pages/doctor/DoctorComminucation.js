import React from 'react'

const DoctorComminucation = () => {
  return (
    <div className="my-5">
      {/* Header Section */}
      <div className="d-flex justify-content-between mb-3">
        <h4 className="mb-3">Communication</h4>
        <div className="text-end mt-2">
          <button
            className="rounded-2"
            style={{
              color: "#ef4444",
              backgroundColor: "#fee2e2",
              padding: 10,
              border: "none",
            }}
          >
            <i className="fa-solid fa-phone-flip me-2" />
            Emergency :911
          </button>
        </div>
      </div>
      <div className="row">
        {/* Left Column */}
        <div className="col-md-8">
          {/* Staff Directory Card */}
          <div className="card p-3 bg-white mb-4">
            <h5 className="fw-bold">Staff Directory</h5>
            <div className="container my-2">
              <div className="row g-2 align-items-center">
                <div className="col-12 col-md-8">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search doctor or department..."
                  />
                </div>
              </div>
            </div>
            {/* Staff Profiles (static) */}
            <div className="py-2 bg-light p-3 d-flex">
              <div>
                <img
                  src="https://via.placeholder.com/50"
                  alt="Profile"
                  className="rounded-circle me-2"
                  style={{ width: 50, height: 50, marginTop: 10 }}
                />
              </div>
              <div>
                <h6 className="fw-bold mb-1">Dr. Emily White</h6>
                <p className="mb-1 text-muted">Cardiology</p>
                <small>Experience: 12 years | emily.white@example.com</small>
              </div>
            </div>
            <div className="py-2 bg-light p-3 d-flex">
              <div>
                <img
                  src="https://via.placeholder.com/50"
                  alt="Profile"
                  className="rounded-circle me-2"
                  style={{ width: 50, height: 50, marginTop: 10 }}
                />
              </div>
              <div>
                <h6 className="fw-bold mb-1">Dr. John Doe</h6>
                <p className="mb-1 text-muted">Orthopedics</p>
                <small>Experience: 8 years | john.doe@example.com</small>
              </div>
            </div>
          </div>
          {/* System Status */}
          <div className="card p-3 mb-4">
            <h5 className="fw-bold">System Status</h5>
            <div className="d-flex flex-wrap gap-3 mt-3">
              <span
                className="badge d-flex gap-2 text-success p-4"
                style={{ background: "#f0fdf4" }}
              >
                Network Status:
                <br />
                All operational
                <i className="fa-solid fa-circle-check" />
              </span>
              <span
                className="badge p-4 d-flex gap-2"
                style={{ background: "#fefce8", color: "#b7873e" }}
              >
                Paging System:
                <br />
                Maintenance scheduled
                <i className="fa-solid fa-circle-exclamation" />
              </span>
              <span
                className="badge d-flex gap-2 text-success p-4"
                style={{ background: "#f0fdf4" }}
              >
                Phone Lines:
                <br />
                Fully operational
                <i className="fa-solid fa-circle-check" />
              </span>
            </div>
          </div>
          {/* Department Access & Announcements */}
          <div className="row">
            {/* Department Access */}
            <div className="col-md-6">
              <div className="card p-3">
                <h5 className="fw-bold">Department Access</h5>
                <ul className="list-unstyled mt-3">
                  <li
                    className="text-success p-2"
                    style={{ background: "#f0fdf4" }}
                  >
                    <i className="fa-solid fa-circle-check me-2" />
                    Emergency Room
                  </li>
                  <li
                    className="text-success p-2 mt-2"
                    style={{ background: "#f0fdf4" }}
                  >
                    <i className="fa-solid fa-circle-check me-2" />
                    Surgery
                  </li>
                  <li
                    style={{
                      background: "#fefce8",
                      color: "#b7873e",
                      padding: 10,
                      marginTop: 10,
                    }}
                  >
                    <i className="fa-solid fa-clock me-2" />
                    ICU
                  </li>
                  <li
                    style={{
                      background: "#fef2f2",
                      color: "#ef4444",
                      padding: 10,
                      marginTop: 10,
                    }}
                  >
                    <i className="fa-solid fa-circle-xmark me-2" />
                    Pharmacy
                  </li>
                </ul>
              </div>
            </div>
            {/* Announcements */}
            <div className="col-md-6">
              <div className="card p-3 mt-3 mt-md-0">
                <h5 className="fw-bold">Latest Announcements</h5>
                <div className="alert alert-warning mt-3">
                  Staff meeting <br />
                  scheduled for tomorrow <br />
                  at 9 AM
                  <p>21 hours ago</p>
                </div>
                <div className="alert alert-primary mt-2">
                  New COVID-19 <br /> protocols in effect
                  <p>1 day ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Right Column */}
        <div className="col-md-4">
          {/* Quick Actions */}
          <div className="card p-3 mb-4">
            <h5 className="fw-bold">Quick Actions</h5>
            <a
              href="https://app.zoom.us/wc"
              className="text-decoration-none"
              target="_blank"
            >
              <button className="btn btn-outline-dark w-100 my-2 d-flex flex-column">
                <i className="fa-solid fa-video" style={{ fontSize: 30 }} />
                Start Meeting
              </button>
            </a>
            <a
              href="/admin/communication_calendar"
              className="text-decoration-none"
            >
              <button
                className="btn w-100 d-flex flex-column"
                style={{ background: "#4a90a4", color: "#fff" }}
              >
                <i
                  className="fa-solid fa-calendar-days"
                  style={{ fontSize: 30 }}
                />
                Schedule
              </button>
            </a>
          </div>
          {/* Emergency Protocols */}
          <div className="card p-3 mb-4">
            <h5 className="fw-bold">Emergency Protocols</h5>
            <div className="alert alert-danger mt-3">
              <i className="fa-solid fa-triangle-exclamation me-2" />
              Code Red <br /> Fire Emergency
            </div>
            <div className="alert alert-primary mt-2">
              <i className="fa-solid fa-heart-pulse me-2" />
              Code Blue <br /> Medical Emergency
            </div>
            <div
              className="alert mt-2"
              style={{ background: "#E1D5F2", color: "#5A2A82" }}
            >
              <i className="fa-solid fa-shield-halved me-2" />
              Code Purple <br /> Security Alert
            </div>
          </div>
          {/* Help Resources */}
          <div className="card p-3">
            <h5 className="fw-bold">Help Resources</h5>
            <ul className="list-unstyled mt-2">
              <li>User Guides</li>
              <li>FAQs</li>
              <li>Contact IT Department</li>
            </ul>
            <h6 className="fw-bold mt-3">Technical Support</h6>
            <p>Support: 1-800-TECH-HELP</p>
            <p>Email: support@vitonory.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorComminucation;