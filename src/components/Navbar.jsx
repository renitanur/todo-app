import { useState } from "react";
import "../styles/App.css";
import "../styles/Navbar.css";

export default function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const [menu, setMenu] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [editIndex, setEditIndex] = useState(null);

  const menuOptions = ["Espresso", "Cappuccino", "Latte"];

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setMenu("");
    setQuantity(1);
    setEditIndex(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!menu) return;

    if (editIndex !== null) {
      // Update pesanan
      const updatedOrders = [...orders];
      updatedOrders[editIndex] = { menu, quantity };
      setOrders(updatedOrders);
      setEditIndex(null);
    } else {
      // Tambah pesanan baru
      setOrders([...orders, { menu, quantity }]);
    }

    setMenu("");
    setQuantity(1);
  };

  const handleEdit = (index) => {
    setMenu(orders[index].menu);
    setQuantity(orders[index].quantity);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setOrders(orders.filter((_, i) => i !== index));
  };

  return (
    <>
      <nav className="navbar">
        <h1 className="logo">
          <span className="logo-bold">Brew</span>Café
        </h1>
        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">Menu</a></li>
          <li>
            <button className="order-btn" onClick={openModal}>
              Order
            </button>
          </li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Pesan Minuman</h2>

            <form onSubmit={handleSubmit}>
              <label>Pilih Menu:</label>
              <select value={menu} onChange={(e) => setMenu(e.target.value)}>
                <option value="">--Pilih--</option>
                {menuOptions.map((m, i) => (
                  <option key={i} value={m}>
                    {m}
                  </option>
                ))}
              </select>

              <label>Jumlah:</label>
              <input
                type="number"
                value={quantity}
                min="1"
                onChange={(e) => setQuantity(parseInt(e.target.value))}
              />

              <button type="submit">
                {editIndex !== null ? "Update Pesanan" : "Tambah Pesanan"}
              </button>
            </form>

            <h3>Daftar Pesanan</h3>
            {orders.length === 0 ? (
              <p>Belum ada pesanan.</p>
            ) : (
              <ul>
                {orders.map((order, index) => (
                  <li key={index}>
                    {order.menu} - {order.quantity}x
                    <button onClick={() => handleEdit(index)}>Edit</button>
                    <button onClick={() => handleDelete(index)}>Hapus</button>
                  </li>
                ))}
              </ul>
            )}

            <button className="close-btn" onClick={closeModal}>
              Tutup
            </button>
          </div>
        </div>
      )}
    </>
  );
}
