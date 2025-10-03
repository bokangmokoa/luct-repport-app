import React from 'react';
import PropTypes from 'prop-types';

const SearchBar = ({ onSearch }) => {
    const handleInputChange = (e) => {
        onSearch(e.target.value);
    };

    return (
        <div className="input-group mb-3">
            <input
                type="text"
                className="form-control"
                placeholder="Search..."
                onChange={handleInputChange}
            />
            <button className="btn btn-outline-secondary" type="button">
                🔍
            </button>
        </div>
    );
};

SearchBar.propTypes = {
    onSearch: PropTypes.func.isRequired,
};

export default SearchBar;