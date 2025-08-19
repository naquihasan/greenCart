import React, { useContext } from "react";
import "./Cart.css";
import { ProductContext } from "../../contexts/ProductContext";

const Cart = () => {
    const {
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        getTotalCartItems,
        food_list,
    } = useContext(ProductContext);

    const cartHasItems = Object.keys(cartItems).some((id) => cartItems[id] > 0);

    const getTotalAmount = getTotalCartAmount();

    return (
        <div className="cart-box">
            <h2>Your Shopping Cart</h2>
            <div className="cart-table">
                {!cartHasItems ? (
                    <p>Cart is empty</p>
                ) : (
                    <>
                        <div className="table-wrapper">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>Price</th>
                                        <th>Quantity</th>
                                        <th>Subtotal</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {food_list.map((item) => {
                                        const qty = cartItems[item._id] || 0;
                                        if (qty > 0) {
                                            return (
                                                <tr key={item._id}>
                                                    <td className="name-image">
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            style={{ width: "50px", marginRight: "10px" }}
                                                        />
                                                        <p>{item.name}</p>
                                                    </td>
                                                    <td>₹{item.price}</td>
                                                    <td>
                                                        <div className="counter-button-wrap">
                                                            <div className="counter-button">
                                                                <span
                                                                    className="dec"
                                                                    onClick={() => removeFromCart(item._id)}
                                                                >
                                                                    -
                                                                </span>
                                                                <span className="qty">{qty}</span>
                                                                <span
                                                                    className="inc"
                                                                    onClick={() => addToCart(item._id)}
                                                                >
                                                                    +
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>₹{item.price * qty}</td>
                                                    <td>
                                                        <button
                                                            className="remove btn add-to-cart"
                                                            onClick={() => removeFromCart(item._id, true)}
                                                        >
                                                            Remove
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        }
                                        return null; // ✅ important
                                    })}
                                </tbody>
                            </table>
                            <div className="cart-summary">
                                <h3>Order Summary</h3>
                                <p><span>Total Items:</span> <span>{getTotalCartItems()}</span></p>
                                <p><span>Sub Total :</span> <span>₹{getTotalAmount}</span></p>
                                <p><span>Free Delivery:</span> <span>₹40</span></p>
                                <h4><span>Total Amount:</span> <span>₹{getTotalAmount}</span></h4>
                                <h5 className="address"><span>Shipping Address </span><span>207-R, Sir Syed Road, Jogabai Extension , Batal House , New Delhi-11025</span> </h5>
                                <button className="btn btn-checkout">Checkout</button>
                            </div>
                        </div>

                    </>
                )}
            </div>
        </div>
    );
};

export default Cart;
