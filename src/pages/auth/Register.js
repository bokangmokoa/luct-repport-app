import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../../components/ui/InputField';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Registered as ${role}`);
        navigate('/login');
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <Card title="Register">
                    <form onSubmit={handleSubmit}>
                        <InputField
                            label="Full Name"
                            name="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                        />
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
                            <label className="form-label">Role</label>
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
                        <Button type="submit" variant="success" className="w-100">
                            Register
                        </Button>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default Register;