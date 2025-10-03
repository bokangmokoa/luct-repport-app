import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ role }) => {
    const location = useLocation();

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
        <div className="sidebar">
            <h5>Navigation</h5>
            <ul className="nav flex-column">
                {userLinks.map((link, index) => {
                    const isActive = location.pathname === link.to;
                    return (
                        <li className="nav-item" key={index}>
                            <Link
                                className={`nav-link ${isActive ? 'active' : ''}`}
                                to={link.to}
                            >
                                {link.icon} {link.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default Sidebar;
