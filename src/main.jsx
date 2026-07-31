import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import Home from './Components/Home.jsx'
import Login from './Components/Auth/Login.jsx'
import Register from './Components/Auth/Register.jsx'
import About from './Components/About.jsx'
import Packages from './Components/Packages.jsx'
import Flights from './Components/Flights.jsx'
import Profile from './Components/Profile.jsx'
import Cart from './Components/Cart.jsx'


const router=createBrowserRouter([
  {
    path:'/',
    element:<App/>,
    children:[
      {
        path:'/',
        element:<Home/>
      },
      {
        path:'/login',
        element:<Login />
      },
      {
        path:'/register',
        element:<Register/>
      },
      {
        path:'/profile',
        element:<Profile/>
      },
      {
        path:'/about',
        element:<About/>
      },
      {
        path:'/packages',
        element:<Packages/>
      },
      {
        path:'/flights',
        element:<Flights/>
      },
      {
        path:'/cart',
        element:<Cart/>
      },
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
