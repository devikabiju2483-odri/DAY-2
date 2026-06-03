import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import StateBasics from './components/StateBasics'
import Name from './components/name'
import Counter from './components/counter'
import Api from './components/Api'
import Produts from './components/Produts'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/login' element={ <Login/>}/>
        <Route path='/'element={ <Signup/>}/>
        <Route path='/State' element={ <StateBasics/>}/>
        <Route path='/count' element={ <Counter/>}></Route>
        <Route path='/Name' element={ <Name/>}></Route>
        <Route path='/Api' element={ <Api/>}></Route>
        <Route path='/Product' element={ <Produts/>}></Route>
        
        
      </Routes>
    </>
  )
}

export default App
