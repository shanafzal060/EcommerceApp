import "./TrackingPage.css";
import Header from "../../components/Header";
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link } from "react-router";
import formateDate from "../../utils/formateDate";
import formateMoney from "../../utils/formateMoney";
import Loader from "../../components/Loader";

function TrackingPage({ cartItems }) {
  const [trackOrder, setTrackOrder] = useState(null);
  const [specificProduct, setSpecificProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { orderId, productId } = useParams(); // Get both orderId and productId

  const getOrderById = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `/api/orders/${orderId}?expand=products`
      );
      setTrackOrder(response.data);

      // Find the specific product in the order
      const product = response.data.products.find(
        (item) => item.productId === productId
      );
      setSpecificProduct(product);
    } catch (error) {
      console.log("error occurred in fetching order by id", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (orderId && productId) {
      getOrderById();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId, productId]);

  if (loading) {
    return (
      <>
        <Header cartItems={cartItems} />
        <Loader />
      </>
    );
  }

  if (!trackOrder || !specificProduct) {
    return (
      <>
        <Header cartItems={cartItems} />
        <div className="tracking-page">
          <div className="error">Product tracking not found</div>
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <title>Product Tracking</title>

      <Header cartItems={cartItems} />

      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

          <div className="order-header">
            <div className="order-info">
              <div className="order-id">Order ID: {trackOrder.id}</div>
              <div className="order-date">
                Order Placed: {formateDate(trackOrder.orderTimeMs)}
              </div>
            </div>
          </div>

          <div className="product-tracking">
            <div className="product-info-section">
              <img
                className="product-image"
                src={specificProduct.product.image}
                alt={specificProduct.product.name}
              />

              <div className="product-details">
                <div className="product-name">
                  {specificProduct.product.name}
                </div>
                <div className="product-quantity">
                  Quantity: {specificProduct.quantity}
                </div>
                <div className="product-price">
                  Price: {formateMoney(specificProduct.product.priceCents)}
                </div>
                <div className="product-rating">
                  Rating: {specificProduct.product.rating.stars} stars (
                  {specificProduct.product.rating.count} reviews)
                </div>
              </div>
            </div>

            <div className="delivery-info">
              <div className="delivery-date">
                Estimated Delivery:{" "}
                {formateDate(specificProduct.estimatedDeliveryTimeMs)}
              </div>

              <div className="progress-labels-container">
                <div className="progress-label">Order Confirmed</div>
                <div className="progress-label">Preparing</div>
                <div className="progress-label current-status">Shipped</div>
                <div className="progress-label">Out for Delivery</div>
                <div className="progress-label">Delivered</div>
              </div>

              <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: "60%" }}></div>
              </div>

              <div className="tracking-details">
                <div className="tracking-update">
                  <div className="update-time">June 10, 2023 - 10:30 AM</div>
                  <div className="update-status">Package has shipped</div>
                  <div className="update-location">
                    Distribution Center, City, State
                  </div>
                </div>

                <div className="tracking-update">
                  <div className="update-time">June 9, 2023 - 2:15 PM</div>
                  <div className="update-status">Order is being prepared</div>
                  <div className="update-location">Warehouse, City, State</div>
                </div>

                <div className="tracking-update">
                  <div className="update-time">June 8, 2023 - 11:45 AM</div>
                  <div className="update-status">Order confirmed</div>
                  <div className="update-location">Online Store</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TrackingPage;