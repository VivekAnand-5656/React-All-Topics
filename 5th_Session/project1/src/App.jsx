import { useState } from 'react'
import reactLogo from './assets/react.svg' 
import Child from './components/Child';

function App() {
  const [name , setName] = useState("Rahul");
  function changeName(newName){
    setName(newName);
  }
  const [count,setCount] = useState(0);
  function ct(){
    setCount(count+1);
  }
  return <div className='bg-white '>
     <h1 className='font-bold text-center' >React 5th Session</h1>
     <h1 className='bg-amber-500 text-center font-semibold mx-auto rounded-[0.2rem] cursor-pointer  '>Parent : Hello, {name}</h1>
      
     <Child text={name} changeName={changeName} />
     <h1 className='bg-amber-500 text-center font-semibold mx-auto rounded-[0.2rem] cursor-pointer  '>Parent : Count, {count}</h1>
     <Child num={count} ctn={ct} />
  </div>
}

export default App

