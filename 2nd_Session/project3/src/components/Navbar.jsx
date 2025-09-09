// import './Logo.png';
function Navbar(){
    return <div className=" flex justify-between  items-center p-[0.5rem] border-b-1 border-solid border-[#7c7a7a] ">
        {/* <img src="{Logo}" alt="" /> */}
         <h1 className="text-[#fff] font-bold text-[1.5rem] ">PizzaHub</h1>
        <ul className="links text-[#fff] font-semibold flex justify-center items-center gap-3 ">
            <li><a href="" >Home</a></li>
            <li><a href="" >About Us</a></li>
            <li><a href="" >Our Store</a></li>
            <li><a href="" >Menu</a></li>
        </ul>
        <input type="search" name="search" id="searc" placeholder="Search" className="w-[25%] text-white border-2 border-solid border-[#fff] rounded-[0.2rem] p-[0.2rem] outline-0 " />
    </div>
}
export default Navbar;