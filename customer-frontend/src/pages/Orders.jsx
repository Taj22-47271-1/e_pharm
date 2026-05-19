import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    setOrders(savedOrders.reverse());
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">My Orders</h1>

        <button
          className="nav-btn"
          onClick={() => navigate("/medicines")}
        >
          Medicines
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="empty-box">
          <h2>No Orders Found</h2>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-top">
              <h3>Order ID: {order.id}</h3>

              <span className="status-badge">
                {order.status}
              </span>
            </div>

            <p className="order-date">{order.date}</p>

            <table className="cart-table">
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {order.items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.price} Tk</td>
                    <td>{item.quantity}</td>
                    <td>
                      {item.price * item.quantity} Tk
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="order-total">
              Total Paid: {order.total} Tk
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;