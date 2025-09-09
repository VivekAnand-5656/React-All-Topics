import { useState } from 'react'
import reactLogo from './assets/react.svg'
import img from  './images/pizza.png';
import Card from './components/Card';
import Navbar from './components/Navbar';

function App() {
   const [search, setSearch] = useState("")
   const [count, setCount] = useState(0);
   const [cart,setCart] = useState([]);
   return <> 
   <Navbar search={search} setSearch={setSearch} count={count} setCount={setCount} cart={cart} setCart={setCart} />
   <div className='hero  w-full h-[90vh] mt-[15vh] p-3 flex justify-center items-center flex-wrap '>
      <div className='w-[50%] h-[100%]  bg-[#dad8d898] flex flex-col justify-center  '>
         <h1 className=' text-[3rem] font-serif font-bold ' >Healthy Eating is an Important Part of Lifestyle</h1>
         <p>We prepare delicious food for you we are always.</p>
         <button className='bg-[#fa8909] w-[20%] rounded-[0.2rem] font-semibold py-1 px-2 ' >Explore Now</button>
      </div>
      <div className='w-[50%] h-[100%] bg-[#dad8d898] flex justify-center  relative ' >
         <img src={img} className='  w-[60%] h-[70%] mt-20 ' alt="" />
         <div className='offer w-[150px] h-[150px] bg-[#fa8909] rounded-[50%] py-2 px-4 flex justify-center items-center text-[2rem] text-center  font-bold top-0  '>20% Off</div>
      </div>
      <div className=' circ bg-[#DEDDDF] w-[15%] h-[40%] translate-y-[-100px] rounded-[50%] '></div>
   </div>
   {/* ----- */}
   <Card search={search} count={count} setCount={setCount} cart={cart} setCart={setCart} />
   </>
}

export default App
