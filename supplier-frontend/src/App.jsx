import { BrowserRouter, Routes, Route } from "react-router-dom";

import SupplierLogin from "./pages/SupplierLogin";
import SupplierRegister from "./pages/SupplierRegister";
import SupplierDashboard from "./pages/SupplierDashboard";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SupplierLogin />} />
        <Route path="/register" element={<SupplierRegister />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/supplier/dashboard" element={<SupplierDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;