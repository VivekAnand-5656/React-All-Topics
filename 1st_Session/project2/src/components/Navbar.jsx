import { useState } from 'react'
import './Navbar.css';
function Nav(){
    return <div className="navlists">
        <h1 className="text">Vivek.dev</h1>
        <ul className='links'>
            <li><a href="">Home</a></li>
            <li><a href="">About</a></li>
            <li><a href="">Contact</a></li>
        </ul>
        <div className='btns'>
            <button>Login</button>
            <button>Sign up</button>
        </div>
    </div>
}
export default Nav;