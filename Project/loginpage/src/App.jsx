import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Form from './components/form'
import Table from './components/Table'
 

function App() {
  return <>
  <h1 className='text-[3rem] font-bold uppercase text-center' >Login </h1>
  <div className='w-full flex flex-col gap-2  justify-center p-2 '>
    <Form />
    <Table />
  </div>
  </>
}

export default App
