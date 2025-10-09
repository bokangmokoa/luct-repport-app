import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import InputField from '../../components/ui/InputField';
import SearchBar from '../../components/common/SearchBar';

const CoursesPage = () => {
    const [newCourse, setNewCourse] = useState({ name: '', code: '', module: '' });
    const [searchTerm, setSearchTerm] = useState('');

    const handleChange = (e) => {
        setNewCourse({ ...newCourse, [e.target.name]: e.target.value });
    };

    const handleAddCourse = () => {
        if (!newCourse.name || !newCourse.code) {
            alert('Please fill course name and code.');
            return;
        }
        alert(`Course Added: ${newCourse.name} (${newCourse.code})`);
        setNewCourse({ name: '', code: '', module: '' });
    };

    const sampleCourses = [
        { name: 'Web Development', code: 'WD101', module: 'Frontend' },
        { name: 'Database Systems', code: 'DB201', module: 'Backend' },
    ];

    const filteredCourses = sampleCourses.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.module.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <main className="main-content">
            <h2 className="mb-4">📚 Manage Courses & Modules</h2>
            <SearchBar onSearch={setSearchTerm} />
            <div className="row">
                <div className="col-lg-5">
                    <Card title="Add New Course">
                        <InputField
                            label="Course Name"
                            name="name"
                            value={newCourse.name}
                            onChange={handleChange}
                            placeholder="e.g. Mobile App Development"
                        />
                        <InputField
                            label="Course Code"
                            name="code"
                            value={newCourse.code}
                            onChange={handleChange}
                            placeholder="e.g. MAD301"
                        />
                        <InputField
                            label="Assign Module"
                            name="module"
                            value={newCourse.module}
                            onChange={handleChange}
                            placeholder="e.g. Mobile Development"
                        />
                        <Button variant="success" onClick={handleAddCourse} className="w-100 mt-3">
                            Add Course
                        </Button>
                    </Card>
                </div>
                <div className="col-lg-7">
                    <Card title="Existing Courses">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>Course Name</th>
                                    <th>Code</th>
                                    <th>Module</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredCourses.map((c, i) => (
                                    <tr key={i}>
                                        <td>{c.name}</td>
                                        <td>{c.code}</td>
                                        <td>{c.module}</td>
                                        <td>
                                            <Button variant="outline-primary" size="sm">Edit</Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Card>
                </div>
            </div>
        </main>
    );
};

export default CoursesPage;
