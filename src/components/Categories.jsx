import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import "./Categories.css";

const Categories = () => {
    const [products, setProducts] = useState([]);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    // gọi API từ backend
    useEffect(() => {
        fetch("http://localhost:3000/products")
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.log(err));
    }, []);

    // Intersection Observer để trigger animation khi scroll tới
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    return (
        <section id="products" className="categories-section bg-light" ref={sectionRef}>
            <div className="container text-center">
                <h4 className="text-primary subtitle">Sản Phẩm Cốt Lõi</h4>
                <h2>Danh Mục Nổi Bật</h2>

                <div
                    className="grid grid-cols-3 gap-8"
                    style={{ marginTop: "3rem" }}
                >
                    {products.slice(0, 3).map((item, index) => (
                        <div
                            key={item._id}
                            className={`category-card ${isVisible ? "animate" : ""}`}
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >

                            <div className="card-img-wrapper">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    loading="lazy"
                                />
                            </div>

                            <div className="card-content">
                                <h3>{item.name}</h3>

                                {/* thêm giá */}
                                <p style={{ marginTop: "0.5rem" }}>
                                    {item.price?.toLocaleString()} VND
                                </p>

                                <Link
                                    to={`/product/${item._id}`}
                                    className="text-primary flex items-center justify-center gap-2"
                                    style={{ marginTop: "0.5rem", fontWeight: 500 }}
                                >
                                    Xem chi tiết <span>→</span>
                                </Link>
                            </div>

                        </div>
                    ))}
                </div>

                <div style={{ marginTop: "3rem" }}>
                    <Link
                        to="/products"
                        className="btn-primary"
                        style={{
                            display: "inline-block",
                            textDecoration: "none",
                            padding: "12px 30px",
                            borderRadius: "30px",
                            fontWeight: 600,
                            transition: "0.3s ease"
                        }}
                    >
                        Xem thêm tất cả sản phẩm
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Categories;