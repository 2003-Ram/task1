import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Register.css';

const Register = () => {
    const [info, setInfo] = useState({ name: '', dob: '', email: '', password: '' });
    const navigate = useNavigate();
    const [showSuccess, setShowSuccess] = useState(false);

    const handleChange = (e) => {
        setInfo(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/api/auth/register", info);

            setShowSuccess(true);


            setTimeout(() => {
                navigate("/login");
            }, 1500);
        } catch (err) {
            alert("Registration Failed: " + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div className="auth-container" style={{ height: 'auto' }}>
            <div className="auth-header">
                <h2>Register</h2>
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
                    Registration Successful! Redirecting...
                </div>
            )}

            <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
                <div className="form-group">
                    <span className="icon">👤</span>
                    <input
                        type="text"
                        placeholder="Full Name"
                        name="name"
                        required
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <span className="icon">📅</span>
                    <input
                        type="date"
                        name="dob"
                        required
                        onChange={handleChange}
                        style={{ colorScheme: 'dark' }}
                    />
                </div>

                <div className="form-group">
                    <span className="icon">📧</span>
                    <input
                        type="email"
                        placeholder="Email"
                        name="email"
                        required
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <span className="icon">🔒</span>
                    <input
                        type="password"
                        placeholder="Password"
                        name="password"
                        required
                        onChange={handleChange}
                    />
                </div>


                <button type="submit" className="btn-submit">Register</button>
            </form>
            <div style={{ textAlign: 'center', padding: '10px', fontSize: '12px' }}>
                <Link to="/login" style={{ color: '#00d2d3' }}>Back to Login</Link>
            </div>
        </div>
    );
};

export default Register;
