import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';

const PRlDashboard = () => {
    return (
        <main className="main-content">
            <div className="animate-fade-in-up">
                <h2 className="mb-4 text-primary">👔 Principal Lecturer Dashboard</h2>
                <p className="text-muted mb-4">Oversee courses, provide feedback, and manage team performance</p>

                <div className="row g-4">
                    <div className="col-md-4">
                        <Card title="📚 Courses">
                            <div className="text-center">
                                <h3 className="text-primary fs-2 fw-bold">8</h3>
                                <p className="text-muted mb-3">courses under supervision</p>
                                <Link to="/prl/courses">
                                    <Button variant="outline-primary">Manage Courses</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                    <div className="col-md-4">
                        <Card title="📝 Pending Feedback">
                            <div className="text-center">
                                <h3 className="text-warning fs-2 fw-bold">3</h3>
                                <p className="text-muted mb-3">reports need feedback</p>
                                <Link to="/prl/reports">
                                    <Button variant="outline-warning">Review Reports</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                    <div className="col-md-4">
                        <Card title="👥 Team Ratings">
                            <div className="text-center">
                                <h3 className="text-success fs-2 fw-bold">4.7</h3>
                                <p className="text-muted mb-3">average team rating</p>
                                <Link to="/prl/rating">
                                    <Button variant="outline-success">View Performance</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                </div>

                <div className="row g-4 mt-4">
                    <div className="col-md-6">
                        <Card title="🚀 Quick Actions">
                            <div className="d-flex gap-3 flex-wrap">
                                <Link to="/prl/monitoring">
                                    <Button variant="primary">📊 View Analytics</Button>
                                </Link>
                                <Link to="/prl/reports">
                                    <Button variant="info">📋 Submit Report</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                    <div className="col-md-6">
                        <Card title="📋 Recent Activity">
                            <div className="activity-list">
                                <div className="d-flex align-items-center mb-2">
                                    <span className="badge bg-success me-2">✓</span>
                                    <span className="text-sm">Feedback provided for CS301 report</span>
                                </div>
                                <div className="d-flex align-items-center mb-2">
                                    <span className="badge bg-info me-2">i</span>
                                    <span className="text-sm">New course MATH401 added to catalog</span>
                                </div>
                                <div className="d-flex align-items-center">
                                    <span className="badge bg-warning me-2">!</span>
                                    <span className="text-sm">Performance review due for Dr. Johnson</span>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>

                <div className="row g-4 mt-4">
                    <div className="col-md-12">
                        <Card title="📈 Team Performance Overview">
                            <div className="row text-center">
                                <div className="col-md-3">
                                    <h4 className="text-primary">Dr. Smith</h4>
                                    <div className="mb-2">
                                        <span className="fs-4 text-warning">⭐ 4.8</span>
                                    </div>
                                    <div className="progress mb-1" style={{ height: '6px' }}>
                                        <div className="progress-bar bg-warning" style={{ width: '96%' }}></div>
                                    </div>
                                    <small className="text-muted">Excellent</small>
                                </div>
                                <div className="col-md-3">
                                    <h4 className="text-primary">Dr. Johnson</h4>
                                    <div className="mb-2">
                                        <span className="fs-4 text-success">⭐ 4.5</span>
                                    </div>
                                    <div className="progress mb-1" style={{ height: '6px' }}>
                                        <div className="progress-bar bg-success" style={{ width: '90%' }}></div>
                                    </div>
                                    <small className="text-muted">Very Good</small>
                                </div>
                                <div className="col-md-3">
                                    <h4 className="text-primary">Prof. Davis</h4>
                                    <div className="mb-2">
                                        <span className="fs-4 text-info">⭐ 4.3</span>
                                    </div>
                                    <div className="progress mb-1" style={{ height: '6px' }}>
                                        <div className="progress-bar bg-info" style={{ width: '86%' }}></div>
                                    </div>
                                    <small className="text-muted">Good</small>
                                </div>
                                <div className="col-md-3">
                                    <h4 className="text-primary">Dr. Wilson</h4>
                                    <div className="mb-2">
                                        <span className="fs-4 text-primary">⭐ 4.6</span>
                                    </div>
                                    <div className="progress mb-1" style={{ height: '6px' }}>
                                        <div className="progress-bar bg-primary" style={{ width: '92%' }}></div>
                                    </div>
                                    <small className="text-muted">Very Good</small>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default PRlDashboard;
