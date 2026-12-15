import React from 'react'
import Home from '../pages/Home'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Projects from '../pages/Projects'
import ResumeGame from '../pages/ResumeGame'
import Navbar from './Components/Navbar'

function HomePage() {
  return (
    <Home/> 
  )
}
function ProjectPage() {
  return (
    <Projects />
  )
}
function GamePage() {
  return (
    <ResumeGame />
  )
}

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={ <Navbar /> }>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectPage />} />
            <Route path="/game" element={<GamePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
