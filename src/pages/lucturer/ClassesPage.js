import React, { useState, useEffect } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';

const ClassesPage = () => {
    const [classes, setClasses] = useState([]);

    useEffect(() => {
        // Mock data — replace with API later
        setClasses([
            {
                id: 1,
                name: 'Web Development',
                code: 'WD101',
                lecturer: 'Dr. Smith',
                schedule: 'Mon/Wed 10:00-12:00',
                venue: 'Room 301',
                enrolled: 48,
            },
            {
                id: 2,
                name: 'Database Systems',
                code: 'DB201',
                lecturer: 'Prof. Lee',
                schedule: 'Tue/Thu 14:00-16:00',
                venue: 'Room 205',
                enrolled: 42,
            },
            {
                id: 3,
                name: 'Networking Fundamentals',
                code: 'NF101',
                lecturer: 'Ms. Taylor',
                schedule: 'Fri 09:00-12:00',
                venue: 'Lab 1',
                enrolled: 36,
            },
        ]);
    }, []);

    return (
        <main className="main-content">
            <h2 className="mb-4">📚 My Classes</h2>
            <div className="row g-4">
                {classes.map(cls => (
                    <div className="col-md-6 col-lg-4" key={cls.id}>
                        <Card title={cls.name}>
                            <p><strong>Code:</strong> {cls.code}</p>
                            <p><strong>Lecturer:</strong> {cls.lecturer}</p>
                            <p><strong>Schedule:</strong> {cls.schedule}</p>
                            <p><strong>Venue:</strong> {cls.venue}</p>
                            <p><strong>Enrolled:</strong> {cls.enrolled} students</p>
                            <div className="d-flex gap-2">
                                <Link to={`/lecturer/reports`}>
                                    <Button variant="outline-primary" size="sm">View Reports</Button>
                                </Link>
                                <Link to={`/lecturer/monitoring`}>
                                    <Button variant="outline-info" size="sm">Monitor</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default ClassesPage;