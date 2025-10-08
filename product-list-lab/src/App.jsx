import React, { useState } from 'react';
import ProductList from './components/ProductList';
import { products, categories } from './data/products';

function App() {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // เพิ่มสินค้าใส่ตะกร้า
    const handleAddToCart = (product) => {
        setCart(prevCart => {
            const existing = prevCart.find(item => item.id === product.id);
            if (existing) {
                alert(`${product.name} มีอยู่ในตะกร้าแล้ว!`);
                return prevCart;
            }
            return [...prevCart, product];
        });
    };

    // ลบสินค้าออกจากตะกร้า
    const handleRemoveFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    // ดูรายละเอียดสินค้า
    const handleViewDetails = (product) => {
        alert(`ดูรายละเอียด: ${product.name}\nราคา: ฿${product.price.toLocaleString()}\nคำอธิบาย: ${product.description}`);
    };

    return (
        <div className="app" style={{ paddingTop: '80px' }}>
            {/* ตะกร้าสินค้า */}
            <div 
                style={{ 
                    position: 'fixed', 
                    top: '20px', 
                    right: '20px', 
                    background: '#007bff', 
                    color: 'white', 
                    padding: '10px 15px', 
                    borderRadius: '20px',
                    zIndex: 1000,
                    fontWeight: '600',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                    cursor: 'pointer'
                }}
                onClick={() => setIsCartOpen(true)}
            >
                🛒 ตะกร้า: {cart.length} ชิ้น
            </div>

            {/* Product List */}
            <ProductList 
                products={products}
                categories={categories}
                onAddToCart={handleAddToCart}
                onViewDetails={handleViewDetails}
            />

            {/* Cart Modal */}
            {isCartOpen && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 2000
                }}>
                    <div style={{
                        background: 'white',
                        padding: '20px',
                        borderRadius: '10px',
                        maxWidth: '500px',
                        width: '90%',
                        maxHeight: '80%',
                        overflowY: 'auto',
                        position: 'relative'
                    }}>
                        <h2>ตะกร้าสินค้า ({cart.length})</h2>
                        {cart.length === 0 ? (
                            <p>ไม่มีสินค้าในตะกร้า</p>
                        ) : (
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {cart.map(item => (
                                    <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', alignItems: 'center' }}>
                                        <span>{item.name} - ฿{item.price.toLocaleString()}</span>
                                        <button 
                                            onClick={() => handleRemoveFromCart(item.id)}
                                            style={{
                                                padding: '5px 10px',
                                                background: '#dc3545',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '5px',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            ลบ
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                        <button 
                            onClick={() => setIsCartOpen(false)}
                            style={{
                                position: 'absolute',
                                top: '10px',
                                right: '10px',
                                background: '#6c757d',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: '30px',
                                height: '30px',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
