import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./registrar.css";

const Registrar = () => {
    const [nombre, setNombre] = useState("");
    const [apellidos, setApellidos] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        
        if(password != confirmPassword)
        {
            setError("Las contraseñas no coinciden");
            return;
        }

        if(isSubmitting){
            return;
        }

        setError(null);
        setIsSubmitting(true);

        try {
            const res = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST", 
                headers: { "Content-Type": "application/json" }, 
                body: JSON.stringify({ nombre, apellidos, email, password}), 
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                setError(data.message);
                return;
            }

            //comprueba que la respuesta correcta incluye el token y el usuario
            if(!data.token || !data.user)
            {
                setError("El servidor no devolvio los datos esperados");
                return;
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("rol", data.user.rol);
            localStorage.setItem("usuarioId", data.user.id);
            setSuccess(true);
                
            setTimeout(() => {
                window.location.href = "/";
            }, 2000);

        } catch (err) {
            setError("Error en el servidor");
        }finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="register-container">
            
            <div className="register-form">
                <h1>Crear Cuenta</h1>
                
                {!success ? (
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="nombre">Nombre:</label>
                        <input
                            type="text"
                            id="nombre"
                            required
                            value={nombre}
                            maxLength={100}
                            onChange={(e) => setNombre(e.target.value)}
                        />
                        <br />

                        <label htmlFor="apellidos">Apellidos:</label>
                        <input
                            type="text"
                            id="apellidos"
                            required
                            value={apellidos}
                            maxLength={150}
                            onChange={(e) => setApellidos(e.target.value)}
                        />
                        <br />

                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            required
                            value={email}
                            maxLength={150}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <br />

                        <label htmlFor="password">Contraseña:</label>
                        <input
                            type="password"
                            id="password"
                            required
                            value={password}
                            maxLength={255}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <br />

                        <label htmlFor="password">Confirmar contraseña:</label>
                        <input
                            type="password"
                            required
                            value={confirmPassword}
                            maxLength={255}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        <br />

                        <p className="RecoverPassword-link">
                            <Link to="/recoverPassword">¿Has olvidado tu contraseña?</Link>
                        </p>

                        <button type="submit" className="btn-register-submit" disabled={isSubmitting}>
                            Crear Cuenta
                        </button>

                        {/* Mensaje de error dentro del formulario */}
                        {error && <p className="error">{error}</p>}

                        <p className="LoginToLink-link">
                            ¿Tienes una cuenta? <Link to="/login">Inicia sesión</Link>
                        </p>
                
                    </form>
                ) : (
                    <div className="success-message">
                        <div className="success-icon">✓</div>
                        <div className="success-text">
                            ¡Usuario creado de forma correcta!<br />
                            Redirigiendo...
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Registrar;