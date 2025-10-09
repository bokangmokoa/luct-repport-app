import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/common/SearchBar';

const LecturesPage = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const lectures = [
        { name: 'Dr. Smith', courses: 3, rating: 4.6, status: 'Active' },
        { name: 'Prof. Lee', courses: 2, rating: 4.2, status: 'Active' },
        { name: 'Ms. Taylor', courses: 4, rating: 4.8, status: 'On Leave' },
    ];

    const filteredLectures = lectures.filter(lec =>
        lec.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lec.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <main className="main-content">
            <h2 className="mb-4">👨‍🏫 Lecturer Management</h2>
            <SearchBar onSearch={setSearchTerm} />
            <div className="row g-4">
                {filteredLectures.map((lec, i) => (
                    <div className="col-md-4" key={i}>
                        <Card title={lec.name}>
                            <p><strong>Courses:</strong> {lec.courses}</p>
                            <p><strong>Avg Rating:</strong> ⭐ {lec.rating}</p>
                            <p>
                                <strong>Status:</strong>
                                <span className={`badge ms-2 ${lec.status === 'Active' ? 'bg-success' : 'bg-warning'
                                    }`}>
                                    {lec.status}
                                </span>
                            </p>
                            <div className="d-flex gap-2">
                                <Button variant="outline-primary" size="sm">Assign Course</Button>
                                <Button variant="outline-danger" size="sm">Suspend</Button>
                            </div>
                        </Card>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default LecturesPage;