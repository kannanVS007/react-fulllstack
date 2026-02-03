import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bubble text-xl">K</div>
                            <span className="text-xl font-bubble text-primary-dark">KidsJoy</span>
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Bringing smiles to your little ones with premium, safe, and fun toys and clothing. Quality you can trust.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bubble text-lg text-gray-800 mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link to="/shop" className="text-gray-500 hover:text-primary transition-colors">Shop All</Link></li>
                            <li><Link to="/categories" className="text-gray-500 hover:text-primary transition-colors">Categories</Link></li>
                            <li><Link to="/new-arrivals" className="text-gray-500 hover:text-primary transition-colors">New Arrivals</Link></li>
                            <li><Link to="/sale" className="text-gray-500 hover:text-primary transition-colors">Sale</Link></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="font-bubble text-lg text-gray-800 mb-6">Support</h4>
                        <ul className="space-y-3">
                            <li><Link to="/contact" className="text-gray-500 hover:text-primary transition-colors">Contact Us</Link></li>
                            <li><Link to="/shipping" className="text-gray-500 hover:text-primary transition-colors">Shipping Policy</Link></li>
                            <li><Link to="/returns" className="text-gray-500 hover:text-primary transition-colors">Returns & Refunds</Link></li>
                            <li><Link to="/faq" className="text-gray-500 hover:text-primary transition-colors">FAQs</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-bubble text-lg text-gray-800 mb-6">Get in Touch</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-gray-500">
                                <MapPin className="w-5 h-5 text-primary shrink-0" />
                                <span className="text-sm">123 Kids Street, Magic Land, Wonderland - 560001</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-500">
                                <Phone className="w-5 h-5 text-primary shrink-0" />
                                <span className="text-sm">+91 98765 43210</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-500">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <span className="text-sm">hello@kidsjoy.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-gray-400 text-xs text-center">
                    <p>&copy; {new Date().getFullYear()} KidsJoy E-commerce. All rights reserved.</p>
                    <div className="flex space-x-6">
                        <Link to="/privacy" className="hover:text-primary">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-primary">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
