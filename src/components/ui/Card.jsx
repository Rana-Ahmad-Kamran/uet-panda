import React from 'react';

export const Card = ({ children, className = '', ...props }) => {
    return (
        <div className={`bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden ${className}`} {...props}>
            {children}
        </div>
    );
};
