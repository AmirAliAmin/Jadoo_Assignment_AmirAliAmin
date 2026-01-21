import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Category from './components/Category'
import Desitnations from './components/Desitnations'
import Trip from './components/Trip'
import Slide from './components/Slide'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className='px-10 lg:px-20 xl:px-35 py-12 bg-[#FFFFFF]'>
      <Header/>
      <Hero/>
      <Category/>
      <Desitnations/>
      <Trip/>
      <Slide/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App