import React from 'react';
import PropTypes from 'prop-types';

const Card = ({ title, children }) => {
    return (
        <div className="card shadow-smooth rounded-12 mb-4 animate-fade-in-up">
            {title && (
                <div className="card-header bg-primary-gradient text-white border-0">
                    <h6 className="card-title mb-0 fw-semibold">{title}</h6>
                </div>
            )}
            <div className="card-body p-4">{children}</div>
        </div>
    );
};

Card.propTypes = {
    title: PropTypes.string,
    children: PropTypes.node.isRequired,
};

export default Card;
