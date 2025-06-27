import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../pages/style/login.css";
import { useUserLoginMutation } from "../store/services/authApi";

const Login = () => {
  const navigate = useNavigate();
  const [Login, { isLoading }] = useUserLoginMutation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const data = {
      email,
      password,
    };

    const res = await Login(data);
    console.log({ res: res?.data?.success });

    if (res?.data?.success) {
      const role = res?.data?.data?.user?.role;
      console.log({
        token1: res?.data?.data?.accessToken,
        token2: res?.data?.data?.refreshToken,
      });

      localStorage.setItem("accessToken", res?.data?.data?.accessToken);
      localStorage.setItem("refreshToken", res?.data?.data?.refreshToken);
      localStorage.setItem("role", role);

      // Navigate based on role
      if (role === "admin") {
        navigate("/admin");
      } else if (role === "staff") {
        navigate("/staff");
      } else if (role === "doctor") {
        navigate("/doctor");
      } else if (role === "patient") {
        navigate("/patient");
      } else {
        console.error("Unknown role:", role);
      }
    }
  };

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role === "admin") {
      navigate("/admin");
    } else if (role === "staff") {
      navigate("/staff");
    } else if (role === "doctor") {
      navigate("/doctor");
    } else if (role === "patient") {
      navigate("/patient");
    } else {
      console.error("Unknown role:", role);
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
            onClick={() => handleLogin()}
            class="custom-btn login-btn text-decoration-none"
            disabled={isLoading}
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
};

export default Login;
