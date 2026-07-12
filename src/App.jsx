import React from 'react'
import Navbar from './Components/Navbar'
import About from './Components/About'
import Experience from './Components/Experience'
import Home from './Components/Home'
import Projects from './Components/Projects'

const App = () => {
  return (
    <div className='overflow-hidden w-full'>
      <Navbar/>
      <Home/>
      <About/>
      <Experience/>
      <Projects/>
    </div>
  )
}

export default App
