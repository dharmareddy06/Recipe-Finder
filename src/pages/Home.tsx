import { useNavigate } from 'react-router-dom';
import backgroundImage from '../img/foodimage.jpg'
import { useState } from 'react';
function Home() {
  const [inputValue, setInputValue] = useState('');

  const handleChanges = (e:any) =>{
    setInputValue(e.target.value);
  }

  const handleSubmit = (e:any) =>{
    e.preventDefault();
    navigate(`/recipe?title=${encodeURIComponent(inputValue)}`);
    setInputValue('');
  }

  const navigate = useNavigate();
  const style:any = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundImage: `url(${backgroundImage})`, // Use template literals for imported images
    backgroundSize: 'cover', // Adjust as needed
    backgroundRepeat: 'no-repeat', // Adjust as needed
    backgroundPosition: 'center', // Adjust as needed
    zIndex: -1
  };
  return (
    <div style={style} className='food-search'>
      <form className='search-form'>
        <label>Enter the Food Recipe to be Made</label>
        <input type="text" placeholder="Search Recipe" value={inputValue} onChange={handleChanges}/>
        <button type="submit" onClick={handleSubmit}>Search</button>
      </form>
    </div>
  )
}

export default Home