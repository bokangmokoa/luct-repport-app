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
            { to: "/student/dashboard", label: "📊 Dashboard", icon: "📊" },
            { to: "/student/monitoring", label: "📈 Monitoring", icon: "📈" },
            { to: "/student/rating", label: "⭐ Rating", icon: "⭐" },
        ],
        lecturer: [
            { to: "/lecturer/dashboard", label: "📊 Dashboard", icon: "📊" },
            { to: "/lecturer/classes", label: "📚 Classes", icon: "📚" },
            { to: "/lecturer/reports", label: "📋 Reports", icon: "📋" },
            { to: "/lecturer/report-form", label: "📝 New Report", icon: "📝" },
            { to: "/lecturer/monitoring", label: "📈 Monitoring", icon: "📈" },
            { to: "/lecturer/rating", label: "⭐ Rating", icon: "⭐" },
        ],
        prl: [
            { to: "/prl/dashboard", label: "📊 Dashboard", icon: "📊" },
            { to: "/prl/courses", label: "📚 Courses", icon: "📚" },
            { to: "/prl/reports", label: "📋 Reports", icon: "📋" },
            { to: "/prl/monitoring", label: "📈 Monitoring", icon: "📈" },
            { to: "/prl/rating", label: "⭐ Rating", icon: "⭐" },
        ],
        pl: [
            { to: "/pl/dashboard", label: "📊 Dashboard", icon: "📊" },
            { to: "/pl/courses", label: "📚 Courses", icon: "📚" },
            { to: "/pl/reports", label: "📋 Reports", icon: "📋" },
            { to: "/pl/monitoring", label: "📈 Monitoring", icon: "📈" },
            { to: "/pl/classes", label: "👥 Classes", icon: "👥" },
            { to: "/pl/lectures", label: "🎓 Lectures", icon: "🎓" },
            { to: "/pl/rating", label: "⭐ Rating", icon: "⭐" },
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
                                        {link.icon} {link.label}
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
