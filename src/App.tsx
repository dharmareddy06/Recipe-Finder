import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom"
import Home from "./pages/Home"
import RouterLayout from "./layouts/RouterLayout"
import TopRecipes from "./pages/TopRecipes"
import FavoriteRecipes from "./pages/FavoriteRecipes"
import RecipeData from "./pages/RecipeData"
import Page404 from "./pages/Page404"
import Login from "./pages/Login"

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element = {<RouterLayout />}>
        <Route index element = {<Home />}/>
        <Route path="top" element = {<TopRecipes />}/>
        <Route path="favorite" element = {<FavoriteRecipes />} />
        <Route path="recipe" element = {<RecipeData />} />
        <Route path="login" element={<Login />}/>
        <Route path="*" element={<Page404 />}/>
      </Route>
    )
  )
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App