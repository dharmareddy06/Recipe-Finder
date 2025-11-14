import { Outlet } from "react-router-dom"
import NavBar from "../components/NavBar"

function RouterLayout() {
  return (
    <>
        <NavBar />
        <Outlet />
    </>
  )
}

export default RouterLayout