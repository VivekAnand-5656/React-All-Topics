import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Card from './components/Card'
import pic1 from './assets/pics.jpeg'
import pic2 from './assets/download.jpeg'
import Navbar from './components/Navbar'

function App() {
   const [count, setCount] = useState(0);
   const [isTrue, setIsTrue] = useState(false);
    function handleCart(){
        setCount(count+1);
    }
  return <>
    <Navbar cartCount={count} />
    <div className='w-full h-full flex gap-2 '>
      <Card img={pic1} onAddoCart={handleCart} />
      <Card img={pic2} onAddoCart={handleCart} />
    </div> 
  </>
}

export default App
