import React from 'react';
import Card from '../../components/ui/Card';

const RatingPage = () => {
    return (
        <main className="main-content">
            <h2 className="mb-4">⭐ Team Ratings Overview</h2>
            <div className="row g-4">
                <div className="col-md-4">
                    <Card title="Dr. Smith">
                        <p className="display-4">⭐ 4.6</p>
                        <p>Based on 42 ratings</p>
                    </Card>
                </div>
                <div className="col-md-4">
                    <Card title="Prof. Lee">
                        <p className="display-4">⭐ 4.2</p>
                        <p>Based on 38 ratings</p>
                    </Card>
                </div>
                <div className="col-md-4">
                    <Card title="Ms. Taylor">
                        <p className="display-4">⭐ 4.8</p>
                        <p>Based on 29 ratings</p>
                    </Card>
                </div>
            </div>
        </main>
    );
};

export default RatingPage;