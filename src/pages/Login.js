import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import "../pages/style/login.css"

const Login = () => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("role", "staff");
    localStorage.setItem("token", "jhtg7tvu6568f764765etcbvfytr");
  }, []);
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token && role === "doctor") {
      navigate("/doctor");
    }
  }, []);
  return (
    <>
      <div class="login-container shadow-sm">
        <div class="tab-section">
          <a href="/" class="text-decoration-none">
            <div class="tab-item active">Login</div>
          </a>
        </div>

        <form>
          <div class="form-field">
            <label for="email">Email</label>
            <div class="input-icon">
              <i class="fas fa-envelope"></i>
              <input
                type="email"
                id="email"
                class="custom-input"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div class="form-field">
            <label for="password">Password</label>
            <div class="input-icon">
              <i class="fas fa-lock"></i>
              <input
                type="password"
                id="password"
                class="custom-input"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          <div class="remember-forgot">
            <div class="custom-checkbox">
              <input type="checkbox" id="remember" />
              <label for="remember"> Remember me</label>
            </div>
            <a href="#" class="forgot-link">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            class="custom-btn login-btn text-decoration-none"
          >
            Login
          </button>

          <div class="divider"></div>

          <div class="social-logins">
            <button type="button" class="social-btn">
              <i class="fab fa-google"></i> Google
            </button>
            <button type="button" class="social-btn">
              <i class="fab fa-facebook-f"></i> Facebook
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Login