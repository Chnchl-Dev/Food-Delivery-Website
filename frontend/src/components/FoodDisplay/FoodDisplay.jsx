import React, { useContext} from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({category}) => {

    const {food_list,selectedFood,setSelectedFood} = useContext(StoreContext)
    const foodsToDisplay = selectedFood ? [selectedFood]: food_list.filter((item)=>
    category === 'All' || category === item.category
   )
  return (
    <div className='food-display' id='food-display'>
      <div className="food-dis-header">
        <h2>Most Loved Dishes</h2>
        {selectedFood && (
          <button onClick={()=>setSelectedFood(null)}>Show All Foods</button>
        )}
        </div>
        <div className="food-display-list">
          {foodsToDisplay.map((item,index)=>(
            <FoodItem key={item._id} id={item._id} name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}/>
          ))}
        </div>
      
    </div>
  )
}

export default FoodDisplay;
