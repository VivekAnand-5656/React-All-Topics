import React, { useRef, useState } from 'react'

const UseRef = () => {
    const imageref = useRef(null);
    const [isFirst,setIsFirst] = useState(true);
    const handleImageChange = ()=>{
        if(imageref.current){
            imageref.current.src = isFirst ? "https://cdn.pixabay.com/photo/2025/08/02/15/43/collared-macaw-9750855_1280.jpg" : "https://cdn.pixabay.com/photo/2025/06/08/16/06/horse-9648183_1280.jpg";
            setIsFirst(!isFirst);
        }
    }
  return (
    <div>
        <h1>Change Image Using Useref</h1>
        <img 
        ref={imageref}
         className=' w-[250px] h-[150px] ' src="https://cdn.pixabay.com/photo/2025/08/04/21/21/travel-9755525_1280.jpg" alt="" />
        <button onClick={handleImageChange} className=' p-2 bg-amber-400 cursor-pointer ' >Change image</button>
    </div>
  )
}

export default UseRef