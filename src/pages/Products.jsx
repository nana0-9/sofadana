import { useEffect, useState, useRef } from "react";
import { Search, Filter, ShoppingCart, Heart, Check } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import "./Products.css";

// Component con để xử lý hiệu ứng hiện ra khi scroll tới
const ProductCard = ({ item, index }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isAdded, setIsAdded] = useState(false);
    const { addToCart } = useCart();
    const cardRef = useRef(null);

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

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => {
            if (cardRef.current) {
                observer.unobserve(cardRef.current);
            }
        };
    }, []);

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(item, 1);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    // Tính toán delay dựa trên vị trí để tạo hiệu ứng so le (staggered)
    // Dùng modulo để reset delay mỗi hàng (giả định 4 cột trên desktop)
    const delay = (index % 4) * 0.1;

    return (
        <div
            ref={cardRef}
            className={`product-card-premium ${isVisible ? "animate" : ""}`}
            style={{ animationDelay: `${delay}s` }}
        >
            <div className="product-image-wrapper">
                <div className="product-badges">
                    {item.category && <span className="badge category-badge">{item.category}</span>}
                    {item.stock <= 0 ? (
                        <span className="badge out-of-stock-badge">Hết hàng</span>
                    ) : (
                        <span className="badge new-badge">Mới</span>
                    )}
                </div>

                <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="product-img"
                    onError={(e) => { e.target.src = 'https://placehold.co/600x600?text=SofaDana' }}
                />

                <div className="product-hover-actions">
                    {/* <button className="action-btn"><Heart size={20} /></button> */}
                    <button
                        className={`action-btn primary ${isAdded ? 'added' : ''} ${item.stock <= 0 ? 'disabled' : ''}`}
                        onClick={handleAddToCart}
                        disabled={isAdded || item.stock <= 0}
                    >
                        {item.stock <= 0 ? (
                            "Hết hàng"
                        ) : isAdded ? (
                            <><Check size={20} /> Đã thêm</>
                        ) : (
                            <><ShoppingCart size={20} /> Thêm vào giỏ</>
                        )}
                    </button>
                </div>
            </div>

            <div className="product-details">
                <h3 className="product-name">{item.name}</h3>
                <div className="product-footer">
                    <p className="product-price">
                        {item.price?.toLocaleString()} <span>VND</span>
                    </p>
                    <Link to={`/product/${item._id}`} className="view-details-btn" style={{ textDecoration: 'none' }}>Xem chi tiết</Link>
                </div>
            </div>
        </div>
    );
};

function Products() {
    const [products, setProducts] = useState([]);
    const [activeFilter, setActiveFilter] = useState("Tất cả");
    const [showFilter, setShowFilter] = useState(false);
    const [search, setSearch] = useState("");

    // Lấy danh sách sản phẩm từ Backend
    useEffect(() => {
        fetch("http://localhost:3000/products")
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.log(err));
    }, []);

    const categories = [
        "Tất cả",
        ...new Set(products.map(p => p.category).filter(Boolean))
    ];
    const filteredProducts = products.filter(item => {
        const matchCategory =
            activeFilter === "Tất cả" ||
            item.category?.toLowerCase() === activeFilter.toLowerCase();

        const matchSearch =
            item.name?.toLowerCase().includes(search.toLowerCase());

        return matchCategory && matchSearch;
    });
    return (
        <>
            <Navbar />

            <main className="products-main">
                {/* Hero Banner cho trang Sản Phẩm */}
                <section className="products-hero">
                    <div className="hero-overlay"></div>
                    <div className="hero-content">
                        <span className="hero-subtitle">Bộ sưu tập 2026</span>
                        <h1 className="hero-title">Tất Cả Sản Phẩm</h1>
                        <p className="hero-description">
                            Khám phá những thiết kế nội thất tinh tế và sang trọng nhất từ Sofadana,
                            kiến tạo không gian sống hoàn mỹ cho gia đình bạn.
                        </p>
                    </div>
                </section>

                <section className="products-container">

                    {/* Thanh Công Cụ / Bộ Lọc */}
                    <div className="products-toolbar">
                        <div className="toolbar-filters">
                            <button className="filter-main-btn" onClick={() => setShowFilter(true)}>
                                <Filter size={18} /> Danh mục
                            </button>
                        </div>

                        {/* FILTER PANEL */}
                        {showFilter && (
                            <div className="filter-overlay" onClick={() => setShowFilter(false)}>
                                <div className="filter-panel" onClick={(e) => e.stopPropagation()}>
                                    <h3>Chọn danh mục</h3>

                                    <div className="filter-list">
                                        {categories.map(cat => (
                                            <div
                                                key={cat}
                                                className={`filter-option ${activeFilter === cat ? "active" : ""}`}
                                                onClick={() => {
                                                    setActiveFilter(cat);
                                                    setShowFilter(false);
                                                }}
                                            >
                                                {cat}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                        <div className="toolbar-search">
                            <Search size={18} />
                            <input type="text" placeholder="Tìm kiếm sản phẩm..." value={search} onChange={(e) => setSearch(e.target.value)} />
                        </div>
                    </div>

                    {/* Lưới Sản Phẩm */}
                    <div className="products-grid">
                        {products.length === 0 ? (
                            <div className="empty-state-wrapper">
                                <span className="loader"></span>
                                <p>Đang tải dữ liệu sản phẩm...</p>
                            </div>
                        ) : (
                            filteredProducts.map((item, index) => (
                                <ProductCard key={item._id} item={item} index={index} />
                            ))
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default Products;
