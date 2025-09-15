import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Catalogue from '../components/Catalogue'

export default function Home() {
  return (
    <div>
        <Navbar />
        <Hero />
        <About />
        <Catalogue/>
    </div>
  )
}
