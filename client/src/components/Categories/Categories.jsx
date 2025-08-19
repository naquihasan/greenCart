import React from 'react'
import './Categories.css'
import { category_list } from '../../assets/category_list'
import { Link } from 'react-router-dom'

const Categories = () => {
  return (
    <div className='categories-wrapper'>
      <div className='categories-wrapper-inner'>
        {category_list.map((category, index) => (
          <div className='category-item' key={index}>
            <Link to={`/category/${category.menu_name.toLowerCase()}`}>
              <img src={category.menu_image} alt={category.menu_name} />
              <h4>{category.menu_name}</h4>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Categories

