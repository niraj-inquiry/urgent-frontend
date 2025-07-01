import React from "react";
import "../style/profile.css"

const AdminProfile = () => {
  return (
    <>
      <div style={{ marginTop: "70px" }}>
        <div className="row g-4">
          {/* Profile Card Section */}
          <div className="col-md-5">
            <div className="profile-card-box shadow-sm p-4">
              <div className="profile-avatar text-center mb-4">
                <img
                  src="https://i.ibb.co/QjKQwhzy/images.jpg"
                  className="rounded-circle shadow-sm"
                  alt="Profile"
                />
                <h5 className="mt-3 mb-0">John Deo</h5>
                <small className="text-muted">john.doe@example.com</small>
              </div>
              <hr />
              <div className="profile-info mb-2 d-flex justify-content-between">
                <span className="text-muted">Phone</span>
                <span className="fw-semibold">333-333-3333</span>
              </div>
              <div className="profile-info mb-2 d-flex justify-content-between">
                <span className="text-muted">Address</span>
                <span className="fw-semibold text-end">
                  17829 Murdock Cir,
                  <br />
                  Port Charlotte, FL
                </span>
              </div>
              <div className="profile-info mb-2 d-flex justify-content-between">
                <span className="text-muted">Zip Code</span>
                <span className="fw-semibold">33948</span>
              </div>
            </div>
          </div>

          {/* Edit Profile Form Section */}
          <div className="col-md-7">
            <div className="edit-profile-box shadow-sm p-4">
              <form>
                <h5 className="mb-4">Edit Profile</h5>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="John Deo"
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value="john.doe@example.com"
                      readOnly
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="333-333-3333"
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Port Charlotte"
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">State</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="FL"
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Zip Code</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="33948"
                      required
                    />
                  </div>
                  <div className="col-12 mb-3">
                    <label className="form-label">Full Address</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="17829 Murdock Cir, Port Charlotte, FL 33948"
                      required
                    />
                  </div>
                </div>
                <div className="text-end">
                  <button
                    type="submit"
                    className="btn custom-save-btn px-4 shadow"
                  >
                    <i className="fa-solid fa-floppy-disk me-2"></i>Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminProfile;
