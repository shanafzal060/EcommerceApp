import axios from "axios";
import "./OrdersPage.css";
import Header from "../../components/Header";
import { useState, useEffect, Fragment } from "react";
import formateDate from "../../utils/formateDate";
import formateMoney from "../../utils/formateMoney";
import { useNavigate } from "react-router";
import Loader from "../../components/Loader";

function OrdersPage({ cartItems }) {
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOders] = useState(true)
  const navigate = useNavigate(); 

  const getOrders = async () => {
    try {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    } catch (error) {
      console.log("orders failed while fetching", error);
    }finally{
      setLoadingOders(false)
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  if(loadingOrders){
    return(
      <>
      <Header/>
      <Loader/>
      </>
    )
  }

  return (
    <>
      <title>Orders</title>

      <Header cartItems={cartItems} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {orders.map((order) => {
            return (
              <div key={order.id} className="order-container">
                <div className="order-header">
                  <div className="order-header-left-section">
                    <div className="order-date">
                      <div className="order-header-label">Order Placed:</div>
                      <div>{formateDate(order.orderTimeMs)}</div>
                    </div>
                    <div className="order-total">
                      <div className="order-header-label">Total:</div>
                      <div>{formateMoney(order.totalCostCents)}</div>
                    </div>
                  </div>

                  <div className="order-header-right-section">
                    <div className="order-header-label">Order ID:</div>
                    <div>{order.id}</div>
                  </div>
                </div>

                <div className="order-details-grid">
                  {order.products.map((product) => {
                    return (
                      <Fragment key={product.productId}>
                        <div className="product-image-container">
                          <img src={product.product.image} />
                        </div>

                        <div className="product-details">
                          <div className="product-name">
                            {product.product.name}
                          </div>
                          <div className="product-delivery-date">
                            Arriving on:{" "}
                            {formateDate(product.estimatedDeliveryTimeMs)}
                          </div>
                          <div className="product-quantity">
                            Quantity: {product.quantity}
                          </div>
                          <button className="buy-again-button button-primary">
                            <img
                              className="buy-again-icon"
                              src="images/icons/buy-again.png"
                            />
                            <span className="buy-again-message">
                              Add to Cart
                            </span>
                          </button>
                        </div>

                        {/* <div className="product-actions">
                          <a href="/tracking">
                            <button className="track-package-button button-secondary">
                              Track package
                            </button>
                          </a>
                        </div> */}
                        <div className="product-actions">
                          <button
                            className="track-package-button button-secondary"
                            onClick={() =>
                              navigate(
                                `/tracking/${order.id}/${product.productId}`
                              )
                            } // Pass both orderId and productId
                          >
                            Track package
                          </button>
                        </div>
                      </Fragment>
                    );
                  })}

                  {/* <div className="product-image-container">
                    <img src="images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg" />
                  </div>

                  <div className="product-details">
                    <div className="product-name">
                      Adults Plain Cotton T-Shirt - 2 Pack
                    </div>
                    <div className="product-delivery-date">
                      Arriving on: August 19
                    </div>
                    <div className="product-quantity">Quantity: 2</div>
                    <button className="buy-again-button button-primary">
                      <img
                        className="buy-again-icon"
                        src="images/icons/buy-again.png"
                      />
                      <span className="buy-again-message">Add to Cart</span>
                    </button>
                  </div>

                  <div className="product-actions">
                    <a href="/tracking">
                      <button className="track-package-button button-secondary">
                        Track package
                      </button>
                    </a>
                  </div> */}
                </div>
              </div>
            );
          })}

          {/* <div className="order-container">
            <div className="order-header">
              <div className="order-header-left-section">
                <div className="order-date">
                  <div className="order-header-label">Order Placed:</div>
                  <div>June 10</div>
                </div>
                <div className="order-total">
                  <div className="order-header-label">Total:</div>
                  <div>$41.90</div>
                </div>
              </div>

              <div className="order-header-right-section">
                <div className="order-header-label">Order ID:</div>
                <div>b6b6c212-d30e-4d4a-805d-90b52ce6b37d</div>
              </div>
            </div>

            <div className="order-details-grid">
              <div className="product-image-container">
                <img src="images/products/intermediate-composite-basketball.jpg" />
              </div>

              <div className="product-details">
                <div className="product-name">Intermediate Size Basketball</div>
                <div className="product-delivery-date">
                  Arriving on: June 17
                </div>
                <div className="product-quantity">Quantity: 2</div>
                <button className="buy-again-button button-primary">
                  <img
                    className="buy-again-icon"
                    src="images/icons/buy-again.png"
                  />
                  <span className="buy-again-message">Add to Cart</span>
                </button>
              </div>

              <div className="product-actions">
                <a href="/tracking">
                  <button className="track-package-button button-secondary">
                    Track package
                  </button>
                </a>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </>
  );
}

export default OrdersPage;
