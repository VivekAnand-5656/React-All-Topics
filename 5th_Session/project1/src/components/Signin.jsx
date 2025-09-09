
import { useState } from 'react' 

function Signin() {
const [userName, setUserName] = useState("");
const [password, setPassword] = useState("");
const [islog, setislog] = useState(false);  
const [userData, setUserdata] = useState(null);
function login(event){
    event.preventDefault(); 
    const userInfo = {
        userName:userName,
        password:password
    };
    setUserdata(userInfo); 
    setUserName=("");
    setPassword=("");
    
}
  return (
    <div className='bg-[#757070] w-[40vw] h-[60vh] rounded-[1rem] p-4 mx-auto flex flex-col justify-center items-center gap-3 '>
        <form action="submit" onSubmit={login} className='flex justify-center items-center flex-col '>
            <h1 className='text-center font-black text-3xl'>Sign in</h1>
        <input onChange={(event)=>(setUserName(event.target.value))} required type="text" id='name' name='Name' placeholder='Enter name' className='text-white border-b-2 border-solid border-[#fff] outline-none '   />
        <input onChange={(event)=>(setPassword(event.target.value))} required type="password" id='password' name='password' placeholder='Enter password' className='text-white border-b-2 border-solid border-[#fff] outline-none' />
        <button type='submit' className=' cursor-pointer py-3 px-8 rounded-2xl bg-[#050b72] text-white font-semibold mt-2 ' >Submit</button>

        </form>
        <div className='bg-[#fff] p-3 rounded-xl transition-all ease-in-out duration-500 '>
             {userData && (
                <>
                <p>UserName : {userData.userName}</p>
                <p>UserName : {userData.password}</p>
                </>
             )}
        </div>

        
    </div>
  )
}

export default Signin