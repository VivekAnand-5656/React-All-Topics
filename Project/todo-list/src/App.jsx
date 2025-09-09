import { useState } from 'react'
import reactLogo from './assets/react.svg'

function App() {
  const [task,setTask] = useState("");
  const [tasks,setTasks] = useState([]);
  const [count,setCount] = useState(0);
  const [totalTask,setTotalTask] = useState(0);
  const addTask = ()=>{
    if(!task.trim()) return;
    const newTask  = {
      id : Date.now(),
      text : task,
      complete : false
    };
    setTotalTask(totalTask+1);
    setTasks([newTask,...tasks]);
    setTask("");
  }
  const toggleTask =(id)=>{
    setTasks(
      tasks.map((t)=>
        t.id === id ? {...t,complete:!t.complete} : t 
      )
      
    )
    setCount(count+1);
    
  }
   const deleteTask = (index) => {
    let currTask = [...tasks];
    currTask.splice(index,1);
    setTasks(currTask);
    setCount(count-1);
    setTotalTask(totalTask-1);
    // setTasks(tasks.filter((t) => t.id !== id));
  };
  return <>
    <div className='w-[50%] h-auto bg-[#fff]  rounded-[0.5rem] p-2 flex flex-col gap-3 justify-around '>
      <input type="text" value={task} onChange={(e)=>setTask(e.target.value)} name='text' placeholder='Create your task' className='border-1 w-full rounded-[0.2rem] p-2 '  />
      <button onClick={addTask} className='py-2 px-3 bg-[#fd0101] cursor-pointer text-white font-semibold rounded-[0.2rem]  ' >Add Task</button>
      <hr />
      <div className='w-full ' >
        <p className='font-semibold' >Total Task : <span className='text-[#0b8502]' >{totalTask} </span></p>
        <p className='font-semibold' >Completed Task : <span className='text-[#0b8502]' >{count} </span></p>
      </div>
    </div>
    <div className='w-[50%] h-auto mt-2 bg-[#fff] p-1 '>
        {
          tasks.map((t,index)=>(
            <div key={t.id} className='flex gap-2 items-center border-b-1 p-2 ' >
          <input type="checkbox" checked={t.complete}  onChange={()=>toggleTask(t.id)} />
          <p className={`font-semibold ${t.complete?"line-through text-gray-400" : ""} `}>{t.text}</p>
          <i onClick={()=>deleteTask(index)} className=" text-[#ff0202] text-[1.2rem] cursor-pointer fa-solid fa-xmark"></i>
        </div> 
          ))
        }
    </div>
  </>
}

export default App
