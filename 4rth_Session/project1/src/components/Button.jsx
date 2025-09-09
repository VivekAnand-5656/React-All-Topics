import React from 'react'

const Button = (props) => {
  return (
  <button className='bg-[#ff0000] py-2 px-4 rounded-[0.5rem] text-white font-semibold cursor-pointer ' > {props.text} </button>
  )
}

export default Button