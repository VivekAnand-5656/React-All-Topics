import React, { useState, useEffect } from "react"; 

function Card({ search,count,setCount,cart,setCart }) {
    const [recipes, setRecipes] = useState([]);    
    const [loading,setLoading] = useState(true);
    const  increase = ()=>{
        setCount(count+1);
    }
    const handleCart = (recipe)=>{
        setCart([...cart,recipe])
    }

    // recipes fetch karna
    useEffect(() => {
        const fetchRecipes = async () => {
            setLoading(true);
            const res = await fetch("https://dummyjson.com/recipes");
            const data = await res.json();
            setRecipes(data.recipes);
            setLoading(false);
        };
        fetchRecipes();
    }, []);
 

    // search filter
    const filtered = recipes.filter((recipe) =>
        recipe.name.toLowerCase().includes(search.toLowerCase())
    );
     if (loading) {
    return (
      <div className="w-full h-[80vh] flex justify-center items-center flex-col ">
        
          <div className="w-[30px] h-[30px] border-t-5 border-dotted border-t-[#fff] border-5 border-[#6e6a6a] animate-spin flex justify-center items-center p-4 rounded-[50%]  ">⌛</div>
          <h2 className="text-white text-2xl font-bold animate-pulse" >Loading.....</h2>
      </div>
    );
  }

    return ( 
        <>  
            <div className="w-[100%] h-[100%] flex flex-wrap justify-center items-center mt-[60px] gap-4 p-4">
                {filtered.length > 0 ? (
                    filtered.map((recipe) => (
                        <div
                            key={recipe.id}
                            className="card bg-[#ffffff32] transition-all ease-in-out duration-500 w-[20%] h-[350px] justify-around rounded-lg shadow-md cursor-pointer p-3 flex flex-col "
                        >
                            <img
                                src={recipe.image}
                                alt={recipe.name}
                                className="w-full h-40 object-cover rounded-md mb-2"
                            />
                            <h2 className="text-[1rem] font-semibold">{recipe.name}</h2>
                            <p className="text-sm text-white">Cuisine: {recipe.cuisine}</p>
                            <p className="text-sm">Difficulty: {recipe.difficulty}</p>
                            <p className="text-sm">⭐ {recipe.rating}</p>
                            
                            {/* Button se count +1 */}
                            <button 
                                onClick={() =>{
                                    increase();
                                    handleCart(recipe);
                                }
                                } 
                                className="bg-[#fa8909] w-[60%] mx-auto rounded-[0.2rem] py-1 px-2 font-semibold text-white cursor-pointer "
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 text-lg">No recipes found 🔎</p>
                )} 
            </div>
        </>
    );
}

export default Card;
