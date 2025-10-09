import React from 'react';
import Card from '../../components/ui/Card';

const MonitoringPage = () => {
    return (
        <main className="main-content">
            <h2 className="mb-4">📈 Stream-Wide Monitoring</h2>
            <div className="row g-4">
                <div className="col-md-6">
                    <Card title="Average Attendance by Course">
                        <div className="text-center py-4">
                            <div className="bg-light p-3 rounded-12">[Bar Chart Placeholder]</div>
                        </div>
                    </Card>
                </div>
                <div className="col-md-6">
                    <Card title="Lecturer Performance">
                        <div className="text-center py-4">
                            <div className="bg-light p-3 rounded-12">[Radar Chart Placeholder]</div>
                        </div>
                    </Card>
                </div>
            </div>
        </main>
    );
};

export default MonitoringPage;
