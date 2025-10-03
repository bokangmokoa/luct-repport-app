// Mock function — implement real logic with SheetJS later
export const exportToExcel = (data, fileName = 'report.xlsx') => {
    alert(`Exporting ${data.length} rows to ${fileName}`);
    console.log('Data to export:', data);
};