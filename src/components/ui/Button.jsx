import React from 'react';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-uet-blue focus:ring-offset-2';

    const variants = {
        primary: 'bg-uet-yellow text-uet-blue hover:bg-yellow-500 shadow-md hover:shadow-lg',
        secondary: 'bg-uet-blue text-white hover:bg-blue-900 shadow-md hover:shadow-lg',
        danger: 'bg-red-500 text-white hover:bg-red-600 shadow-md',
        outline: 'border-2 border-uet-blue text-uet-blue hover:bg-blue-50',
        ghost: 'text-white hover:text-blue-100 hover:bg-white/10'
    };

    return (
        <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};
