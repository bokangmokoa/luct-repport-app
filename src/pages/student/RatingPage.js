import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import InputField from '../../components/ui/InputField';

const RatingPage = () => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    const handleRating = (rate) => setRating(rate);
    const handleComment = (e) => setComment(e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (rating === 0) {
            alert('Please select a rating.');
            return;
        }
        alert(`Thank you! You rated ${rating}/5 stars.`);
        console.log({ rating, comment });
        setRating(0);
        setComment('');
    };

    return (
        <main className="main-content">
            <h2 className="mb-4">Rate Your Lecturer</h2>
            <Card title="Lecturer Feedback">
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="form-label fw-medium">Select Rating</label>
                        <div className="d-flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    className={`btn ${rating >= star ? 'btn-warning' : 'btn-outline-secondary'} rounded-circle p-3`}
                                    onClick={() => handleRating(star)}
                                    style={{ width: '50px', height: '50px' }}
                                >
                                    {star}
                                </button>
                            ))}
                        </div>
                    </div>

                    <InputField
                        label="Comments (Optional)"
                        name="comment"
                        value={comment}
                        onChange={(e) => handleComment(e)}
                        as="textarea"
                        rows="4"
                        placeholder="Share your feedback..."
                    />

                    <div className="d-flex justify-content-end">
                        <Button type="submit" variant="success">Submit Rating</Button>
                    </div>
                </form>
            </Card>
        </main>
    );
};

export default RatingPage;