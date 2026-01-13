// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// interface CartItem {
//   id: number;
//   name: string;
//   price: number;
//   quantity: number;
// }

// const CartManager = () => {
//   const [items, setItems] = useState<CartItem[]>([
//     { id: 1, name: 'Samsung Galaxy S21', price: 1200000, quantity: 10 },
//     { id: 2, name: 'Redmagic 10', price: 15000000, quantity: 5 },
//     { id: 3, name: 'Rogphone 8', price: 21000000, quantity: 8 },
//   ]);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [form, setForm] = useState({ name: '', price: 0, quantity: 1 });

//   const fetchCart = () => {
//     axios.get('http://localhost:3001/api/cart').then(res => setItems(res.data));
//   };

//   useEffect(() => { fetchCart(); }, []);

//   const handleDelete = async (id: number) => {
//     await axios.delete(`http://localhost:3001/api/cart/${id}`);
//     fetchCart();
//   };

//   const handleUpdate = async (id: number) => {
//     await axios.put(`http://localhost:3001/api/cart/${id}`, form);
//     setEditingId(null);
//     fetchCart();
//   };

//   return (
//     <div className="p-10">
//       <h1 className="text-3xl font-bold text-slate-800 mb-8">Quản lý kho hàng</h1>
      
//       {/* Box Thêm mới sản phẩm */}
//       <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
//         <h2 className="font-bold text-slate-700 mb-4">Thêm sản phẩm mới</h2>
//         <div className="flex gap-4">
//           <input type="text" placeholder="Tên sản phẩm" className="border p-2 rounded flex-1 outline-none focus:border-blue-400" />
//           <input type="number" defaultValue={0} className="border p-2 rounded w-32" />
//           <input type="number" defaultValue={1} className="border p-2 rounded w-24" />
//           <button className="bg-emerald-500 text-white px-6 py-2 rounded font-medium hover:bg-emerald-600">Thêm vào kho</button>
//         </div>
//       </div>

//       <table className="w-full bg-white border rounded-lg overflow-hidden">
//         <thead className="bg-gray-50 text-gray-400 text-sm">
//           <tr>
//             <th className="p-4 text-left font-medium border-b">Tên sản phẩm</th>
//             <th className="p-4 text-left font-medium border-b">Giá (VND)</th>
//             <th className="p-4 text-left font-medium border-b">Số lượng</th>
//             <th className="p-4 text-center font-medium border-b">Hành động</th>
//           </tr>
//         </thead>
//         <tbody>
//           {items.map((item) => (
//             <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50 transition">
//               <td className="p-4 text-slate-700 font-medium">
//                 {editingId === item.id ? (
//                   <input className="border p-1" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
//                 ) : item.name}
//               </td>
//               <td className="p-4 text-slate-600">
//                 {editingId === item.id ? (
//                   <input type="number" className="border p-1" value={form.price} onChange={e => setForm({...form, price: Number(e.target.value)})} />
//                 ) : `${Number(item.price).toLocaleString()}.00 VND`}
//               </td>
//               <td className="p-4 text-slate-600">
//                 {editingId === item.id ? (
//                   <input type="number" className="border p-1 w-16" value={form.quantity} onChange={e => setForm({...form, quantity: Number(e.target.value)})} />
//                 ) : item.quantity}
//               </td>
//               <td className="p-4 flex justify-center gap-2">
//                 {editingId === item.id ? (
//                   <button onClick={() => handleUpdate(item.id)} className="bg-blue-500 text-white px-3 py-1 rounded text-xs">Lưu</button>
//                 ) : (
//                   <button onClick={() => {setEditingId(item.id); setForm(item);}} className="bg-gray-100 px-4 py-1 rounded border font-bold text-gray-700 text-sm shadow-sm hover:bg-white transition">Sửa</button>
//                 )}
//                 <button onClick={() => handleDelete(item.id)} className="bg-gray-100 px-4 py-1 rounded border font-bold text-gray-700 text-sm shadow-sm hover:bg-white transition">Xoá</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default CartManager;
import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const CartManager = () => {
  const [items, setItems] = useState<CartItem[]>([
    { id: 1, name: 'Samsung Galaxy S21', price: 1200000, quantity: 10 },
    { id: 2, name: 'Redmagic 10', price: 15000000, quantity: 5 },
    { id: 3, name: 'Rogphone 8', price: 21000000, quantity: 8 }
  ]);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  // State dành cho thêm mới
  const [addForm, setAddForm] = useState({ name: '', price: 0, quantity: 1 });
  // State dành cho chỉnh sửa
  const [editForm, setEditForm] = useState({ name: '', price: 0, quantity: 1 });

  // 1. Lấy danh sách từ API
  const fetchCart = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/cart');
      setItems(res.data);
    } catch (err) {
      console.error("Lỗi lấy dữ liệu:", err);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  // 2. Hàm Thêm mới sản phẩm
  const handleCreate = async () => {
    if (!addForm.name) return alert("Vui lòng nhập tên sản phẩm!");
    try {
      // Theo logic backend của bạn: POST yêu cầu { product, quantity }
      await axios.post('http://localhost:3001/api/cart', {
        product: {
          id: Date.now(), // ID tạm thời
          name: addForm.name,
          price: addForm.price
        },
        quantity: addForm.quantity
      });
      setAddForm({ name: '', price: 0, quantity: 1 }); // Reset form
      fetchCart(); // Load lại bảng
    } catch (err) {
      console.error("Lỗi khi thêm:", err);
    }
  };

  // 3. Hàm Xóa sản phẩm
  const handleDelete = async (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa?")) {
      await axios.delete(`http://localhost:3001/api/cart/${id}`);
      fetchCart();
    }
  };

  // 4. Hàm Cập nhật sản phẩm
  const handleUpdate = async (id: number) => {
    try {
      await axios.put(`http://localhost:3001/api/cart/${id}`, editForm);
      setEditingId(null);
      fetchCart();
    } catch (err) {
      console.error("Lỗi khi cập nhật:", err);
    }
  };

  return (
    <div className="p-10 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold text-slate-800 mb-8">Quản lý kho hàng</h1>

     

      {/* Box Thêm mới sản phẩm */}

      <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">

        <h2 className="font-bold text-slate-700 mb-4">Thêm sản phẩm mới</h2>

        <div className="flex gap-4">

          <input

            type="text"

            placeholder="Tên sản phẩm"

            className="border p-2 rounded flex-1 outline-none focus:border-blue-400"

            value={addForm.name}

            onChange={(e) => setAddForm({...addForm, name: e.target.value})}

          />

          <input

            type="number"

            placeholder="Giá"

            className="border p-2 rounded w-32"

            value={addForm.price}

            onChange={(e) => setAddForm({...addForm, price: Number(e.target.value)})}

          />

          <input

            type="number"

            className="border p-2 rounded w-24"

            value={addForm.quantity}

            onChange={(e) => setAddForm({...addForm, quantity: Number(e.target.value)})}

          />

          <button

            onClick={handleCreate}

            className="bg-emerald-500 text-white px-6 py-2 rounded font-medium hover:bg-emerald-600 transition"

          >

            Thêm vào kho

          </button>

        </div>

      </div>



      <table className="w-full bg-white border rounded-lg overflow-hidden shadow-sm">

        <thead className="bg-gray-50 text-gray-500 text-sm">

          <tr>

            <th className="p-4 text-left font-medium border-b">Tên sản phẩm</th>

            <th className="p-4 text-left font-medium border-b">Giá (VND)</th>

            <th className="p-4 text-left font-medium border-b">Số lượng</th>

            <th className="p-4 text-center font-medium border-b">Hành động</th>

          </tr>

        </thead>

        <tbody>

          {items.map((item) => (

            <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50 transition">

              <td className="p-4 text-slate-700 font-medium">

                {editingId === item.id ? (

                  <input

                    className="border p-1 rounded w-full"

                    value={editForm.name}

                    onChange={e => setEditForm({...editForm, name: e.target.value})}

                  />

                ) : item.name}

              </td>

              <td className="p-4 text-slate-600">

                {editingId === item.id ? (

                  <input

                    type="number"

                    className="border p-1 rounded w-full"

                    value={editForm.price}

                    onChange={e => setEditForm({...editForm, price: Number(e.target.value)})}

                  />

                ) : `${Number(item.price).toLocaleString()}.00 VND`}

              </td>

              <td className="p-4 text-slate-600">

                {editingId === item.id ? (

                  <input

                    type="number"

                    className="border p-1 rounded w-16"

                    value={editForm.quantity}

                    onChange={e => setEditForm({...editForm, quantity: Number(e.target.value)})}

                  />

                ) : item.quantity}

              </td>

              <td className="p-4 flex justify-center gap-2">

                {editingId === item.id ? (

                  <button

                    onClick={() => handleUpdate(item.id)}

                    className="bg-blue-500 text-white px-4 py-1 rounded text-xs font-bold"

                  >

                    Lưu

                  </button>

                ) : (

                  <button

                    onClick={() => {setEditingId(item.id); setEditForm(item);}}

                    className="bg-gray-100 px-4 py-1 rounded border font-bold text-gray-700 text-sm shadow-sm hover:bg-white transition"

                  >

                    Sửa

                  </button>

                )}

                <button

                  onClick={() => handleDelete(item.id)}

                  className="bg-gray-100 px-4 py-1 rounded border font-bold text-gray-700 text-sm shadow-sm hover:bg-white transition"

                >

                  Xoá

                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default CartManager;