import { Link } from "react-router-dom";
import "./perfil.css"
import { useEffect, useState } from "react";

const Perfil = () => {

    const [usuario, setUsuario] = useState(null);
    const [error, setError] = useState("");

    //sirve para ejecutar una acción cuando el componente aparece en pantalla
    //lo usamos para pedir los datos al backend al abrir la pagina
    useEffect(() => {

        const cargarPerfil = async () => {
            const token = localStorage.getItem("token");

            try {
                    const res = await fetch("http://localhost:5000/api/perfil", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`, //manda el token de inicio de sesion y bearer indica que se esta enviando un token de acceso
                    },

                
                });

                const data = await res.json(); 

                if(!res.ok)
                {
                    setError("No se pudo cargar el perfil");
                    return;
                }

                setUsuario(data.user);

            }catch(err){
                setError(err.message || "Error al conectar con el servidor.");
            }
        };

        cargarPerfil();

    }, []);

    if (error) {
        return <p className="error">{error}</p>;
    }

    if (!usuario) {
        return <p>Cargando perfil...</p>;
    }

    return (
        <div className="perfil">
            <h1> Mi perfil </h1>
            <p> Nombre: {usuario.nombre}</p>
            <p> Apellidos: {usuario.apellidos}</p>
            <p> Email: {usuario.email}</p>

            <div className="perfil-buttons">
                <Link to="btn btn-editPerfil"> Editar perfil </Link>
                <Link to="btn btn-changePasswd"> Cambiar contraseña </Link>
            </div>
        </div>
    );

};

export default Perfil;