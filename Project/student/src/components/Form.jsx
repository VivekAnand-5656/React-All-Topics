import React, { use, useState } from 'react'
import Box from './Box';

function Form() {
    const [name,setName] = useState("");
    const [age,setAge] = useState("");
    const [course,setCourse] = useState("");
    const [students,setStudents] = useState([]);
    function handleSubmit(e){
        e.preventDefault();
        console.log("Submit Data");
        let obj ={name,age,course};
        setStudents([...students,obj]);

        setName("");
        setAge("");
        setCourse("");
        
    }
    // let [status ,  setStatus] = useState(false);
    // let [pstatus , setPstatus] = useState(false);
  return (
    <>
    <form action="submit" onSubmit={handleSubmit} className=' forms rounded-[0.5rem] w-[40%] h-[50%] border-2 border-solid border-[#000] p-2 flex flex-col gap-2 '>
        <h1 className='text-3xl font-bold uppercase text-center ' >Student Form</h1>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter Full Name' id='name' className='' required />
        <input type="number" value={age} onChange={(e)=>setAge(e.target.value)} placeholder='Enter Age' id='age' required />
        <input type="text" value={course} onChange={(e)=>setCourse(e.target.value)} placeholder='Enter Course' required id='course' />
        {/* <div className='w-full flex justify-center items-center '>
          <input type={pstatus ? 'text' : 'password'} placeholder='Enter Password' className='w-[90%]' />
          <button onClick={()=>setPstatus(!pstatus)} className='p-2 text-[1.2rem] cursor-pointer w-[10%] '>{pstatus ? '🔒' : '👁️'}</button>
        </div> */}
        <button className='bg-[#060160] text-white py-1 px-2 font-semibold cursor-pointer rounded-[0.2rem]' type='submit' >Submit</button>
    </form>
    <div className='w-full h-auto flex justify-center '>
       <Box students={students} />
    </div>

    </>
  )
}

export default Form