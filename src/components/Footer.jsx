import { MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer bg-dark text-white">
            <div className="container grid grid-cols-3 gap-8 py-12">
                <div className="footer-col">
                    <h2 className="text-primary mb-4" style={{marginBottom: '1rem'}}>SOFA DANA</h2>
                    <p className="text-muted" style={{maxWidth: '80%'}}>Mang vẻ đẹp, tiện nghi và sự tinh tế đến từng ngóc ngách trong không gian sống của bạn.</p>
                </div>
                <div className="footer-col">
                    <h3 className="mb-4" style={{marginBottom: '1rem', color: '#fff'}}>Liên Hệ</h3>
                    <ul className="contact-list">
                        <li className="flex gap-4 mb-3" style={{marginBottom: '0.75rem'}}>
                            <MapPin className="text-primary" size={24} style={{flexShrink: 0, marginTop: '2px'}} />
                            <span className="text-muted">129B Nguyễn Thị Kiêu, P.Thới An, Q12 Tp. Hồ Chí Minh <br/>(Trụ sở chính Sơn Kim chuyển giao)</span>
                        </li>
                        <li className="flex gap-4 mb-3" style={{marginBottom: '0.75rem'}}>
                            <Phone className="text-primary" size={20} />
                            <span className="text-muted">0932 103 109 - 0983 323 329</span>
                        </li>
                        <li className="flex gap-4 mb-3" style={{marginBottom: '0.75rem'}}>
                            <Mail className="text-primary" size={20} />
                            <span className="text-muted">contact@sofadana.com</span>
                        </li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h3 className="mb-4" style={{marginBottom: '1rem', color: '#fff'}}>Chính Sách</h3>
                    <ul className="footer-links">
                        <li><a href="#">Chính sách giao hàng</a></li>
                        <li><a href="#">Chính sách bảo hành</a></li>
                        <li><a href="#">Đổi trả / hoàn tiền</a></li>
                        <li><a href="#">Hướng dẫn mua hàng</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom text-center py-4 border-t" style={{paddingTop: '1rem', paddingBottom: '1rem', borderTop: '1px solid #333', textAlign: 'center'}}>
                <p className="text-muted">&copy; {new Date().getFullYear()} Sofa Dana (Opr. Sơn Kim). All rights reserved.</p>
            </div>
        </footer>
    )
}
export default Footer;
