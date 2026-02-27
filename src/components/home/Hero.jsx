import React from 'react';
import { MapPin } from 'lucide-react';
import { Button } from '../ui/Button';

export const Hero = () => {
    return (
        <section className="relative w-full bg-uet-blue text-white overflow-hidden py-16 md:py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center justify-center text-center">

                {/* Main Headline */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-8 max-w-4xl tracking-tight">
                    Delicious meals from your favorite <br className="hidden md:block" />
                    <span className="text-uet-yellow relative">
                        UET cafes
                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-uet-yellow" viewBox="0 0 100 10" preserveAspectRatio="none">
                            <path d="M0 5 Q 50 15 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                        </svg>
                    </span>, delivered fast.
                </h1>

                {/* Subtitle */}
                <p className="text-lg md:text-xl text-blue-100 max-w-2xl mb-12 font-medium leading-relaxed">
                    Hungry between classes? Order now and skip the queue. Freshly prepared food from campus kitchens right to your spot.
                </p>

                {/* Search Input Area */}
                <div className="w-full max-w-3xl bg-white p-2 rounded-xl shadow-2xl flex flex-col md:flex-row items-center space-y-2 md:space-y-0 relative">

                    <div className="flex w-full items-center pl-4 text-uet-blue">
                        <MapPin className="h-6 w-6 flex-shrink-0" />
                        <input
                            type="text"
                            placeholder="Enter your delivery location..."
                            className="w-full pl-3 pr-4 py-3 bg-transparent text-gray-800 text-lg placeholder-gray-400 focus:outline-none focus:ring-0 font-medium"
                        />
                    </div>

                    <Button variant="primary" className="w-full md:w-auto px-8 py-4 text-lg min-w-[180px] rounded-lg shadow-md hover:-translate-y-0.5 transition-transform shrink-0">
                        Search Food
                    </Button>

                </div>
            </div>
        </section>
    );
};
