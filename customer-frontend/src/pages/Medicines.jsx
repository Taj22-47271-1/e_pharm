import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Medicines() {
  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const res = await API.get("/medicines");

      setMedicines(res.data);

      const initialQuantities = {};

      res.data.forEach((medicine) => {
        initialQuantities[medicine.id] = 0;
      });

      setQuantities(initialQuantities);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const getImageSrc = (imagePath) => {
    if (!imagePath) return "";

    if (imagePath.startsWith("http")) {
      return imagePath;
    }

    return `http://localhost:3000${imagePath}`;
  };

  const increaseQuantity = (medicineId, stock) => {
    setQuantities((prev) => ({
      ...prev,
      [medicineId]:
        prev[medicineId] < stock
          ? prev[medicineId] + 1
          : prev[medicineId],
    }));
  };

  const decreaseQuantity = (medicineId) => {
    setQuantities((prev) => ({
      ...prev,
      [medicineId]:
        prev[medicineId] > 0
          ? prev[medicineId] - 1
          : 0,
    }));
  };

  const addToCart = async (medicineId) => {
    try {
      await API.post("/cart", {
        medicineId,
        quantity: quantities[medicineId],
      });

      alert("Medicine Added To Cart");
    } catch (error) {
      alert(error.response?.data?.message || "Add to cart failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  const filteredMedicines = medicines.filter((medicine) =>
    medicine.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="medicinesPage">
      <div className="dashboard-top">
        <h1>E-Pharma Shop</h1>

        <div className="top-buttons">
          <button onClick={() => navigate("/cart")}>
            Cart
          </button>

          <button onClick={() => navigate("/orders")}>
            My Orders
          </button>

          <button onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      <input
        type="text"
        placeholder="Search medicine..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="medicineGrid">
        {filteredMedicines.map((medicine) => (
          <div key={medicine.id} className="medicineCard">
            <img
              src={getImageSrc(medicine.imageUrl)}
              alt={medicine.name}
              className="medicineImage"
            />

            <h2>{medicine.name}</h2>

            <p>
              <strong>Category:</strong> {medicine.category}
            </p>

            <p>
              <strong>Price:</strong> {medicine.price}
            </p>

            <p>
              <strong>Stock:</strong> {medicine.quantity}
            </p>

            <div className="quantityBox">
              <button
                className="qtyBtn"
                onClick={() => decreaseQuantity(medicine.id)}
              >
                -
              </button>

              <span className="qtyNumber">
                {quantities[medicine.id] ?? 0}
              </span>

              <button
                className="qtyBtn"
                onClick={() =>
                  increaseQuantity(
                    medicine.id,
                    medicine.quantity
                  )
                }
              >
                +
              </button>
            </div>

            <button
              onClick={() => addToCart(medicine.id)}
              disabled={
                medicine.quantity <= 0 ||
                quantities[medicine.id] <= 0
              }
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Medicines;