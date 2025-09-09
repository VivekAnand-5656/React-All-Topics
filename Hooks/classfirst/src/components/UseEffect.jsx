import React, { useEffect } from 'react'

const UseEffect = () => {
    useEffect(() => {
        const fetchDataApi = async ()=>{
            const api = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await api.json();
            console.log("Fetching data ",data);
            
        }
        fetchDataApi();
    },[])

    
  return (
    <div>
        
    </div>
  )
}

export default UseEffect