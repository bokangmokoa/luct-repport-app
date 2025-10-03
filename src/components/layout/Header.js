import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        window.location.href = '/login';
    };

    return (
        <header className="bg-dark text-white p-3 mb-4">
            <div className="container d-flex justify-content-between align-items-center">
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
        </header>
    );
};

export default Header;
