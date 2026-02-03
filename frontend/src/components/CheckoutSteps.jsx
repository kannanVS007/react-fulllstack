import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
    const steps = [
        { name: 'Sign In', active: step1 },
        { name: 'Shipping', active: step2 },
        { name: 'Payment', active: step3 },
        { name: 'Place Order', active: step4 },
    ];

    return (
        <div className="flex items-center justify-center mb-16 space-x-4 md:space-x-8">
            {steps.map((step, index) => (
                <div key={index} className="flex items-center">
                    <div className="flex flex-col items-center">
                        <motion.div
                            initial={false}
                            animate={{
                                backgroundColor: step.active ? '#FF6F91' : '#F3F4F6',
                                color: step.active ? '#FFFFFF' : '#9CA3AF'
                            }}
                            className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm"
                        >
                            {step.active ? <Check className="w-5 h-5" /> : index + 1}
                        </motion.div>
                        <span className={`mt-2 text-[10px] md:text-xs font-bold uppercase tracking-widest ${step.active ? 'text-primary' : 'text-gray-400'}`}>
                            {step.name}
                        </span>
                    </div>
                    {index < steps.length - 1 && (
                        <div className={`w-8 md:w-16 h-[2px] mb-6 flex-grow ${steps[index + 1].active ? 'bg-primary' : 'bg-gray-100'}`} />
                    )}
                </div>
            ))}
        </div>
    );
};

export default CheckoutSteps;
