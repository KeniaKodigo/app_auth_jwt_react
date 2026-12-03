import { useState, useEffect } from "react";
import { getPerfil } from "../api/auth";


export default function Perfil({ onLogout }) {
    const [usuario, setUsuario] = useState(null);

    useEffect(() => {
        const cargarPerfil = async () => {
            try {
                const data = await getPerfil();
                setUsuario(data);
            } catch (error) {
                console.log('No se pudo cargar el perfil');
            }
        };
        cargarPerfil();
    }, []);

    if (!usuario) return <p>Cargando...</p>;

    return (
        <div className="card">
            <img src={usuario.image} alt={usuario.firstName} />
            <h2>Hola, {usuario.firstName} {usuario.lastName}</h2>
            <p>{usuario.email}</p>
            <button onClick={onLogout}>Cerrar sesión</button>
        </div>
    );
}

