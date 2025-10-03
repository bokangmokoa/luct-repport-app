import React from 'react';
import Card from '../../components/ui/Card';
import ReportTable from '../../components/common/ReportTable';

const ReportsPage = () => {
    const mockReports = [
        { id: 1, className: 'WD101', date: '2025-04-01', lecturerName: 'Dr. Smith', present: 45, total: 50, feedback: 'Good engagement' },
        { id: 2, className: 'DB201', date: '2025-04-02', lecturerName: 'Prof. Lee', present: 38, total: 40, feedback: 'Needs more examples' },
    ];

    return (
        <main className="main-content">
            <h2 className="mb-4">📊 Reports from PRL</h2>
            {mockReports.map(report => (
                <Card key={report.id} title={`${report.className} - ${report.date}`}>
                    <div className="row">
                        <div className="col-md-8">
                            <p><strong>Lecturer:</strong> {report.lecturerName}</p>
                            <p><strong>Attendance:</strong> {report.present}/{report.total}</p>
                            <p><strong>PRL Feedback:</strong> <em>{report.feedback}</em></p>
                        </div>
                        <div className="col-md-4 d-flex align-items-end">
                            <button className="btn btn-outline-info w-100">View Details</button>
                        </div>
                    </div>
                </Card>
            ))}
        </main>
    );
};

export default ReportsPage;