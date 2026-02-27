import { Heart, Sandwich, Pizza, Coffee, Beef, Carrot, IceCream, Utensils } from 'lucide-react';

export const CATEGORIES = [
    { id: 1, name: 'Fast Food', icon: Sandwich, bgColor: 'bg-blue-50', iconColor: 'text-blue-800' },
    { id: 2, name: 'Traditional', icon: Utensils, bgColor: 'bg-blue-50', iconColor: 'text-blue-800' },
    { id: 3, name: 'Drinks', icon: Coffee, bgColor: 'bg-blue-50', iconColor: 'text-blue-800' },
    { id: 4, name: 'Desserts', icon: IceCream, bgColor: 'bg-blue-50', iconColor: 'text-blue-800' },
    { id: 5, name: 'Healthy', icon: Carrot, bgColor: 'bg-blue-50', iconColor: 'text-blue-800' },
    { id: 6, name: 'Pizza', icon: Pizza, bgColor: 'bg-blue-50', iconColor: 'text-blue-800' },
];

export const FEATURED_CAFES = [
    {
        id: 1,
        name: 'Main Cafeteria',
        description: 'Rice, Curry, Traditional Meals',
        time: '15-20 mins',
        rating: '4.8',
        deliveryFee: 'FREE DELIVERY',
        image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        isFreeDelivery: true
    },
    {
        id: 2,
        name: 'Student Hub',
        description: 'Burgers, Wraps, Coffee',
        time: '10-15 mins',
        rating: '4.5',
        deliveryFee: 'PKR 50 FEE',
        image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        isFreeDelivery: false
    },
    {
        id: 3,
        name: 'The Grill House',
        description: 'Grilled Chicken, Steaks, Fries',
        time: '25-30 mins',
        rating: '4.9',
        deliveryFee: 'FREE DELIVERY',
        image: 'https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        isFreeDelivery: true
    },
    {
        id: 4,
        name: 'Pizza Express',
        description: 'Cheesy Pizzas, Calzones, Garlic Bread',
        time: '20-30 mins',
        rating: '4.2',
        deliveryFee: 'PKR 80 FEE',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        isFreeDelivery: false
    },
    {
        id: 5,
        name: 'Fresh Bites Corner',
        description: 'Salads, Smoothies, Healthy Bowls',
        time: '10-15 mins',
        rating: '4.7',
        deliveryFee: 'FREE DELIVERY',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        isFreeDelivery: true
    },
    {
        id: 6,
        name: 'The Chai Spot',
        description: 'Desi Chai, Parathas, Samosas',
        time: '5-10 mins',
        rating: '4.6',
        deliveryFee: 'PKR 30 FEE',
        image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        isFreeDelivery: false
    }
];

export const FOOTER_LINKS = {
    quickLinks: [
        { label: 'Home', href: '#' },
        { label: 'Browse Cafes', href: '#' },
        { label: 'Current Offers', href: '#' },
        { label: 'Your Orders', href: '#' },
    ],
    support: [
        { label: 'Contact Support', href: '#' },
        { label: 'Terms & Conditions', href: '#' },
        { label: 'Privacy Policy', href: '#' },
        { label: 'FAQ', href: '#' },
    ],
    forBusiness: [
        { label: 'Become a Partner Cafe', href: '#' },
        { label: 'Register as Rider', href: '#' },
        { label: 'Advertise with Us', href: '#' },
    ]
};
