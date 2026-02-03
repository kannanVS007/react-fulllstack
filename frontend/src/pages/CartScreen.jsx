import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ArrowRight, ShoppingBag, ShoppingCart } from 'lucide-react';
import { addToCart, removeFromCart } from '../slices/cartSlice';

const CartScreen = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { cartItems } = useSelector((state) => state.cart);

    const removeFromCartHandler = (id) => {
        dispatch(removeFromCart(id));
    };

    const checkoutHandler = () => {
        navigate('/login?redirect=/shipping');
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex items-center space-x-4 mb-12">
                <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary">
                    <ShoppingBag className="w-8 h-8" />
                </div>
                <h1 className="text-5xl font-bubble text-gray-900">Your Shopping Bag</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    {cartItems.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="bg-white p-16 rounded-[3rem] text-center space-y-6 border border-dashed border-gray-200"
                        >
                            <div className="text-8xl">🧸</div>
                            <h2 className="text-3xl font-bubble text-gray-800">Your bag is empty!</h2>
                            <p className="text-gray-500">Looks like you haven't added any magic yet.</p>
                            <Link to="/" className="btn-primary inline-flex py-4 px-10">Start Shopping</Link>
                        </motion.div>
                    ) : (
                        <div className="space-y-6">
                            <AnimatePresence>
                                {cartItems.map((item) => (
                                    <motion.div
                                        key={item._id}
                                        layout
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-50 flex items-center gap-6"
                                    >
                                        <div className="w-32 h-32 rounded-3xl overflow-hidden shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>

                                        <div className="flex-grow">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{item.category}</p>
                                                    <Link to={`/product/${item._id}`} className="text-xl font-bubble text-gray-800 hover:text-primary transition-colors">
                                                        {item.name}
                                                    </Link>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCartHandler(item._id)}
                                                    className="text-gray-300 hover:text-red-500 transition-colors p-2"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>

                                            <div className="flex justify-between items-end mt-4">
                                                <div className="flex items-center bg-gray-50 rounded-xl p-1">
                                                    <button
                                                        onClick={() => dispatch(addToCart({ ...item, qty: Math.max(1, item.qty - 1) }))}
                                                        className="w-8 h-8 flex items-center justify-center font-bold"
                                                    >
                                                        -
                                                    </button>
                                                    <span className="w-10 text-center font-bold text-sm">{item.qty}</span>
                                                    <button
                                                        onClick={() => dispatch(addToCart({ ...item, qty: Math.min(item.countInStock, item.qty + 1) }))}
                                                        className="w-8 h-8 flex items-center justify-center font-bold"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                                <p className="text-2xl font-bubble text-secondary-dark leading-none">₹{item.price * item.qty}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}
                </div>

                {/* Summary */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-50 space-y-6">
                        <h3 className="text-2xl font-bubble text-gray-900 border-b border-gray-50 pb-4">Order Summary</h3>

                        <div className="space-y-4">
                            <div className="flex justify-between text-gray-500 font-medium">
                                <span>Items ({cartItems.reduce((acc, item) => acc + item.qty, 0)})</span>
                                <span>₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0)}</span>
                            </div>
                            <div className="flex justify-between text-gray-500 font-medium">
                                <span>Shipping</span>
                                <span className="text-green-500 font-bold uppercase text-xs">Free</span>
                            </div>
                            <div className="flex justify-between text-gray-500 font-medium">
                                <span>Tax (Included)</span>
                                <span>₹0</span>
                            </div>
                            <div className="pt-4 border-t border-gray-50 flex justify-between items-end">
                                <span className="font-bubble text-xl text-gray-900">Total Price</span>
                                <span className="text-4xl font-bubble text-primary">
                                    ₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0)}
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={checkoutHandler}
                            disabled={cartItems.length === 0}
                            className="w-full btn-primary py-5 rounded-[2rem] flex items-center justify-center space-x-3 text-lg font-bold shadow-primary/30"
                        >
                            <span>Checkout</span>
                            <ArrowRight className="w-5 h-5" />
                        </button>

                        <p className="text-center text-xs text-gray-400 font-medium">Secure Payment powered by Razorpay</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartScreen;
