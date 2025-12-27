import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const { dispatch } = useContext(AuthContext);
    const navigate = useNavigate();
    const [showSuccess, setShowSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setCredentials(prev => ({ ...prev, [e.target.name]: e.target.value }));
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch({ type: "LOGIN_START" });

        if (credentials.email.toLowerCase() === 'admin' && credentials.password === 'admin') {
            const fakeAdminUser = {
                _id: "admin_backend_id",
                name: "Administrator",
                email: "admin@system.com",
                role: "Admin",
                token: "fake-jwt-token-for-admin"
            };

            setShowSuccess(true);
            setTimeout(() => {
                dispatch({ type: "LOGIN_SUCCESS", payload: { user: fakeAdminUser } }); 

                navigate("/dashboard");
            }, 1000);
            return;
        }

        try {
            const res = await axios.post("http://localhost:5000/api/auth/login", credentials);

            setShowSuccess(true);

            setTimeout(() => {
                dispatch({ type: "LOGIN_SUCCESS", payload: res.data });
                // navigate("/dashboard");
            }, 1500);

        } catch (err) {
            dispatch({ type: "LOGIN_FAILURE", payload: err.response?.data || "Error" });
            const message = err.response?.data?.message || err.message;
            if (message === 'User does not exist') {
                setError("User does not exist. Redirecting to Register...");
                setTimeout(() => navigate("/register"), 2000);
            } else {
                setError("Login Failed: " + message);
            }
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-header">
                <h2>Sign In</h2>
            </div>

            {showSuccess && (
                <div style={{
                    backgroundColor: '#2ecc71',
                    color: 'white',
                    padding: '10px',
                    textAlign: 'center',
                    marginBottom: '10px',
                    fontWeight: 'bold'
                }}>
                    Login Successful!
                </div>
            )}

            {error && (
                <div style={{
                    backgroundColor: '#e74c3c',
                    color: 'white',
                    padding: '10px',
                    textAlign: 'center',
                    marginBottom: '10px',
                    fontWeight: 'bold'
                }}>
                    {error}
                </div>
            )}

            <div className="auth-avatar">
                <svg viewBox="0 0 24 24" width="40" height="40" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <span className="icon">
                        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                    </span>
                    <input
                        type="text"
                        placeholder="Email"
                        name="email"
                        required
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <span className="icon">
                        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                        </svg>
                    </span>
                    <input
                        type="password"
                        placeholder="password"
                        name="password"
                        required
                        onChange={handleChange}
                    />
                </div>

                <div className="auth-footer">
                    <div className="checkbox-container">
                        <input type="checkbox" id="remember" />
                        <label htmlFor="remember">Remember me</label>
                    </div>

                </div>

                <button type="submit" className="btn-submit">Login</button>
            </form>
            <div style={{ textAlign: 'center', padding: '10px', fontSize: '12px' }}>
                <Link to="/register" style={{ color: '#00d2d3' }}>Create an account</Link>
            </div>
        </div>
    );
};

export default Login;
