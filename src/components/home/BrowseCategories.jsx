import React from 'react';
import { CATEGORIES } from '../../constants';

export const BrowseCategories = () => {
    return (
        <section className="py-16 md:py-20 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-10 text-center md:text-left border-l-0 md:border-l-4 border-uet-blue md:pl-4">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-uet-blue tracking-tight">
                        Browse Categories
                    </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-10">
                    {CATEGORIES.map((cat) => {
                        const IconComponent = cat.icon;
                        return (
                            <div
                                key={cat.id}
                                className="group flex flex-col items-center cursor-pointer transition-transform duration-300 hover:-translate-y-2 focus-within:-translate-y-2 focus:outline-none"
                                tabIndex={0}
                            >
                                <div className={`w-28 h-28 rounded-full flex items-center justify-center mb-4 transition-all duration-300 shadow-md group-hover:shadow-xl border-2 border-transparent group-hover:border-blue-100 ${cat.bgColor}`}>
                                    <IconComponent className={`w-12 h-12 ${cat.iconColor} group-hover:scale-110 transition-transform duration-300`} strokeWidth={1.5} />
                                </div>
                                <h3 className="text-gray-800 font-bold text-sm tracking-wide group-hover:text-uet-blue transition-colors">
                                    {cat.name}
                                </h3>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
