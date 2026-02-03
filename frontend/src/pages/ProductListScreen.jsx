import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Package, Search, AlertTriangle } from 'lucide-react';
import { listProducts } from '../slices/productSlice';
import Message from '../components/Message';

const ProductListScreen = () => {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(listProducts());
    }, [dispatch]);

    const deleteHandler = (id) => {
        if (window.confirm('Are you sure you want to delete this magic item?')) {
            // Delete logic here
            alert('Delete feature coming soon!');
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary">
                        <Package className="w-8 h-8" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bubble text-gray-900">Product Vault</h1>
                </div>

                <button className="btn-primary py-4 px-8 flex items-center space-x-2">
                    <Plus className="w-5 h-5" />
                    <span>Add New Toy</span>
                </button>
            </div>

            <div className="bg-white rounded-[3rem] shadow-xl border border-gray-50 overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex items-center bg-gray-50/50">
                    <div className="relative flex-grow max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search items..."
                            className="w-full pl-12 pr-6 py-3 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/30"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">
                                <th className="px-8 py-6">Product</th>
                                <th className="px-8 py-6">Category</th>
                                <th className="px-8 py-6">Price</th>
                                <th className="px-8 py-6">Stock</th>
                                <th className="px-8 py-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" className="p-20 text-center font-bubble text-xl">Loading vault...</td></tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan="5" className="p-12">
                                        <Message variant="danger">
                                            <div className="flex flex-col items-center text-center space-y-4">
                                                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-500">
                                                    <AlertTriangle className="w-8 h-8" />
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-bold mb-2">Connection Issue Detected</h3>
                                                    <p className="text-red-600/80 max-w-md mx-auto">
                                                        {error === 'Network Error'
                                                            ? "Whoops! We can't reach the toy vault right now. Please check if your backend server is running on port 5000."
                                                            : error.includes('ECONNREFUSED')
                                                                ? "Database Connection Failed. Please make sure MongoDB is running on your machine."
                                                                : error}
                                                    </p>
                                                </div>
                                            </div>
                                        </Message>
                                    </td>
                                </tr>
                            ) : products.length === 0 ? (
                                <tr><td colSpan="5" className="p-20 text-center font-bubble text-xl">No products found in the vault.</td></tr>
                            ) : products.map((product) => (
                                <tr key={product._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center space-x-4">
                                            <img src={product.image} className="w-12 h-12 rounded-xl object-cover" />
                                            <span className="font-bubble text-lg text-gray-800">{product.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-sm font-bold text-primary">{product.category}</td>
                                    <td className="px-8 py-6 font-bubble text-lg text-secondary-dark">₹{product.price}</td>
                                    <td className="px-8 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${product.countInStock > 10 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                                            }`}>
                                            {product.countInStock} In Stock
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex justify-end space-x-2">
                                            <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-secondary transition-colors">
                                                <Edit className="w-5 h-5" />
                                            </button>
                                            <button
                                                onClick={() => deleteHandler(product._id)}
                                                className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProductListScreen;
