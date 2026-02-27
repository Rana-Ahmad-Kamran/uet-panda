import React from 'react';
import { Utensils, Facebook, Instagram, Twitter } from 'lucide-react';
import { FOOTER_LINKS } from '../../constants';

export const Footer = () => {
    return (
        <footer className="bg-uet-blue text-white pt-16 pb-8 border-t-4 border-uet-yellow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">

                    {/* Brand & Description */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex items-center space-x-2">
                            <div className="bg-white text-uet-blue p-1 rounded">
                                <Utensils size={20} strokeWidth={2.5} />
                            </div>
                            <span className="font-extrabold text-xl uppercase tracking-tight">UET Panda</span>
                        </div>
                        <p className="text-blue-100/80 text-sm leading-relaxed max-w-sm">
                            Serving the UET community with the best campus food delivery service. Quality, speed, and convenience at your fingertips.
                        </p>
                        <div className="flex space-x-4 pt-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-blue-700 hover:bg-uet-yellow hover:text-uet-blue flex items-center justify-center transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-blue-700 hover:bg-uet-yellow hover:text-uet-blue flex items-center justify-center transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-blue-700 hover:bg-uet-yellow hover:text-uet-blue flex items-center justify-center transition-colors">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {FOOTER_LINKS.quickLinks.map((link, idx) => (
                                <li key={idx}>
                                    <a href={link.href} className="text-blue-100/80 hover:text-white transition-colors text-sm">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Support</h4>
                        <ul className="space-y-3">
                            {FOOTER_LINKS.support.map((link, idx) => (
                                <li key={idx}>
                                    <a href={link.href} className="text-blue-100/80 hover:text-white transition-colors text-sm">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* For Business */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">For Business</h4>
                        <ul className="space-y-3">
                            {FOOTER_LINKS.forBusiness.map((link, idx) => (
                                <li key={idx}>
                                    <a href={link.href} className="text-blue-100/80 hover:text-white transition-colors text-sm">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                <div className="border-t border-blue-500/30 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-blue-200/70">
                    <p>© 2026 UET Panda Campus Food Delivery. All rights reserved.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <span>Designed for UET Campus</span>
                        <span>Version 1.2.0-beta</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};
