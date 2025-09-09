import React, {useState , useMemo } from 'react'

const Child4 = () => {
    const [num, setNum] = useState("Enter number");
    const [theme,setTheme] = useState(false);
    const numSum = useMemo(()=>{
        let sum =0;
        for(let i=1;i<=num;i++){
            sum+=i;
        }
        return sum;
    },[num])
   
   
  return (
    <div className='w-[50%] h-[300px] rounded-[1rem] p-3 flex flex-col justify-center items-center gap-3 transition-all ease-linear duration-200' style={{background:theme ? "black" : "white", color:theme ? "white" : "black"}} >Child4
        <h1>Number : {num} </h1>
        <h1>Sum : {numSum} </h1>
        <input type="number" value={num} placeholder='Enter numbers ' onChange={(e)=>setNum(e.target.value)} />
        {/* <button onClick={handleSum} className='bg-[#920808] py-3 px-8 rounded-[0.5rem] text-white font-bold mx-10  '>Increase</button> */}
        <button onClick={()=>setTheme(!theme)} className='bg-[#920808] py-3 px-8 rounded-[0.5rem] text-white font-bold mx-10  '>Toggle theme</button>
    </div>
  )
}

export default Child4