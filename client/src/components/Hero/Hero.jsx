import React from 'react'
import './Hero.css'
import banner from '../../assets/header_img.png'
// import arrow_right from '../../assets/black_arrow_icon.svg' 

const Hero = () => {
  return (
    <div className='hero' style={{ backgroundImage: `url(${banner})` , backgroundSize: "cover", width:"100", backgroundPosition:"center"} } >
      <div className='banner'>
        <h1>Let's Taste New</h1>
        <div className='banner_text_subtitle'>
            <h2>Delicious Food Everyday !</h2>
            <p>We provide you with the best quality food at the best price.</p>
        </div>
            <button className='btn main-cta'>Shop Now</button>
      </div>
         {/* <div className='banner'>
            <div className='banner_text'>
                <div className='banner_text_title'>
                    <h1>Freshness You Can</h1>
                    <h1>Trust, Savings</h1>
                    <h1>You'll Love</h1>
                </div>
                <div className='banner_text_subtitle'>
                    <button className='btn btn-success'>Shop Now</button>
                </div>
            </div>
        </div> */}
    </div>
  )
}

export default Hero