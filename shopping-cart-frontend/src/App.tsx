// import React from "react"
// import ProductList from "./components/Stock"
// import Cart from "./components/Cart"
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
// function Playout() {
//   return(
//     <div>
//       <nav>
//         <ul>
//           <li><Link to="/home">Trang Chủ</Link></li>
//           <li><Link to="/about">Giỏ Hàng</Link></li>
//         </ul>
//       </nav>
//       <hr/>
//       <Routes>
//         <Route path="/home" element={<ProductList />}/>
//         <Route path="/about" element={<Cart/>}/>
//         <Route path="*" element={<h2>404 - Không tìm thấy trang</h2>}/> 
//       </Routes>
//     </div>
//   )
// }
// function App() {
//   return (
//     <Router>
//       <h1>Chào mừng bạn đến với cửa hàng công nghệ của tôi</h1>
//       <Playout/>
//     </Router>
//   )
// }

// export default App
// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './components/Home';
import CartManager from './components/CartManager';
import './App.css';

const Navigation = () => {
  const location = useLocation();
  
  return (
    <nav className="flex bg-white border-b px-10 py-3 gap-8 shadow-sm">
      <Link 
        to="/" 
        className={`text-sm px-4 py-1.5 rounded-md transition ${
          location.pathname === '/' ? 'text-blue-600 font-bold bg-blue-50' : 'text-gray-500 hover:text-blue-400'
        }`}
      >
        Trang chủ (Khách)
      </Link>
      <Link 
        to="/admin" 
        className={`text-sm px-4 py-1.5 rounded-md transition ${
          location.pathname === '/admin' ? 'text-blue-600 font-bold bg-blue-50' : 'text-gray-500 hover:text-blue-400'
        }`}
      >
        Quản lý kho (Admin)
      </Link>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans">
        <Navigation />
        <div className="max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<CartManager />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;