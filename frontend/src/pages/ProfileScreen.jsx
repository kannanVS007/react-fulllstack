import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Box, Package, User, Mail, Shield } from 'lucide-react';
import { getMyOrders } from '../slices/orderListMySlice';

const ProfileScreen = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const dispatch = useDispatch();
    const { userInfo } = useSelector((state) => state.auth);
    const { orders, loading, error } = useSelector((state) => state.orderListMy);

    useEffect(() => {
        if (userInfo) {
            setName(userInfo.name);
            setEmail(userInfo.email);
        }
        dispatch(getMyOrders());
    }, [dispatch, userInfo]);

    return (
        <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                {/* Sidebar Info */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-50 text-center">
                        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6 text-4xl font-bubble">
                            {userInfo?.name.charAt(0)}
                        </div>
                        <h2 className="text-2xl font-bubble text-gray-900">{name}</h2>
                        <p className="text-gray-500 text-sm mb-6">{email}</p>
                        {userInfo?.isAdmin && (
                            <div className="inline-flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-full text-accent-dark font-bold text-xs">
                                <Shield className="w-4 h-4" />
                                <span>Magic Master (Admin)</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Orders List */}
                <div className="lg:col-span-3 space-y-8">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary">
                            <Package className="w-6 h-6" />
                        </div>
                        <h2 className="text-4xl font-bubble text-gray-900">Your Magic Orders</h2>
                    </div>

                    {loading ? (
                        <div className="animate-pulse space-y-4">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="h-32 bg-gray-100 rounded-[2.5rem]" />
                            ))}
                        </div>
                    ) : error ? (
                        <div className="bg-red-50 text-red-500 p-8 rounded-[2.5rem] text-center font-bold">{error}</div>
                    ) : orders.length === 0 ? (
                        <div className="bg-white p-16 rounded-[3rem] text-center space-y-6 border border-dashed border-gray-200">
                            <div className="text-8xl">📦</div>
                            <h2 className="text-3xl font-bubble text-gray-800">No orders yet!</h2>
                            <p className="text-gray-500">Your first magic parcel is waiting to be sent.</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {orders.map((order) => (
                                <motion.div
                                    key={order._id}
                                    whileHover={{ scale: 1.01 }}
                                    className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-6"
                                >
                                    <div className="space-y-1">
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Order ID: #{order._id.slice(-6)}</p>
                                        <h3 className="text-xl font-bubble text-gray-800">₹{order.totalPrice}</h3>
                                        <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest ${order.isPaid ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                                            }`}>
                                            {order.isPaid ? 'Paid' : 'Unpaid'}
                                        </div>
                                        <div className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest ${order.isDelivered ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
                                            }`}>
                                            {order.isDelivered ? 'Delivered' : 'Processing'}
                                        </div>
                                        <button className="bg-gray-50 p-4 rounded-2xl text-gray-400 hover:text-primary transition-colors">
                                            <Box className="w-5 h-5" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfileScreen;
