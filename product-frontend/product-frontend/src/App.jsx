import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap.bundle.js"
import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "../components/Navbar"
import Register from "../components/Register"
import Login from "../components/Login"
import Create from "../components/Create"
import View from "../components/View"
import Update from "../components/Update"

function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/create" element={<Create/>}/>
      <Route path="/view" element={<View/>}/>
      <Route path="/update/:_id" element={<Update/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
