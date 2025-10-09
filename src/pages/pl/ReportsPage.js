import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import ReportTable from '../../components/common/ReportTable';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/common/SearchBar';
import { exportToExcel } from '../../utils/exportToExcel';

const ReportsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const mockReports = [
        { id: 1, className: 'WD101', date: '2025-04-01', lecturerName: 'Dr. Smith', present: 45, total: 50, feedback: 'Good engagement' },
        { id: 2, className: 'DB201', date: '2025-04-02', lecturerName: 'Prof. Lee', present: 38, total: 40, feedback: 'Needs more examples' },
    ];

    const filteredReports = mockReports.filter(report =>
        report.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.lecturerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.feedback.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleExport = () => {
        exportToExcel(filteredReports, 'PL_Reports.xlsx');
    };

    return (
        <main className="main-content">
            <h2 className="mb-4">📊 Reports from PRL</h2>
            <SearchBar onSearch={setSearchTerm} />
            <Button variant="info" onClick={handleExport} className="mb-3">Export to Excel</Button>
            <ReportTable reports={filteredReports} />
        </main>
    );
};

export default ReportsPage;
