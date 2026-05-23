import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import axios from 'axios'
import { StoreContext } from '../../Context/StoreContext';
import { assets } from '../../assets/assets';

const MyOrders = () => {
  
  const [data,setData] =  useState([]);
  const {url,token,currency} = useContext(StoreContext);

  const fetchOrders = async () => {
    const response = await axios.post(url+"/api/order/userorders",{},{headers:{token}});
    setData(response.data.data)
  }

  useEffect(()=>{
    if (token) {
      fetchOrders();
    }
  },[token])

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      <div className="container">
        {data.map((order,index)=>{
          return (
            <div key={index} className='my-orders-order'>
                <img src={assets.parcel_icon} alt="" />
                <p>{order.items.map((item,index)=>{
                  if (index === order.items.length-1) {
                    return item.name+" x "+item.quantity
                  }
                  else{
                    return item.name+" x "+item.quantity+", "
                  }
                  
                })}</p>
                <p>{currency}{order.amount}.00</p>
                <p>Items: {order.items.length}</p>
                <p><span>&#x25cf;</span> <b>{order.status}</b></p>
                <button onClick={fetchOrders}>Track Order</button>

                <div className="order-tracking">
                  <div className="track-line">
                    <div className="progress-bar" style={{ width: order.status === 'Delivered' ? '100%' : order.status === 'Out for delivery' ? '50%' : '0%' }}></div>
                  </div>
                  <div className={`step ${['Food Processing', 'Out for delivery', 'Delivered'].includes(order.status) ? 'active' : ''}`}>
                    <span className="dot"></span>
                    <p>Processing</p>
                  </div>
                  <div className={`step ${['Out for delivery', 'Delivered'].includes(order.status) ? 'active' : ''}`}>
                    <span className="dot"></span>
                    <p>Out for Delivery</p>
                  </div>
                  <div className={`step ${order.status === 'Delivered' ? 'active' : ''}`}>
                    <span className="dot"></span>
                    <p>Delivered</p>
                  </div>
                </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default MyOrders
