import React from 'react';
import Card from '../../components/ui/Card';

const MonitoringPage = () => {
    const attendanceData = [
        { course: 'Web Development', present: 12, total: 14, rate: '86%' },
        { course: 'Database Systems', present: 10, total: 14, rate: '71%' },
        { course: 'Networking', present: 14, total: 14, rate: '100%' },
    ];

    return (
        <main className="main-content">
            <h2 className="mb-4">📊 My Attendance</h2>
            <div className="row g-4">
                {attendanceData.map((item, i) => (
                    <div className="col-md-4" key={i}>
                        <Card title={item.course}>
                            <p><strong>Present:</strong> {item.present}/{item.total}</p>
                            <div className="progress mt-3" style={{ height: '20px' }}>
                                <div
                                    className="progress-bar bg-primary"
                                    role="progressbar"
                                    style={{ width: item.rate }}
                                >
                                    {item.rate}
                                </div>
                            </div>
                        </Card>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default MonitoringPage;