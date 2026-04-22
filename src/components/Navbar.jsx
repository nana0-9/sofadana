import { Phone, Search, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
    const { getCartCount } = useCart();
    return (
        <header className="navbar glass">
            <div className="container flex justify-between items-center h-full">
                <div className="logo text-secondary">
                    <Link to="/" style={{ fontSize: '1.8rem', letterSpacing: '1px', fontWeight: '700', textDecoration: 'none', color: 'inherit' }}>SOFA DANA</Link>
                </div>
                <nav className="nav-links hidden-mobile">
                    <Link to="/">Trang chủ</Link>
                    <a href="/#about">Về chúng tôi</a>
                    <Link to="/products">Sản phẩm</Link>
                    <a href="/#promotion">Khuyến mãi</a>
                    <a href="/#news">Tin tức</a>
                </nav>
                <div className="nav-actions flex items-center gap-4">
                    <a href="tel:0932103109" className="flex items-center gap-2 text-primary font-medium hidden-mobile">
                        <Phone size={18} /> 0932 103 109
                    </a>
                    <button><Search size={22} color="var(--color-secondary)" /></button>
                    <Link to="/checkout" className="cart-link">
                        <button className="relative">
                            <ShoppingBag size={22} color="var(--color-secondary)" />
                            {getCartCount() > 0 && (
                                <span className="cart-badge">{getCartCount()}</span>
                            )}
                        </button>
                    </Link>
                </div>
            </div>
        </header>
    )
}
export default Navbar;
