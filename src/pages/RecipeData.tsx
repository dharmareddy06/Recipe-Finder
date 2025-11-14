
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

function RecipeData() {
  const [searchParams] = useSearchParams();
  const [recipeData, setRecipeData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const query = searchParams.get('title');
    if (query) {
      fetchRecipeData(query);
    }
  }, [searchParams]);

  const fetchRecipeData = async (recipeName: string) => {
    setLoading(true);
    setError(null);
    const api_key = 'YOUR_API_KEY_HERE';
    const api_url = `https://api.api-ninjas.com/v2/recipe?title=${encodeURIComponent(recipeName)}`;
    try {
      const response = await fetch(api_url, {
        method: 'GET',
        headers: {
          'X-Api-Key': api_key,
          'Content-Type': 'application/json'
        }
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setRecipeData(data);
    } catch (error) {
      console.error("Error fetching recipe data:", error);
      setError(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='recipe-container'>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {recipeData.length > 0 ? (
        recipeData.map((recipe, index) => (
          <div key={index} className='data-container'>
            <h2>{recipe.title}</h2>
            <p><strong>Servings:</strong> {recipe.servings}</p>
            <p><strong>Ingredients:</strong></p>
            <ul>
              {recipe.ingredients?.map((ingredient: string, i: number) => (
                <li key={i}>{ingredient}</li>
              ))}
            </ul>
            <p><strong>Instructions:</strong></p>
            <p className='inst-container'>{recipe.instructions}</p>
          </div>
        ))
      ) : (
        !loading && !error && <p>No recipes found.</p>
      )}
    </div>
  );
}

export default RecipeData;
