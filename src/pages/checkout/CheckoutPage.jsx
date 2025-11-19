import axios from "axios";
import "./CheckoutPage.css";
import "./checkout-header.css";
import { useState, useEffect } from "react";
import formateMoney from "../../utils/formateMoney";
import formateDate from "../../utils/formateDate";
import { useNavigate } from "react-router";

function CheckoutPage({ cartItems, getCartItems }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);
  const navigate = useNavigate();

  const getDeliveryOption = async () => {
    try {
      const response = await axios.get(
        "/api/delivery-options?expand=estimatedDeliveryTime"
      );
      setDeliveryOptions(response.data);
    } catch (error) {
      console.log("error in fetching delivery option", error);
    }
  };

  const getPaymentSummary = async () => {
    try {
      const response = await axios.get("/api/payment-summary");
      setPaymentSummary(response.data);
    } catch (error) {
      console.log("failed fetching payment summary", error);
    }
  };

  const createOrder = async () => {
    try {
      await axios.post("/api/orders", {});
      await getCartItems();
      navigate("/orders");
    } catch (error) {
      console.log("error occurred while creating order", error);
    }
  };

  let totalQuantity = 0;
  cartItems?.forEach((item) => {
    totalQuantity += item.quantity;
  });

  useEffect(() => {
    getDeliveryOption();
  }, []);

  useEffect(() => {
    getPaymentSummary();
  }, [getCartItems]);

  return (
    <>
      <title>Checkout</title>

      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <a href="/">
              <img className="logo" src="images/logo.png" />
              <img className="mobile-logo" src="images/mobile-logo.png" />
            </a>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (
            <a className="return-to-home-link" href="/">
              {totalQuantity} items
            </a>
            )
          </div>

          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" />
          </div>
        </div>
      </div>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <div className="order-summary">
            {deliveryOptions.length > 0 &&
              cartItems.map((item) => {
                const selectedDeliveryOption = deliveryOptions.find(
                  (deliveryOption) => {
                    return deliveryOption.id === item.deliveryOptionId;
                  }
                );

                const deleteCartItem = async () => {
                  await axios.delete(`/api/cart-items/${item.productId}`);
                  await getCartItems();
                };

                return (
                  <div key={item.productId} className="cart-item-container">
                    <div className="delivery-date">
                      Delivery date:{" "}
                      {formateDate(
                        selectedDeliveryOption.estimatedDeliveryTimeMs
                      )}
                    </div>

                    <div className="cart-item-details-grid">
                      <img className="product-image" src={item.product.image} />

                      <div className="cart-item-details">
                        <div className="product-name">{item.product.name}</div>
                        <div className="product-price">
                          {formateMoney(item.product.priceCents)}
                        </div>
                        <div className="product-quantity">
                          <span>
                            Quantity:{" "}
                            <span className="quantity-label">
                              {item.quantity}
                            </span>
                          </span>
                          <span className="update-quantity-link link-primary">
                            Update
                          </span>
                          <span
                            className="delete-quantity-link link-primary"
                            onClick={deleteCartItem}
                          >
                            Delete
                          </span>
                        </div>
                      </div>

                      <div className="delivery-options">
                        <div className="delivery-options-title">
                          Choose a delivery option:
                        </div>
                        {deliveryOptions.map((deliveryOption) => {
                          let price = "FREE SHIPPING";
                          if (deliveryOption.priceCents > 0) {
                            price = `${formateMoney(
                              deliveryOption.priceCents
                            )}-shipping`;
                          }

                          const updateDeliveryOption = async () => {
                            await axios.put(
                              `/api/cart-items/${item.productId}`,
                              {
                                deliveryOptionId: deliveryOption.id,
                              }
                            );
                            await getCartItems();
                          };

                          return (
                            <div
                              key={deliveryOption.id}
                              className="delivery-option"
                              onClick={updateDeliveryOption}
                            >
                              <input
                                type="radio"
                                onChange={() => {}} // just remove react warning from console
                                checked={
                                  deliveryOption.id === item.deliveryOptionId
                                }
                                className="delivery-option-input"
                                name={`delivery-option-${item.productId}`}
                              />
                              <div>
                                <div className="delivery-option-date">
                                  {formateDate(
                                    deliveryOption.estimatedDeliveryTimeMs
                                  )}
                                </div>
                                <div className="delivery-option-price">
                                  {price}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          <div className="payment-summary">
            <div className="payment-summary-title">Payment Summary</div>

            {paymentSummary && (
              <>
                <div className="payment-summary-row">
                  <div>Items ({paymentSummary?.totalItems}):</div>
                  <div className="payment-summary-money">
                    {formateMoney(paymentSummary?.productCostCents)}
                  </div>
                </div>

                <div className="payment-summary-row">
                  <div>Shipping &amp; handling:</div>
                  <div className="payment-summary-money">
                    {formateMoney(paymentSummary?.shippingCostCents)}
                  </div>
                </div>

                <div className="payment-summary-row subtotal-row">
                  <div>Total before tax:</div>
                  <div className="payment-summary-money">
                    {formateMoney(paymentSummary?.totalCostBeforeTaxCents)}
                  </div>
                </div>

                <div className="payment-summary-row">
                  <div>Estimated tax (10%):</div>
                  <div className="payment-summary-money">
                    {formateMoney(paymentSummary?.taxCents)}
                  </div>
                </div>

                <div className="payment-summary-row total-row">
                  <div>Order total:</div>
                  <div className="payment-summary-money">
                    {formateMoney(paymentSummary?.totalCostCents)}
                  </div>
                </div>

                <button
                  className="place-order-button button-primary"
                  onClick={createOrder}
                >
                  Place your order
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
export default CheckoutPage;
