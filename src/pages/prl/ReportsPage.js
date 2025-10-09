import React, { useState, useEffect } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import InputField from '../../components/ui/InputField';
import ReportTable from '../../components/common/ReportTable';
import SearchBar from '../../components/common/SearchBar';
import { getReports } from '../../services/reportService';
import { exportToExcel } from '../../utils/exportToExcel';

const ReportsPage = () => {
    const [reports, setReports] = useState([]);
    const [feedback, setFeedback] = useState({});
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchReports = async () => {
            const data = await getReports();
            setReports(data);
            // Initialize feedback state
            const initialFeedback = {};
            data.forEach(r => initialFeedback[r.id] = '');
            setFeedback(initialFeedback);
        };
        fetchReports();
    }, []);

    const filteredReports = reports.filter(report =>
        report.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.lecturerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        feedback[report.id]?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleExport = () => {
        const dataToExport = filteredReports.map(report => ({
            ...report,
            feedback: feedback[report.id] || ''
        }));
        exportToExcel(dataToExport, 'PRL_Reports.xlsx');
    };

    const handleFeedbackChange = (id, value) => {
        setFeedback(prev => ({ ...prev, [id]: value }));
    };

    const handleAddFeedback = (id) => {
        alert(`Feedback for Report #${id} saved: "${feedback[id]}"`);
        console.log(`Report ID: ${id}, Feedback: ${feedback[id]}`);
    };

    return (
        <main className="main-content">
            <h2 className="mb-4">📊 Reports with Feedback</h2>
            <SearchBar onSearch={setSearchTerm} />
            <Button variant="info" onClick={handleExport} className="mb-3">Export to Excel</Button>
            {filteredReports.map(report => (
                <Card key={report.id} title={`Report: ${report.className} - ${report.date}`}>
                    <div className="row">
                        <div className="col-md-8">
                            <p><strong>Lecturer:</strong> {report.lecturerName}</p>
                            <p><strong>Attendance:</strong> {report.present}/{report.total}</p>
                        </div>
                        <div className="col-md-4">
                            <InputField
                                label="Add Feedback"
                                name={`feedback-${report.id}`}
                                value={feedback[report.id]}
                                onChange={(e) => handleFeedbackChange(report.id, e.target.value)}
                                placeholder="Enter feedback..."
                            />
                            <Button
                                variant="info"
                                size="sm"
                                onClick={() => handleAddFeedback(report.id)}
                                className="w-100"
                            >
                                Save Feedback
                            </Button>
                        </div>
                    </div>
                </Card>
            ))}
        </main>
    );
};

export default ReportsPage;