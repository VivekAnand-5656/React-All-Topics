import React, { useState } from "react";

function Form() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [users,setUsers] = useState([]);
  const handleSubmit = (e)=>{
    e.preventDefault();
    const user ={
      name : name,
      mail : email,
      psw : password
    };
    if(user.psw.length != 6){
      alert("Password is short !");
      return;
    }
    setUsers([...users,user]);
    alert("Login Successfully");
    setName("");
    setEmail("");
    setPassword("");

  }
  
  // let [status, setStatus] = useState(false);
  let [pstatus, setPstatus] = useState(false);
  return (
    <form
      className="form w-[30%] min-w-[280px] h-[50vh] p-4 flex flex-col justify-around gap-3 rounded-[0.5rem] mx-auto border-2 border-solid border-[#000] shadow-md"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        className="p-2 border rounded"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        className="p-2 border rounded"
        required
      />
      <div className="border rounded-[0.2rem] flex ">
        <input
          type={pstatus ? 'text' : 'password'}
          name="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="p-2 border-none rounded w-[90%]"
          required
        />
        <p onClick={() => setPstatus(!pstatus)} className='p-2 text-[1.2rem] cursor-pointer w-[10%] '>{pstatus ? '🔒' : '👁️'}</p>
      </div>
      <button
        type="submit"
        className="bg-[#020750] font-bold text-white p-2 rounded-[0.5rem] cursor-pointer hover:bg-[#010440] transition"
      >
        Login
      </button>
    </form>
  );
}

export default Form;
