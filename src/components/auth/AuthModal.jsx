import React from 'react';
import { Modal } from '../ui/Modal';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';

export const AuthModal = ({ isOpen, closeModal }) => {
    const navigate = useNavigate();

    const handleGoogleAuth = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
            closeModal();
            navigate('/browse');
        } catch (error) {
            console.error('Error with Google Auth:', error);
        }
    };

    return (
        <Modal isOpen={isOpen} closeModal={closeModal} title={<span className="text-gray-900">Welcome!</span>}>
            <div className="flex flex-col mt-2 overflow-hidden relative" style={{ minHeight: '320px' }}>
                <p className="text-gray-600 text-[15px] mb-4">Log in or Sign up to continue</p>

                <div className="flex-1 flex flex-col justify-center pb-16">
                    {/* Google Authentication Button */}
                    <button
                        onClick={handleGoogleAuth}
                        className="flex items-center justify-center w-full bg-white border border-gray-300 rounded-lg px-4 py-3.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-uet-blue focus:ring-offset-1"
                    >
                        <img
                            src="https://www.svgrepo.com/show/475656/google-color.svg"
                            alt="Google"
                            className="w-5 h-5 mr-3"
                        />
                        Continue with Google
                    </button>
                </div>

                {/* Footer Link */}
                <div className="absolute bottom-0 w-full text-[13px] text-gray-500 leading-relaxed pt-5 border-t border-gray-100 bg-white">
                    By signing in, you agree to our{' '}
                    <a href="#" className="font-semibold text-uet-blue hover:text-blue-800 focus:outline-none focus:underline transition-colors">
                        Terms and Conditions
                    </a>{' '}
                    and{' '}
                    <a href="#" className="font-semibold text-uet-blue hover:text-blue-800 focus:outline-none focus:underline transition-colors">
                        Privacy Policy
                    </a>.
                </div>
            </div>
        </Modal>
    );
};
