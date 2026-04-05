import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/common/SearchBar';

const ClassesPage = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const classes = [
        { name: 'Web Development', code: 'WD101', lecturer: 'Dr. Smith', schedule: 'Mon 10-12', venue: 'Rm 301', students: 48 },
        { name: 'Database Systems', code: 'DB201', lecturer: 'Prof. Lee', schedule: 'Tue 14-16', venue: 'Rm 205', students: 41 },
    ];

    const filteredClasses = classes.filter(cls =>
        cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cls.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cls.lecturer.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <main className="main-content">
            <h2 className="mb-4">🏫 All Classes Overview</h2>
            <SearchBar onSearch={setSearchTerm} />
            <div className="row g-4">
                {filteredClasses.map((cls, i) => (
                    <div className="col-md-6" key={i}>
                        <Card title={cls.name}>
                            <p><strong>Code:</strong> {cls.code}</p>
                            <p><strong>Lecturer:</strong> {cls.lecturer}</p>
                            <p><strong>Schedule:</strong> {cls.schedule}</p>
                            <p><strong>Venue:</strong> {cls.venue}</p>
                            <p><strong>Enrolled:</strong> {cls.students} students</p>
                            <div className="d-flex gap-2">
                                <Button variant="outline-primary" size="sm">Edit</Button>
                                <Button variant="outline-info" size="sm">Reports</Button>
                            </div>
                        </Card>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default ClassesPage;