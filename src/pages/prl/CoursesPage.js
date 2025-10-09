import React, { useState, useEffect } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/common/SearchBar';
import { getCourses } from '../../services/courseService';

const CoursesPage = () => {
    const [courses, setCourses] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchCourses = async () => {
            const data = await getCourses();
            setCourses(data.map(course => ({
                ...course,
                stream: 'Software Engineering',
                lecturers: ['Dr. Smith', 'Prof. Lee'],
                classes: 3
            })));
        };
        fetchCourses();
    }, []);

    const filteredCourses = courses.filter(course =>
        course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.stream.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <main className="main-content">
            <h2 className="mb-4">📚 Courses Under My Stream</h2>
            <SearchBar onSearch={setSearchTerm} />
            <div className="row g-4">
                {filteredCourses.map(course => (
                    <div className="col-md-6 col-lg-4" key={course.id}>
                        <Card title={course.name}>
                            <p><strong>Code:</strong> {course.code}</p>
                            <p><strong>Stream:</strong> {course.stream}</p>
                            <p><strong>Lecturers:</strong> {course.lecturers.join(', ')}</p>
                            <p><strong>Classes:</strong> {course.classes}</p>
                            <Button variant="outline-primary" size="sm">View Reports</Button>
                        </Card>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default CoursesPage;