import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import InputField from '../../components/ui/InputField';
import Button from '../../components/ui/Button';

const ReportFormPage = () => {
    const [formData, setFormData] = useState({
        faculty: 'Faculty of ICT',
        className: '',
        week: '',
        date: '',
        courseName: '',
        courseCode: '',
        lecturerName: 'Dr. Smith',
        present: '',
        total: 50,
        venue: '',
        time: '',
        topic: '',
        outcomes: '',
        recommendations: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.className || !formData.date || !formData.present) {
            alert('Please fill all required fields.');
            return;
        }
        alert('✅ Report submitted successfully!');
        console.log('Submitted Report:', formData);
        // Later: await reportService.submitReport(formData);
    };

    return (
        <main className="main-content">
            <h2 className="mb-4">📝 Submit Lecture Report</h2>
            <Card title="Lecture Report Form">
                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-md-6">
                            <InputField
                                label="Faculty Name"
                                name="faculty"
                                value={formData.faculty}
                                onChange={handleChange}
                                disabled
                            />
                            <InputField
                                label="Class Name *"
                                name="className"
                                value={formData.className}
                                onChange={handleChange}
                                required
                            />
                            <InputField
                                label="Week of Reporting *"
                                name="week"
                                value={formData.week}
                                onChange={handleChange}
                                type="number"
                                min="1"
                                required
                            />
                            <InputField
                                label="Date of Lecture *"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                type="date"
                                required
                            />
                            <InputField
                                label="Course Name *"
                                name="courseName"
                                value={formData.courseName}
                                onChange={handleChange}
                                required
                            />
                            <InputField
                                label="Course Code *"
                                name="courseCode"
                                value={formData.courseCode}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="col-md-6">
                            <InputField
                                label="Lecturer’s Name"
                                name="lecturerName"
                                value={formData.lecturerName}
                                onChange={handleChange}
                                disabled
                            />
                            <InputField
                                label="Actual Students Present *"
                                name="present"
                                value={formData.present}
                                onChange={handleChange}
                                type="number"
                                min="0"
                                max={formData.total}
                                required
                            />
                            <InputField
                                label="Total Registered Students"
                                name="total"
                                value={formData.total}
                                onChange={handleChange}
                                type="number"
                                disabled
                            />
                            <InputField
                                label="Venue *"
                                name="venue"
                                value={formData.venue}
                                onChange={handleChange}
                                required
                            />
                            <InputField
                                label="Scheduled Lecture Time *"
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                placeholder="e.g. 10:00 - 12:00"
                                required
                            />
                        </div>
                    </div>

                    <InputField
                        label="Topic Taught *"
                        name="topic"
                        value={formData.topic}
                        onChange={handleChange}
                        required
                    />
                    <InputField
                        label="Learning Outcomes *"
                        name="outcomes"
                        value={formData.outcomes}
                        onChange={handleChange}
                        as="textarea"
                        rows="3"
                        required
                    />
                    <InputField
                        label="Lecturer’s Recommendations"
                        name="recommendations"
                        value={formData.recommendations}
                        onChange={handleChange}
                        as="textarea"
                        rows="3"
                    />

                    <div className="d-flex justify-content-between mt-4">
                        <Button type="button" variant="secondary" onClick={() => window.history.back()}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary">Submit Report</Button>
                    </div>
                </form>
            </Card>
        </main>
    );
};

export default ReportFormPage;