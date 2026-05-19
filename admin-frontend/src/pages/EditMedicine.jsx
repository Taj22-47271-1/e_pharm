import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditMedicine() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [suppliers, setSuppliers] = useState([]);
  const [oldImage, setOldImage] = useState("");

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    expiryDate: "",
    supplierId: "",
    image: null,
  });

  useEffect(() => {
    loadMedicine();
    loadSuppliers();
  }, []);

  const loadMedicine = async () => {
    try {
      const res = await API.get(`/medicines/${id}`);

      setForm({
        name: res.data.name || "",
        category: res.data.category || "",
        price: res.data.price || "",
        quantity: res.data.quantity || "",
        expiryDate: res.data.expiryDate || "",
        supplierId: res.data.supplier?.id || "",
        image: null,
      });

      setOldImage(res.data.imageUrl || res.data.image || "");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const loadSuppliers = async () => {
    try {
      const res = await API.get("/suppliers");
      setSuppliers(res.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    setForm({
      ...form,
      image: e.target.files[0],
    });
  };

  const getImageSrc = (imagePath) => {
    if (!imagePath) return "";

    if (imagePath.startsWith("http")) {
      return imagePath;
    }

    return `http://localhost:3000${imagePath}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("category", form.category);
      formData.append("price", form.price);
      formData.append("quantity", form.quantity);
      formData.append("expiryDate", form.expiryDate);

      if (form.supplierId) {
        formData.append("supplierId", form.supplierId);
      }

      if (form.image) {
        formData.append("image", form.image);
      }

      await API.patch(`/medicines/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Medicine Updated Successfully");

      navigate("/dashboard");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Update Failed");
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-top">
        <h1 className="dashboard-title">Edit Medicine</h1>

        <div className="top-buttons">
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="supplier-btn"
          >
            Back
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        {oldImage && (
          <div>
            <p>Current Image</p>
            <img
              src={getImageSrc(oldImage)}
              alt="Current Medicine"
              className="medicine-img"
              style={{
                width: "120px",
                height: "120px",
                objectFit: "cover",
                marginBottom: "10px",
              }}
            />
          </div>
        )}

        <input
          type="text"
          name="name"
          placeholder="Medicine Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="expiryDate"
          value={form.expiryDate}
          onChange={handleChange}
          required
        />

        <select
          name="supplierId"
          value={form.supplierId}
          onChange={handleChange}
        >
          <option value="">Select Supplier</option>

          {suppliers.map((supplier) => (
            <option key={supplier.id} value={supplier.id}>
              {supplier.name}
            </option>
          ))}
        </select>

        <input type="file" accept="image/*" onChange={handleImage} />

        <button type="submit" className="add-medicine-btn">
          Update Medicine
        </button>
      </form>
    </div>
  );
}

export default EditMedicine;