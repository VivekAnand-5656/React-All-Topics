import './Nav.css';
function Navi(){
    return <div className="p-[0.5rem] w-full flex h-[10vh] bg-[#3e033e] text-white justify-between items-center">
        <h1 className="font-bold text-[1.5rem]">Logo</h1>
        <ul className="flex justify-center gap-3 items-center font-semibold">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
        <button>Login</button>
    </div>
}
export default Navi;