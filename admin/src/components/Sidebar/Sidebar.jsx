import React from 'react'
import './Sidebar.css'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom'
const Sidebar = () => {
  return (
    <div className="sidebar">
    <div className='sidebar-contents'>
      <NavLink to='/add' className="sidebar-content">
        <img src={assets.add_icon} alt="" style={{width:"30px",height:"30px"}}/>
        <p>Add Items</p>
      </NavLink>
      
       <NavLink to='/list' className="sidebar-content">
        <img src={assets.order_icon} alt="" />
        <p>List Items</p>
      </NavLink>

       <NavLink to='/orders' className="sidebar-content">
        <img src={assets.order_icon} alt="" />
        <p>Orders</p>
      </NavLink>
    </div>
    </div>
  )
}

export default Sidebar
