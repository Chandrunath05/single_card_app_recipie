import axios from 'axios';
import { useEffect, useState } from 'react'
import Card from "./ReusableComponent/Card.jsx";
export const App = () => {
  const [recipes, setRecipes]=useState([]);

  useEffect(()=>{
    const fetchData = async () =>{
    const res = await axios.get("https://dummyjson.com/recipes");
    console.log(res.data);
    setRecipes(res.data.recipes);
    }
    fetchData();
  },[])

  return (
    <div>
      <h1 className='p-4 text-center font-bold'>Recipe Result</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 p-4'>
          {recipes?.map((recipe)=>(
        <Card
          key = {recipe.id}
          img ={recipe.image}
          name = {recipe.name}
          cuisine ={recipe.cuisine}
          rating ={recipe.rating}
          difficult={recipe.difficulty}
        />
      ))}
      </div>
      
    </div>
  )
}
export default App;

