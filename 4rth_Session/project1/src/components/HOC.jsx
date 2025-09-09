import React from 'react'

const HOC = (Component) => {
  return function NewComponent(props){
    return <div className='border-2 border-solid border-[#000] inline-block rounded-[0.5rem]  '>
        <Component {...props} />
    </div>
  }
}

export default HOC