import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './components/Home'
import SignIn from './components/SignIn'
import SignUp from './components/SignUp'
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect } from 'react'
import { getPosts } from './redux/Action'
import { useDispatch } from 'react-redux'

function App() {
  const dispatch=useDispatch()
  useEffect(()=>{
    dispatch(getPosts())
  },[])
  return (
    <>
     <Header/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/signin' element={<SignIn/>}/>
      <Route path='/signup' element={<SignUp/>}/>
     </Routes>
     <Footer/>
    </>
  )
}

export default App
