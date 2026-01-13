import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Home.css';

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const Home = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: 'Samsung Galaxy S21', price: 1200000, quantity: 10 },
    { id: 2, name: 'Redmagic 10', price: 15000000, quantity: 5 },
    { id: 3, name: 'Rogphone 8', price: 21000000, quantity: 8 }
  ]);

  useEffect(() => {
    axios.get('http://localhost:3001/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleAddToCart = async (p: Product) => {
    try {
      await axios.post('http://localhost:3001/api/cart', { product: p, quantity: 1 });
      alert("Đã thêm vào kho quản lý!");
    } catch (err) {
      alert("Lỗi kết nối server!");
    }
  };

  return (
    <div className="home-container">
      <h1 className="home-title">Sản phẩm trong kho</h1>
      <div className="product-grid">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <h3 className="product-name">{item.name}</h3>
            <p className="product-price">
              {Number(item.price).toLocaleString()} VND
            </p>
            <p className="product-stock">Còn lại: {item.quantity}</p>
            <button 
              onClick={() => handleAddToCart(item)}
              className="btn-add"
            >
              Thêm vào kho Admin
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
