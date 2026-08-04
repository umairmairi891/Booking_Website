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
import Blog from './Components/Blog.jsx'
import Team from './Components/Team.jsx'
import Passion from './Components/Passion.jsx'
import Destinations from './Components/Destinations.jsx'
import Contact from './Components/Contact.jsx'
import Lists from './Components/Lists.jsx'
import Rating from './Components/Rating.jsx'


const router=createBrowserRouter([
  {
    path:'/',
    element:<App/>,
    children:[
      {
        path:'/home',
        element:<Home/>
      },
      {
        path:'/',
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
        path:'/blog',
        element:<Blog/>
      },
      {
        path:'/team',
        element:<Team/>
      },
      {
        path:'/passion',
        element:<Passion/>
      },
      {
        path:'/destination',
        element:<Destinations/>
      },
      {
        path:'/contact',
        element:<Contact/>
      },
      {
        path:'/list',
        element:<Lists/>
      },
      {
        path:'/rating',
        element:<Rating/>
      },
      
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
