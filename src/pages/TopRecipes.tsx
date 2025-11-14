import { NavLink } from "react-router-dom";

function TopRecipes() {
  return (
    <>
      <div className="top-recipes">
        <h1>Top Recipes</h1>
        <NavLink to='/recipe?title=biryani'>Biryani Badshahi</NavLink>
        <NavLink to='/recipe?title=pizza'>Emeril's Pizza</NavLink>
        <NavLink to='/recipe?title=sushi'>Salmon Sushi</NavLink>
        <NavLink to='/recipe?title=tacos'>Hot 'n Spicy Chicken Soft Tacos</NavLink>
        <NavLink to='/recipe?title=hamburgers'>Jenny's Creole Hamburgers</NavLink>
        <NavLink to='/recipe?title=ramen'>Paul's Sacramento Black Bean Soup</NavLink>
        <NavLink to='/recipe?title=butter chicken'>Butter Chicken (Chicken Makhani)</NavLink>
        <NavLink to='/recipe?title=masala dosa'>Masala Dosai</NavLink>
        <NavLink to='/recipe?title=vegetable samosa'>Vegetable Samosas</NavLink>
        <NavLink to='/recipe?title=dal makhani'>Dal Makhani</NavLink>
      </div>
    </>
  );
}

export default TopRecipes