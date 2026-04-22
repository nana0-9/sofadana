import React, { useState } from 'react';
import { ShoppingBag, Trash2, Plus, Minus, CreditCard, ChevronLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Checkout.css';

const Checkout = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
    const [isOrdered, setIsOrdered] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        note: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const orderData = {
            customer: formData,
            items: cartItems.map(item => ({
                productId: item._id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image
            })),
            totalAmount: getCartTotal()
        };

        try {
            const response = await fetch("http://localhost:3000/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(orderData)
            });

            if (response.ok) {
                setIsOrdered(true);
                clearCart();
                window.scrollTo(0, 0);
            } else {
                alert("Có lỗi xảy ra khi đặt hàng. Vui lòng thử lại!");
            }
        } catch (error) {
            console.error("Lỗi:", error);
            alert("Không thể kết nối đến server. Vui lòng kiểm tra lại!");
        }
    };

    if (isOrdered) {
        return (
            <>
                <Navbar />
                <main className="checkout-main">
                    <div className="container">
                        <div className="summary-card success-card">
                            <div className="success-icon">
                                <CheckCircle size={48} />
                            </div>
                            <h2>Đặt hàng thành công!</h2>
                            <p>Cảm ơn bạn đã tin tưởng Sofadana. Chúng tôi sẽ liên hệ sớm nhất để xác nhận đơn hàng.</p>
                            <Link to="/products" className="continue-shopping" style={{ marginTop: '20px' }}>
                                Tiếp tục mua sắm
                            </Link>
                        </div>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className="checkout-main">
                <div className="container">
                    <Link to="/products" className="flex items-center gap-2 text-gray mb-6" style={{ textDecoration: 'none', color: '#64748b' }}>
                        <ChevronLeft size={18} /> Quay lại cửa hàng
                    </Link>

                    <h1 className="hero-title" style={{ color: 'var(--color-secondary)', fontSize: '32px' }}>Giỏ hàng của bạn</h1>

                    {cartItems.length === 0 ? (
                        <div className="summary-card empty-cart">
                            <ShoppingBag size={64} color="#e2e8f0" />
                            <h2>Giỏ hàng trống</h2>
                            <p>Hiện chưa có sản phẩm nào trong giỏ hàng của bạn.</p>
                            <Link to="/products" className="continue-shopping">Khám phá sản phẩm</Link>
                        </div>
                    ) : (
                        <div className="checkout-grid">
                            {/* Danh sách sản phẩm */}
                            <div className="cart-section">
                                <div className="cart-header">
                                    <h3>Sản phẩm ({cartItems.length})</h3>
                                    <span>Giá tiền</span>
                                </div>
                                <div className="cart-items">
                                    {cartItems.map((item) => (
                                        <div key={item._id} className="cart-item">
                                            <img src={item.image} alt={item.name} className="cart-item-img" />
                                            <div className="cart-item-info">
                                                <p className="cart-item-category">{item.category}</p>
                                                <h4 className="cart-item-name">{item.name}</h4>
                                                <div className="cart-item-price">
                                                    {item.price?.toLocaleString()} đ
                                                </div>
                                            </div>
                                            <div className="cart-item-actions">
                                                <div className="quantity-control">
                                                    <button onClick={() => updateQuantity(item._id, -1)}>
                                                        <Minus size={14} />
                                                    </button>
                                                    <span>{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item._id, 1)}>
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <button className="remove-btn" onClick={() => removeFromCart(item._id)}>
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Summary & Form */}
                            <div className="order-panel">
                                <div className="summary-card">
                                    <h3 className="card-title"><CreditCard size={20} /> Tóm tắt đơn hàng</h3>
                                    <div className="summary-row">
                                        <span>Tạm tính</span>
                                        <span>{getCartTotal().toLocaleString()} đ</span>
                                    </div>
                                    <div className="summary-row">
                                        <span>Vận chuyển</span>
                                        <span style={{ color: '#10b981', fontWeight: 600 }}>Miễn phí</span>
                                    </div>
                                    <div className="summary-total">
                                        <span>Tổng cộng</span>
                                        <span>{getCartTotal().toLocaleString()} đ</span>
                                    </div>
                                </div>

                                <div className="form-card">
                                    <h3 className="card-title">Thông tin giao hàng</h3>
                                    <form className="checkout-form" onSubmit={handleSubmit}>
                                        <div className="form-group">
                                            <label>Họ và tên</label>
                                            <input 
                                                type="text" 
                                                name="name"
                                                required 
                                                placeholder="VD: Nguyễn Văn A"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Số điện thoại</label>
                                            <input 
                                                type="tel" 
                                                name="phone"
                                                required 
                                                placeholder="VD: 09xx xxx xxx"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Địa chỉ nhận hàng</label>
                                            <textarea 
                                                name="address"
                                                required 
                                                rows="3" 
                                                placeholder="Số nhà, tên đường, phường/xã..."
                                                value={formData.address}
                                                onChange={handleInputChange}
                                            ></textarea>
                                        </div>
                                        <div className="form-group">
                                            <label>Ghi chú (tùy chọn)</label>
                                            <input 
                                                type="text" 
                                                name="note"
                                                placeholder="VD: Giao giờ hành chính"
                                                value={formData.note}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <button type="submit" className="order-btn">
                                            Xác nhận đặt hàng
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Checkout;
