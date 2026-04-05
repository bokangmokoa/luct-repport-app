import * as XLSX from 'xlsx';

export const exportToExcel = (data, fileName = 'report.xlsx') => {
    if (!data || data.length === 0) {
        alert('No data to export.');
        return;
    }

    // Create a new workbook
    const wb = XLSX.utils.book_new();

    // Convert data to worksheet
    const ws = XLSX.utils.json_to_sheet(data);

    // Append worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Reports');

    // Write the file
    XLSX.writeFile(wb, fileName);
};
