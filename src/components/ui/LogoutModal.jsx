import React from 'react';
import { Modal } from './Modal';
import { LogOut } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';

export const LogoutModal = ({ isOpen, closeModal }) => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            closeModal();
            navigate('/');
        } catch (error) {
            console.error('Logout error', error);
        }
    };

    return (
        <Modal isOpen={isOpen} closeModal={closeModal}>
            <div className="flex flex-col items-center justify-center text-center py-4">
                <div className="bg-red-50 text-red-600 rounded-full p-4 mb-4 shadow-sm border border-red-100">
                    <LogOut className="w-8 h-8" />
                </div>

                <h3 className="text-2xl font-extrabold text-uet-blue mb-2">
                    Are you sure you want to logout?
                </h3>

                <p className="text-gray-500 text-[15px] mb-8">
                    You will need to login again to place new orders.
                </p>

                <div className="flex w-full space-x-4">
                    <button
                        onClick={closeModal}
                        className="flex-1 py-3 px-4 bg-white border border-gray-300 text-gray-700 font-bold rounded-lg hover:bg-gray-50 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-transparent transition-colors shadow-sm"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleLogout}
                        className="flex-1 py-3 px-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 shadow-md focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-1 transition-colors"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </Modal>
    );
};
