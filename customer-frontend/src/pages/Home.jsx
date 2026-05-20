import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Home() {
  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [slideIndex, setSlideIndex] = useState(0);

  const hotDeals = [
    {
      title: "Hot Deal",
      subtitle: "Up to 20% off on selected medicines",
      badge: "20% OFF",
    },
    {
      title: "Winter Care Offer",
      subtitle: "Best offers on cold, flu and allergy medicines",
      badge: "SAVE MORE",
    },
    {
      title: "Health Essentials",
      subtitle: "Buy your daily medicines at affordable price",
      badge: "LIMITED OFFER",
    },
  ];

  useEffect(() => {
    loadMedicines();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) =>
        prev === hotDeals.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const loadMedicines = async () => {
    try {
      const res = await API.get("/medicines");
      setMedicines(res.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const getImageSrc = (imagePath) => {
    if (!imagePath) return "";
    if (imagePath.startsWith("http")) return imagePath;
    return `http://localhost:3000${imagePath}`;
  };

  const loginRequired = () => {
    alert("Login Required");
    navigate("/login-options");
  };

  const filteredMedicines = medicines.filter((medicine) =>
    medicine.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="medicinesPage">
      <div className="dashboard-top">
        <h1>E-Pharma Shop</h1>

        <div className="top-buttons">
          <button onClick={() => navigate("/login-options")}>
            Login
          </button>
        </div>
      </div>

      <div className="deal-slider">
        <div className="deal-content">
          <span>{hotDeals[slideIndex].badge}</span>
          <h2>{hotDeals[slideIndex].title}</h2>
          <p>{hotDeals[slideIndex].subtitle}</p>
          <button onClick={loginRequired}>Shop Now</button>
        </div>

        <div className="deal-dots">
          {hotDeals.map((deal, index) => (
            <button
              key={index}
              className={slideIndex === index ? "active-dot" : ""}
              onClick={() => setSlideIndex(index)}
            ></button>
          ))}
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

            <button onClick={loginRequired}>Add To Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;