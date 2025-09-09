import React, {useState , useRef, useEffect } from 'react'

const Child = () => {
    const [counta, setCounta] = useState(0)
    const [countb, setCountb] = useState(0)
    const div2 = useRef(null);
    useEffect(()=>{
        console.log("Clicked");
        
    })
    function handleDiv1(){
        setCounta(counta+1);
    }
    function handleDiv2(){
        div2.current.style.background=
        div2.current.style.background==="blue" ? "red" : "blue";
        setCountb(countb+1);
    }
  return (
    <div>Child
        <div className='w-[150px] h-[150px] bg-red-500 text-white font-bold m-4 '>
            Div1
            Count A : {counta}
        </div>
        <button onClick={handleDiv1} className='bg-[#920808] py-3 px-8 rounded-[0.5rem] text-white font-bold mx-10  '>Div1</button>
        <div ref={div2} className='w-[150px] h-[150px] bg-blue-500 text-white font-bold m-4 '>
            Div2
            Count B : {countb}
        </div>
        <button onClick={handleDiv2} className='bg-[#920808] py-3 px-8 rounded-[0.5rem] text-white font-bold mx-10  '>Div 2</button>
    </div>
  )
}

export default Child