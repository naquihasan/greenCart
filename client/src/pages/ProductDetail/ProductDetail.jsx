import React, { useContext } from 'react'
import './ProductDetail.css'
import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import { food_list } from '../../assets/food_list'
import RelatedProduct from '../../components/RelatedProduct/RelatedProduct'
import { ProductContext } from '../../contexts/ProductContext'

const ProductDetail = () => {


  const { id } = useParams();
  const product = food_list.find((item) => item._id.toString() === id);

  const {addToCart} = useContext(ProductContext);

  if (!product) {
    return <div>Product not found</div>
  }

  return (
    <>
      <div className="product-detail">
        <h1>Product Detail Page</h1>
        <div className="product-detail-content">
          <div className='product-detail-left'>
            <img src={product.image} alt={product.name} />
          </div>
          <div className='product-detail-right'>
            <h2>{product.name}</h2>
            <p className='short-info'>
              <span className='category'>{product.category}</span>
              <span className='cal'>{product.calory}</span>
            </p>

            <p className='description'>{product.description}</p>
            <p className='price-details'>
              <span className='price'>${product.price}</span>
              <span className='old-price'>${product.old_price}</span>
            </p>

            <button className='add-to-cart' onClick={()=>addToCart(product._id.toString())} style={{ width: "200px", height: "54px" }}>Add To Cart</button>

          </div>
        </div>
      </div>
      <div className='related-product'>
            <RelatedProduct/>
      </div>
    </>

  )
}

export default ProductDetail