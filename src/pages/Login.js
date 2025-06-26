import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import "../pages/style/login.css"

const Login = () => {
	const navigate = useNavigate()
	useEffect(() => {
		localStorage.setItem('role', 'admin')
		localStorage.setItem('token', 'jhtg7tvu6568f764765etcbvfytr')
	}, [])
	useEffect(() => {
		const token = localStorage.getItem('token')
		const role = localStorage.getItem('role')
		if (token && role === 'doctor') {
			navigate('/doctor')
		}
	}, [])
	return (
		<div>
			<div class="login-container shadow-sm">
				<div class="tab-section">
					<a class="text-decoration-none">
						<div class="tab-item active">
							Login
						</div>
					</a>
				</div>

				<form >
					<div class="form-field">
						<label for="email">Email</label>
						<div class="input-icon">
							<i class="fas fa-envelope"></i>
							<input type="email" id="email" class="custom-input" formControlName="email" placeholder="Enter your email" required />
						</div>
					</div>

					<div class="form-field">
						<label for="password">Password</label>
						<div class="input-icon position-relative">

							<input

								formControlName="password"
								class="custom-input ps-5"
								placeholder="Enter your password"
								required
							/>


							<i
								class="fas"

							></i>
						</div>
					</div>


					<div class="remember-forgot">
						<div class="custom-checkbox">
							<input type="checkbox" id="remember" />
							<label for="remember"> Remember me</label>
						</div>
						<a class="forgot-link">
							Forgot password?
						</a>
					</div>

					<button type="submit" class="custom-btn login-btn text-decoration-none">
						Login
					</button>

					<div class="error-message">
						Error message will appear here
					</div>

					<div class="divider"></div>


				</form>
			</div>
		</div>
	)
}

export default Login