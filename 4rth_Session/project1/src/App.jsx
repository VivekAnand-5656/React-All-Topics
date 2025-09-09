import { useState } from 'react'
import reactLogo from './assets/react.svg' 
import Home from './components/Home' 
import Button from './components/Button' 
import HOC from './components/HOC'
import Card from './components/Card'

const NewButton = HOC(Button);
const NewCard = HOC(Card);

function App() {
  const [count , setCount] = useState(0);
  function clickHandler(){
    setCount(count-1);
  }
  return  <>
    <Home>
        <h1 className='text-2xl font-bold'>Hello Welcome to My Website</h1>
        <p className=''>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis in vitae, fuga quibusdam dolorum deleniti aut nulla quidem, quam fugiat earum, incidunt saepe. Debitis consequuntur tempora tenetur deleniti dolorum placeat!</p>
       <div className='flex gap-2'>
         <h1 className='border-2 border-solid text-center border-[#000] py-1 px-3 rounded-[0.2rem] cursor-pointer font-semibold '>{count}</h1>
         <button onClick={()=>(setCount(count+1))} className='bg-[#064b02] py-2 px-4 rounded-[0.5rem] text-white font-semibold cursor-pointer ' > Count</button>
         <button onClick={clickHandler} className='bg-[#ff0000] py-2 px-4 rounded-[0.5rem] text-white font-semibold cursor-pointer ' > Decrease</button>
       </div>
    </Home>
    <Button text="Submit" />
    <NewButton text="Click Me"/>
    <div className='flex justify-center items-center gap-3'>
      <NewCard/>
      <NewCard/>
    </div>
  </>
  
}

export default App
