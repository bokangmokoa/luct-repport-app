// Mock service
export const getReports = async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
        { id: 1, className: 'IT101', date: '2025-04-01', lecturerName: 'Dr. Smith', present: 45, total: 50 },
        { id: 2, className: 'IT102', date: '2025-04-02', lecturerName: 'Prof. Lee', present: 38, total: 40 },
    ];
};

export const submitReport = async (reportData) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true, message: 'Report submitted' };
};