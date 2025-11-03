
import { Link } from "react-router-dom"

function Navbar() {

  return (
    <>
      <nav className="bg-gray-800 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/home" className="text-white text-2xl font-bold">
            Farmacia 
          </Link>
          <div className=" flex space-x-4 ">
             <Link to="/home" className="text-white hover:text-gray-400">
            Home
          </Link>
            <Link to="/categorias" className="text-white hover:text-gray-400">
              Categorias
            </Link>
              <Link to='/cadastrarcategoria' className="text-white hover:text-gray-400">Cadastrar Categoria</Link> 
          </div>
        </div>
      </nav>
    </>
  );
  
}
export default Navbar