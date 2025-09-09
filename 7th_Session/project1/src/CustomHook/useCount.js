import React, { useState } from 'react'

const  useCount = ()=> {
   const [count,setCount] = useState(0);
   const increament = ()=>(setCount(count+1));
   const dcreament = ()=>(setCount(count-1));
   const reset = ()=>(setCount(0));
   return {count,increament,dcreament,reset};
}

export default useCount;