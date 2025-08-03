import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import HomeScreen from "./screens/HomeScreen";
import ProductDetail from "./screens/ProductDetail";
import CartScreen from "./screens/CartScreen";
import Header from "./components/Header";
import { CartProvider } from "./components/CartContext";
import LoginScreen from "./screens/LoginScreen";
import ManagerDashboard from './screens/ManagerDashboard';
import { UserProvider } from "./components/UserContext";
import MonthlyOrders from './components/MonthlyOrders';
import ReceiptScreen from "./screens/ReceiptScreen";


// Wrapper component to handle conditional layout
function LayoutWithHeader() {
  const location = useLocation();
  const hideHeaderRoutes = ["/manager-dashboard"];
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHideHeader && <Header />}
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<CartScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/orders" element={<MonthlyOrders />} />
        <Route path="/receipt" element={<ReceiptScreen/>}/>
        <Route path="/manager-dashboard" element={<ManagerDashboard />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <UserProvider>
      <Router>
        <LayoutWithHeader />
      </Router>
      </UserProvider>
    </CartProvider>
  );
}

export default App;
