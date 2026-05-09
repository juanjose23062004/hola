import { Link } from "react-router-dom"
import { Outlet } from "react-router-dom"
import '../Pages/Product.css'
const Product = () => {
  return (
    <div>
        <div className='anidada_rutas'>
            <Outlet/>
            <Link to = '/product/men'>Hombre</Link>
            <Link to = '/product/woman'>Mujer</Link>
        </div>
      <h2>Productos</h2>
      <div className='container'>
        <div className='card_produtc'>
            <img src="../../assets/hero.png" alt="Fota" />
            <h5>Pantalon</h5>
        </div>
      </div>
    </div>
  )
}

export default Product
