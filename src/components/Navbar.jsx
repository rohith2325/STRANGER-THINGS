import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">STRANGER THINGS</a>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#characters">Characters</a></li>
        <li><a href="#episodes">Episodes</a></li>
        <li><a href="#upside-down">Upside Down</a></li>
        <li><a href="#season">Season 5</a></li>
        <li><a href="#about">About</a></li>
      </ul>
    </nav>
  )
}

export default Navbar