import { useState } from 'react'
import './Card.css';
import Button from './Button.jsx';
function Cards(props){
    return <div className='card'>
        <img src={props.pics} alt="images"/>
        <h3>Raymond</h3>
        <p>Shirt</p> 
        <p>₹ 499/-</p>
        <Button className="bts" text="Add to Cart"/>
    </div>
}
export default Cards;