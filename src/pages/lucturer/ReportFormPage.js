import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Card from '../../components/ui/Card';
import InputField from '../../components/ui/InputField';
import Button from '../../components/ui/Button';
import { submitReport, updateReport, getReportById } from '../../services/reportService';

const ReportFormPage = () => {
    const { id } = useParams();
    const isEditing = !!id;
    const [loading, setLoading] = useState(isEditing);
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

    // Load existing data for editing
    useEffect(() => {
        if (isEditing) {
            const loadReport = async () => {
                try {
                    const report = await getReportById(id);
                    if (report) {
                        setFormData({
                            faculty: 'Faculty of ICT',
                            className: report.className || '',
                            week: '',
                            date: report.date || '',
                            courseName: '',
                            courseCode: '',
                            lecturerName: report.lecturerName || 'Dr. Smith',
                            present: report.present || '',
                            total: report.total || 50,
                            venue: '',
                            time: '',
                            topic: '',
                            outcomes: '',
                            recommendations: '',
                        });
                    }
                } catch (error) {
                    console.error('Error loading report:', error);
                } finally {
                    setLoading(false);
                }
            };
            loadReport();
        } else {
            // Load draft from localStorage for new reports
            const draft = localStorage.getItem('reportDraft');
            if (draft) {
                setFormData(JSON.parse(draft));
            }
        }
    }, [id, isEditing]);

    // Auto-save to localStorage
    useEffect(() => {
        if (!loading) {
            const storageKey = isEditing ? `reportDraft-${id}` : 'reportDraft';
            localStorage.setItem(storageKey, JSON.stringify(formData));
        }
    }, [formData, loading, isEditing, id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const saveDraft = () => {
        const storageKey = isEditing ? `reportDraft-${id}` : 'reportDraft';
        localStorage.setItem(storageKey, JSON.stringify(formData));
        alert('Draft saved successfully!');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.className || !formData.date || !formData.present) {
            alert('Please fill all required fields.');
            return;
        }
        try {
            if (isEditing) {
                await updateReport(id, formData);
                alert('Report updated successfully!');
            } else {
                await submitReport(formData);
                alert('Report submitted successfully!');
                localStorage.removeItem('reportDraft'); // Clear draft after successful submit
            }
            console.log('Submitted Report:', formData);
        } catch (error) {
            console.error('Error submitting report:', error);
            alert('Error submitting report. Please try again.');
        }
    };

    return (
        <main className="main-content">
            <h2 className="mb-4">Submit Lecture Report</h2>
            <Card title="Lecture Report Form" className="mx-auto" style={{ maxWidth: '700px' }}>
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
                        <div>
                            <Button type="button" variant="outline-primary" onClick={saveDraft} className="me-2">
                                Save Draft
                            </Button>
                            <Button type="submit" variant="primary">{isEditing ? 'Update Report' : 'Submit Report'}</Button>
                        </div>
                    </div>
                </form>
            </Card>
        </main>
    );
};

export default ReportFormPage;