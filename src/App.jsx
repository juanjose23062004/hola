import Header from "./Components/Header/Header"
import Navbar from "./Components/Navbar/Navbar"
import Footer from "./Components/Footer/Footer"
import { Route, Routes } from "react-router-dom"
import Home from "./Pages/Home"
import Product from "./Pages/Product"
import Contact from "./Pages/Contact"
import About from "./Pages/About"
import Men from "./Pages/Men"
import Woman from "./Pages/Woman"


const App = () => {
  return (
    <>
      <Header/>
      <Navbar/>

      <Routes>
        {/* RUTA QUE LLEVA AL COMPONETE HOME */}
        <Route path="/" element = {<Home/>}/>
        {/* RUTA QUE LLEVA AL COMPONETE ABOUT (ACERCA DE) */}
        <Route path="/about" element = {<About/>}/>
        {/* RUTA QUE LLEVA AL COMPONETE PRODUCT */}
        <Route path="/product" element = {<Product/>}>
          {/* RUTAS HIJAS DE PRODUCTOS */}
          <Route path="men" element = {<Men/>}/>
          <Route path="woman" element = {<Woman/>}/>
        
        </Route>


        {/* RUTA QUE LLEVA AL COMPONETE CONTACTO */}
        <Route path="/contact" element = {<Contact/>}/>

      </Routes>

      <Footer/>
    </>
  )
}

export default App
