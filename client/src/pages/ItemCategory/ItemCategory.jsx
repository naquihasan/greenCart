import React from 'react'
import './ItemCategory.css'
import { useParams, Link } from 'react-router-dom'
import { food_list } from '../../assets/food_list'
import Categories from '../../components/Categories/Categories';
import Item from '../../components/Item/item';

const ItemCategory = () => {
  const { category } = useParams(); // category name from route

  const items = food_list.filter(
    item => item.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <>
      <div className='category-product'>
        <Categories/>
        <div className='category-heading'>
          <h2>{category}</h2>
        </div>
      </div>
      <div>
        <div className="category-wrapper">
          {items.length > 0 ? (
            items.map((item) => (
              <div className="item" key={item._id}>
                <Link to={`/product/${item._id}`} onClick={() => window.scrollTo({ top: 0 })}>
                  <Item id={item._id} price={item.price} name={item.name} image={item.image}/>
                </Link>
                <button className='btn add-to-cart'>Add To Cart</button>
              </div>
            ))
          ) : (
            <p>No items found in this category.</p>
          )}
        </div>
      </div>
    </>
  )
}

export default ItemCategory
