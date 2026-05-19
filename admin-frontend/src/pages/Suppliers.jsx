import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Suppliers() {
  const navigate = useNavigate();

  const [suppliers, setSuppliers] = useState([]);
  const [registeredSuppliers, setRegisteredSuppliers] = useState([]);

  useEffect(() => {
    loadSuppliers();
  }, []);

  const loadSuppliers = async () => {
    try {
      const supplierRes = await API.get("/suppliers");
      setSuppliers(supplierRes.data);

      const registeredRes = await API.get("/users/suppliers");
      setRegisteredSuppliers(registeredRes.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-top">
        <h1 className="dashboard-title">Suppliers</h1>

        <div className="top-buttons">
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="supplier-btn"
          >
            Back to Dashboard
          </button>
        </div>
      </div>

      <div className="table-card">
        <h2>Registered Supplier Users</h2>

        {registeredSuppliers.length === 0 ? (
          <p className="empty-text">No registered supplier found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              {registeredSuppliers.map((supplier) => (
                <tr key={supplier.id}>
                  <td>{supplier.id}</td>
                  <td>{supplier.fullName}</td>
                  <td>{supplier.email}</td>
                  <td>{supplier.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="table-card">
        <h2>Added Supplier List</h2>

        {suppliers.length === 0 ? (
          <p className="empty-text">No supplier added by admin.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Supplier Name</th>
                <th>Phone</th>
                <th>Address</th>
              </tr>
            </thead>

            <tbody>
              {suppliers.map((supplier) => (
                <tr key={supplier.id}>
                  <td>{supplier.id}</td>
                  <td>{supplier.name}</td>
                  <td>{supplier.phone}</td>
                  <td>{supplier.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Suppliers;