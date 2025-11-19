import "./HomePage.css";
import axios from "axios";
import Header from "../../components/Header";
import Loader from "../../components/Loader";
import { useState, useEffect } from "react";
import ProductCart from "../../components/productCart";
// import { products } from "../../starting code/data/products";

function HomePage({ cartItems, getCartItems }) {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  const getsProducts = async () => {
    try {
      const response = await axios.get("/api/products");
      setProducts(response.data);
    } catch (err) {
      console.log("something goes wrong in fetching data from api", err);
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    getsProducts();
  }, []);

  return (
    <>
      <title>Ecommerce Project</title>

      <Header cartItems={cartItems} />

      {loadingProducts ? (
        <Loader />
      ) : (
        <div className="home-page">
          <div className="products-grid">
            {products.map((product) => {
              return (
                <ProductCart
                  key={product.id}
                  product={product}
                  getCartItems={getCartItems}
                />
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

export default HomePage;
