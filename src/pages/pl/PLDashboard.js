import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';

const PLDashboard = () => {
    return (
        <main className="main-content">
            <div className="animate-fade-in-up">
                <h2 className="mb-4 text-primary">👔 Program Leader Dashboard</h2>
                <p className="text-muted mb-4">Manage your modules, staff allocation, and review reports</p>

                <div className="row g-4">
                    <div className="col-md-4">
                        <Card title="📚 Modules">
                            <div className="text-center">
                                <h3 className="text-primary fs-2 fw-bold">12</h3>
                                <p className="text-muted mb-3">modules under management</p>
                                <Link to="/pl/courses">
                                    <Button variant="outline-primary">Manage Modules</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                    <div className="col-md-4">
                        <Card title="👥 Staff Allocation">
                            <div className="text-center">
                                <h3 className="text-success fs-2 fw-bold">8</h3>
                                <p className="text-muted mb-3">lecturers assigned</p>
                                <Link to="/pl/classes">
                                    <Button variant="outline-success">Assign Staff</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                    <div className="col-md-4">
                        <Card title="📊 Reports">
                            <div className="text-center">
                                <h3 className="text-info fs-2 fw-bold">15</h3>
                                <p className="text-muted mb-3">PRL summaries to review</p>
                                <Link to="/pl/reports">
                                    <Button variant="outline-info">Review Reports</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                </div>

                <div className="row g-4 mt-4">
                    <div className="col-md-6">
                        <Card title="🚀 Quick Actions">
                            <div className="d-flex gap-3 flex-wrap">
                                <Link to="/pl/monitoring">
                                    <Button variant="primary">📈 View Analytics</Button>
                                </Link>
                                <Link to="/pl/rating">
                                    <Button variant="warning">⭐ Performance Reviews</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                    <div className="col-md-6">
                        <Card title="📋 Recent Activity">
                            <div className="activity-list">
                                <div className="d-flex align-items-center mb-2">
                                    <span className="badge bg-success me-2">✓</span>
                                    <span className="text-sm">Module CS101 assigned to Dr. Smith</span>
                                </div>
                                <div className="d-flex align-items-center mb-2">
                                    <span className="badge bg-info me-2">i</span>
                                    <span className="text-sm">3 pending report reviews</span>
                                </div>
                                <div className="d-flex align-items-center">
                                    <span className="badge bg-warning me-2">!</span>
                                    <span className="text-sm">Staff meeting scheduled for tomorrow</span>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default PLDashboard;
