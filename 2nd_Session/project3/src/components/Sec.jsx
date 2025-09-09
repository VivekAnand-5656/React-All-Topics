import pizza1 from "../Images/pizza2.png";
import pizza2 from "../Images/pizza3.png";
import pizza3 from "../Images/marg.png";
import pizza4 from "../Images/paper.png";
import pizza5 from "../Images/garden.png";
function Sec(){
    return <div className="w-[100%] h-[100%] flex justify-center items-center p-2 ">
        <div className=" w-[40%] h-[100%] flex justify-center items-center relative ">
            <img src={pizza1} className="w-[60%] h-[70%] left-0 absolute mt-20 ml-10 rounded-[50%] " alt="" />
            <img src={pizza2} className="w-[40%] h-[50%] ml-15 mb-30 z-10 rounded-[50%] border-[5px] border-solid border-[#fff]" alt="" />
        </div>
        <div className="w-[60%] h-[100%] flex flex-col justify-center items-center p-2 gap-2 ">
            <div className="w-[50%]">
                <h1 className="text-[1.5rem] font-bold ">About Us</h1>
            <p className="font-semibold">At CheezyCrust, we don’t just serve pizzas, we serve happiness. Every slice is crafted with fresh dough, rich sauces, and the finest toppings to give you the perfect cheesy experience.</p>
            </div>
            <div className=" w-[100%] h-[50%] flex justify-center items-center gap-[1rem] ">
                <img src={pizza3} className=" w-[25%] h-[80%] rounded-[50%] " alt="" />
                <img src={pizza4} className=" w-[25%] h-[80%] rounded-[50%] " alt="" />
                <img src={pizza5} className=" w-[25%] h-[80%] rounded-[50%] " alt="" />
            </div>
        </div>
    </div>
}
export default Sec;