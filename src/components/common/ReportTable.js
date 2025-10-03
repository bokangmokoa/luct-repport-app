import React from 'react';

const ReportTable = ({ reports }) => {
    if (!reports.length) {
        return <p className="text-muted">No reports available.</p>;
    }

    return (
        <table className="table table-striped">
            <thead>
                <tr>
                    <th>Class</th>
                    <th>Date</th>
                    <th>Lecturer</th>
                    <th>Present/Total</th>
                </tr>
            </thead>
            <tbody>
                {reports.map((report, index) => (
                    <tr key={index}>
                        <td>{report.className}</td>
                        <td>{report.date}</td>
                        <td>{report.lecturerName}</td>
                        <td>{report.present}/{report.total}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

ReportTable.defaultProps = {
    reports: [],
};

export default ReportTable;