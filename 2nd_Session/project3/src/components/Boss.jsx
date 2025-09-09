import food1 from "../Images/pizza.jpg";
import Button from "./Button";
function Boss(){
    return <div className="w-[100vw] h-[90vh] flex justify-center items-center ">
        <div className="w-[40%] h-[100%] flex flex-col justify-center p-4 ">
            <h1 className=" text-[3rem] font-bold ">True Devotion Lies in Every Bite.</h1> 
            <p>Welcome to TastyBites – your one-stop destination for fresh, delicious, and mouth-watering food delivered straight to your doorstep. From sizzling starters to heavenly desserts, we serve happiness in every bite. Order now and experience the perfect blend of taste, quality, and speed</p>
            <Button wid="30%" btn="Order Now"/>
        </div>
        <div className="w-[60%] h-[100%] flex flex-col justify-center items-center ">
            <img src={food1} alt="food1" className="w-[80%] h-[100%] object-fill " />
        </div>
    </div>
}
export default Boss;