import React, { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    // Khởi tạo giỏ hàng từ localStorage nếu có
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // Lưu giỏ hàng vào localStorage mỗi khi thay đổi
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, quantity = 1) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((item) => item._id === product._id);
            if (existingItem) {
                // 👉 Đảm bảo không vượt quá tồn kho
                const newQuantity = Math.min(product.stock, existingItem.quantity + quantity);
                return prevItems.map((item) =>
                    item._id === product._id
                        ? { ...item, quantity: newQuantity }
                        : item
                );
            }
            // 👉 Lần đầu thêm cũng phải giới hạn theo tồn kho
            const initialQuantity = Math.min(product.stock, quantity);
            return [...prevItems, { ...product, quantity: initialQuantity }];
        });
    };

    const removeFromCart = (productId) => {
        setCartItems((prevItems) => prevItems.filter((item) => item._id !== productId));
    };

    const updateQuantity = (productId, amount) => {
        setCartItems((prevItems) =>
            prevItems.map((item) => {
                if (item._id === productId) {
                    // 👉 Giới hạn trong khoảng [1, item.stock]
                    const maxStock = item.stock || 999;
                    const newQuantity = Math.max(1, Math.min(maxStock, item.quantity + amount));
                    return { ...item, quantity: newQuantity };
                }
                return item;
            })
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    const getCartCount = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                getCartTotal,
                getCartCount,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
