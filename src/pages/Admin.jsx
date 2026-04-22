import { useEffect, useState } from "react";
import "./Admin.css";

function Admin() {
    const [tab, setTab] = useState("add");
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]); // 👈 thêm state cho đơn hàng
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState({
        name: "",
        price: "",
        image: "",
        category: "",
        description: "",
        otherImages: "",
        features: "",
        size: "",
        sizeImages: "",
        stock: 0
    });

    // load sản phẩm
    const loadProducts = () => {
        fetch("http://localhost:3000/products")
            .then(res => res.json())
            .then(data => setProducts(data));
    };

    // 👉 Load đơn hàng
    const loadOrders = () => {
        fetch("http://localhost:3000/orders")
            .then(res => res.json())
            .then(data => setOrders(data));
    };

    // 👉 Cập nhật trạng thái đơn hàng
    const updateOrderStatus = async (id, status) => {
        try {
            await fetch(`http://localhost:3000/orders/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status })
            });
            loadOrders();
        } catch (error) {
            console.error("Lỗi khi cập nhật trạng thái:", error);
        }
    };

    // 👉 Xoá đơn hàng
    const deleteOrder = async (id) => {
        if (!window.confirm("Bạn có chắc chắn muốn xoá đơn hàng này vĩnh viễn?")) return;

        try {
            const res = await fetch(`http://localhost:3000/orders/${id}`, {
                method: "DELETE"
            });
            if (res.ok) {
                loadOrders();
            }
        } catch (error) {
            console.error("Lỗi khi xoá đơn hàng:", error);
        }
    };

    useEffect(() => {
        loadProducts();
        loadOrders();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // 👉 THÊM hoặc SỬA
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (editingId) {
            // UPDATE
            await fetch(`http://localhost:3000/products/${editingId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...form,
                    price: Number(form.price)
                })
            });

            alert("✏️ Đã cập nhật!");
            setEditingId(null);
        } else {
            // CREATE
            await fetch("http://localhost:3000/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...form,
                    price: Number(form.price)
                })
            });

            alert("✅ Đã thêm!");
        }

        setForm({
            name: "",
            price: "",
            image: "",
            category: "",
            description: "",
            otherImages: "",
            features: "",
            size: "",
            sizeImages: "",
            stock: 0
        });

        loadProducts();
    };
    const filteredProducts = products.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );
    // ❌ XOÁ
    const deleteProduct = async (id) => {
        const confirmDelete = window.confirm("Bạn có chắc chắn muốn xóa?");
        if (!confirmDelete) return;

        await fetch(`http://localhost:3000/products/${id}`, {
            method: "DELETE"
        });

        loadProducts();
    };

    // ✏️ CHỌN SỬA
    const editProduct = (p) => {
        setForm({
            name: p.name,
            price: p.price,
            image: p.image,
            category: p.category,
            description: p.description || "",
            otherImages: p.otherImages || "",
            features: p.features || "",
            size: p.size || "",
            sizeImages: p.sizeImages || "",
            stock: p.stock || 0
        });

        setEditingId(p._id);
        setTab("add");
    };

    return (
        <div className="admin-container">

            {/* MENU */}
            <div className="admin-sidebar">
                <h3 className="admin-logo">Admin Panel</h3>
                <nav className="admin-menu">
                    <div
                        className={`menu-item ${tab === "add" ? "active" : ""}`}
                        onClick={() => setTab("add")}
                    >
                        <span>➕</span> Thêm sản phẩm
                    </div>
                    <div
                        className={`menu-item ${tab === "list" ? "active" : ""}`}
                        onClick={() => setTab("list")}
                    >
                        <span>📦</span> Quản lý sản phẩm
                    </div>
                    <div
                        className={`menu-item ${tab === "orders" ? "active" : ""}`}
                        onClick={() => {
                            setTab("orders");
                            loadOrders();
                        }}
                    >
                        <span>🛒</span> Quản lý đơn hàng
                        {orders.filter(o => o.status !== "Đã xử lý").length > 0 && (
                            <span className="order-badge">{orders.filter(o => o.status !== "Đã xử lý").length}</span>
                        )}
                    </div>
                </nav>
            </div>

            {/* CONTENT */}
            <div className="admin-content">

                {/* FORM */}
                {tab === "add" && (
                    <div className="admin-card fade-in">
                        <h2 className="admin-title">{editingId ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h2>

                        <form className="admin-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Tên sản phẩm *</label>
                                <input name="name" placeholder="Ví dụ: Sofa da thật..." value={form.name} onChange={handleChange} required />
                            </div>

                            <div className="form-group">
                                <label>Giá (VND) *</label>
                                <input type="number" name="price" placeholder="Ví dụ: 5000000" value={form.price} onChange={handleChange} required />
                            </div>

                            <div className="form-group">
                                <label>Đường dẫn Ảnh *</label>
                                <input name="image" placeholder="https://..." value={form.image} onChange={handleChange} required />
                                {form.image && (
                                    <div className="image-preview">
                                        <img src={form.image} alt="Preview" onError={(e) => e.target.style.display = 'none'} />
                                    </div>
                                )}
                            </div>

                            <div className="form-group">
                                <label>Danh mục *</label>
                                <input name="category" placeholder="Sofa, Bàn ăn, Ghế..." value={form.category} onChange={handleChange} required />
                            </div>

                            <div className="form-group">
                                <label>Thông tin sản phẩm</label>
                                <textarea name="description" placeholder="Nhập mô tả chi tiết sản phẩm..." value={form.description} onChange={handleChange} rows="4"></textarea>
                            </div>

                            <div className="form-group">
                                <label>Các ảnh khác</label>
                                <input name="otherImages" placeholder="Link ảnh 1, Link ảnh 2..." value={form.otherImages} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label>Đặc điểm nổi bật</label>
                                <input
                                    name="features"
                                    placeholder="Ví dụ: Êm ái, da cao cấp..."
                                    value={form.features}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Kích thước</label>
                                <input
                                    name="size"
                                    placeholder="Ví dụ: Dài 2m x Rộng 1.8m"
                                    value={form.size}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label>Ảnh kích thước (nhiều ảnh)</label>
                                <input
                                    name="sizeImages"
                                    placeholder="Link1, Link2, Link3..."
                                    value={form.sizeImages}
                                    onChange={handleChange}
                                />

                                {/* preview nhiều ảnh */}
                                <div className="image-preview-list">
                                    {form.sizeImages &&
                                        form.sizeImages.split(",").map((img, i) => (
                                            <img key={i} src={img.trim()} alt="size preview" />
                                        ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Số lượng trong kho *</label>
                                <input type="number" name="stock" placeholder="Ví dụ: 10" value={form.stock} onChange={handleChange} required />
                            </div>

                            <button type="submit" className="btn-primary">
                                {editingId ? "Cập nhật" : "Thêm sản phẩm"}
                            </button>
                        </form>
                    </div>
                )}

                {/* LIST */}
                {tab === "list" && (
                    <div className="admin-card fade-in">
                        <div className="admin-header">
                            <h2 className="admin-title">Danh sách sản phẩm</h2>
                            <div className="search-box">
                                <input
                                    className="admin-search"
                                    type="text"
                                    placeholder="Tìm sản phẩm..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="product-grid">
                            {products.length === 0 ? (
                                <p className="empty-message">Hiện chưa có sản phẩm nào.</p>
                            ) : (
                                filteredProducts.map(p => (
                                    <div key={p._id} className="product-card">
                                        <div className="product-image">
                                            <img src={p.image} alt={p.name} onError={(e) => e.target.src = 'https://placehold.co/400x300?text=No+Image'} />
                                        </div>
                                        <div className="product-info">
                                            <h4>{p.name}</h4>
                                            <p className="price">{p.price?.toLocaleString()} VND</p>
                                            <p className={`stock-status ${p.stock > 0 ? 'inline' : 'out'}`}>
                                                {p.stock > 0 ? `Kho: ${p.stock}` : 'Hết hàng'}
                                            </p>
                                        </div>
                                        <div className="product-actions">
                                            <button type="button" className="btn-edit" onClick={() => editProduct(p)}>
                                                ✏️ Sửa
                                            </button>
                                            <button type="button" className="btn-delete" onClick={() => deleteProduct(p._id)}>
                                                ❌ Xoá
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}
                {/* ORDERS LIST */}
                {tab === "orders" && (
                    <div className="admin-card fade-in">
                        <h2 className="admin-title">Quản lý đơn hàng ({orders.length})</h2>
                        {orders.length === 0 ? (
                            <p className="empty-message">Chưa có đơn hàng nào.</p>
                        ) : (
                            <div className="orders-container">
                                {orders.map((order) => (
                                    <div key={order._id} className={`order-item-card ${order.status === "Đã xử lý" ? "processed" : ""}`}>
                                        <div className="order-header">
                                            <div className="order-id">
                                                ID: {order._id.substring(0, 8).toUpperCase()}
                                            </div>
                                            <div className="order-date">
                                                {new Date(order.createdAt).toLocaleString("vi-VN")}
                                            </div>
                                            <div className={`order-status-badge ${order.status === "Đã xử lý" ? "status-gray" : ""}`}>
                                                {order.status || "Mới"}
                                            </div>
                                        </div>

                                        <div className="order-body">
                                            <div className="customer-info">
                                                <h4>Thông tin khách hàng</h4>
                                                <p><strong>Họ tên:</strong> {order.customer.name}</p>
                                                <p><strong>Số ĐT:</strong> {order.customer.phone}</p>
                                                <p><strong>Địa chỉ:</strong> {order.customer.address}</p>
                                                {order.customer.note && (
                                                    <p><strong>Ghi chú:</strong> {order.customer.note}</p>
                                                )}
                                            </div>

                                            <div className="order-products">
                                                <h4>Sản phẩm đã đặt</h4>
                                                {order.items.map((it, idx) => (
                                                    <div key={idx} className="ordered-product">
                                                        <span>{it.name} x {it.quantity}</span>
                                                        <span>{(it.price * it.quantity).toLocaleString()} đ</span>
                                                    </div>
                                                ))}
                                                <div className="order-total">
                                                    <strong>Tổng cộng:</strong>
                                                    <span className="total-price">{order.totalAmount?.toLocaleString()} đ</span>
                                                </div>

                                                {/* 👉 Nút xử lý */}
                                                <div className="order-actions-row">
                                                    {order.status !== "Đã xử lý" && (
                                                        <button
                                                            className="btn-process-order"
                                                            onClick={() => updateOrderStatus(order._id, "Đã xử lý")}
                                                        >
                                                            ✅ Đã xử lý đơn hàng
                                                        </button>
                                                    )}

                                                    <button
                                                        className="btn-delete-order"
                                                        onClick={() => deleteOrder(order._id)}
                                                        title="Xoá đơn hàng"
                                                    >
                                                        🗑️ Xoá đơn
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Admin;