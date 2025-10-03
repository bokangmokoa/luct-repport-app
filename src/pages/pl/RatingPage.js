import React from 'react';
import Card from '../../components/ui/Card';

const RatingPage = () => {
    return (
        <main className="main-content">
            <h2 className="mb-4">⭐ Faculty Rating Summary</h2>
            <div className="row g-4">
                <div className="col-md-3">
                    <Card>
                        <h3 className="display-6">Overall</h3>
                        <h1 className="display-3 text-primary">⭐ 4.4</h1>
                        <p className="text-muted">Based on 1,240 ratings</p>
                    </Card>
                </div>
                <div className="col-md-3">
                    <Card>
                        <h3 className="display-6">Best Rated</h3>
                        <h5>Ms. Taylor</h5>
                        <p>⭐ 4.8</p>
                    </Card>
                </div>
                <div className="col-md-3">
                    <Card>
                        <h3 className="display-6">Most Improved</h3>
                        <h5>Dr. Khan</h5>
                        <p>+0.7 this semester</p>
                    </Card>
                </div>
                <div className="col-md-3">
                    <Card>
                        <h3 className="display-6">Needs Support</h3>
                        <h5>Mr. Brown</h5>
                        <p>⭐ 3.2</p>
                    </Card>
                </div>
            </div>
        </main>
    );
};

export default RatingPage;