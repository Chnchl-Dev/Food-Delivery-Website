import React from "react";
import './SearchPopup.css'
import {useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";


const SearchPopup = ({setShowSearch}) => {
  const { food_list,url,setSelectedFood } = useContext(StoreContext);
  const [searchItem, setSearchItem] = useState("");
 
  const filteredFoods = food_list.filter((item) =>
    item.name.toLowerCase().includes(searchItem.toLowerCase())
  );

  const handleFoodClick = (item) =>{
    setShowSearch(false)
    navigate(`/food/${item._id}`)
  }
 
  return (
    <div className="search-popup">
      <div className={`search-popup-container ${searchItem ? "expanded":""}`}>
        <div className="search-title">
          <h3>Search Your favourite food here...</h3>
          <div className="search-box">
            <input type="text" placeholder="Search pizza,noodles,pasta..."  value={searchItem}  onChange={(e)=>setSearchItem(e.target.value)}/>
            <span className="search-icon"><img src={assets.search_icon} alt="" /></span>
            <span onClick={()=> setShowSearch(false)}className="cross"><img src={assets.cross_icon} alt="" /></span>
          </div>
        {searchItem && (
          <div className="search-result">
            {filteredFoods.length > 0 ?(
              filteredFoods.map((item)=>(
                <div className="search-result-item" key={item._id} onClick={()=> {setSelectedFood(item);
                  setShowSearch(false) 
                  setTimeout(()=>{
                    document.getElementById('food-display')?.scrollIntoView({
                      behavior:'smooth'
                    })
                  }, 100)
                }}>
                  <img src={`${url}/images/${item.image}`} alt="" />
                  <div>
                    <h3>{item.name}</h3>
                    <p>${item.price}</p>
                  </div>
                </div>
              ))
            ):(
              <p className="no-res">No Results Found</p>
  
            )}
          </div>
        )}
          
          
      </div>
    </div>
    </div>
  );
};

export default SearchPopup;
