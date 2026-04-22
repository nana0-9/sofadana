import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-background" style={{ backgroundImage: "url('/images/hero.png')" }}></div>
            <div className="hero-overlay"></div>

            <div className="container hero-content">
                <div className="hero-subtitle">SOFA DANA EXCLUSIVE</div>
                <h1>Kiến tạo không gian<br /><span className="text-gradient">Đẳng cấp & Sang trọng</span></h1>
                <p className="mt-4">Nội Thất Sofa Dana tự hào mang lại cho khách hàng những dòng sản phẩm nội ngoại thất đáp ứng tối đa sự tiện nghi và tinh tế trong từng chi tiết.</p>

                <div className="hero-actions flex gap-4 mt-8">
                    <a href="#about" className="btn btn-glow">Khám phá ngay <span className="arrow-icon">→</span></a>
                </div>
            </div>


        </section>
    )
}
export default Hero;
