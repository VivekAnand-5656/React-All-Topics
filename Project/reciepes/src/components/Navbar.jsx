import React, { useState } from 'react'

function Navbar({ search, setSearch, count,setCount, cart, setCart }) {
    const [show, setShow] = useState(false);

    // delete item function
    const removeItem = (index) => {
        const updatedCart = cart.filter((_, i) => i !== index);
        setCart(updatedCart);
        setCount(count-1);
    };

    return (
        <>
            <div className='w-full h-[15vh] bg-[#044900] p-2 flex justify-between items-center text-white fixed top-0 z-50'>
                <h1 className='font-bold text-[2rem]'>Logo</h1>
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className='border py-1 px-2 rounded-[0.2rem] transition-all ease-in-out duration-500 w-[15%] hover:w-[30%] outline-none'
                    placeholder='Search Reciepes'
                />
                <ul className='links'>
                    <li><a href="">Home</a></li>
                    <li><a href="">About</a></li>
                    <li><a href="">Contact</a></li>
                    <li><a href="">Service</a></li>
                </ul>
                <p
                    onClick={() => setShow(!show)}
                    className='text-[1.2rem] cursor-pointer hover:bg-[#fa8909] rounded-[50%] py-1 px-2 transition-all duration-500 ease-in-out'
                >
                    🛒<sup>{count}</sup>
                </p>
                <button className='py-1 px-2 bg-[#fa8909] rounded-[0.2rem] font-bold cursor-pointer'>
                    Login
                </button>
            </div>

            {show && (
                <div className='cart-details transition-all ease-in-out duration-500 w-[30vw] h-[80vh] flex flex-col gap-3 bg-[#044900] mt-[15vh] rounded-[0.5rem] overflow-scroll p-2 fixed z-55 ml-[60%]'>
                    <button onClick={() => setShow(false)} className='fixed ml-[27%] cursor-pointer'>❌</button>

                    {cart.length > 0 ? (
                        cart.map((item, index) => (
                            <div key={index} className='mt-[10%] w-full h-[15%] rounded-[0.2rem] flex justify-between items-center p-2 bg-[#fff]'>
                                <img src={item.image} className='w-[20%] h-full rounded-[0.2rem]' alt="images" />
                                <h1 className='text-[1rem] font-semibold'>{item.name}</h1>
                                <button
                                    onClick={() => removeItem(index)}
                                    className='cursor-pointer text-[1rem] text-[#f90808]'
                                >
                                    <i className="fa-solid fa-trash"></i>
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className='text-gray-500 text-center'>Your cart is empty 😔</p>
                    )}
                </div>
            )}
        </>
    );
}

export default Navbar;
