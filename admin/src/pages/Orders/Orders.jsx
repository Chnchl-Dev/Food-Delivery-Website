import React from "react";
import "./Orders.css";
import { useState } from "react";
import { toast } from "react-toastify";
import { useEffect } from "react";
import axios from "axios";
import { assets } from "../../assets/assets";


const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);
  const [foodList,setFoodList]=useState([])

  const fetchFoodList = async()=>{
    try {
      const response = await axios.get(url+"/api/food/list")
      if (response.data.success) {
        setFoodList(response.data.data)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const fetchAllOrders = async () => {
    try {
      const response = await axios.get(url + "/api/order/list");
    if (response.data.success) {
      setOrders(response.data.data);
      console.log(response.data.data);
    } else {
      toast.error("Error");
    }
    } catch (error) {
      console.log(error)
      toast.error("Error in fetching orders")
    }
  };
  const statusHandler = async(event,orderId)=>{
    try {
      const response = await axios.post(url+"/api/order/status",{
        orderId,
        status:event.target.value
      })
      if (response.data.success) {
        await fetchAllOrders()
      }
    } catch (error) {
      console.log(error)
      toast.error("Error in Updating Status")
    }
      
  }
  useEffect(() => {
    fetchAllOrders();
    fetchFoodList();
  },[]);

  return (
    <div className="order-add">
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.map((order, index) => {
          return (
            <div key={index} className="order-item">
              <img src={assets.parcel_icon} alt="" />
              <div>
                <p className="order-item-food">
                  {Object.entries(order.items[0]).map(([foodId,quantity])=>{
                    const food = foodList.find((item) => item._id === foodId)
                    return `${food?.name || "Unknown Food"} X ${quantity}`
                  }).join(",")}
                  
                </p>
                <p className="order-item-name">{order.address.firstName +" " +order.address.middleName +" " +order.address.lastName}</p>
                  <div className="order-item-address">
                    <p>{order.address.street+","}</p>
                    <p>{order.address.city+","+order.address.state+","+order.address.country+","+order.address.zipcode+","}</p>
                  </div>
                  <p className="phone">{order.address.phone}</p>
              </div>
              <p>Items: {Object.values(order.items[0]).reduce((total,quantity)=>
              total+Number(quantity),0)}</p>

              <p>${order.amount}</p>
              <select onChange={(event)=>statusHandler(event,order._id)} value={order.status}>
                <option value="Food Processing">Food Processing</option>
                <option value="Out For Delivery">Out For Delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Orders;
