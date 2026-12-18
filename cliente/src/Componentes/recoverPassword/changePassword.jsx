import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import "./changePassword.css";

const ChangePassword = () => {
    const [searchParams] = useSearchParams();
    const [currentPass, setCurrentPass] = useState("");
    const [pass, setPass] = useState("");
    const [passConfirmed, setPassConfirmed] = useState("");
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false); 
    const [token, setToken] = useState("");
    const [IsSesionIniciada, setIsSesionIniciada] = useState(false);

    useEffect(() => {
        // Si hay token en la URL, este flujo viene del email de recuperación.
        // Se comprueba antes que la sesión por si la persona ya estaba conectada.
        const tokenUrl = searchParams.get("token");
        const tokenSesion = localStorage.getItem("token");

        if (tokenUrl) {
            setToken(tokenUrl);
            setIsSesionIniciada(false);
        } else if (tokenSesion) {
            setToken(tokenSesion);
            setIsSesionIniciada(true);
        } else {
            setError("Enlace inválido o sesión no iniciada.");
        }
        
    }, [searchParams]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);

        if(IsSesionIniciada)
        {
            if(currentPass === pass)
            {
                setError("La nueva contraseña no puede ser igual que la actual");
                return; 
            }
        }
        
        if (pass !== passConfirmed) {
            setError("La contraseña nueva y la confirmación de la contraseña no coinciden");
            return;
        }
        
        try {

            const res = await fetch("http://localhost:5000/api/pswd/changePassword", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
                body: JSON.stringify({
                token: token,
                pass: pass,
                passConfirmed: passConfirmed,
                currentPass: currentPass,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Error al cambiar la contraseña");
            } else {
                setSuccess(true); // Cambiar a true
                
                if(IsSesionIniciada)
                {
                    setTimeout(() => {
                        window.location.href = "/perfil";
                    }, 2000);
                }
                else{
                    setTimeout(() => {
                        window.location.href = "/login";
                    }, 2000);
                }
                
            }

        } catch (err) {
            console.error("Error completo:", err);
            setError("Error de conexión con el servidor");
        } 
    };

    return (
        <div className="change-container">
            <div className="change-form">
                <h1>Cambiar Contraseña</h1>
                
                {/* Mostrar formulario solo si no hay éxito */}
                {!success ? (
                    <form onSubmit={handleSubmit}>
                        {IsSesionIniciada && (
                            <>
                                <label htmlFor="currentPass">Contraseña actual:</label>
                                <input
                                    type="password"
                                    id="currentPass"
                                    required
                                    value={currentPass}
                                    onChange={(e) => setCurrentPass(e.target.value)}
                                />
                            </>
                        )}
                        <label htmlFor="pass">Nueva contraseña:</label>
                        <input
                            type="password"
                            id="pass"
                            required
                            value={pass}
                            onChange={(e) => setPass(e.target.value)}
                        />

                        <label htmlFor="passConfirmed">Confirmar contraseña:</label>
                        <input
                            type="password"
                            id="passConfirmed"
                            required
                            value={passConfirmed}
                            onChange={(e) => setPassConfirmed(e.target.value)}
                        />

                        <button 
                            type="submit" 
                            className="btn-change-submit"
                        >
                            Cambiar Contraseña
                        </button>

                        {error && <p className="error">{error}</p>}
                    </form>

                ) : (
                    // Mostrar mensaje de éxito cuando success es true
                    <div className="success-message">
                        <div className="success-icon">✓</div>
                        <div className="success-text">
                            ¡Contraseña cambiada exitosamente!<br />
                            Redirigiendo al login...
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ChangePassword;
