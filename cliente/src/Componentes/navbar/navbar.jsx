import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "./navbar.css";

const Navbar = () => {
    const token = localStorage.getItem("token");
    const rol = localStorage.getItem("rol");

    const [menuAdmin, setMenuAdmin] = useState(false);
    const [menuUsuario, setMenuUsuario] = useState(false);

    const Logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("rol");
        window.location.href = "/";
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                {/* ===== LOGO ===== */}
                <Link to="/" className="logo-container">
                    <img 
                        src="/imagenes/logo.png" 
                        alt="Zootropolis - Protectora de Animales"
                        className="nav-logo"
                    />
                </Link>

                {/* ===== ENLACES COMUNES ===== */}
                <ul className="nav-links">
                    <li><Link to="/adoptar">Adoptar</Link></li>
                    <li><Link to="/apadrinar">Apadrinar</Link></li>
                    <li><Link to="/futuraAdopcion">Futuras Adopciones</Link></li>
                    <li><Link to="/finalesFelices">Finales Felices</Link></li>
                    <li><Link to="/comoAyudar">¿Cómo ayudarnos?</Link></li>
                </ul>

                {/* ===== ACCIONES (Derecha) ===== */}
                <div className="nav-actions">
                    {/* Menú ADMIN */}
                    {token && rol === "admin" && (
                        <div className="admin-menu">
                            <button
                                className="icon"
                                onClick={() => setMenuAdmin(!menuAdmin)}
                                aria-label="Menú administrador"
                            >
                                <FaUserCircle size={32} />
                            </button>

                            {menuAdmin && (
                                <div className="dropdown">
                                    <Link to="/gestionarAnimales">Gestionar animales</Link>
                                    <Link to="/gestionarFinales">Gestionar finales felices</Link>
                                    <Link to="/gestionarAdopciones">Gestionar adopciones</Link>
                                    <Link to="/gestionarApadrinamientos">Gestionar apadrinamientos</Link>
                                    <Link to="/gestionarCitas">Gestionar citas</Link>
                                    <Link to="/gestionarAcogida">Gestionar casas de acogida</Link>
                                    <Link to="/gestionarSolicitudes">Gestionar solicitudes</Link>
                                    <Link to="/verDonaciones">Ver donaciones</Link>
                                    <button onClick={Logout}>Cerrar sesión</button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Menú USUARIO */}
                    {token && rol === "usuario" && (
                        <div className="usuario-menu">
                            <button
                                className="icon"
                                onClick={() => setMenuUsuario(!menuUsuario)}
                                aria-label="Menú usuario"
                            >
                                <FaUserCircle size={32} />
                            </button>

                            {menuUsuario && (
                                <div className="dropdown">
                                    <Link to="/perfil">Mi perfil</Link>
                                    <Link to="/verMisApadrinamientos">Mis apadrinamientos</Link>
                                    <Link to="/verMisSolicitudesCasaAcogida">Mis solicitudes para casa de acogida</Link>
                                    <Link to="/verDonaciones">Mis donaciones</Link>
                                    <Link to="/verMisSolicitudesAdoptar">Mis solicitudes de adopción</Link>
                                    <Link to="/verMisCitas">Mis citas</Link>
                                    <Link to="/verMisAdopciones">Mis adopciones</Link>
                                    <button onClick={Logout}>Cerrar sesión</button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Botones para NO LOGUEADOS */}
                    {!token && (
                        <div className="nav-buttons">
                            <Link to="/login" className="btn btn-login">Iniciar Sesión</Link>
                            <Link to="/registro" className="btn btn-register">Regístrate</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;