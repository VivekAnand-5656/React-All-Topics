
function Button(props){
    return <button 
     className={`bg-[#fd8e06] cursor-pointer text-black font-semibold p-1.5 rounded-[0.2rem] w-[${props.wid}]`}>{props.btn}</button>
}
export default Button;