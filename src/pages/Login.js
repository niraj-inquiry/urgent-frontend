import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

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
		<div>Login</div>
	)
}

export default Login