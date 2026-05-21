import {HomePage} from './pages/homepage'
import {Routes,Route} from 'react-router-dom'
import {CheckoutPage} from './pages/checkoutpage'
import {Orders} from './pages/orders'
import {Tracking} from './pages/tracking'
import {useEffect,useState} from 'react'
import axios from 'axios'
import './App.css'

function App() {
   const [cart,setCart]=useState([])
    const loadCart=async ()=>{
      const response=await axios.get("http://localhost:3000/api/cart-items?expand=product")//query parameter which adds product details  to the cart
    setCart(response.data);
    }
   useEffect(()=>{
    loadCart();
   },[]);
  return (
    <Routes>
      <Route path="/" element={<HomePage cart={cart} loadCart={loadCart}/>}></Route>
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart}/>}></Route>
      <Route path="orders" element={<Orders cart={cart}/>}></Route>
      <Route path="tracking" element={<Tracking />}></Route>
    </Routes>
  )
}
export default App
