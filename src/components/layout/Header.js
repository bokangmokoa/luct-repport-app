import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Header = ({ role }) => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        window.location.href = '/login';
    };

    const links = {
        student: [
            { to: "/student/dashboard", label: "Dashboard" },
            { to: "/student/monitoring", label: "Monitoring" },
            { to: "/student/rating", label: "Rating" },
        ],
        lecturer: [
            { to: "/lecturer/dashboard", label: "Dashboard" },
            { to: "/lecturer/classes", label: "Classes" },
            { to: "/lecturer/reports", label: "Reports" },
            { to: "/lecturer/report-form", label: "New Report" },
            { to: "/lecturer/monitoring", label: "Monitoring" },
            { to: "/lecturer/rating", label: "Rating" },
        ],
        prl: [
            { to: "/prl/dashboard", label: "Dashboard" },
            { to: "/prl/courses", label: "Courses" },
            { to: "/prl/reports", label: "Reports" },
            { to: "/prl/monitoring", label: "Monitoring" },
            { to: "/prl/rating", label: "Rating" },
        ],
        pl: [
            { to: "/pl/dashboard", label: "Dashboard" },
            { to: "/pl/courses", label: "Courses" },
            { to: "/pl/reports", label: "Reports" },
            { to: "/pl/monitoring", label: "Monitoring" },
            { to: "/pl/classes", label: "Classes" },
            { to: "/pl/lectures", label: "Lectures" },
            { to: "/pl/rating", label: "Rating" },
        ],
    };

    const userLinks = links[role] || [];

    return (
        <header className="bg-dark text-white p-3 mb-4">
            <div className="container">
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <div>
                        <h1 className="h4 mb-0">LUCT Reporting System</h1>
                        {user && (
                            <small className="text-light-50">
                                Welcome, {user.name} ({user.role})
                            </small>
                        )}
                    </div>
                    <nav>
                        <button
                            className="btn btn-outline-light btn-sm"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </nav>
                </div>
                {user && (
                    <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-0">
                        <div className="navbar-nav">
                            {userLinks.map((link, index) => {
                                const isActive = location.pathname === link.to;
                                return (
                                    <Link
                                        key={index}
                                        className={`nav-link ${isActive ? 'active' : ''}`}
                                        to={link.to}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </nav>
                )}
            </div>
        </header>
    );
};

export default Header;
