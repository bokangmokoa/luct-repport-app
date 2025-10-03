import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../../components/ui/InputField';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        // Mock login - determine role based on email or selection
        let userRole = role;
        let redirectPath = '/student/dashboard';

        // Enhanced role detection based on email content
        const emailLower = email.toLowerCase();

        if (emailLower.includes('lecturer') || emailLower.includes('prof') || emailLower.includes('dr') || emailLower.includes('teacher')) {
            userRole = 'lecturer';
            redirectPath = '/lecturer/dashboard';
        } else if (emailLower.includes('prl') || emailLower.includes('principal')) {
            userRole = 'prl';
            redirectPath = '/prl/dashboard';
        } else if (emailLower.includes('pl') || emailLower.includes('leader') || emailLower.includes('program')) {
            userRole = 'pl';
            redirectPath = '/pl/dashboard';
        } else if (userRole === 'lecturer') {
            redirectPath = '/lecturer/dashboard';
        } else if (userRole === 'prl') {
            redirectPath = '/prl/dashboard';
        } else if (userRole === 'pl') {
            redirectPath = '/pl/dashboard';
        }

        // Create user object
        const userData = {
            email,
            role: userRole,
            name: email.split('@')[0],
            loginTime: new Date().toISOString()
        };

        console.log('Login Debug:', {
            originalEmail: email,
            detectedRole: userRole,
            redirectPath: redirectPath,
            userData: userData
        });

        // Store user in localStorage
        localStorage.setItem('user', JSON.stringify(userData));

        // Navigate to appropriate dashboard
        navigate(redirectPath);
    };

    return (
        <div className="container mt-5" style={{ maxWidth: '400px' }}>
            <Card title="🔐 LUCT Reporting System Login">
                <form onSubmit={handleSubmit}>
                    <InputField
                        label="Email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                    />
                    <InputField
                        label="Password"
                        name="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                    />

                    <div className="mb-3">
                        <label className="form-label">Role (or it will be auto-detected):</label>
                        <select
                            className="form-select"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="student">Student</option>
                            <option value="lecturer">Lecturer</option>
                            <option value="prl">Principal Lecturer</option>
                            <option value="pl">Program Leader</option>
                        </select>
                    </div>

                    <Button type="submit" variant="primary" className="w-100">
                        Login
                    </Button>
                </form>

                <div className="mt-3 p-3 bg-light rounded">
                    <small className="text-muted">
                        <strong>Demo Accounts:</strong><br />
                        • Student: any email<br />
                        • Lecturer: email with "lecturer", "prof", or "dr"<br />
                        • PRL: email with "prl" or "principal"<br />
                        • PL: email with "pl" or "leader"
                    </small>
                </div>

                <div className="mt-3">
                    <small className="text-muted">
                        <strong>Quick Test:</strong>
                    </small>
                    <div className="d-flex gap-2 mt-2">
                        <Button
                            type="button"
                            variant="outline-primary"
                            onClick={() => {
                                setEmail('student@university.com');
                                setRole('student');
                            }}
                        >
                            Student
                        </Button>
                        <Button
                            type="button"
                            variant="outline-success"
                            onClick={() => {
                                setEmail('lecturer@university.com');
                                setRole('lecturer');
                            }}
                        >
                            Lecturer
                        </Button>
                        <Button
                            type="button"
                            variant="outline-warning"
                            onClick={() => {
                                setEmail('prl@university.com');
                                setRole('prl');
                            }}
                        >
                            PRL
                        </Button>
                        <Button
                            type="button"
                            variant="outline-info"
                            onClick={() => {
                                setEmail('pl@university.com');
                                setRole('pl');
                            }}
                        >
                            PL
                        </Button>
                    </div>
                </div>

                <div className="mt-3">
                    <Button
                        type="button"
                        variant="outline-danger"
                        onClick={() => {
                            localStorage.clear();
                            window.location.reload();
                        }}
                    >
                        Clear Storage & Refresh
                    </Button>
                </div>

                <div className="mt-3 p-2 bg-dark text-light rounded">
                    <small>
                        <strong>Debug Info:</strong><br />
                        Current localStorage user: {JSON.stringify(JSON.parse(localStorage.getItem('user') || '{}'), null, 2)}
                    </small>
                </div>
            </Card>
        </div>
    );
};

export default Login;
