import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
    return (
        <main className="main-content">
            <div className="animate-fade-in-up">
                <h2 className="mb-4 text-primary">🎓 Student Dashboard</h2>
                <p className="text-muted mb-4">Track your attendance, upcoming classes, and provide feedback</p>

                <div className="row g-4">
                    <div className="col-md-4">
                        <Card title="📊 Attendance">
                            <div className="text-center">
                                <div className="mb-3">
                                    <div className="progress mb-2" style={{ height: '8px' }}>
                                        <div className="progress-bar bg-success" role="progressbar" style={{ width: '85%' }}></div>
                                    </div>
                                    <h3 className="text-success fs-2 fw-bold">85%</h3>
                                    <p className="text-muted">attendance rate</p>
                                </div>
                                <Link to="/student/monitoring">
                                    <Button variant="outline-success">View Details</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                    <div className="col-md-4">
                        <Card title="📅 Upcoming Classes">
                            <div className="text-center">
                                <h3 className="text-info fs-2 fw-bold">3</h3>
                                <p className="text-muted mb-3">classes this week</p>
                                <div className="class-schedule">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <span className="text-sm">Mon 10:00</span>
                                        <span className="badge bg-primary">CS101</span>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <span className="text-sm">Wed 14:00</span>
                                        <span className="badge bg-primary">MATH201</span>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="text-sm">Fri 09:00</span>
                                        <span className="badge bg-primary">ENG102</span>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                    <div className="col-md-4">
                        <Card title="⭐ Feedback">
                            <div className="text-center">
                                <h3 className="text-warning fs-2 fw-bold">4.2</h3>
                                <p className="text-muted mb-3">average rating given</p>
                                <Link to="/student/rating">
                                    <Button variant="outline-warning">Rate Lecturers</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                </div>

                <div className="row g-4 mt-4">
                    <div className="col-md-6">
                        <Card title="🚀 Quick Actions">
                            <div className="d-flex gap-3 flex-wrap">
                                <Link to="/student/monitoring">
                                    <Button variant="primary">📈 View Progress</Button>
                                </Link>
                                <Link to="/student/rating">
                                    <Button variant="warning">⭐ Give Feedback</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                    <div className="col-md-6">
                        <Card title="📋 Notifications">
                            <div className="activity-list">
                                <div className="d-flex align-items-center mb-2">
                                    <span className="badge bg-info me-2">i</span>
                                    <span className="text-sm">Assignment due: CS101 Project (Tomorrow)</span>
                                </div>
                                <div className="d-flex align-items-center mb-2">
                                    <span className="badge bg-warning me-2">!</span>
                                    <span className="text-sm">Mid-term exam next week</span>
                                </div>
                                <div className="d-flex align-items-center">
                                    <span className="badge bg-success me-2">✓</span>
                                    <span className="text-sm">Library book returned successfully</span>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default StudentDashboard;
