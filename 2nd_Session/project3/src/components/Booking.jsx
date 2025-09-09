import Button from "./Button";

function Booking(){
    return <div className="w-[100%] h-[100%] flex flex-col justify-center items-center ">
        <h1 className="text-[2rem] font-bold">Reserve</h1>
        <form action="" className="form w-[40%] h-[80%] flex flex-col gap-3 p-3 rounded-[1rem] justify-center border-2 border-solid border-[#fff]  ">
            <label htmlFor="Date">Date</label>
            <input type="date" name="Date" id="date" />
            <label htmlFor="time">Time</label>
            <input type="time" name="time" id="time" />
            <label htmlFor="Guests">Guests</label>
            <input type="number" name="Guests" id="guests" placeholder="Select Number of Guests" />
            <Button wid="30%" btn="Find a table"/>
        </form>
    </div>
}
export default Booking;