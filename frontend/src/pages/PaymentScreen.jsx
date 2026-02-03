import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, ArrowRight, ShieldCheck } from 'lucide-react';
import CheckoutSteps from '../components/CheckoutSteps';

const PaymentScreen = () => {
    const navigate = useNavigate();

    const submitHandler = (e) => {
        e.preventDefault();
        navigate('/placeorder');
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-16">
            <CheckoutSteps step1 step2 step3 />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-gray-50 max-w-lg mx-auto"
            >
                <div className="text-center space-y-4 mb-10">
                    <div className="w-20 h-20 bg-accent/10 rounded-[2rem] flex items-center justify-center text-accent-dark mx-auto mb-6">
                        <CreditCard className="w-10 h-10" />
                    </div>
                    <h2 className="text-4xl font-bubble text-gray-900">Payment Method</h2>
                    <p className="text-gray-500 font-medium">Select how you'd like to pay.</p>
                </div>

                <form onSubmit={submitHandler} className="space-y-8">
                    <div className="bg-gray-50 p-6 rounded-3xl border-2 border-primary flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                <img src="https://razorpay.com/favicon.png" alt="Razorpay" className="w-8 h-8" />
                            </div>
                            <div>
                                <p className="font-bubble text-lg">Razorpay (India)</p>
                                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Debit/Credit/UPI/NetBanking</p>
                            </div>
                        </div>
                        <div className="w-6 h-6 rounded-full border-4 border-primary bg-white" />
                    </div>

                    <div className="flex items-center justify-center space-x-2 text-green-500">
                        <ShieldCheck className="w-5 h-5" />
                        <span className="text-sm font-bold">100% Encrypted & Secure</span>
                    </div>

                    <button
                        type="submit"
                        className="w-full btn-primary py-5 rounded-[2rem] flex items-center justify-center space-x-3 text-lg font-bold shadow-primary/30"
                    >
                        <span>Confirm & Continue</span>
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default PaymentScreen;
