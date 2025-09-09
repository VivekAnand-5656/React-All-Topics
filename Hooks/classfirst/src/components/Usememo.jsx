import React, { useState, useMemo } from 'react'

const Usememo = () => {
    const [cart, setCart] = useState([
        { id: 1, name: "Laptop", price: 55000 },
        { id: 2, name: "Mobile", price: 30000 },
        { id: 3, name: "Bag", price: 5000 },
    ]);
    const [discount, setDiscount] = useState(0);

    const totalPrice = useMemo(()=>{
                console.log("Calculating Total Price...");
        return cart.reduce((total, item) => total + item.price, 0)
    },[cart])
    return (
        <div>
            <h2>Shopping Cart</h2>
            {
                cart.map((item) => (
                    <p key={item.id}>{item.name}:{item.price}</p>
                ))
            }
            <h2>Total Price : {totalPrice} </h2>
            <button onClick={() => setDiscount(discount + 10)} className='bg-[#d92828]' >Increase Discount</button>
        </div>
    )
}

export default Usememo