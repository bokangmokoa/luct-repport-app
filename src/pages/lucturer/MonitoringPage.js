import React from 'react';
import Card from '../../components/ui/Card';

const MonitoringPage = () => {
    return (
        <main className="main-content">
            <h2 className="mb-4">📈 Attendance Monitoring</h2>
            <div className="row g-4">
                <div className="col-md-6">
                    <Card title="Weekly Attendance Trend">
                        <div className="text-center py-4">
                            <p className="text-muted">Chart will display here</p>
                            <div className="bg-light p-3 rounded-12">[Bar/Line Chart Placeholder]</div>
                        </div>
                    </Card>
                </div>
                <div className="col-md-6">
                    <Card title="Class Comparison">
                        <div className="text-center py-4">
                            <p className="text-muted">Attendance % across classes</p>
                            <div className="bg-light p-3 rounded-12">[Pie Chart Placeholder]</div>
                        </div>
                    </Card>
                </div>
            </div>
        </main>
    );
};

export default MonitoringPage;