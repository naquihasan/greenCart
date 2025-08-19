import { Link } from "react-router-dom";
import { useContext } from "react";
import './Product.css'
import { food_list } from "../../assets/food_list";
import { ProductContext } from "../../contexts/ProductContext";
import Item from '../../components/Item/item'

const Products = () => {

  const {addToCart} = useContext(ProductContext);

  return (
    <div className="product-list">
      {food_list.map((items) => (
        
        <div key={items._id} className="item" onClick={() => window.scrollTo({ top: 0 })}>
          <Link to={`/product/${items._id}`}>
            <Item id={items._id} price={items.price} name={items.name} image={items.image} />
          </Link>
          <button className="btn add-to-cart" onClick={()=> addToCart(items._id.toString())}>Add To Cart</button>
        </div>
      ))}
    </div>
  );
};

export default Products;
