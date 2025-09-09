
import React from 'react'
 
const Home = ({children}) => {
  return <div className='h-[50vh] bg-[#026c63] text-white flex flex-col justify-center items-center p-4 '>
         {children}
    </div>

}

export default Home ;