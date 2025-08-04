import React from 'react';
import './HalfTriangleDotLoader.css';

const LoadingSpinner = () => {
    return (
        <div className="loader-container">
            <svg className="triangle" viewBox="0 0 60 60">
                <path
                    d="M 30 10 L 50 50 L 10 50 Z"
                    stroke="white"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <div className="dot"></div>
        </div>
    );
};

export default LoadingSpinner;
