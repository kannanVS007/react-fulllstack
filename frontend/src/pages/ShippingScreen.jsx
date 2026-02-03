import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { MapPin, Mailbox, Globe, ArrowRight, Truck } from 'lucide-react';
import { saveShippingAddress } from '../slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';

const ShippingScreen = () => {
    const cart = useSelector((state) => state.cart);
    const { shippingAddress } = cart;

    const [address, setAddress] = useState(shippingAddress?.address || '');
    const [city, setCity] = useState(shippingAddress?.city || '');
    const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
    const [country, setCountry] = useState(shippingAddress?.country || '');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(saveShippingAddress({ address, city, postalCode, country }));
        navigate('/payment');
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-16">
            <CheckoutSteps step1 step2 />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-gray-50"
            >
                <div className="text-center space-y-4 mb-10">
                    <div className="w-20 h-20 bg-secondary/10 rounded-[2rem] flex items-center justify-center text-secondary mx-auto mb-6">
                        <Truck className="w-10 h-10" />
                    </div>
                    <h2 className="text-4xl font-bubble text-gray-900">Delivery Details</h2>
                    <p className="text-gray-500 font-medium">Where should we send your magic items?</p>
                </div>

                <form onSubmit={submitHandler} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Street Address</label>
                        <div className="relative">
                            <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                            <input
                                type="text"
                                placeholder="123 Magic St."
                                className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-3xl outline-none focus:ring-2 focus:ring-secondary/50 transition-all font-medium"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">City</label>
                        <div className="relative">
                            <div className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 flex items-center justify-center font-bold">C</div>
                            <input
                                type="text"
                                placeholder="Wonderland"
                                className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-3xl outline-none focus:ring-2 focus:ring-secondary/50 transition-all font-medium"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Postal Code</label>
                        <div className="relative">
                            <Mailbox className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                            <input
                                type="text"
                                placeholder="123456"
                                className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-3xl outline-none focus:ring-2 focus:ring-secondary/50 transition-all font-medium"
                                value={postalCode}
                                onChange={(e) => setPostalCode(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="md:col-span-2 space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Country</label>
                        <div className="relative">
                            <Globe className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                            <input
                                type="text"
                                placeholder="India"
                                className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-3xl outline-none focus:ring-2 focus:ring-secondary/50 transition-all font-medium"
                                value={country}
                                onChange={(e) => setCountry(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="md:col-span-2 w-full btn-secondary py-5 rounded-[2rem] flex items-center justify-center space-x-3 text-lg font-bold shadow-secondary/30 mt-6"
                    >
                        <span>Continue to Payment</span>
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default ShippingScreen;
