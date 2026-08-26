import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import "./Cart.css";
import { useNavigate } from 'react-router-dom';
const Cart = () => {
  const { cartItems, food_list, removeFromCart,getTotalCartAmount,url } = useContext(StoreContext);

  const navigate = useNavigate();
  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div key={item._id}>
              <div>
                <div className="cart-items-title cart-items-item">
                  <img src={url+"/images/"+item.image} alt="" />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>${item.price * cartItems[item._id]}</p>
                  <button onClick={()=>removeFromCart(item._id)} style={{
                    backgroundColor:"black",color:"white",border:"none",width:"30px",
                    height:"30px",cursor:"pointer",fontSize:"20px"
                  }}>X</button>
                </div>
                <hr />
              </div>
              </div>
            );
          }
        })}
      </div>
      <div className="cart-botttom">
        <div className="cart-totals">
          <h2>Cart Total Details</h2>

        <div>
          <div className="cart-total-info">
            <p>Cart Total</p>
            <p>${getTotalCartAmount()}</p>
          </div>
          <hr />

          <div className="cart-total-info">
            <p>Delivery Charges</p>
            <p>${getTotalCartAmount()===0?0:10}</p>
          </div>
          <hr />

          <div className="cart-total-info">
            <b>Grand Total</b>
            <b>${getTotalCartAmount()===0?0:getTotalCartAmount()+10}</b>
          </div>
        </div>
        <button onClick={()=>navigate('/order')}>PROCEED TO CHECKOUT</button>
      </div>

      <div className="promo-code">
        <div>
        <p>Enter Promo Code</p>
        <div className="promo-input">
          <input type="text" placeholder="promo code"/>
          <button>Submit</button>
        </div>
      </div>
    </div>
    </div>
    </div>
  );
};

export default Cart;
