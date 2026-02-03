import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, User, Menu, X, LogOut, ChevronDown } from 'lucide-react';
import { logout } from '../slices/authSlice';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const { cartItems } = useSelector((state) => state.cart);
    const { userInfo } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-lg border-b border-white/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <motion.div
                            whileHover={{ rotate: 10, scale: 1.1 }}
                            className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bubble text-2xl"
                        >
                            K
                        </motion.div>
                        <span className="text-2xl font-bubble text-primary-dark">KidsJoy</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/shop" className="text-gray-600 hover:text-primary transition-colors font-medium">Shop</Link>
                        <Link to="/categories" className="text-gray-600 hover:text-primary transition-colors font-medium">Categories</Link>

                        <Link to="/cart" className="relative group">
                            <ShoppingCart className="w-6 h-6 text-gray-600 group-hover:text-primary transition-colors" />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                    {cartItems.reduce((a, c) => a + c.qty, 0)}
                                </span>
                            )}
                        </Link>

                        {userInfo ? (
                            <div className="relative">
                                <button
                                    onClick={() => setProfileOpen(!profileOpen)}
                                    className="flex items-center space-x-1 text-gray-600 hover:text-primary transition-colors font-medium"
                                >
                                    <User className="w-6 h-6" />
                                    <span>{userInfo.name.split(' ')[0]}</span>
                                    <ChevronDown className={`w-4 h-4 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {profileOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl py-2 border border-gray-100 overflow-hidden"
                                        >
                                            <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-light/20">Profile</Link>
                                            <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-light/20">Orders</Link>
                                            {userInfo.isAdmin && (
                                                <Link to="/admin/dashboard" className="block px-4 py-2 text-sm text-primary font-semibold hover:bg-primary-light/20 border-t border-gray-50">Admin Panel</Link>
                                            )}
                                            <button
                                                onClick={logoutHandler}
                                                className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center space-x-2 border-t border-gray-50"
                                            >
                                                <LogOut className="w-4 h-4" />
                                                <span>Logout</span>
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <Link to="/login" className="btn-primary">Login</Link>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-primary focus:outline-none"
                        >
                            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-1">
                            <Link to="/shop" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-primary-light/20 rounded-xl">Shop</Link>
                            <Link to="/categories" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-primary-light/20 rounded-xl">Categories</Link>
                            <Link to="/cart" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-primary-light/20 rounded-xl">Cart ({cartItems.length})</Link>
                            {userInfo ? (
                                <>
                                    <Link to="/profile" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-primary-light/20 rounded-xl">Profile</Link>
                                    <button onClick={logoutHandler} className="w-full text-left px-3 py-3 text-base font-medium text-red-500 hover:bg-red-50 rounded-xl">Logout</button>
                                </>
                            ) : (
                                <Link to="/login" className="block px-3 py-3 text-center btn-primary">Login</Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
