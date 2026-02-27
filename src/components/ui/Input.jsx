import React, { forwardRef } from 'react';

export const Input = forwardRef(({ icon: Icon, rightElement, className = '', containerClassName = '', ...props }, ref) => {
    return (
        <div className={`relative w-full ${containerClassName}`}>
            {Icon && (
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Icon className="h-5 w-5" />
                </div>
            )}
            <input
                ref={ref}
                className={`w-full ${Icon ? 'pl-10' : 'pl-4'} ${rightElement ? 'pr-12' : 'pr-4'} py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-uet-blue focus:border-transparent transition-all ${className}`}
                {...props}
            />
            {rightElement && (
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    {rightElement}
                </div>
            )}
        </div>
    );
});

Input.displayName = 'Input';
