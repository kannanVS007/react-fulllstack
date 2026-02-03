import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../slices/cartSlice';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        dispatch(addToCart({ ...product, qty: 1 }));
    };

    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
        >
            <div className="relative aspect-square overflow-hidden bg-gray-50">
                <Link to={`/product/${product._id}`}>
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                </Link>
                <button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors shadow-sm">
                    <Heart className="w-5 h-5" />
                </button>
                {product.countInStock === 0 && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="bg-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-gray-900">Out of Stock</span>
                    </div>
                )}
            </div>

            <div className="p-6 space-y-3">
                <div className="flex justify-between items-start">
                    <p className="text-xs text-primary font-bold uppercase tracking-widest">{product.category}</p>
                    <div className="flex items-center space-x-1 text-accent-dark">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-xs font-bold">{product.rating}</span>
                    </div>
                </div>

                <Link to={`/product/${product._id}`}>
                    <h3 className="text-xl font-bubble text-gray-800 line-clamp-1 group-hover:text-primary transition-colors">
                        {product.name}
                    </h3>
                </Link>

                <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">
                    {product.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <span className="text-2xl font-bubble text-secondary-dark">₹{product.price}</span>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={handleAddToCart}
                        disabled={product.countInStock === 0}
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${product.countInStock === 0
                                ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                                : 'bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary-dark'
                            }`}
                    >
                        <ShoppingCart className="w-5 h-5" />
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
