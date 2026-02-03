import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
            {/* Background Decorative Shapes */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-primary-light/20 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary-light/20 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-8"
                >
                    <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full text-primary font-semibold text-sm">
                        <Sparkles className="w-4 h-4" />
                        <span>Premium Kids Collection 2026</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-bubble text-gray-900 leading-[1.1]">
                        Where Every <span className="text-primary">Toy</span> Tells A <span className="text-secondary">Story</span>
                    </h1>

                    <p className="text-xl text-gray-600 max-w-xl leading-relaxed">
                        Discover a magical world of toys, clothing, and accessories designed to spark imagination and bring endless joy to your little ones.
                    </p>

                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                        <Link to="/shop" className="btn-primary py-4 px-10 text-lg flex items-center justify-center group">
                            Shop Now
                            <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/categories" className="btn-secondary py-4 px-10 text-lg flex items-center justify-center">
                            Explore More
                        </Link>
                    </div>

                    <div className="flex items-center space-x-8 pt-8 border-t border-gray-100">
                        <div>
                            <p className="text-3xl font-bubble text-primary">10k+</p>
                            <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Happy Kids</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bubble text-secondary">500+</p>
                            <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Premium Brands</p>
                        </div>
                    </div>
                </motion.div>

                {/* Right Content - Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative"
                >
                    <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
                        <img
                            src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=1475&auto=format&fit=crop"
                            alt="Happy kids playing"
                            className="w-full h-[600px] object-cover"
                        />
                    </div>

                    {/* Floating Element 1 */}
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-10 -right-10 z-20 bg-white p-6 rounded-3xl shadow-xl flex items-center space-x-4 border border-gray-100"
                    >
                        <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center text-white text-2xl">🧸</div>
                        <div>
                            <p className="text-xs text-gray-400 font-bold uppercase">Trending</p>
                            <p className="font-bubble text-lg">Magic Bear</p>
                        </div>
                    </motion.div>

                    {/* Floating Element 2 */}
                    <motion.div
                        animate={{ y: [0, 20, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute -bottom-10 -left-10 z-20 bg-white p-6 rounded-3xl shadow-xl flex items-center space-x-4 border border-gray-100"
                    >
                        <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-white text-2xl">🎨</div>
                        <div>
                            <p className="text-xs text-gray-400 font-bold uppercase">Creative</p>
                            <p className="font-bubble text-lg">Art Set</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
