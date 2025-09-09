
import React from 'react'

const Child = ({text,changeName,num}) => {
  return (
    <div className='flex justify-center items-center flex-col mt-3'><h1 className='bg-amber-500 text-center font-semibold mx-auto rounded-[0.2rem] cursor-pointer   '>child : Hello, {text}</h1>
    <button onClick={()=>{changeName("Vivek Anand")}} className='bg-amber-500 text-center font-semibold mx-auto rounded-[0.2rem] cursor-pointer py-1 px-2 mt-3  '>Click me</button>

    {/* ---- */}
    <h1>{num}</h1>
    </div>
  )
}

export default Child