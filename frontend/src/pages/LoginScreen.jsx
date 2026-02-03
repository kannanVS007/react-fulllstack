import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import axios from 'axios';
import { setCredentials } from '../slices/authSlice';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { search } = useLocation();
    const redirect = new URLSearchParams(search).get('redirect') || '/';

    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        if (userInfo) {
            navigate(redirect);
        }
    }, [navigate, redirect, userInfo]);

    const submitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const { data } = await axios.post('http://localhost:5000/api/users/login', { email, password });
            dispatch(setCredentials(data));
            navigate(redirect);
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white p-12 rounded-[3.5rem] shadow-2xl border border-gray-50"
            >
                <div className="text-center space-y-4 mb-10">
                    <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary mx-auto mb-6">
                        <LogIn className="w-10 h-10" />
                    </div>
                    <h2 className="text-4xl font-bubble text-gray-900">Welcome Back!</h2>
                    <p className="text-gray-500 font-medium">Log in to continue your adventure.</p>
                </div>

                {error && <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-center mb-6 text-sm font-bold">{error}</div>}

                <form onSubmit={submitHandler} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                            <input
                                type="email"
                                placeholder="john@example.com"
                                className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-3xl outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-3xl outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-5 rounded-[2rem] flex items-center justify-center space-x-3 text-lg font-bold shadow-primary/30 mt-8"
                    >
                        {loading ? <span>Flying in...</span> : (
                            <>
                                <span>Login</span>
                                <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-gray-500 font-medium">
                        New Explorer? <Link to={`/register?redirect=${redirect}`} className="text-primary font-bold hover:underline">Register Now</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default LoginScreen;
