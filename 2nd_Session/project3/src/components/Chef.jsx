import chef from '../Images/chefcart.jpg';
import Button from './Button';
function Chef() {
    return <div className="w-[100%]  h-[100%] flex justify-center items-center ">
        <div className=' p-2 w-[40%] h-[100%] flex flex-col justify-center  '>
            <h1 className='text-[2rem] font-bold '>Nourishing And Flavorful Meals</h1>
            <p className="text-gray-600 text-lg leading-relaxed">
                Indulge in meals that are crafted with care, combining the richness of flavors
                with the goodness of fresh and wholesome ingredients. Every dish is designed
                to not just satisfy your hunger, but to give you a fulfilling and delightful
                dining experience that brings people together.
            </p>
            <Button wid="30%" btn="Order Now"/>

        </div>
        <div className=' w-[40%] h-[100%] flex justify-center items-center p-3 rounded-[1rem] border-[5px] border-solid border-[#fff] '>
            <img src={chef} className=' h-[100%] w-[100%] rounded-[0.5rem] ' alt="" />
        </div>
    </div>
}
export default Chef;