import React, { useState } from 'react';
import { useResetPasswordMutation } from '../../store/services/authApi'; 

const AdminSetting = () => {
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const togglePassword = (type) => {
    if (type === 'old') {
      setShowOldPassword(!showOldPassword);
    } else if (type === 'new') {
      setShowNewPassword(!showNewPassword);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    const correntPassword = document.getElementById('oldPassword').value;
    const newPassword = document.getElementById('newPassword').value;

    try {
      // Call the reset password mutation
      const result = await resetPassword({
        correntPassword,
        newPassword
      }).unwrap();
      
      // Show success message
      alert('Password changed successfully!');
      
      // Clear the form
      document.getElementById('oldPassword').value = '';
      document.getElementById('newPassword').value = '';
    } catch (error) {
      // Show error message
      alert(error.data?.message || 'Failed to change password');
    }
  };

  return (
    <div className="container" style={{marginTop: "150px"}}>
      <div className="pet-form-container">
        <form onSubmit={handleChangePassword}>
          <div className="row">
            <h5 className="mb-3">Change Password</h5>

            {/* Old Password */}
            <div className="col-12 mb-3 position-relative">
              <label className="form-label">Old Password</label>
              <div className="input-group">
                <input
                  type={showOldPassword ? 'text' : 'password'}
                  className="form-control"
                  id="oldPassword"
                  required
                />
                <span
                  className="input-group-text"
                  onClick={() => togglePassword('old')}
                  style={{ cursor: 'pointer' }}
                >
                  <i className={`fa ${showOldPassword ? 'fa-eye-slash' : 'fa-eye'}`} />
                </span>
              </div>
            </div>

            {/* New Password */}
            <div className="col-12 mb-3 position-relative">
              <label className="form-label">New Password</label>
              <div className="input-group">
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  className="form-control"
                  id="newPassword"
                  required
                />
                <span
                  className="input-group-text"
                  onClick={() => togglePassword('new')}
                  style={{ cursor: 'pointer' }}
                >
                  <i className={`fa ${showNewPassword ? 'fa-eye-slash' : 'fa-eye'}`} />
                </span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="btn text-white"
            style={{ backgroundColor: '#4a90a4' }}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
                Changing...
              </>
            ) : (
              <>
                <i className="fa-solid fa-lock me-1" /> Change Password
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminSetting;