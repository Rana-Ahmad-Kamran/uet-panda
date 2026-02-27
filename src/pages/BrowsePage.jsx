import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Star, Clock, ShoppingCart } from 'lucide-react';
import { FEATURED_CAFES } from '../constants';

const FOOD_ITEMS = [
    { id: 1, name: 'Zinger Burger', price: 'Rs. 450', cafe: 'SSC Cafe', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80', rating: '4.8' },
    { id: 2, name: 'Chicken Biryani', price: 'Rs. 300', cafe: 'Faisal Cafe', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80', rating: '4.5' },
    { id: 3, name: 'Club Sandwich', price: 'Rs. 350', cafe: 'SSC Cafe', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80', rating: '4.7' },
    { id: 4, name: 'Fries', price: 'Rs. 150', cafe: 'Mian Cafe', image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80', rating: '4.6' }
];

export const BrowsePage = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8 tracking-tight">Browse Menu</h1>

            {/* Cafes Section */}
            <section className="mb-16">
                <div className="border-l-4 border-uet-blue pl-4 mb-8">
                    <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Available Cafes</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {FEATURED_CAFES.map((cafe) => (
                        <Card key={cafe.id} className="group cursor-pointer">
                            <div className="relative h-48 w-full overflow-hidden">
                                <img
                                    src={cafe.image}
                                    alt={cafe.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                                />
                                <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-md shadow-sm border border-gray-100 flex items-center">
                                    <Star className="w-3.5 h-3.5 text-uet-yellow mr-1 fill-current" />
                                    <span className="text-xs font-bold text-gray-800">{cafe.rating}</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-uet-blue transition-colors">
                                    {cafe.name}
                                </h3>
                                <p className="text-gray-500 text-sm mb-6 line-clamp-1">{cafe.description}</p>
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
                    ))}
                </div>
            </section>

            {/* Food Items Section */}
            <section>
                <div className="border-l-4 border-[#facc15] pl-4 mb-8">
                    <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Popular Dishes</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {FOOD_ITEMS.map((item) => (
                        <Card key={item.id} className="group hover:shadow-lg transition-shadow">
                            <div className="relative h-40 w-full overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                                />
                                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded shadow-sm flex items-center">
                                    <Star className="w-3.5 h-3.5 text-uet-yellow mr-1 fill-current" />
                                    <span className="text-xs font-bold text-gray-800">{item.rating}</span>
                                </div>
                            </div>
                            <div className="p-5">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-[17px] font-bold text-gray-900">{item.name}</h3>
                                    <span className="font-extrabold text-uet-blue">{item.price}</span>
                                </div>
                                <p className="text-sm text-gray-500 mb-5">{item.cafe}</p>

                                <button className="w-full flex items-center justify-center space-x-2 bg-gray-50 hover:bg-[#facc15] text-gray-800 hover:text-uet-blue font-semibold py-2.5 rounded-lg border border-gray-200 hover:border-transparent transition-all focus:outline-none focus:ring-2 focus:ring-[#facc15] focus:ring-offset-1">
                                    <ShoppingCart className="w-4 h-4" />
                                    <span>Add to Cart</span>
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
};
