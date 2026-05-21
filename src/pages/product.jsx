import {useState} from 'react';
import axios from 'axios';
export default function Product(props){
    const[quantity,setQuantity]=useState(1);
    return(
        <div className="product-container">
          <div className="product-image-container">
            <img className="product-image"
              src={props.product.image} />
          </div>

          <div className="product-name limit-text-to-2-lines">
            {props.product.name}
          </div>

          <div className="product-rating-container">
            <img className="product-rating-stars"
              src={`images/ratings/rating-${props.product.rating.stars *10}.png`} />
            <div className="product-rating-count link-primary">
              {props.product.rating.count}
            </div>
          </div>

          <div className="product-price">
            ${props.product.priceCents/100}
          </div>

          <div className="product-quantity-container">
            <select value={quantity} onChange={(event)=>{
                const quantitySelected=Number(event.target.value);
                setQuantity(quantitySelected);
            }}>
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

          <button className="add-to-cart-button button-primary" 
          onClick={ async ()=>{
            await axios.post("http://localhost:3000/api/cart-items",{
              productId:props.product.id,
              quantity:quantity
            });
            await props.loadCart();
          }}>
            Add to Cart
          </button>
        </div>
    );
}