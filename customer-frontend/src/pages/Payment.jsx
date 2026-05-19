import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();

  const totalAmount =
    location.state?.totalAmount ||
    Number(localStorage.getItem("paymentAmount")) ||
    0;

  const [form, setForm] = useState({
    cardName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  const handleChange = (e) => {
    let value = e.target.value;

    if (e.target.name === "cardNumber") {
      value = value.replace(/\D/g, "").slice(0, 16);
    }

    if (e.target.name === "cvv") {
      value = value.replace(/\D/g, "").slice(0, 3);
    }

    setForm({
      ...form,
      [e.target.name]: value,
    });
  };

const handlePayment = async (e) => {
  e.preventDefault();

  try {
    // Save current cart as order
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    // Previous orders
    const previousOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    // Create new order
    const newOrder = {
      id: Date.now(),
      items: cartItems,
      total: totalAmount,
      date: new Date().toLocaleString(),
      status: "Paid",
    };

    // Save orders
    localStorage.setItem(
      "orders",
      JSON.stringify([...previousOrders, newOrder])
    );

    // Clear cart after payment
    localStorage.removeItem("cart");
    localStorage.removeItem("paymentAmount");

    // Success message
    alert("✅ Payment Successful!");

    // Go to orders page
    navigate("/orders");
  } catch (error) {
    console.log(error);
    alert("Payment Failed");
  }
};

  return (
    <div className="paymentPage">
      <div className="paymentCard">
        <div className="paymentHeader">
          <h1>Payment</h1>
          <p>Complete your payment securely</p>
        </div>

        <div className="paymentAmountBox">
          <span>Total Payable</span>
          <strong>{totalAmount} Tk</strong>
        </div>

        <form onSubmit={handlePayment}>
          <label>Card Holder Name</label>
          <input
            type="text"
            name="cardName"
            placeholder="Enter card holder name"
            value={form.cardName}
            onChange={handleChange}
            required
          />

          <label>Card Number</label>
          <input
            type="text"
            name="cardNumber"
            placeholder="1234567812345678"
            value={form.cardNumber}
            onChange={handleChange}
            required
          />

          <div className="paymentRow">
            <div>
              <label>Expiry Date</label>
              <input
                type="month"
                name="expiryDate"
                value={form.expiryDate}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>CVV</label>
              <input
                type="password"
                name="cvv"
                placeholder="123"
                value={form.cvv}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="payBtn">
            Pay Now
          </button>

          <button
            type="button"
            className="backPaymentBtn"
            onClick={() => navigate("/cart")}
          >
            Back To Cart
          </button>
        </form>
      </div>
    </div>
  );
}

export default Payment;