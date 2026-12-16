import { Link, NavLink  } from "react-router-dom";
import "./perfil.css"
import { useEffect, useState } from "react";
import { User, Heart, CalendarDays, PawPrint, Handshake, Pencil, LockKeyhole, Shield, Camera } from 'lucide-react';

const Perfil = () => {

    const [usuario, setUsuario] = useState(null);
    const [fotoPerfil, setFotoPerfil] = useState(null);
    const [error, setError] = useState(null);

    //sirve para ejecutar una acción cuando el componente aparece en pantalla
    //lo usamos para pedir los datos al backend al abrir la pagina
    useEffect(() => {

        const cargarPerfil = async () => {
            const token = localStorage.getItem("token");

            try {
                    const res = await fetch("http://localhost:5000/api/me/profile", {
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
                //encodeURIComponent --> prepara un texto para usarlo dentro de una url
                //data.user.foto solo tiene el nombre del archivo
                //el navegador necesita saber en que servidor y carpeta buscarlo
                setFotoPerfil(
                    data.user.foto
                        ? `http://localhost:5000/uploads/perfiles/${encodeURIComponent(data.user.foto)}`
                        : null
                );

            }catch(err){
                setError(err.message || "Error al conectar con el servidor.");
            }
        };

        cargarPerfil();

    }, []); //ese efecto no se vuelve a ejecutar por cambios de variables
    
    //función que se ejecuta cuando eliges una foto en el selector de archivos
    const handleFotoSeleccionada = async (e) => {
        const archivos = e.target.files;

        if (!archivos || archivos.length === 0) {
            return;
        }

        const archivo = archivos[0];

        //comprueba que el tipo empiece por "image"
        if (!archivo.type.startsWith("image/")) {
            setError("Selecciona un archivo de imagen.");
            return;
        }

        //comprobar token porque necesita el token para saber que usuario quiere subir la foto
        const token = localStorage.getItem("token");
        if (!token) {
            setError("Tu sesión ha caducado. Inicia sesión de nuevo.");
            return;
        }

        //FormData porque permite subir archivos
        const formulario = new FormData();
        formulario.append("fotoPerfil", archivo);

        try {
            const res = await fetch("http://localhost:5000/api/me/profile", {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formulario,
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "No se pudo subir la foto.");
                return;
            }

            if (!data.foto) {
                setError("El servidor no devolvió el nombre de la foto.");
                return;
            }

            setFotoPerfil(
                `http://localhost:5000/uploads/perfiles/${encodeURIComponent(data.foto)}`
            );
            setError(null);
        } catch (err) {
            setError(err.message || "Error al conectar con el servidor.");
        }
    }

    if (error) {
        return <p className="error">{error}</p>;
    }

    if (!usuario) {
        return <p>Cargando perfil...</p>;
    }
    
    return (
        <div className="perfil-layout">

            {/* 
                aside -- etiqueta HTML para contenido complementario al contenido principal
                marcar la barra lateral
            */}
            <aside className="perfil-slidebar">

                <div className="perfil-resumen">
                    <div className="perfil-foto-contenedor">
                        <input
                            id="foto-perfil-input"
                            className="input-foto-perfil"
                            type="file"
                            accept="image/*"
                            onChange={handleFotoSeleccionada}
                        />

                        <label
                            htmlFor="foto-perfil-input"
                            className="perfil-foto-selector"
                            aria-label="Elegir foto de perfil"
                            title="Elegir foto de perfil"
                        >
                            {fotoPerfil ? (
                                <img
                                    className="perfil-foto"
                                    src={fotoPerfil}
                                    alt={`Foto de ${usuario.nombre}`}
                                />
                            ) : (
                                <div className="perfil-foto-vacia" aria-hidden="true">
                                    <User size={64} strokeWidth={2} />
                                </div>
                            )}

                            <span className="boton-camara-perfil" aria-hidden="true">
                                <Camera size={19} />
                            </span>
                        </label>
                    </div>

                    <h2>{usuario.nombre} {usuario.apellidos}</h2>
                    <p>Usuario registrado</p>

                </div>

                <nav className="perfil-menu" aria-label="Menú de cuenta">
                    <div className="perfil-menu-item">
                        <span className="icono-perfil-slidebar icono-usuario" aria-hidden="true"><User /></span>
                        <NavLink to="/perfil">Mi perfil</NavLink>
                    </div>

                    <div className="perfil-menu-item">
                        <span className="icono-perfil-slidebar" aria-hidden="true"><Heart /></span>
                        <NavLink to="/misFavoritos">Mis favoritos</NavLink>
                    </div>

                    <div className="perfil-menu-item">
                        <span className="icono-perfil-slidebar" aria-hidden="true"><CalendarDays /></span>
                        <NavLink to="/">Mis solicitudes</NavLink>
                    </div>

                    <div className="perfil-menu-item">
                        <span className="icono-perfil-slidebar" aria-hidden="true"><PawPrint /></span>
                        <NavLink to="/">Mis adopciones</NavLink>
                    </div>

                    <div className="perfil-menu-item">
                        <span className="icono-perfil-slidebar" aria-hidden="true"><Handshake /></span>
                        <NavLink to="/">Mis donaciones</NavLink>
                    </div>
                </nav>
            </aside>
            
            <div className="tarjeta-usuario">

                <h1 className="perfil-titulo">
                    <PawPrint size={48} strokeWidth={2.5} aria-hidden="true" fill="currentColor"/>
                    <span>Mi perfil</span>
                </h1>
                <p> Gestiona tu información personal y los datos de tu cuenta </p>

                <div className="tarjeta-usuario"> 
                    <div className="tarjeta-usuario-cabecera">
                        <h2 className="tarjeta-titulo">
                            <User size={32} strokeWidth={2.5} aria-hidden="true" fill="currentColor"/>
                            <span>Información personal</span>
                        </h2>

                        <Link to="/editPerfil" className="btn-perfil">
                            <Pencil size={18} strokeWidth={2.2} aria-hidden="true" />
                            <span>Editar perfil</span>
                        </Link>
                    </div>

                    <div className="datos-perfil">
                        <div className="dato-perfil">
                            <span className="dato-etiqueta">Nombre</span>
                            <span className="dato-valor">{usuario.nombre}</span>
                        </div>

                        <div className="dato-perfil">
                            <span className="dato-etiqueta">Apellidos</span>
                            <span className="dato-valor">{usuario.apellidos}</span>
                        </div>

                        <div className="dato-perfil">
                            <span className="dato-etiqueta">Correo electrónico</span>
                            <span className="dato-valor">{usuario.email}</span>
                        </div>
                    </div>
                </div>
                
                <div className="tarjeta-usuario">
                    <h2 className="tarjeta-titulo">
                        <LockKeyhole size={32} strokeWidth={2.5} aria-hidden="true"/>
                        <span>Seguridad de la cuenta</span>
                    </h2>

                    <div className="seguridad-contenido">
                        <div className="seguridad-emblema" aria-hidden="true">
                            <Shield className="seguridad-escudo" />
                            <PawPrint className="seguridad-huella" />
                        </div>

                        <p className="seguridad-descripcion">
                            Mantén tu cuenta segura cambiando tu contraseña regularmente.
                        </p>

                        <span className="seguridad-separador" aria-hidden="true" />

                        <Link to="/ChangePassword" className="btn-perfil">
                            <LockKeyhole size={22} strokeWidth={2.2} aria-hidden="true" />
                            <span>Cambiar contraseña</span>
                        </Link>
                    </div>
                </div>

            </div>
            
        </div>
    );

};

export default Perfil;
