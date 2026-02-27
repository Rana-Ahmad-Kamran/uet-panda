import React, { useState, useEffect, useRef } from 'react';
import { Search, Utensils, Menu, X, LogOut, ChevronDown, User } from 'lucide-react';
import { AuthModal } from '../auth/AuthModal';
import { LogoutModal } from '../ui/LogoutModal';
import { auth } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [user, setUser] = useState(null);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <>
            <nav className="sticky top-0 z-50 bg-gradient-to-r from-[#1d4ed8] to-uet-blue shadow-md w-full">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-[72px]">
                        {/* Logo Section */}
                        <div
                            className="flex items-center space-x-2 cursor-pointer flex-shrink-0"
                            onClick={() => navigate('/')}
                        >
                            <div className="bg-white text-uet-blue p-1.5 rounded-lg shadow-sm">
                                <Utensils size={24} strokeWidth={2.5} />
                            </div>
                            <span className="font-extrabold text-white text-xl tracking-tight uppercase">
                                UET Panda
                            </span>
                        </div>

                        {/* Desktop Search Bar */}
                        <div className="hidden md:flex flex-1 max-w-2xl mx-8 relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-uet-blue transition-colors" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search for food, cafes, or items..."
                                className="w-full pl-10 pr-4 py-2 bg-[#2a50cc]/60 border border-transparent text-white placeholder-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-white focus:bg-white focus:text-gray-900 focus:placeholder-gray-400 transition-all shadow-inner"
                            />
                        </div>

                        {/* Right Section */}
                        <div className="hidden md:flex items-center space-x-6">
                            {user ? (
                                <div className="relative" ref={dropdownRef}>
                                    <button
                                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                        className="flex items-center space-x-2 bg-[#2a50cc]/40 hover:bg-[#2a50cc]/60 rounded-full px-3 py-1.5 border border-[#2a50cc]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
                                    >
                                        {user.photoURL ? (
                                            <img src={user.photoURL} alt="Profile" className="w-8 h-8 rounded-full border border-white" />
                                        ) : (
                                            <div className="w-8 h-8 rounded-full bg-yellow-400 text-uet-blue flex items-center justify-center font-bold">
                                                {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
                                            </div>
                                        )}
                                        <span className="text-white font-medium text-sm hidden lg:block">
                                            {user.displayName?.split(' ')[0] || 'User'}
                                        </span>
                                        <ChevronDown className="w-4 h-4 text-white/80" />
                                    </button>

                                    {/* Profile Dropdown */}
                                    {isDropdownOpen && (
                                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl py-2 shadow-xl border border-gray-100 transform origin-top-right transition-all">
                                            <div className="px-4 py-2 border-b border-gray-50 mb-1">
                                                <p className="text-sm font-semibold text-gray-900 truncate">
                                                    {user.displayName || 'User'}
                                                </p>
                                                <p className="text-xs text-gray-500 truncate">
                                                    {user.email}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    setIsLogoutModalOpen(true);
                                                    setIsDropdownOpen(false);
                                                }}
                                                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 flex items-center transition-colors focus:outline-none focus:bg-red-50"
                                            >
                                                <LogOut className="w-4 h-4 mr-2" />
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <button
                                    onClick={() => setIsAuthModalOpen(true)}
                                    className="bg-[#facc15] hover:bg-yellow-500 text-uet-blue font-bold px-6 py-2.5 rounded-lg transition-all shadow-[0_4px_14px_0_rgba(250,204,21,0.39)] hover:shadow-[0_6px_20px_rgba(250,204,21,0.23)] hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#facc15] focus:ring-offset-1 focus:ring-offset-uet-blue"
                                >
                                    Login / Signup
                                </button>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="text-white hover:text-blue-200 focus:outline-none"
                            >
                                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-uet-blue border-t border-blue-500/30 px-4 pt-4 pb-6 space-y-4 shadow-lg absolute w-full left-0">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search for food..."
                                className="w-full pl-10 pr-4 py-2 bg-blue-700/50 text-white placeholder-blue-200 rounded-lg focus:outline-none focus:bg-white focus:text-gray-900"
                            />
                        </div>
                        <div className="flex flex-col space-y-3">
                            {user ? (
                                <>
                                    <div className="flex items-center space-x-3 text-white px-2 py-2">
                                        {user.photoURL ? (
                                            <img src={user.photoURL} alt="Profile" className="w-10 h-10 rounded-full border-2 border-white" />
                                        ) : (
                                            <div className="w-10 h-10 rounded-full bg-yellow-400 text-uet-blue flex items-center justify-center font-bold text-lg">
                                                {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
                                            </div>
                                        )}
                                        <div className="flex flex-col">
                                            <span className="font-semibold">{user.displayName || 'User'}</span>
                                            <span className="text-xs text-blue-200 truncate w-48">{user.email}</span>
                                        </div>
                                    </div>
                                    <button
                                        className="w-full py-3 bg-white/10 text-white rounded-lg border border-white/20 hover:bg-red-500 hover:border-red-500 transition-colors flex justify-center items-center font-semibold"
                                        onClick={() => {
                                            setIsLogoutModalOpen(true);
                                            setIsMobileMenuOpen(false);
                                        }}
                                    >
                                        <LogOut className="w-5 h-5 mr-2 inline" /> Logout
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        setIsAuthModalOpen(true);
                                    }}
                                    className="w-full py-3.5 bg-[#facc15] hover:bg-yellow-500 text-uet-blue font-bold rounded-lg transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#facc15]"
                                >
                                    Login / Signup
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </nav>

            {/* Modals Mount */}
            {!user && (
                <AuthModal isOpen={isAuthModalOpen} closeModal={() => setIsAuthModalOpen(false)} />
            )}
            {user && (
                <LogoutModal isOpen={isLogoutModalOpen} closeModal={() => setIsLogoutModalOpen(false)} />
            )}
        </>
    );
};
