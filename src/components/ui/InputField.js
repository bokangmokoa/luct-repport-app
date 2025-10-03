import React from 'react';
import PropTypes from 'prop-types';

const InputField = ({ label, name, value, onChange, type = 'text', placeholder, as, rows = 3 }) => {
    const Component = as === 'textarea' ? 'textarea' : 'input';

    return (
        <div className="mb-3">
            {label && <label htmlFor={name} className="form-label fw-medium">{label}</label>}
            <Component
                className="form-control"
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                type={type}
                rows={as === 'textarea' ? rows : undefined}
                style={as === 'textarea' ? { resize: 'vertical' } : undefined}
            />
        </div>
    );
};

InputField.propTypes = {
    label: PropTypes.string,
    name: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    type: PropTypes.string,
    placeholder: PropTypes.string,
    as: PropTypes.oneOf(['input', 'textarea']),
    rows: PropTypes.number,
};

export default InputField;