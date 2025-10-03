import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const RatingPage = () => {
    const ratings = [
        { id: 1, student: 'John Doe', rating: 4, comment: 'Good pace, clear explanations.' },
        { id: 2, student: 'Jane Smith', rating: 5, comment: 'Excellent lecturer! Very engaging.' },
        { id: 3, student: 'Mike Brown', rating: 3, comment: 'Could use more practical examples.' },
        { id: 4, student: 'Sarah Lee', rating: 5, comment: 'Best lecturer this semester!' },
    ];

    return (
        <main className="main-content">
            <h2 className="mb-4">⭐ Student Ratings</h2>
            <div className="row g-4">
                {ratings.map((r) => (
                    <div className="col-md-6" key={r.id}>
                        <Card title={`Rating from ${r.student}`}>
                            <div className="d-flex align-items-center mb-3">
                                {[...Array(5)].map((_, idx) => (
                                    <span key={idx} className="text-warning" style={{ fontSize: '1.2rem' }}>
                                        {idx < r.rating ? '★' : '☆'}
                                    </span>
                                ))}
                                <span className="ms-2 fw-bold">{r.rating}/5</span>
                            </div>
                            <p className="fst-italic">"{r.comment}"</p>
                        </Card>
                    </div>
                ))}
            </div>

            <div className="mt-4 text-center">
                <Card>
                    <p className="mb-3">Average Rating: <strong className="text-primary display-6">⭐ 4.3</strong></p>
                    <Button variant="outline-info" size="sm">Export All Ratings</Button>
                </Card>
            </div>
        </main>
    );
};

export default RatingPage;