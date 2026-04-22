import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingCart, Heart, ArrowLeft, Truck, ShieldCheck, ChevronRight, Check } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(null);
    const [tab, setTab] = useState("features");
    const [added, setAdded] = useState(false);
    const { addToCart } = useCart();
    useEffect(() => {
        // Cuộn lên đẩu trang khi vào trang chi tiết
        window.scrollTo(0, 0);

        fetch(`http://localhost:3000/products`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch products");
                return res.json();
            })
            .then(data => {
                const foundProduct = data.find(p => p._id === id);
                if (foundProduct) {
                    setProduct(foundProduct);
                    setSelectedImage(foundProduct.image);
                } else {
                    setProduct(null);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Lỗi khi tải dữ liệu sản phẩm:", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="pd-loading-container">
                    <span className="pd-loader"></span>
                    <p>Đang tải thông tin sản phẩm...</p>
                </div>
                <Footer />
            </>
        );
    }

    if (!product) {
        return (
            <>
                <Navbar />
                <div className="pd-error-container">
                    <h2>Không tìm thấy sản phẩm</h2>
                    <p>Sản phẩm này có thể đã bị xóa hoặc không tồn tại.</p>
                    <Link to="/products" className="pd-btn-outline">Quay lại danh sách</Link>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />

            <main className="pd-main">
                <div className="pd-container">

                    {/* BREADCRUMB */}
                    <nav className="pd-breadcrumb">
                        <Link to="/">Trang chủ</Link>
                        <ChevronRight size={14} />
                        <Link to="/products">Sản phẩm</Link>
                        <ChevronRight size={14} />
                        <span className="pd-breadcrumb-active">{product.name}</span>
                    </nav>

                    <div className="pd-grid">
                        {/* CATEGORY & IMAGE SECTION */}
                        <div className="pd-image-section">
                            <div className="pd-main-image-wrapper">
                                {product.category && <span className="pd-badge">{product.category}</span>}
                                <img
                                    src={selectedImage || product.image}
                                    alt={product.name}
                                    className="pd-main-img"
                                    onError={(e) => { e.target.src = 'https://placehold.co/800x800?text=SofaDana' }}
                                />
                            </div>
                            <div className="pd-thumbnail-list">
                                <div
                                    className={`pd-thumbnail ${selectedImage === product.image ? 'active' : ''}`}
                                    onClick={() => setSelectedImage(product.image)}
                                >
                                    <img src={product.image} alt="Main" />
                                </div>
                                {product.otherImages && product.otherImages.split(',').map((imgUrl, index) => {
                                    const url = imgUrl.trim();
                                    if (!url) return null;
                                    return (
                                        <div
                                            key={index}
                                            className={`pd-thumbnail ${selectedImage === url ? 'active' : ''}`}
                                            onClick={() => setSelectedImage(url)}
                                        >
                                            <img src={url} alt={`Extra ${index}`} onError={(e) => e.target.style.display = 'none'} />
                                        </div>
                                    )
                                })}
                            </div>

                        </div>

                        {/* INFO SECTION */}
                        <div className="pd-info-section">
                            <h1 className="pd-title">{product.name}</h1>

                            <div className="pd-price-row">
                                <span className="pd-price">{product.price?.toLocaleString()} <span>VND</span></span>
                                <span className={`pd-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                                    {product.stock > 0 ? 'Còn hàng' : 'Hết hàng'}
                                </span>
                            </div>

                            <p className="pd-description" style={{ whiteSpace: "pre-line" }}>
                                {product.description ? product.description : `Trải nghiệm sự thoải mái tuyệt đối với thiết kế cao cấp của ${product.name}. Được chế tác từ chất liệu tuyển chọn khắt khe, mang lại vẻ đẹp sang trọng và độ bền vượt thời gian cho không gian sống của bạn.`}
                            </p>

                            <div className="pd-features">
                                <div className="pd-feature-item">
                                    <ShieldCheck size={20} className="pd-feature-icon" />
                                    <div>
                                        <h4>Bảo hành chính hãng</h4>
                                        <p>Cam kết bảo hành lên tới 2 năm sử dụng.</p>
                                    </div>
                                </div>
                                <div className="pd-feature-item">
                                    <Truck size={20} className="pd-feature-icon" />
                                    <div>
                                        <h4>Vận chuyển tận nhà</h4>
                                        <p>Miễn phí giao hàng trong nội thành Đà Nẵng.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pd-actions">
                                <div className="pd-quantity-box">
                                    <button 
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        disabled={product.stock <= 0}
                                    >-</button>
                                    <input type="number" readOnly value={quantity} />
                                    <button 
                                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                        disabled={product.stock <= 0 || quantity >= product.stock}
                                    >+</button>
                                </div>

                                <button 
                                    className={`pd-btn-primary ${added ? 'added' : ''}`}
                                    onClick={() => {
                                        addToCart(product, quantity);
                                        setAdded(true);
                                        setTimeout(() => setAdded(false), 2000);
                                    }}
                                    disabled={added || product.stock <= 0}
                                >
                                    {product.stock <= 0 ? (
                                        "Hết hàng"
                                    ) : added ? (
                                        <><Check size={20} /> Đã thêm vào giỏ</>
                                    ) : (
                                        <><ShoppingCart size={20} /> Thêm vào giỏ ({(product.price * quantity).toLocaleString()} đ)</>
                                    )}
                                </button>

                                <button className="pd-btn-wishlist">
                                    <Heart size={20} />
                                </button>
                            </div>

                            <div className="pd-extra-info">
                                <p><strong>Mã sản phẩm:</strong> SD-{product._id?.substring(0, 6).toUpperCase()}</p>
                                <p><strong>Danh mục:</strong> <Link to="/products">{product.category || "Nội thất"}</Link></p>
                            </div>
                        </div>

                    </div>


                    {/* 👉 TAB PHẢI NẰM NGOÀI */}
                    <div className="pd-tabs-wrapper">

                        <div className="pd-tabs">
                            <div className={`tab-item ${tab === "features" ? "active" : ""}`}
                                onClick={() => setTab("features")}>
                                Đặc điểm
                            </div>

                            <div className={`tab-item ${tab === "size" ? "active" : ""}`}
                                onClick={() => setTab("size")}>
                                Kích thước
                            </div>



                        </div>

                        <div className="pd-tab-content">
                            {tab === "features" && (
                                <ul>
                                    {product.features?.split('\n').map((f, i) => (
                                        <li key={i}>{f}</li>
                                    ))}
                                </ul>
                            )}

                            {tab === "size" && (
                                <div className="size-box">

                                    {/* TEXT */}
                                    {product.size && (
                                        <div className="size-text">
                                            {product.size.split('\n').map((s, i) => (
                                                <div key={i}>{s}</div>
                                            ))}
                                        </div>
                                    )}

                                    {/* IMAGE */}
                                    {product.sizeImages && (
                                        <div className="size-images">
                                            {product.sizeImages.split(',').map((img, i) => {
                                                const url = img.trim();
                                                if (!url) return null;

                                                return (
                                                    <img
                                                        key={i}
                                                        src={url}
                                                        alt={`size-${i}`}
                                                        onError={(e) => e.target.style.display = "none"}
                                                    />
                                                );
                                            })}
                                        </div>
                                    )}

                                </div>
                            )}

                            {tab === "description" && (
                                <p style={{ whiteSpace: "pre-line" }}>
                                    {product.description}
                                </p>
                            )}
                        </div>

                    </div>
                </div>

            </main>

            <Footer />
        </>
    );
}

export default ProductDetails;
