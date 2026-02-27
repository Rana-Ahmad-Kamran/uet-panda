import React, { useRef } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Star, Clock, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FEATURED_CAFES } from '../../constants';

export const FeaturedCafes = () => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollAmount = clientWidth > 600 ? 400 : clientWidth * 0.8;
            scrollRef.current.scrollTo({
                left: scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount),
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="py-16 md:py-24 bg-gray-50 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div className="border-l-4 border-uet-blue pl-4">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                            Featured Cafes
                        </h2>
                    </div>
                    <div className="flex items-center space-x-6">
                        <div className="hidden md:flex space-x-2">
                            <button
                                onClick={() => scroll('left')}
                                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-uet-blue hover:border-uet-blue hover:bg-blue-50 transition-colors focus:outline-none focus:ring-2 focus:ring-uet-blue"
                                aria-label="Scroll left"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => scroll('right')}
                                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-uet-blue hover:border-uet-blue hover:bg-blue-50 transition-colors focus:outline-none focus:ring-2 focus:ring-uet-blue"
                                aria-label="Scroll right"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    {/* Horizontal scroll container */}
                    <div
                        ref={scrollRef}
                        className="flex overflow-x-auto gap-8 pb-8 snap-x snap-mandatory hide-scroll-bar"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {FEATURED_CAFES.map((cafe) => (
                            <div key={cafe.id} className="snap-start shrink-0 w-[85vw] sm:w-[350px] md:w-[380px]">
                                <Card className="group cursor-pointer h-full">
                                    {/* Image Section */}
                                    <div className="relative h-56 w-full overflow-hidden">
                                        <img
                                            src={cafe.image}
                                            alt={cafe.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                                        />

                                        {/* Rating Badge */}
                                        <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-md shadow-sm border border-gray-100 flex items-center">
                                            <Star className="w-3.5 h-3.5 text-uet-yellow mr-1 fill-current" />
                                            <span className="text-xs font-bold text-gray-800">{cafe.rating}</span>
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-uet-blue transition-colors">
                                            {cafe.name}
                                        </h3>
                                        <p className="text-gray-500 text-sm mb-6 line-clamp-1">
                                            {cafe.description}
                                        </p>

                                        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                            <div className="flex items-center text-gray-500 text-xs font-semibold">
                                                <Clock className="w-4 h-4 mr-1.5" />
                                                <span>{cafe.time}</span>
                                            </div>

                                            <Badge variant={cafe.isFreeDelivery ? 'primary' : 'light'} className="uppercase">
                                                {cafe.deliveryFee}
                                            </Badge>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        ))}
                    </div>

                    {/* Visual fade effect for right side */}
                    <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-gray-50 to-transparent pointer-events-none hidden md:block"></div>
                </div>
            </div>
        </section>
    );
};
