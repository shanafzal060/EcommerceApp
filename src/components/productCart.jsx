import { useState } from "react";
import formateMoney from "../utils/formateMoney";
import axios from "axios";

function ProductCart({ product, getCartItems }) {
  const [quantity, setQuantity] = useState(1);
  //   const reset = async()=>await axios.post("/api/reset");
  //   reset();

  const addToCart = async (id) => {
    await axios.post(" /api/cart-items", {
      productId: id,
      quantity: quantity,
    });

    await getCartItems();

    // await axios.post("/api/reset");
  };

  return (
    <div className="product-container">
      <div className="product-image-container">
        <img className="product-image" src={product.image} />
      </div>

      <div className="product-name limit-text-to-2-lines">{product.name}</div>

      <div className="product-rating-container">
        <img
          className="product-rating-stars"
          src={`images/ratings/rating-${product.rating.stars * 10}.png`}
        />
        <div className="product-rating-count link-primary">
          {product.rating.count}
        </div>
      </div>

      <div className="product-price">{formateMoney(product.priceCents)}</div>

      <div className="product-quantity-container">
        <select
          value={quantity}
          onChange={(e) => {
            const selectedVal = Number(e.target.value);
            setQuantity(selectedVal);
          }}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="product-spacer"></div>

      <div className="added-to-cart">
        <img src="images/icons/checkmark.png" />
        Added
      </div>

      <button
        className="add-to-cart-button button-primary"
        onClick={() => addToCart(product.id)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCart;
