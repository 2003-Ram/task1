import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
    const { user, dispatch } = useContext(AuthContext);
    const navigate = useNavigate();
    const [users, setUsers] = React.useState([]);

    React.useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/auth/users");
            const data = await res.json();
            setUsers(data);
        } catch (err) {
            console.error("Failed to fetch users", err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;
        try {
            await fetch(`http://localhost:5000/api/auth/users/${id}`, { method: 'DELETE' });
            setUsers(users.filter(u => u._id !== id));
        } catch (err) {
            console.error("Failed to delete user", err);
            alert("Failed to delete user");
        }
    };

    const handleLogout = () => {
        dispatch({ type: "LOGOUT" });
        navigate("/login");
    };


    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString();
    };

    return (
        <div className="dashboard-wrapper">
            <div className="dashboard-header">
                <h2>Dashboard</h2>
                <div className="user-welcome">
                    <span>Welcome, {user?.user?.name || user?.name || "User"} ({user?.user?.role || user?.role || "User"})</span>
                    <button onClick={handleLogout} className="logout-btn">Logout</button>
                </div>
            </div>

            <div className="dashboard-container">
                <table className="custom-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Date Created</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u, index) => (
                            <tr key={u._id || index}>
                                <td>{index + 1}</td>
                                <td>
                                    <div className="user-info">
                                        <img src={`https://ui-avatars.com/api/?name=${u.name}&background=random`} alt={u.name} className="user-avatar" />
                                        <span className="user-name">{u.name}</span>
                                    </div>
                                </td>
                                <td>{formatDate(u.createdAt || u.dob)}</td>
                                <td>{u.role}</td>
                                <td>
                                    <div className="status-badge">
                                        <span className="status-dot active-dot"></span>
                                        <span className="status-active">Active</span>
                                    </div>
                                </td>
                                <td>

                                    <button
                                        className="action-btn btn-delete"
                                        onClick={() => handleDelete(u._id)}
                                    >
                                        ❌
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
