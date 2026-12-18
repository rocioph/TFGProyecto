import { NavLink, useNavigate } from "react-router-dom";
import { User, Heart, CalendarDays, PawPrint, Handshake, Camera, LogOut } from 'lucide-react';
import React, { useState } from "react";

export const PerfilSidebar = ({ usuario, fotoPerfil, onFotoSeleccionada }) =>
{
    const navigate = useNavigate();

    const cerrarSesion = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("rol");
        localStorage.removeItem("usuarioId");
        navigate("/");
    };

    const [menuAdmin, setMenuAdmin] = useState(false);
    const [menuSuperAdmin, setSuperAdmin] = useState(false);
    const [menuUsuario, setUsuario] = useState(true);

    if(usuario.rol === "Superadministrador"){
        setSuperAdmin(true);
        setUsuario(false);
    }
    
    if(usuario.rol === "Administrador")
    {
        setMenuAdmin(true);
        setUsuario(false);
    }

    return (
    <aside className="perfil-slidebar">
        <div className="perfil-resumen">
            <div className="perfil-foto-contenedor">
                <input
                    id="foto-perfil-input"
                    className="input-foto-perfil"
                    type="file"
                    accept="image/*"
                    onChange={onFotoSeleccionada}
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
            
            { menuUsuario && (
                <>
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
                </>
                
            )}
            
            
            {menuSuperAdmin && (
                <>
                    <div className="perfil-menu-item">
                        <span className="icono-perfil-slidebar" aria-hidden="true"><Handshake /></span>
                        <NavLink to="/">Gestión de usuarios</NavLink>
                    </div>

                    <div className="perfil-menu-item">
                        <span className="icono-perfil-slidebar" aria-hidden="true"><Handshake /></span>
                        <NavLink to="/">Gestión de administradores</NavLink>
                    </div>
                </>
            )}

            {menuSuperAdmin && (
                <>
                    <div className="perfil-menu-item">
                        <span className="icono-perfil-slidebar" aria-hidden="true"><Handshake /></span>
                        <NavLink to="/">Gestión de usuarios</NavLink>
                    </div>

                    <div className="perfil-menu-item">
                        <span className="icono-perfil-slidebar" aria-hidden="true"><Handshake /></span>
                        <NavLink to="/">Gestión de administradores</NavLink>
                    </div>
                </>
            )}

            {menuAdmin && (
                <>
                    <div className="perfil-menu-item">
                        <span className="icono-perfil-slidebar" aria-hidden="true"><Handshake /></span>
                        <NavLink to="/">Gestión de solicitudes</NavLink>
                    </div>

                    <div className="perfil-menu-item">
                        <span className="icono-perfil-slidebar" aria-hidden="true"><Handshake /></span>
                        <NavLink to="/">Gestión de adopciones</NavLink>
                    </div>
                </>
            )}

        </nav>

        <button
            type="button"
            className="perfil-cerrar-sesion"
            onClick={cerrarSesion}
        >
            <span className="icono-perfil-slidebar" aria-hidden="true"><LogOut /></span>
            <span>Cerrar sesión</span>
        </button>

    </aside>
    );
};
