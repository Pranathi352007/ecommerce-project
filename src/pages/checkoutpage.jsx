import './checkout-header.css'
import './checkout.css'
import dayjs from 'dayjs'
import axios from 'axios';
import {useState,useEffect} from 'react'
import  {useNavigate} from 'react-router-dom';
export function CheckoutPage(props){
  const[delivery,setDelivery]=useState([]);
  const[paymentSummary,setPaymentSummary]=useState(null);
  const navigate=useNavigate();
  const Placingorder=async()=>{
                    await axios.post("http://localhost:3000/api/orders");
                    await props.loadCart();
                    navigate('/orders');
                  };
  useEffect(()=>{
    const fetchCheckoutData= async ()=>{
      let response=await axios.get("http://localhost:3000/api/delivery-options?expand=estimatedDeliveryTime")
      setDelivery(response.data);
    response=await axios.get("http://localhost:3000/api/payment-summary")
      setPaymentSummary(response.data);
    };
    fetchCheckoutData();
  },[props.cart]);
    return(
        <>
        <title>Checkout Page</title>
  <div className="checkout-header">
      <div className="header-content">
        <div className="checkout-header-left-section">
          <a href="/">
            <img className="logo" src="images/logo.png" />
            <img className="mobile-logo" src="images/mobile-logo.png" />
          </a>
        </div>

        <div className="checkout-header-middle-section">
          Checkout (<a className="return-to-home-link"
            href="/">3 items</a>)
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
          {delivery.length>0 && props.cart.map((cartItem)=>{
            const selectedoption=delivery.
            find((deliveryOption)=>{
              return deliveryOption.id===cartItem.deliveryOptionId;
            });
            const deleteCartItem= async ()=>{
              await axios.delete(`http://localhost:3000/api/cart-items/${cartItem.productId}`);
              await props.loadCart();
            };
            const updateQuantity = async()=>{
              const newQuantity=prompt("Enter quantity");
              await axios.put(`http://localhost:3000/api/cart-items/${cartItem.productId}`,
                {
                    quantity:Number(newQuantity)
              }
              );
            await props.loadCart();
            };
            return(
              <div key={cartItem.productId}className="cart-item-container">
            <div className="delivery-date">
              Delivery date: {dayjs(selectedoption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
            </div>

            <div className="cart-item-details-grid">
              <img className="product-image"
                src={cartItem.product.image} />

              <div className="cart-item-details">
                <div className="product-name">
                  {cartItem.product.name}
                </div>
                <div className="product-price">
                  ${cartItem.product.priceCents}
                </div>
                <div className="product-quantity">
                  <span>
                    Quantity: <span className="quantity-label">2</span>
                  </span>
                  <span className="update-quantity-link link-primary" onClick={updateQuantity}>
                    Update
                  </span>
                  <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
                    Delete
                  </span>
                </div>
              </div>

              <div className="delivery-options">
                <div className="delivery-options-title">
                  Choose a delivery option:
                </div>
                {delivery.map((deliveryOption)=>{
                  let priceString='FREE Shipping';
                  if(deliveryOption.priceCents>0){
                    priceString=`${deliveryOption.priceCents}-Shipping`;
                  }
                  const updateDeliveryOption=async()=>{
                    await axios.put(`http://localhost:3000/api/cart-items/${cartItem.productId}`,{
                      deliveryOptionId:deliveryOption.id
                    });
                    await props.loadCart();
                  };
                  return(
                    <div key={deliveryOption.id} className="delivery-option" onClick={updateDeliveryOption}>
                  <input type="radio" 
                  checked={deliveryOption.id===cartItem.deliveryOptionId}
                  onChange={()=>{}}
                    className="delivery-option-input"
                    name={`delivery-option-${cartItem.productId}`} />
                  <div>
                    <div className="delivery-option-date">
                      {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')
                      }
                    </div>
                    <div className="delivery-option-price">
                      {priceString}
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
            <div className="payment-summary-title">
              Payment Summary
            </div>
          {paymentSummary &&(
            <>
            <div className="payment-summary-row">
              <div>Items ({paymentSummary.totalItems}):</div>
              <div className="payment-summary-money">
                {paymentSummary.productCents}
              </div>
            </div>

            <div className="payment-summary-row">
              <div>Shipping &amp; handling:</div>
              <div className="payment-summary-money">
                {paymentSummary.shippingCostCents}
              </div>
            </div>

            <div className="payment-summary-row subtotal-row">
              <div>Total before tax:</div>
              <div className="payment-summary-money">
                {paymentSummary.totalCostBeforeTaxCents}
              </div>
            </div>

            <div className="payment-summary-row">
              <div>Estimated tax (10%):</div>
              <div className="payment-summary-money">
                {paymentSummary.taxCents}
              </div>
            </div>

            <div className="payment-summary-row total-row">
              <div>Order total:</div>
              <div className="payment-summary-money">
                {paymentSummary.totalCostCents}
              </div>
            </div>

            <button className="place-order-button button-primary" onClick={Placingorder}>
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