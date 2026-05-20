import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("medicine");
  const [medicines, setMedicines] = useState([]);

  const savedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [profile, setProfile] = useState({
    fullName: savedUser.fullName || savedUser.name || "",
    email: savedUser.email || "",
    role: savedUser.role || "supplier",
  });

  const [medicineForm, setMedicineForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    expiryDate: "",
    image: null,
  });

  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    loadMedicines();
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

    if (imagePath.startsWith("/")) {
      return `http://localhost:3000${imagePath}`;
    }

    return `http://localhost:3000/${imagePath}`;
  };

  const handleMedicineChange = (e) => {
    setMedicineForm({
      ...medicineForm,
      [e.target.name]: e.target.value,
    });
  };

  const addMedicine = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", medicineForm.name);
      formData.append("category", medicineForm.category);
      formData.append("price", medicineForm.price);
      formData.append("quantity", medicineForm.quantity);
      formData.append("expiryDate", medicineForm.expiryDate);

      if (medicineForm.image) {
        formData.append("image", medicineForm.image);
      }

      await API.post("/medicines", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Medicine Added Successfully");

      setMedicineForm({
        name: "",
        category: "",
        price: "",
        quantity: "",
        expiryDate: "",
        image: null,
      });

      e.target.reset();
      loadMedicines();
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Medicine Add Failed");
    }
  };

  const deleteMedicine = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this medicine?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/medicines/${id}`);

      alert("Medicine Deleted Successfully");
      loadMedicines();
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  const updateProfile = (e) => {
    e.preventDefault();

    const oldUser = JSON.parse(localStorage.getItem("user") || "{}");

    const updatedUser = {
      ...oldUser,
      fullName: profile.fullName,
      name: profile.fullName,
      email: profile.email,
      role: profile.role,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Profile Updated Successfully");
  };

  const changePassword = async (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New password and confirm password do not match");
      return;
    }

    try {
      await API.patch("/auth/change-password", {
        oldPassword: passwordData.oldPassword,
        newPassword: passwordData.newPassword,
        confirmPassword: passwordData.confirmPassword,
      });

      alert("Password Changed Successfully. Please login again.");

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Password Change Failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="supplier-dashboard-container">
      <div className="supplier-dashboard-header">
        <h1>Supplier Dashboard</h1>

        <button type="button" className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="supplier-dashboard-buttons">
        <button type="button" onClick={() => setActiveSection("medicine")}>
          Add Medicine
        </button>

        <button type="button" onClick={() => setActiveSection("profile")}>
          View Profile
        </button>

        <button type="button" onClick={() => setActiveSection("password")}>
          Change Password
        </button>
      </div>

      {activeSection === "medicine" && (
        <div className="supplier-card">
          <h2>Add Medicine</h2>

          <form onSubmit={addMedicine}>
            <input
              type="text"
              name="name"
              placeholder="Medicine Name"
              value={medicineForm.name}
              onChange={handleMedicineChange}
              required
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={medicineForm.category}
              onChange={handleMedicineChange}
              required
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setMedicineForm({
                  ...medicineForm,
                  image: e.target.files[0],
                })
              }
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={medicineForm.price}
              onChange={handleMedicineChange}
              required
            />

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={medicineForm.quantity}
              onChange={handleMedicineChange}
              required
            />

            <input
              type="date"
              name="expiryDate"
              value={medicineForm.expiryDate}
              onChange={handleMedicineChange}
              required
            />

            <button type="submit" className="green-btn">
              Add Medicine
            </button>
          </form>
        </div>
      )}

      {activeSection === "profile" && (
        <div className="supplier-card">
          <h2>Supplier Profile</h2>

          <form onSubmit={updateProfile}>
            <input
              type="text"
              placeholder="Full Name"
              value={profile.fullName}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  fullName: e.target.value,
                })
              }
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={profile.email}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  email: e.target.value,
                })
              }
              required
            />

            <input type="text" value={profile.role} disabled />

            <button type="submit" className="green-btn">
              Update Profile
            </button>
          </form>
        </div>
      )}

      {activeSection === "password" && (
        <div className="supplier-card">
          <h2>Change Password</h2>

          <form onSubmit={changePassword}>
            <input
              type="password"
              placeholder="Old Password"
              value={passwordData.oldPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  oldPassword: e.target.value,
                })
              }
              required
            />

            <input
              type="password"
              placeholder="New Password"
              value={passwordData.newPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  newPassword: e.target.value,
                })
              }
              required
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={passwordData.confirmPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  confirmPassword: e.target.value,
                })
              }
              required
            />

            <button type="submit" className="green-btn">
              Change Password
            </button>
          </form>
        </div>
      )}

      <div className="supplier-card">
        <h2>Medicine List</h2>

        <table className="medicine-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {medicines.length === 0 ? (
              <tr>
                <td colSpan="6">No Medicine Found</td>
              </tr>
            ) : (
              medicines.map((medicine) => (
                <tr key={medicine.id}>
                  <td>
                    {medicine.imageUrl || medicine.image ? (
                      <img
                        src={getImageSrc(medicine.imageUrl || medicine.image)}
                        alt={medicine.name}
                        className="medicine-img"
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>

                  <td>{medicine.name}</td>
                  <td>{medicine.category}</td>
                  <td>{medicine.price}</td>
                  <td>{medicine.quantity}</td>

                  <td>
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => deleteMedicine(medicine.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;