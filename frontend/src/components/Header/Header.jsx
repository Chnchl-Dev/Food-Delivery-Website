import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <div className='header'>
        <div className="header-contents">
            <h2>Craving Something Tasty? Order Now</h2>
            <p>Welcome to your favorite food destination!
             Whether you're craving a quick snack, a hearty meal, or a sweet treat,
             we bring a wide variety of delicious dishes straight to your doorstep.
             Enjoy fresh ingredients, great taste, and fast delivery with every order.
             </p>
             ,<a href='#explore-menu'><button>View Menu</button></a>
        </div>
    </div>
  )
}

export default Header