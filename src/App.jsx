import { useState } from "react";
import Login from "./components/Login"
import Perfil from "./components/Perfil"

function App() {
  // Si hay token guardado, el usuario ya está logueado
  const [logueado, setLogueado] = useState(!!sessionStorage.getItem('token'));

  const cerrarSesion = () => {
    sessionStorage.removeItem('token');
    setLogueado(false);
  };

  return (
    <>
      <div>
        {
          logueado ? (
            <Perfil onLogout={cerrarSesion} />
          ) : (
            <Login onLogin={() => setLogueado(true)} />
          )
        }

      </div>
    </>
  )
}

export default App
