import { useEffect, useState } from 'react'
import { authContextProvider } from './Context/AuthContext'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { Outlet } from 'react-router-dom'
import Home from './Components/Home'
import Cart from './Components/Cart'
import { useNavigate } from 'react-router-dom'
function App() {
  const navigate = useNavigate()
  const [users, setUsers] = useState(() => {
    const savedUser = localStorage.getItem('users');

    if (!savedUser) return [];
    try {
      const prsedUser = JSON.parse(savedUser)
      return Array.isArray(prsedUser) ? prsedUser : []
    } catch (error) {
      console.log(error);

    }
  })
  const [error, setError] = useState(false)
  const [currentuser, setCurrentuser] = useState(() => {
    const savedLoggedInUser = localStorage.getItem('currentuser');
    try {
      return savedLoggedInUser ? JSON.parse(savedLoggedInUser) : null;
    } catch (error) {
      console.error("Error parsing logged-in user:", error);
      return null;
    }
  })

  const [cart, setCart] = useState(() => {
    const saveItem = localStorage.getItem('cart')
    try {
      return saveItem ? JSON.parse(saveItem) : []
    } catch (error) {
      return null
    }
  })
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [cartArray, setCartArray] = useState([])
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (item) => {
    setCart(prev => {
      const existingProduct = prev.find(
        product => product.id === item.id)
      if (existingProduct) {
        return prev.map(product =>
          product.id === item.id? {...product, quantity: product.quantity + 1}: product)}
      return [...prev,{...item,quantity: 1}]
    })
    setIsCartOpen(true)
  }

  const ondeleteCart=(id)=>{
    setCart(prev=>prev.filter(d=>d.id!==id))
    console.log(cart);
  }

  const handleSignUp = (userData) => {
    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      password: userData.password
    };
    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)
    localStorage.setItem('users', JSON.stringify(updatedUsers))
    navigate('/')
  }

  const total=cart.reduce((val, current)=>{
    val.quantity*val.price_pkr+ current.quantity*current.price_pkr},0)

  
  
  // useEffect(() => {
  //   if (currentuser) {
  //     navigate('/home');
  //   }
  // }, [currentuser, navigate])

  const hanldeLogin = (credentials) => {
    const user = users.find((element) => element.email.toLowerCase() === credentials.email.toLowerCase() && element.password.toLowerCase() === credentials.password.toLowerCase())
    if (!user) {
      setError(true)
      return;
    }

    const loginedUser = {
      id: user.id,
      name: user.name,
      email: user.email,
    }

    setCurrentuser(loginedUser)
    localStorage.setItem('currentuser', JSON.stringify(loginedUser))
    setError(false)
    navigate('/home')

  }

  const handleLogout = () => {
    setCurrentuser(null)
    localStorage.removeItem('currentuser');
    navigate('/login');

  }

  const updateQuantity=(id, delta)=>{
   setCart(prev=> prev.map((item)=>item.id==id ? {...item,quantity: Math.max(1,item.quantity+delta)}:item))    
  }
  

  return (
    <>
      <div className='w-full h-screen  '>

        <Header user={currentuser} onlogout={handleLogout} />
        <Outlet context={{ isCartOpen, cart, setIsCartOpen, addToCart, currentuser, users, handleSignUp, hanldeLogin, error, handleLogout, error }} />

        <Footer />
        <Cart
          isCartOpen={isCartOpen}
          setIsCartOpen={setIsCartOpen}
          cart={cart}
          ondeleteCart={ondeleteCart}
          total={total}
          onupdateQuantity={updateQuantity}
        />


      </div>
    </>
  )
}

export default App
