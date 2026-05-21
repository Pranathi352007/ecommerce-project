import './header.css';
import './homepage.css';
import axios from 'axios';
import Product from './product';
import {useEffect,useState} from 'react';
export function HomePage(props){
  const [products,setProducts]=useState([]);
  useEffect(()=>{
      const getHomeData=async ()=>{
         const response=await axios.get("http://localhost:3000/api/products");
      setProducts(response.data);
      };
      getHomeData();
  },[]);
  let totalQuantity = 0;
  props.cart.forEach((cartItem) => {
    totalQuantity+= cartItem.quantity;
  });
    return(
        <>
      <title>Ecommerce Project</title>
        <div className="header">
      <div className="left-section">
        <a href="/" className="header-link">
          <img className="logo"
            src="images/logo-white.png" />
          <img className="mobile-logo"
            src="images/mobile-logo-white.png" />
        </a>
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" placeholder="Search" />
        <button className="search-button">
          <img className="search-icon" src="images/icons/search-icon.png" />
        </button>
      </div>

      <div className="right-section">
        <a className="orders-link header-link" href="/orders">

          <span className="orders-text">Orders</span>
        </a>

        <a className="cart-link header-link" href="/checkout">
          <img className="cart-icon" src="images/icons/cart-icon.png" />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </a>
      </div>
    </div>

    <div className="home-page">
      <div className="products-grid">
        {products.map((product)=>{
          return(
            <Product key={product.id} product={product} loadCart={props.loadCart}/>
          );
        })}
      </div>
    </div>
    </>
    );
}