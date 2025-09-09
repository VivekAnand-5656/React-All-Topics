import React from 'react'
import Button from './Button'

function Card() {
  return (
    <div className='w-[150px] h-[200px] bg-[#024a0c] rounded-[0.5rem] border-none p-3 '>
        <h1 className='text-[1rem] font-semibold '>Shirts</h1>
        <p>1500</p>
        {/* <Button text="Add to cart" /> */}
    </div>
  )
}

export default Card