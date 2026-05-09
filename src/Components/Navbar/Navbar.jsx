import { Link } from 'react-router-dom'
import './Navbar.css'
const Navbar = () => {
  return (
    <nav className='navbar'>
      {/* Rutas Padres */}
        <Link to ="/">Home</Link>
        <Link to ="/about">Abaut</Link>
        <Link to ="/product">Product</Link>
        <Link to ="/contact">Contact</Link> 
    </nav>
  )
}

export default Navbar
