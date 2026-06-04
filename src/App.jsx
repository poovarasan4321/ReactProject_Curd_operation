import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import NavBar from './Components/NavBar'
import AllUsers from './Pages/AllUsers'
import AddNewUser from './Pages/AddNewUser'
import Home from './Pages/Home'

let myrouter = createBrowserRouter([
  {
    path: "/",
    element: <NavBar />,
    children: [
      {
        path: "/allusers",
        element: <AllUsers />
      },
      {
        path: "/allnewuser",
        element: <AddNewUser />
      }, {
        index: true,
        element: <Home />
      }
    ]
  }
])
const App = () => {
  return (
    <RouterProvider router={myrouter}>

    </RouterProvider>
  )
}

export default App
