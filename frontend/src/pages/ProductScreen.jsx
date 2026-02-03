import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ChevronLeft, Star, ShoppingCart, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import axios from 'axios';
import { addToCart } from '../slices/cartSlice';

const ProductScreen = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [product, setProduct] = useState({});
    const [qty, setQty] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const addToCartHandler = () => {
        dispatch(addToCart({ ...product, qty }));
        navigate('/cart');
    };

    if (loading) return <div className="pt-40 text-center font-bubble text-2xl">Finding your toy...</div>;
    if (error) return <div className="pt-40 text-center text-red-500">{error}</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary mb-8 transition-colors">
                <ChevronLeft className="w-5 h-5 mr-1" />
                Back to Home
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                {/* Image Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-[3rem] overflow-hidden bg-white shadow-xl border-8 border-white"
                >
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </motion.div>

                {/* Info Section */}
                <div className="space-y-8">
                    <div className="space-y-4">
                        <p className="text-primary font-bold uppercase tracking-widest">{product.category}</p>
                        <h1 className="text-5xl font-bubble text-gray-900 leading-tight">{product.name}</h1>
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1 text-accent-dark">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`w-5 h-5 ${i < product.rating ? 'fill-current' : 'text-gray-200'}`} />
                                ))}
                            </div>
                            <span className="text-gray-400 text-sm font-medium">({product.numReviews} Reviews)</span>
                        </div>
                        <p className="text-4xl font-bubble text-secondary-dark font-bold">₹{product.price}</p>
                    </div>

                    <p className="text-gray-600 leading-relaxed text-lg">
                        {product.description}
                    </p>

                    <div className="space-y-6 pt-6 border-t border-gray-100">
                        <div className="flex items-center space-x-6">
                            <span className="font-bold text-gray-700">Quantity</span>
                            <div className="flex items-center bg-gray-100 rounded-2xl p-1">
                                <button
                                    onClick={() => setQty(Math.max(1, qty - 1))}
                                    className="w-10 h-10 flex items-center justify-center font-bold text-xl hover:text-primary"
                                >
                                    -
                                </button>
                                <span className="w-12 text-center font-bold">{qty}</span>
                                <button
                                    onClick={() => setQty(Math.min(product.countInStock, qty + 1))}
                                    className="w-10 h-10 flex items-center justify-center font-bold text-xl hover:text-primary"
                                >
                                    +
                                </button>
                            </div>
                            <span className="text-sm text-gray-400">
                                {product.countInStock > 0 ? `${product.countInStock} items in stock` : 'Out of stock'}
                            </span>
                        </div>

                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={addToCartHandler}
                            disabled={product.countInStock === 0}
                            className={`w-full py-5 rounded-3xl flex items-center justify-center space-x-3 text-xl font-bold transition-all shadow-xl ${product.countInStock === 0
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    : 'btn-primary shadow-primary/40'
                                }`}
                        >
                            <ShoppingCart className="w-6 h-6" />
                            <span>Add to Cart</span>
                        </motion.button>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-3 gap-4 pt-8">
                        <div className="text-center p-4 bg-gray-50 rounded-2xl space-y-2">
                            <Truck className="w-6 h-6 mx-auto text-secondary" />
                            <p className="text-[10px] font-bold uppercase text-gray-400">Free Shipping</p>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-2xl space-y-2">
                            <ShieldCheck className="w-6 h-6 mx-auto text-secondary" />
                            <p className="text-[10px] font-bold uppercase text-gray-400">100% Secure</p>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-2xl space-y-2">
                            <RotateCcw className="w-6 h-6 mx-auto text-secondary" />
                            <p className="text-[10px] font-bold uppercase text-gray-400">Easy Return</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductScreen;
