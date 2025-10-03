import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';

const LecturerDashboard = () => {
    return (
        <main className="main-content">
            <h2 className="mb-4">👨‍🏫 Lecturer Dashboard</h2>
            <div className="row g-4">
                <div className="col-md-4">
                    <Card title="📚 My Classes">
                        <p className="fs-5">You teach <strong>5</strong> classes</p>
                        <Link to="/lecturer/classes">
                            <Button variant="outline-primary" className="mt-3">View All</Button>
                        </Link>
                    </Card>
                </div>
                <div className="col-md-4">
                    <Card title="📊 Reports">
                        <p className="fs-5"><strong>12</strong> reports submitted</p>
                        <Link to="/lecturer/reports">
                            <Button variant="outline-primary" className="mt-3">View Reports</Button>
                        </Link>
                    </Card>
                </div>
                <div className="col-md-4">
                    <Card title="⭐ Ratings">
                        <p className="fs-5">Average rating: <strong>⭐ 4.6</strong></p>
                        <Link to="/lecturer/rating">
                            <Button variant="outline-primary" className="mt-3">See Feedback</Button>
                        </Link>
                    </Card>
                </div>
            </div>

            <div className="mt-5">
                <Card title="🚀 Quick Actions">
                    <div className="d-flex gap-3 flex-wrap">
                        <Link to="/lecturer/report-form">
                            <Button variant="success">📝 Submit New Report</Button>
                        </Link>
                        <Link to="/lecturer/monitoring">
                            <Button variant="info">📈 View Attendance Trends</Button>
                        </Link>
                    </div>
                </Card>
            </div>
        </main>
    );
};

export default LecturerDashboard;