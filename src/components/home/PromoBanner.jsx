import React from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const PromoBanner = () => {
    return (
        <section className="py-12 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative bg-white rounded-2xl border-2 border-blue-50 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col md:flex-row items-center justify-between p-8 md:p-12">

                    {/* Background Decorative Element */}
                    <div className="absolute right-0 bottom-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-30 pointer-events-none transform translate-x-1/2 translate-y-1/2"></div>

                    <div className="relative z-10 flex-col space-y-4 max-w-lg text-center md:text-left">
                        <Badge variant="warning" className="uppercase tracking-widest text-xs py-1 px-3">
                            Limited Offer
                        </Badge>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-uet-blue leading-tight">
                            Get 20% OFF your first order!
                        </h2>
                        <p className="text-gray-600 text-sm md:text-base font-medium">
                            Use code <span className="text-uet-blue font-bold tracking-wide">PANDA20</span> at checkout.
                        </p>
                    </div>

                    <div className="relative z-10 mt-8 md:mt-0">
                        <Button variant="primary" className="px-10 py-4 text-lg w-full md:w-auto uppercase tracking-wide">
                            Order Now
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};
