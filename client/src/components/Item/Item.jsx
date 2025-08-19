import React from 'react'
import './Item.css'

const item = (props) => {
  return (
    <div className='item-wrapper'>
        <img src={props.image} alt="" />
        <div className='item-text'>
            <p>{props.name}</p>
            <h3>₹{props.price}</h3>
        </div>
    </div>
  )
}

export default item