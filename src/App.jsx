import "./App.css";
import { Routes, Route } from "react-router";
import HomePage from "./pages/home/HomePage";
import CheckoutPage from "./pages/checkout/CheckoutPage";
import OrdersPage from "./pages/order/OrdersPage";
import TrackingPage from "./pages/tracking/TrackingPage";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [loadingCart, setLoadingCart] = useState(true);
  const [cartItems, setCartItems] = useState([]);

  const getCartItems = async () => {
    setLoadingCart(true);
    try {
      const response = await axios.get("/api/cart-items?expand=product");
      setCartItems(response.data);
    } catch (error) {
      console.log("loading of cart items failed", error);
    } finally {
      setLoadingCart(false);
    }
  };
  
  useEffect(() => {
    getCartItems();
  }, []);


  return (
    <>
      <Routes>
        <Route
          index
          element={
            <HomePage cartItems={cartItems} getCartItems={getCartItems} />
          }
        />
        <Route
          path="/checkout"
          element={
            <CheckoutPage
              cartItems={cartItems}
              loadingCart={loadingCart}
              getCartItems={getCartItems}
            />
          }
        />
        <Route path="/orders" element={<OrdersPage cartItems={cartItems} />} />
        <Route
          path="/tracking/:orderId/:productId"
          element={<TrackingPage cartItems={cartItems} />}
        />
      </Routes>
    </>
  );
}

export default App;
