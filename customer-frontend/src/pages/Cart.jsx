import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const res = await API.get("/cart");
      setCartItems(res.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const increaseQuantity = async (item) => {
    try {
      await API.patch(`/cart/${item.id}`, {
        quantity: Number(item.quantity) + 1,
      });
      loadCart();
    } catch (error) {
      alert(error.response?.data?.message || "Quantity update failed");
    }
  };

  const decreaseQuantity = async (item) => {
    if (Number(item.quantity) <= 1) return;

    try {
      await API.patch(`/cart/${item.id}`, {
        quantity: Number(item.quantity) - 1,
      });
      loadCart();
    } catch (error) {
      alert(error.response?.data?.message || "Quantity update failed");
    }
  };

  const removeFromCart = async (id) => {
    try {
      await API.delete(`/cart/${id}`);
      loadCart();
    } catch (error) {
      alert(error.response?.data?.message || "Remove failed");
    }
  };

  const totalAmount = cartItems.reduce((total, item) => {
    return total + Number(item.medicine?.price || 0) * Number(item.quantity || 0);
  }, 0);

  const goToPayment = () => {
    localStorage.setItem("paymentAmount", totalAmount);
    navigate("/payment", { state: { totalAmount } });
  };

  return (
    <div className="cartPage">
      <div className="dashboard-top">
        <h1>My Cart</h1>

        <div className="top-buttons">
          <button onClick={() => navigate("/medicines")}>Medicines</button>
          <button onClick={() => navigate("/orders")}>My Orders</button>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <p>No item in cart.</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.medicine?.name}</td>
                  <td>{item.medicine?.price}</td>

                  <td>
                    <div className="cartQtyBox">
                      <button className="cartQtyBtn" onClick={() => decreaseQuantity(item)}>
                        -
                      </button>

                      <span className="cartQtyNumber">{item.quantity}</span>

                      <button className="cartQtyBtn" onClick={() => increaseQuantity(item)}>
                        +
                      </button>
                    </div>
                  </td>

                  <td>
                    {Number(item.medicine?.price || 0) * Number(item.quantity || 0)}
                  </td>

                  <td>
                    <button
                      type="button"
                      className="cartRemoveBtn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cartSummary">
            <h2>Total Amount: {totalAmount}</h2>

            <button onClick={goToPayment}>Proceed To Payment</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;