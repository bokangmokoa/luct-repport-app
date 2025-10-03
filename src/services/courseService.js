export const getCourses = async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
        { id: 1, name: 'Web Development', code: 'WD101' },
        { id: 2, name: 'Database Systems', code: 'DB201' },
    ];
};