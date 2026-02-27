import React from 'react';

export const Badge = ({ children, variant = 'primary', className = '' }) => {
    const variants = {
        primary: 'bg-uet-blue text-white',
        warning: 'bg-uet-yellow text-uet-blue',
        success: 'bg-green-100 text-green-800',
        light: 'bg-gray-100 text-gray-800',
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold leading-5 ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
};
