import { useState } from 'react'
import reactLogo from './assets/react.svg'  
import useCount from './CustomHook/useCount'
 

function App() { 
   // useCount();
   const {count,increament,dcreament,reset} = useCount();
   
   return (
      <div className='flex justify-center items-center flex-col gap-2'>
         <h1 className='text-2xl font-bold text-center text-red-800  '>React 7th Session</h1>
         <h2>Count : {count} </h2>
         <button onClick={increament} className='p-2 cursor-pointer font-bold rounded-[0.2rem] bg-[#5fe40c]' >Increase</button>
         <button onClick={dcreament} className='p-2 cursor-pointer font-bold rounded-[0.2rem] bg-[#ff0f07]' >Decrease</button>
         <button onClick={reset} className='p-2 cursor-pointer font-bold rounded-[0.2rem] bg-[#fcec09]' >Reset</button>
          
      </div>
   )
}

export default App
