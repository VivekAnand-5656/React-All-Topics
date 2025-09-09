import React, { useEffect, useRef, useState } from 'react'

const Child3 = () => {
    const [count , setCount] = useState(0);
    const preCount = useRef(0);
    useEffect(()=>{
        preCount.current= count;
    },[count])
  return (
    <div>Child3
        <h1>Count : {count} </h1>
        <h2>PreCount : {preCount.current}</h2>
        <button className=' py-2 px-3 rounded-[0.5rem] bg-red-600 text-white ' onClick={()=>(setCount(count+1))} >Start</button>
    </div>
  )
}

export default Child3