import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../App.css";

function SupplierDashboard() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("medicine");
  const [medicines, setMedicines] = useState([]);

  const savedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [profile, setProfile] = useState({
    fullName: savedUser.fullName || "",
    email: savedUser.email || "",
    role: savedUser.role || "supplier",
  });

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [medicineForm, setMedicineForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    image: null,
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

  const handleMedicineChange = (e) => {
    setMedicineForm({
      ...medicineForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    setMedicineForm({
      ...medicineForm,
      image: e.target.files[0],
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
        image: null,
      });

      e.target.reset();

      loadMedicines();
    } catch (error) {
      alert(error.response?.data?.message || "Medicine add failed");
    }
  };

  const deleteMedicine = async (id) => {
    if (!window.confirm("Are you sure you want to delete this medicine?")) {
      return;
    }

    try {
      await API.delete(`/medicines/${id}`);

      alert("Medicine Deleted");

      loadMedicines();
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  const getImageSrc = (imagePath) => {
    if (!imagePath) return "";

    if (imagePath.startsWith("http")) {
      return imagePath;
    }

    return `http://localhost:3000${imagePath}`;
  };

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = (e) => {
    e.preventDefault();

    const oldUser = JSON.parse(localStorage.getItem("user") || "{}");

    const updatedUser = {
      ...oldUser,
      fullName: profile.fullName,
      email: profile.email,
      role: profile.role,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Profile Updated Successfully");
  };

  const handlePasswordChange = (e) => {
    setPasswordForm({
      ...passwordForm,
      [e.target.name]: e.target.value,
    });
  };

  const changePassword = async (e) => {
    e.preventDefault();

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert("New password and confirm password do not match");
      return;
    }

    try {
      await API.patch("/auth/change-password", {
        oldPassword: passwordForm.oldPassword,
        newPassword: passwordForm.newPassword,
        confirmPassword: passwordForm.confirmPassword,
      });

      alert("Password Changed Successfully. Please login again.");

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Password change failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div className="supplier-page">
      <div className="supplier-top">
        <h2 className="supplier-title">Supplier Dashboard</h2>

        <button type="button" onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="supplier-buttons">
        <button
          type="button"
          onClick={() => setActiveSection("medicine")}
          className="add-tab"
        >
          Add Medicine
        </button>

        <button
          type="button"
          onClick={() => setActiveSection("profile")}
          className="profile-tab"
        >
          View Profile
        </button>
      </div>

      {activeSection === "medicine" && (
        <>
          <div className="supplier-card">
            <h3 className="section-title">Add Medicine</h3>

            <form onSubmit={addMedicine}>
              <input
                type="text"
                name="name"
                placeholder="Medicine Name"
                value={medicineForm.name}
                onChange={handleMedicineChange}
                className="supplier-input"
                required
              />

              <input
                type="text"
                name="category"
                placeholder="Category"
                value={medicineForm.category}
                onChange={handleMedicineChange}
                className="supplier-input"
                required
              />

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={medicineForm.price}
                onChange={handleMedicineChange}
                className="supplier-input"
                required
              />

              <input
                type="number"
                name="quantity"
                placeholder="Quantity"
                value={medicineForm.quantity}
                onChange={handleMedicineChange}
                className="supplier-input"
                required
              />

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="supplier-input"
              />

              <button type="submit" className="add-medicine-btn">
                Add Medicine
              </button>
            </form>
          </div>

          <div>
            <h3 className="section-title">Medicine List</h3>

            <table className="supplier-table">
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
                    <td colSpan="6">No medicine found.</td>
                  </tr>
                ) : (
                  medicines.map((medicine) => (
                    <tr key={medicine.id}>
                      <td>
                        {medicine.imageUrl ? (
                          <div className="medicine-image-wrapper">
                            <img
                              src={getImageSrc(medicine.imageUrl)}
                              alt={medicine.name}
                              className="medicine-image"
                            />
                          </div>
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
                          onClick={() => deleteMedicine(medicine.id)}
                          className="delete-btn"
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
        </>
      )}

      {activeSection === "profile" && (
        <>
          <div className="supplier-card">
            <h3 className="section-title">Supplier Profile</h3>

            <form onSubmit={updateProfile}>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={profile.fullName}
                onChange={handleProfileChange}
                className="supplier-input"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={profile.email}
                onChange={handleProfileChange}
                className="supplier-input"
                required
              />

              <input
                type="text"
                name="role"
                placeholder="Role"
                value={profile.role}
                disabled
                className="supplier-input"
              />

              <button type="submit" className="add-medicine-btn">
                Update Profile
              </button>
            </form>
          </div>

          <div className="supplier-card">
            <h3 className="section-title">Change Password</h3>

            <form onSubmit={changePassword}>
              <input
                type="password"
                name="oldPassword"
                placeholder="Old Password"
                value={passwordForm.oldPassword}
                onChange={handlePasswordChange}
                className="supplier-input"
                required
              />

              <input
                type="password"
                name="newPassword"
                placeholder="New Password"
                value={passwordForm.newPassword}
                onChange={handlePasswordChange}
                className="supplier-input"
                required
              />

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm New Password"
                value={passwordForm.confirmPassword}
                onChange={handlePasswordChange}
                className="supplier-input"
                required
              />

              <button type="submit" className="add-medicine-btn">
                Change Password
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}

export default SupplierDashboard;