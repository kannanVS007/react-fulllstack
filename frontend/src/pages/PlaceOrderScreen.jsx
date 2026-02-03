import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { MapPin, CreditCard, ShoppingBag, ArrowRight } from 'lucide-react';
import CheckoutSteps from '../components/CheckoutSteps';
import { createOrder, resetOrder } from '../slices/orderSlice';
import { clearCartItems } from '../slices/cartSlice';
import axios from 'axios';

const PlaceOrderScreen = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart);
    const { userInfo } = useSelector((state) => state.auth);
    const { order, success, error, loading } = useSelector((state) => state.orders);

    const itemsPrice = cart.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shippingPrice = itemsPrice > 999 ? 0 : 99;
    const taxPrice = Number((0.05 * itemsPrice).toFixed(0)); // 5% GST
    const totalPrice = itemsPrice + shippingPrice + taxPrice;

    useEffect(() => {
        if (success) {
            // Razorpay logic here
            handleRazorpayPayment(order.razorpayOrder, order.order._id);
            dispatch(resetOrder());
        }
    }, [success, order, navigate, dispatch]);

    const handleRazorpayPayment = (razorpayOrder, dbOrderId) => {
        const options = {
            key: "rzp_test_your_key_id", // Should be from env
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency,
            name: "KidsJoy E-commerce",
            description: "Order Payment",
            order_id: razorpayOrder.id,
            handler: async function (response) {
                try {
                    const { data } = await axios.post('http://localhost:5000/api/orders/verify', {
                        ...response,
                        orderId: dbOrderId
                    }, {
                        headers: { Authorization: `Bearer ${userInfo.accessToken}` }
                    });
                    dispatch(clearCartItems());
                    navigate('/orders');
                } catch (err) {
                    alert("Payment Verification Failed: " + err.message);
                }
            },
            prefill: {
                name: userInfo.name,
                email: userInfo.email,
            },
            theme: { color: "#FF6F91" },
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    const placeOrderHandler = () => {
        dispatch(createOrder({
            orderItems: cart.cartItems,
            shippingAddress: cart.shippingAddress,
            paymentMethod: cart.paymentMethod,
            itemsPrice,
            shippingPrice,
            taxPrice,
            totalPrice,
        }));
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-16">
            <CheckoutSteps step1 step2 step3 step4 />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                    {/* Shipping Info */}
                    <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-50 flex items-start space-x-6">
                        <div className="w-16 h-16 bg-secondary/10 rounded-3xl flex items-center justify-center text-secondary shrink-0">
                            <MapPin className="w-8 h-8" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-2xl font-bubble text-gray-900">Shipping To</h3>
                            <p className="text-gray-500">
                                {cart.shippingAddress.address}, {cart.shippingAddress.city}, {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
                            </p>
                        </div>
                    </div>

                    {/* Payment Info */}
                    <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-50 flex items-start space-x-6">
                        <div className="w-16 h-16 bg-accent/10 rounded-3xl flex items-center justify-center text-accent-dark shrink-0">
                            <CreditCard className="w-8 h-8" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-2xl font-bubble text-gray-900">Payment Method</h3>
                            <p className="text-gray-500">{cart.paymentMethod}</p>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-50 space-y-6">
                        <div className="flex items-center space-x-4 border-b border-gray-50 pb-6">
                            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                <ShoppingBag className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bubble text-gray-900">Magic Loot</h3>
                        </div>
                        <div className="space-y-6">
                            {cart.cartItems.map((item, idx) => (
                                <div key={idx} className="flex items-center space-x-6">
                                    <img src={item.image} className="w-20 h-20 rounded-2xl object-cover" />
                                    <div className="flex-grow">
                                        <Link to={`/product/${item._id}`} className="font-bubble text-lg text-gray-800 hover:text-primary transition-colors">{item.name}</Link>
                                        <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">{item.qty} x ₹{item.price}</p>
                                    </div>
                                    <p className="text-xl font-bubble text-gray-900">₹{item.qty * item.price}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-50 space-y-6 sticky top-24">
                        <h3 className="text-2xl font-bubble text-gray-900 border-b border-gray-50 pb-4">Order Totals</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between text-gray-500 font-medium">
                                <span>Magic Items</span>
                                <span>₹{itemsPrice}</span>
                            </div>
                            <div className="flex justify-between text-gray-500 font-medium">
                                <span>Shipping</span>
                                <span>₹{shippingPrice}</span>
                            </div>
                            <div className="flex justify-between text-gray-500 font-medium">
                                <span>GST (5%)</span>
                                <span>₹{taxPrice}</span>
                            </div>
                            <div className="pt-4 border-t border-gray-50 flex justify-between items-end">
                                <span className="font-bubble text-xl text-gray-900">Grand Total</span>
                                <span className="text-4xl font-bubble text-primary">₹{totalPrice}</span>
                            </div>
                        </div>

                        {error && <div className="text-red-500 text-xs font-bold text-center">{error}</div>}

                        <button
                            onClick={placeOrderHandler}
                            disabled={cart.cartItems.length === 0 || loading}
                            className="w-full btn-primary py-5 rounded-[2rem] flex items-center justify-center space-x-3 text-lg font-bold shadow-primary/30"
                        >
                            <span className="text-xl font-bold">₹</span>
                            <span>{loading ? 'Processing...' : 'Pay with Razorpay'}</span>
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaceOrderScreen;
