import React, { useEffect, useState, useContext } from "react";
import "./MyOrders.css";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import { assets } from "../../assets/assets";
const MyOrders = () => {
  const { url, token, food_list } = useContext(StoreContext);
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await axios.post(
        url + "/api/order/userorders",
        {},
        {
          headers: {
            token: token,
          },
        },
      );
      console.log(response.data);
      setData(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);
  return (
    <div className="my-orders">
      <h2>My-Orders</h2>
      <div className="container">
        {data.map((order, index) => {
          console.log("Order:", order);
          return (
            <div key={index} className="my-orders-order">
              <img src={assets.parcel_icon} alt="" />

              <p>
                {Object.entries(order.items[0])
                  .map(([foodId, quantity]) => {
                    const food = food_list.find((item) => item._id === foodId);
                    return `${food?.name} X ${quantity}`;
                  })
                  .join(", ")}
              </p>
              <p>${order.amount}.00</p>
              <p>
                Items:{" "}
                {Object.values(order.items[0]).reduce(
                  (total, quantity) => total + Number(quantity),
                  0,
                )}
              </p>
              <p>
                <span>&#x25cf; </span>
                <b>{order.status}</b>
              </p>
              <button onClick={fetchOrders}>Track Order</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyOrders;
