import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { listProducts } from '../slices/productSlice';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import Message from '../components/Message';
import { AlertTriangle } from 'lucide-react';

const HomeScreen = () => {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(listProducts());
    }, [dispatch]);

    return (
        <div className="space-y-20 pb-20">
            <Hero />

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0 text-center md:text-left">
                    <div className="space-y-2">
                        <h2 className="text-4xl md:text-5xl font-bubble text-gray-900 line-height-[1.2]">
                            Latest <span className="text-primary">Magic</span> for Kids
                        </h2>
                        <p className="text-gray-500 max-w-lg">
                            Explore our newest arrivals, from educational toys to adorable fashion.
                        </p>
                    </div>
                    <button className="text-secondary font-bold hover:underline">View All Products &rarr;</button>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    </div>
                ) : error ? (
                    <Message variant="danger">
                        <div className="flex flex-col items-center space-y-2">
                            <AlertTriangle className="w-8 h-8 mb-2" />
                            <p className="font-bold">Error Loading Products</p>
                            <p className="text-sm opacity-90">{typeof error === 'string' ? error : 'Something went wrong while fetching products.'}</p>
                        </div>
                    </Message>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                    >
                        {products.slice(0, 8).map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </motion.div>
                )}
            </section>

            {/* Benefits Section */}
            <section className="bg-secondary/5 py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { icon: '🚚', title: 'Free Delivery', desc: 'On orders over ₹999' },
                            { icon: '🛡️', title: 'Secure Payment', desc: 'Trusted Razorpay checkout' },
                            { icon: '🔄', title: 'Easy Returns', desc: '30-day return policy' }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ scale: 1.05 }}
                                className="bg-white p-8 rounded-[2rem] shadow-sm text-center space-y-4"
                            >
                                <div className="text-5xl">{item.icon}</div>
                                <h3 className="text-xl font-bubble">{item.title}</h3>
                                <p className="text-gray-500 text-sm">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomeScreen;
