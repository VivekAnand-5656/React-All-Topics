import React, { useRef, useState } from 'react'

const Child2 = () => {
    const [count, setCount] = useState(0);
    const timerRef = useRef(null);
    const startTimer = () => {
        timerRef.current = setInterval(() => {
            setCount(prev => prev + 1);
        }, 1000);
    };
    const stopTimer = () => {
        clearInterval(timerRef.current);
    }

    return (
        <div className='w-[150px] h-[200px] bg-[#5ed522] font-bold text-center flex flex-col gap-2 '>Child2
            <h2>Count : {count}</h2>
            <button className=' py-2 px-3 rounded-[0.5rem] bg-red-600 text-white ' onClick={startTimer} >Start</button>
            <button className=' py-2 px-3 rounded-[0.5rem] bg-red-600 text-white ' onClick={stopTimer} >Stop</button>
        </div>
    )
}

export default Child2