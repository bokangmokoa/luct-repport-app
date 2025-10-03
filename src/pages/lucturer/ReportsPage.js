import React, { useState, useEffect } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import ReportTable from '../../components/common/ReportTable';
import { getReports } from '../../services/reportService';
import { Link } from 'react-router-dom';

const ReportsPage = () => {
    const [reports, setReports] = useState([]);

    useEffect(() => {
        const fetchReports = async () => {
            const data = await getReports(); // Mock service
            setReports(data);
        };
        fetchReports();
    }, []);

    return (
        <main className="main-content">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>📊 Submitted Reports</h2>
                <Link to="/lecturer/report-form">
                    <Button variant="success">+ New Report</Button>
                </Link>
            </div>

            <Card>
                <ReportTable reports={reports} />
            </Card>
        </main>
    );
};

export default ReportsPage;