import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Home from './components/Home';
import Login from './components/Login';

function App() {
   let isLogin = true;
   return <h1 className='text-2xl font-bold text-red-600 text-center '>React 3rd Session
    {check(isLogin)}
   </h1> 
}

export default App

function check(isLogin){
   if(isLogin){
      return <Home/> 
   } else{
      return <Login/>
   }
}