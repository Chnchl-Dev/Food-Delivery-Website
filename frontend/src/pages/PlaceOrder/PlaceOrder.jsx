import React, { useContext, useEffect, useState } from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {
  const { getTotalCartAmount, token, cartItems, url } =
    useContext(StoreContext);
  const navigate = useNavigate();

  const [data, setData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };
  //Place order + razorpay payment
  const placeOrder = async (event) => {
    event.preventDefault();
    //Don't allow payment for empty cart
    if (getTotalCartAmount() === 0) {
      alert("Your cart is empty");
      return;
    }
    try {
      // Food amount + delivery charge
      const amount = getTotalCartAmount() + 10;
      // STEP 1
      // Send order information to backend

      const response = await fetch(`${url}/api/order/place`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          token: token,
        },

        body: JSON.stringify({
          items: cartItems,
          amount: amount,
          address: data,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        alert(result.message);
        return;
      }

      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
      console.log("Razorpay key:", razorpayKey);
      // STEP 2
      // Open Razorpay Checkout
      console.log("All env:", import.meta.env);

      const options = {
        // Public Razorpay Test Key
        key: razorpayKey,
        // Amount returned by backend
        amount: result.amount,
        currency: result.currency,
        name: "Food Delivery",
        description: "Food Order Payment",

        // Razorpay Order ID
        order_id: result.razorpayOrderId,

        // STEP 3
        // Payment successful

        handler: async function (response) {
          console.log("Razorpay Response:", response);

          // STEP 4
          // Verify payment on backend

          const verifyResponse = await fetch(`${url}/api/order/verify`, {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          const verifyResult = await verifyResponse.json();
          // STEP 5
          // Payment verified

          if (verifyResult.success) {
            alert("Payment Successful!");

            navigate("/verify");
          } else {
            alert("Payment verification failed");
          }
        },

        // Information shown in Razorpay Checkout
        prefill: {
          name: `${data.firstName} ${data.middleName} ${data.lastName}`,
          email: data.email,
          contact: data.phone,
        },
        theme: {
          color: "#3399cc",
        },
      };
      // STEP 6
      // Create Razorpay instance
      const razorpay = new window.Razorpay(options);
      // Payment failed
      razorpay.on("payment.failed", function (response) {
        console.log("Payment Failed:", response.error);

        alert("Payment Failed");
      });
      // STEP 7
      // Open Razorpay popup
      razorpay.open();
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  }

  useEffect(()=>{
    if (!token) {
      navigate("/cart")
    } else if(getTotalCartAmount()===0) {
      navigate("/cart")
    }
  },[token])

  return (
    <form className="place-order" onSubmit={placeOrder}>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input
            name="firstName"
            onChange={onChangeHandler}
            value={data.firstName}
            type="text"
            placeholder="First name"
          />
          <input
            name="middleName"
            onChange={onChangeHandler}
            value={data.middleName}
            type="text"
            placeholder="Middle name"
          />
          <input
            name="lastName"
            onChange={onChangeHandler}
            value={data.lastName}
            type="text"
            placeholder="Last name"
          />
        </div>

        <input
          name="email"
          onChange={onChangeHandler}
          value={data.email}
          type="email"
          placeholder="Email Address"
        />
        <input
          name="street"
          onChange={onChangeHandler}
          value={data.street}
          type="text"
          placeholder="Street"
        />

        <div className="multi-fields">
          <input
            name="city"
            onChange={onChangeHandler}
            value={data.city}
            type="text"
            placeholder="City"
          />
          <input
            name="state"
            onChange={onChangeHandler}
            value={data.state}
            type="text"
            placeholder="State"
          />
        </div>
        <div className="multi-fields">
          <input
            name="zipcode"
            onChange={onChangeHandler}
            value={data.zipcode}
            type="text"
            placeholder="Zipcode"
          />
          <input
            name="country"
            onChange={onChangeHandler}
            value={data.country}
            type="text"
            placeholder="Country"
          />
        </div>
        <input
          name="phone"
          onChange={onChangeHandler}
          value={data.phone}
          type="text"
          placeholder="Phone"
        />
      </div>
      <div className="place-order-right">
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
              <p>${getTotalCartAmount() === 0 ? 0 : 10}</p>
            </div>
            <hr />

            <div className="cart-total-info">
              <b>Grand Total</b>
              <b>
                ${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 10}
              </b>
            </div>
          </div>
          <button type="submit">PROCEED TO PAYMENT</button>
        </div>
      </div>
    </form>
  );
};
export default PlaceOrder;
