import React, { useContext } from 'react'
import './HotDeal.css'
import Item from '../Item/item'
import { Link } from "react-router-dom";
import {hot_deal} from '../../assets/hot_deal'
import { ProductContext } from '../../contexts/ProductContext';


const HotDeals = () => {


      const {addToCart} = useContext(ProductContext);

  return (
    <div className='hot-deals-wrapper'>
        <h2>Hot Deals</h2>

        <div className='hot-deals-inner'>
            {
                hot_deal.map((items, index) => (
                        <div className='item' key={index}>
                            <Link to={`/product/${items._id}`} key={index} onClick={() => window.scrollTo({ top: 0 })}>
                                <Item id={items._id} price={items.price} name={items.name} image={items.image} />
                            </Link>
                            <button className='btn add-to-cart' onClick={()=>addToCart(items._id.toString())}>Add To Cart</button>
                        </div>
                ))
            }
        </div>
    </div>
  )
}

export default HotDeals