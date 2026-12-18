import { Link, NavLink  } from "react-router-dom";
import "./perfil.css"
import { useEffect, useState } from "react";
import { User, Heart, CalendarDays, PawPrint, Handshake, Pencil, LockKeyhole, Shield, Camera } from 'lucide-react';
import { cargarPerfil } from "./cargarPerfil";
import { cargarFoto } from "./cargarFoto";
import {PerfilSidebar} from "../navbar/PerfilSlideBar";

const Perfil = () => {

    const [usuario, setUsuario] = useState(null);
    const [fotoPerfil, setFotoPerfil] = useState(null);
    const [error, setError] = useState(null);

    //sirve para ejecutar una acción cuando el componente aparece en pantalla
    //lo usamos para pedir los datos al backend al abrir la pagina
    useEffect(() => {
        cargarPerfil(setUsuario, setFotoPerfil, setError);

    }, []); //ese efecto no se vuelve a ejecutar por cambios de variables
    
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
            
            <PerfilSidebar
                usuario={usuario}
                fotoPerfil={fotoPerfil}
                onFotoSeleccionada={(e) => cargarFoto(e, setFotoPerfil, setError)}
            />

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
