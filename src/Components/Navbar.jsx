import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
        <div>
            <nav className="router-nav">
            <Link to="/" className="prim_btn">Home</Link> | {" "}
            <Link to="/projects" className="prim_btn">Projects</Link> | {" "}
            <Link to="/game" className="prim_btn">Game</Link>
            </nav>
        </div>
        <Outlet />
    </>
  )
}

export default Navbar
