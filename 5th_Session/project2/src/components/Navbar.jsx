import React from 'react'

function Navbar(props) {
  return (
    <div className='w-full h-full flex justify-around items-center bg-[#04665e] '>
        <h1 className='text-[2rem] font-bold text-[#09f4e0]  ' >LOGO</h1>
        <ul className='navlink flex justify-around items-center gap-3 '>
            <li>Home</li>
            <li>About</li>
            <li>Service</li>
            <li>Contact</li>
        </ul>
        <i class="fa-solid fa-cart-shopping cursor-pointer text-white "><sup className='text-[#ff0808]' >{props.cartCount}</sup></i>
        <div className='flex gap-2'>
            <button className=' py-1.5 px-3 rounded-[0.2rem] bg-[#09f4e0] font-semibold cursor-pointer '>Login</button>
            <button className='py-1.5 px-3 rounded-[0.2rem] bg-[#09f4e0] font-semibold cursor-pointer '>Signup</button>
        </div>
    </div>
  )
}

export default Navbar