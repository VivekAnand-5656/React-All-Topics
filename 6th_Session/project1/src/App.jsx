import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
 

function App() {
  const [count , setCount] = useState(0);
  const [countb , setCountb] = useState(-10);
  useEffect(()=>{
    console.log("I run after every render");
  },[countb]);
  let temp ='';
  const [show,setShow] = useState(false);
  if(show){
    temp=<>
      <div className='flex flex-col justify-center items-center gap-2 p-2 relative'>
        <span className="top-1 right-0 inline-flex absolute h-[10px] w-[10px] animate-ping rounded-full bg-[#ff0e0e] opacity-100"></span>
        <p className='py-1 px-3 bg-[#ffffff69] border-1 border-solid border-black rounded-[0.2rem] ' >Hello Vivek 🥰🥰</p>
        <button onClick={()=>(setShow(false))} className='p-2 bg-[#fc0e0e] text-white font-semibold rounded-[0.2rem] cursor-pointer '>Hide</button>
      </div>
    </>
  } else{
     temp=<>
      <div className='flex flex-col justify-center items-center gap-2 p-2 relative '>
          {/* <span class="absolute inline-flex h-[10px] w-[10px] animate-ping rounded-full bg-sky-400 opacity-75"></span> */}
        <p>Hello Vivek now you are unvisible 😒</p>
        <button onClick={()=>(setShow(true))} className='p-2 bg-[#fc0e0e] text-white font-semibold rounded-[0.2rem] cursor-pointer '>Show</button>
      </div>
    </>
  }

  return (
    <>
    <div>
        <h1 className='text-[2rem] font-bold text-center '>React 6th Session</h1>
        <h1 className='text-center font-bold' >{count}</h1>
        <button onClick={()=>(setCount(count+1))} className=' ml-[48%] px-3 py-1 font-semibold text-white cursor-pointer rounded-[0.2rem] bg-[#ff0606] ' >Click</button>
        <h1 className='text-center font-bold' >{countb}</h1>
        <button onClick={()=>(setCountb(countb+1))} className=' ml-[48%] px-3 py-1 font-semibold text-white cursor-pointer rounded-[0.2rem] bg-[#ff0606] ' >Click</button>
    </div>
    <div className='flex justify-center items-center bg-[#25f7d4] transition-all ease-linear duration-500 '>
    {temp}
    </div>
    </>
  )
}

export default App
