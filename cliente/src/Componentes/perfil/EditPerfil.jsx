import { Link, NavLink } from "react-router-dom";
import "./perfil.css";
import { useEffect, useState } from "react";
import {
    User,
    Heart,
    CalendarDays,
    PawPrint,
    Handshake,
    Camera,
} from "lucide-react";
import { cargarPerfil } from "./cargarPerfil";
import { cargarFoto } from "./cargarFoto";
import { eliminarFoto } from "./eliminarFoto";
import {PerfilSidebar} from "../navbar/PerfilSlideBar";

const EditPerfil = () => {

    const [usuario, setUsuario] = useState(null);
    const [fotoPerfil, setFotoPerfil] = useState(null);
    const [error, setError] = useState(null);

    const [nombre, setNombre] = useState("");
    const [apellidos, setApellidos] = useState("");
    const [email, setEmail] = useState("");

    const [success, setSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    useEffect(() => {
        cargarPerfil(setUsuario, setFotoPerfil, setError);
    }, []); 

    useEffect(() => {
        if (usuario) {
            setNombre(usuario.nombre);
            setApellidos(usuario.apellidos);
            setEmail(usuario.email);
        }
    }, [usuario]);

    const handleSubmit = async (e) => {

        e.preventDefault();

        if(isSubmitting)
        {
            return;
        }

        setError(null);
        setIsSubmitting(true);

        const token = localStorage.getItem("token");

        try{
            const res = await fetch("http://localhost:5000/api/me/profile", {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ nombre, apellidos, email }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message);
                return;
            }
            setSuccess(true);
        
        }catch(err){
            setError("Error en el servidor");
        }finally{
            setIsSubmitting(false);
        }
    };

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
                    
                    <div className="perfil-editar-foto">
                        <div className="perfil-foto-contenedor">
                            <input
                                id="foto-perfil-input"
                                className="input-foto-perfil"
                                type="file"
                                accept="image/*"
                                onChange={(e) => cargarFoto(e, setFotoPerfil, setError)}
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

                        <button
                            type="button"
                            className="button-eliminar-foto"
                            onClick={() => eliminarFoto(setFotoPerfil, setError)}
                        >
                            Eliminar foto
                        </button>
                    </div>


                    
                    <form className="datos-perfil" onSubmit={handleSubmit}>
                        <div className="dato-perfil">
                            <span className="dato-etiqueta">Nombre</span>
                            <input 
                                className="dato-valor" 
                                type="text" 
                                value={nombre}
                                required
                                id="nombre"
                                onChange={(e) => setNombre(e.target.value)}
                            />
                        </div>

                        <div className="dato-perfil">
                            <span className="dato-etiqueta">Apellidos</span>
                            <input 
                                className="dato-valor" 
                                type="text" 
                                value={apellidos}
                                required
                                id="apellidos"
                                onChange={(e) => setApellidos(e.target.value)}
                            />
                        </div>

                        <div className="dato-perfil">
                            <span className="dato-etiqueta">Correo electrónico</span>
                            <input 
                                className="dato-valor" 
                                type="text" 
                                value={email}
                                required
                                id="email"
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="acciones-edicion">
                            <Link to="/perfil" className="btn-cancelar-edicion">
                                Cancelar
                            </Link>
                            <button type="submit" className="btn-updateUser" disabled={isSubmitting}>
                                {isSubmitting ? "Guardando…" : "Confirmar cambios"}
                            </button>
                        </div>
                        {success && <p className="perfil-guardado">Cambios guardados correctamente.</p>}
                    </form>

                    </div>
                </div>
                

            </div>
            

    );

};

export default EditPerfil;
