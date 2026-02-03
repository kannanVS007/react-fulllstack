import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle, Info, XCircle } from 'lucide-react';

const Message = ({ variant = 'info', children }) => {
    const variants = {
        danger: {
            bg: 'bg-red-50',
            border: 'border-red-100',
            text: 'text-red-700',
            icon: <XCircle className="w-6 h-6 text-red-500" />
        },
        success: {
            bg: 'bg-green-50',
            border: 'border-green-100',
            text: 'text-green-700',
            icon: <CheckCircle className="w-6 h-6 text-green-500" />
        },
        warning: {
            bg: 'bg-amber-50',
            border: 'border-amber-100',
            text: 'text-amber-700',
            icon: <AlertCircle className="w-6 h-6 text-amber-500" />
        },
        info: {
            bg: 'bg-blue-50',
            border: 'border-blue-100',
            text: 'text-blue-700',
            icon: <Info className="w-6 h-6 text-blue-500" />
        }
    };

    const style = variants[variant] || variants.info;

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-3xl border ${style.bg} ${style.border} ${style.text} flex items-start space-x-4 mb-8`}
        >
            <div className="mt-1 flex-shrink-0">
                {style.icon}
            </div>
            <div className="flex-grow">
                {children}
            </div>
        </motion.div>
    );
};

export default Message;
