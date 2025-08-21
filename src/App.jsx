import Home from "./Components/Home"
import Navbar from "./Components/Navbar"
import {Routes,Route} from 'react-router-dom'
import Product from "./Components/Product"
import Movies from "./Components/Movies"
import Footer from "./Components/Footer"

function App() {

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/product" element={<Product/>}/>
        <Route path="/movies" element={<Movies/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
