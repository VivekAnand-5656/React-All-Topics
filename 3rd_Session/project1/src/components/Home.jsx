
import React from 'react'

const Home = () => {
    let arr = ["Abhi","Vivek","Rajiv","Khushi"];
  return (
     <ul className='list-disc list-inside rounded-lg text-justify flex justify-center items-center flex-col p-4 bg-[#ec9191]  '>
        {arr.map((user,index)=>(
            <li key={index} className='bg-blue-900 text-white mt-2 w-[50%] rounded-[0.5rem] hover:text-black hover:bg-white cursor-pointer transition duration-500 p-2'>{user}</li>
        ))}
     </ul>
  )
}

export default Home