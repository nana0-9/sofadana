import { useEffect, useRef, useState } from 'react';
import './AboutUs.css';

const AboutUs = () => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect(); // Chỉ chạy 1 lần khi cuộn tới
                }
            },
            { threshold: 0.2 } // Kích hoạt khi thấy 20% thẻ
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section id="about" className={`about-section ${isVisible ? 'is-visible' : ''}`} ref={sectionRef}>
            <div className="container grid grid-cols-2 gap-8 items-center">
                <div className="about-image-wrapper">
                    <img src="/images/cafe.png" alt="Sofa Dana Interior" className="about-image" />
                    <div className="experience-badge bg-primary">
                        <h3>10+</h3>
                        <p>Năm Kinh Nghiệm</p>
                    </div>
                </div>
                <div className="about-text">
                    <h4 className="text-primary subtitle">Về Chúng Tôi</h4>
                    <h2><span className="text-gradient">Sofa Dana</span> - Chuyên Gia Nội Thất Hiện Đại</h2>
                    <p className="p-desc" style={{ marginTop: '1rem', color: 'var(--color-text-muted)' }}>
                        Cuộc sống hiện đại kéo theo nhu cầu của con người ngày càng đa dạng và cầu kỳ hơn. Không chỉ dừng lại ở việc đặt những món đồ nội thất một cách máy móc, tính thẩm mỹ và sự hài hòa luôn được đặt lên hàng đầu.
                    </p>
                    <p className="p-desc" style={{ marginTop: '1rem', color: 'var(--color-text-muted)' }}>
                        Đến với <strong>Sofa Dana</strong> (Kế thừa từ tinh hoa của Nội Thất Sơn Kim), bạn sẽ được trải nghiệm các dòng sản phẩm mẫu mã đa dạng. Với đội ngũ kiến trúc sư tay nghề cao, chúng tôi cam kết quy trình lắp đặt chuyên nghiệp và kiểm soát chất lượng khắt khe nhất.
                    </p>
                    <ul className="core-values" style={{ marginTop: '1.5rem' }}>
                        <li><span className="check">✓</span> Uy Tín - Đồng hành cùng hàng ngàn dự án</li>
                        <li><span className="check">✓</span> Chất Lượng - Kiểm duyệt khắt khe</li>
                        <li><span className="check">✓</span> Sáng Tạo - Dẫn đầu xu hướng thiết kế</li>
                    </ul>
                </div>
            </div>
        </section>
    )
}
export default AboutUs;
