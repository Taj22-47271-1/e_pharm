import { useState } from "react";
import API from "../services/api";

function AddMedicine() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
    expiryDate: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/medicines", {
        name: form.name,
        category: form.category,
        price: Number(form.price),
        quantity: Number(form.quantity),
        description: form.description,
        expiryDate: form.expiryDate,
      });

      alert("Medicine Added Successfully");

      setForm({
        name: "",
        category: "",
        price: "",
        quantity: "",
        description: "",
        expiryDate: "",
      });
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Medicine Add Failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow-md w-[400px]"
      >
        <h2 className="text-3xl font-bold text-center mb-6">Add Medicine</h2>

        <input
          type="text"
          name="name"
          placeholder="Medicine Name"
          className="w-full border p-2 mb-3 rounded"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          className="w-full border p-2 mb-3 rounded"
          value={form.category}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          className="w-full border p-2 mb-3 rounded"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          className="w-full border p-2 mb-3 rounded"
          value={form.quantity}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="expiryDate"
          className="w-full border p-2 mb-3 rounded"
          value={form.expiryDate}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          className="w-full border p-2 mb-3 rounded"
          value={form.description}
          onChange={handleChange}
        />

        <button className="w-full bg-green-600 text-white p-2 rounded">
          Add Medicine
        </button>
      </form>
    </div>
  );
}

export default AddMedicine;