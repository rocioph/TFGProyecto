import { useEffect, useState } from "react";
import { Link, NavLink  } from "react-router-dom";
import { PerfilSidebar } from "../navbar/PerfilSlideBar";
import { cargarFoto } from "../perfil/cargarFoto";
import { cargarPerfil } from "../perfil/cargarPerfil";
import { PawPrint, User, Info, Crown, UserShield, Pencil, Pause, Play, Trash, Plus } from "lucide-react";
import "./administrador.css"
import { ModalConfirmacion } from "../ventanaEmergente/modalConfirmacion";

const Administrador = () => {

    const [usuario, setUsuario] = useState(null);
    const [fotoPerfil, setFotoPerfil] = useState(null);
    const [administradores, setAdministradores] = useState([]);
    
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    const [modalAbierto, setModalAbierto] = useState(false);
    const [administradorSeleccionado, setAdministradorSeleccionado] = useState(null);
    const [accion, setAccion] = useState("");

    const abrirModal = (administrador, tipo) => {
        setAdministradorSeleccionado(administrador);
        setAccion(tipo);
        setModalAbierto(true);
    };

    const confirmarAccion = async () => {
        // Aquí llamarías a tu API para activar/desactivar
        console.log(accion, administradorSeleccionado);

        try{
            const res = await fetch(
                "http://localhost:5000/api/me/profile/admin",
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" }, //especifica que el cuerpo es JSON
                    body: JSON.stringify({ administradorSeleccionado, accion })
                }
            );

            const data = await res.json();
            
            if (res.ok) {
                setAdministradores(data.admin);
                setModalAbierto(false);
                setAdministradorSeleccionado(null);
            }

        }catch{
        }

        setModalAbierto(false);
        setAdministradorSeleccionado(null);
    };

    useEffect(() => {

        const cargarDatos = async () => {

            const token = localStorage.getItem("token");
            
            try {

                // Cargar los datos del usuario conectado
                await cargarPerfil(setUsuario, setFotoPerfil, setError);

                // Obtener el listado de administradores
                const res = await fetch(
                    "http://localhost:5000/api/me/profile/admin",
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await res.json();

                if (!res.ok) {
                    setError(data.message);
                    return;
                }

                // Guardar el listado de administradores
                setAdministradores(data.admin || []);

            } catch (err) {

                console.error(err);
                setError("Error en el servidor");

            } finally {

                setCargando(false);

            }
        };

        cargarDatos();

    }, []);

    // Mostrar errores
    if (error) {
        return <p className="error">{error}</p>;
    }

    // Esperar a que se cargue el perfil
    if (cargando || !usuario) {
        return <p>Cargando perfil...</p>;
    }

    return (

        <div className="perfil-layout">

            <PerfilSidebar
                usuario={usuario}
                fotoPerfil={fotoPerfil}
                onFotoSeleccionada={(e) =>
                    cargarFoto(e, setFotoPerfil, setError)
                }
            />
            
            <div className="tarjeta-usuario admin-panel">
                <header className="admin-cabecera">
                    <div className="admin-cabecera-izq">
                    <h1>
                        <PawPrint size={44} strokeWidth={2.4} aria-hidden="true" fill="currentColor" />
                        <span>Gestión de administradores</span>
                    </h1>
                    <p className="admin-subtitulo">Gestiona los administradores de la protectora.</p>
                    </div>

                    <div className="btn-add-admin">
                    <NavLink to="/">
                        <span className="btn-add-admin-icon" aria-hidden="true">
                        <Plus />
                        </span>
                        <span>Crear administrador</span>
                    </NavLink>
                    </div>
                </header>

                <section className="tabla-administradores-card">
                    {administradores.length === 0 ? (

                        <div className="admin-vacio">
                            <h2>No hay administradores que mostrar</h2>
                        </div>

                    ) : (
                        
                        <div className="tabla-administradores-scroll">
                            
                            <table className="tabla-administradores">

                                <thead>
                                    <tr>
                                        <th>Nombre</th>
                                        <th>Correo electrónico</th>
                                        <th>Rol</th>
                                        <th>Activo</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {administradores.map((admin) =>
                                        <tr key={admin.id}>

                                            <td>
                                                <div className="admin-usuario-celda">
                                                    <span className="admin-avatar" aria-hidden="true">
                                                        <User size={18} strokeWidth={2.2} />
                                                    </span>
                                                    <span className="admin-nombre">
                                                        {admin.nombre} {admin.apellidos}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="admin-correo">{admin.email}</td>
                                            
                                            <td className="admin-rol-celda">
                                                <span
                                                    className={`admin-rol-pill ${
                                                        admin.rol === "Superadministrador"
                                                            ? "admin-rol-pill--super"
                                                            : "admin-rol-pill--admin"
                                                    }`}
                                                >
                                                    <span className="admin-rol-icon" aria-hidden="true">
                                                        {admin.rol === "Superadministrador" && <Crown size={16} strokeWidth={2.2} fill="currentColor" />}
                                                        {admin.rol === "Administrador" && <UserShield size={16} strokeWidth={2.2} fill="currentColor" />}
                                                    </span>
                                                    <span className="admin-rol">{admin.rol}</span>
                                                </span>
                                            </td>

                                            <td className="admin-estado-celda">
                                                <span
                                                    className={`admin-estado-pill ${
                                                        (admin.estado || "").toLowerCase().startsWith("activ")
                                                            ? "admin-estado-pill--activo"
                                                            : "admin-estado-pill--desact"
                                                    }`}
                                                >
                                                    <span className="punto-estado" aria-hidden="true" />
                                                    <span className="admin-estado">{admin.estado}</span>
                                                </span>
                                            </td>

                                            <td className="admin-acciones-celda">
                                                <button
                                                    type="button"
                                                    className="accion-btn-editar"
                                                    title={`Editar a ${admin.nombre} ${admin.apellidos}`}
                                                    aria-label={`Editar a ${admin.nombre} ${admin.apellidos}`}
                                                >
                                                    <Pencil size={16} strokeWidth={2.2} />
                                                </button>

                                                <button
                                                    type="button"
                                                    className={`accion-btn-estado ${
                                                        admin.estado === "Activo"
                                                            ? "accion-btn-estado--pausar"
                                                            : "accion-btn-estado--activar"
                                                    }`}
                                                    title={
                                                        admin.estado === "Activo"
                                                            ? `Desactivar a ${admin.nombre} ${admin.apellidos}`
                                                            : `Activar a ${admin.nombre} ${admin.apellidos}`
                                                    }
                                                    aria-label={
                                                        admin.estado === "Activo"
                                                            ? `Desactivar a ${admin.nombre} ${admin.apellidos}`
                                                            : `Activar a ${admin.nombre} ${admin.apellidos}`
                                                    }
                                                    onClick={() => abrirModal(
                                                        admin,
                                                        admin.estado === "Activo" ? "desactivar" : "activar"
                                                    )}
                                                >
                                                    {admin.estado === "Activo" && (
                                                        <Pause size={15} strokeWidth={2.4} fill="currentColor" />
                                                    )}
                                                    {admin.estado === "Desactivado" && (
                                                        <Play size={15} strokeWidth={2.2} fill="currentColor" />
                                                        
                                                    )}
                                                </button>

                                            </td>
                                            
                                        </tr>
                                    )}
                                </tbody>

                            </table>

                        </div>

                    )}

                </section>

                <aside className="info-tabla-admin" aria-label="Información importante">
                    <div className="info-tabla-icono" aria-hidden="true">
                        <Info size={20} strokeWidth={2.2} />
                    </div>
                    <div className="info-tabla-texto">
                        <h5>Información importante</h5>
                        <p>
                        El superadministrador puede crear, modificar y desactivar cuentas de administradores.
                        Los administradores no pueden crear otros administradores ni modificar los permisos
                        del superadministrador.
                        </p>
                    </div>
                </aside>
            </div>
        
            <ModalConfirmacion
                abierto={modalAbierto}
                accion={accion}
                nombre={`${administradorSeleccionado?.nombre || ""} ${administradorSeleccionado?.apellidos || ""}`}
                onConfirmar={confirmarAccion}
                onCancelar={() => {
                    setModalAbierto(false);
                    setAdministradorSeleccionado(null);
                }}
            />
        </div>

    );

};

export default Administrador;
