import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

function SupplierList() {
  const [suppliers, setSuppliers] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    const res = await API.get('/suppliers');
    setSuppliers(res.data);
  };

  const deleteSupplier = async (id) => {
    if (
      !window.confirm(
        'Are you sure you want to delete this supplier?',
      )
    ) {
      return;
    }

    await API.delete(`/suppliers/${id}`);

    alert('Supplier Deleted');

    fetchSuppliers();
  };

  return (
    <div className="dashboard">
      <div className="dashboard-top">
        <h1 className="dashboard-title">
          Supplier List
        </h1>

        <button
          className="back-btn"
          onClick={() => navigate('/dashboard')}
        >
          Back
        </button>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {suppliers.map((supplier) => (
              <tr key={supplier.id}>
                <td>{supplier.name}</td>
                <td>{supplier.phone}</td>
                <td>{supplier.address}</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteSupplier(supplier.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SupplierList;