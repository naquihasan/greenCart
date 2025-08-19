import React from 'react'
import './Navbar.css'
import { Link } from "react-router-dom";
import cart_icon from "../../assets/bag_icon.png";
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.png'
import { useContext } from "react";
import { ProductContext } from '../../contexts/ProductContext';

const Navbar = () => {

    const {getTotalCartItems} = useContext(ProductContext);

    const totalCatItem = getTotalCartItems();

  return (
    <div className='navbar'>    
        <div className='left'>
            <Link to='/'><img src={logo} alt="" /></Link>
        </div>
        <div className='right'>
            <div className='right_ul'>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/products">Products</Link>
                    </li>
                    <li>
                        <Link to="/contact">Contact</Link>
                    </li>
                    <li className='search'>
                        <input type="text" placeholder='Search product here'/>
                        <img src={search_icon} alt="" />
                    </li>
                    <li>
                        
                        <Link to="/login">
                            <button className='btn-success'>Login</button>
                        </Link>
                    </li>
                    <li>
                        <Link to="/cart" className='cart-button'>
                            <img src={cart_icon} alt="" />
                            <span className='cart-count'>{totalCatItem}</span>
                        </Link>
                    </li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Navbar