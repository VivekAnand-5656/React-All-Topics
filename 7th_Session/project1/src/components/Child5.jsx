import React, { useRef,useState } from 'react'

const Child5 = () => {
    const [time, setTime] = useState(new Date().toLocaleTimeString());
    const timeRef = useRef(null);
    const stoptime = "1:05:50 PM";
    const startTimer = ()=>{
        timeRef.current = setInterval(() => {
            const currentTime = new Date().toLocaleTimeString();
            setTime(currentTime);
            if(currentTime ==stoptime ){
                clearInterval(timeRef.current);
                timeRef.current = null;

            }
        }, 1000);
    }
    const stopTimer = ()=>{
        clearInterval(timeRef.current);
        timeRef.current = null;
        
    }
  return (
    <div>
        <h1 className='font-bold text-2xl uppercase'>Offer Start</h1>
        <h2>Time : {time}</h2>
        <button onClick={startTimer} className='p-3 bg-amber-400 rounded-[0.5rem] font-bold cursor-pointer ' >Stop Offer</button>
        <button onClick={stopTimer} className='p-3 bg-amber-400 rounded-[0.5rem] font-bold cursor-pointer ' >Stop Offer</button>
    </div>
  )
}

export default Child5