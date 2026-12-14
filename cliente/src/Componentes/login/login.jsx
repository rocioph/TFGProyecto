import React, { useState, useRef } from "react";
import "./login.css";
import ReCAPTCHA from "react-google-recaptcha";
import { Link, useNavigate } from "react-router-dom";

const SITE_KEY = "6LfBZ90rAAAAAC25LdoRUG4SJmpIJ5QKfgaAsQ_Q";

//declara el componente Login
const Login = () => {
  
  //obtiene la función para cambiar de ruta
  const navigate = useNavigate();

  /*
    - Crea una variable de estado llamado email con valor inicial "" 
    - Crea una funcion setEmail para actualizar la variable 
    - Email contendra lo que se escribe en el input del email 
  */
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /*
    - Estado para guardar un mensaje de error (si ocurre) y mostrarlo 
    - Incialmente null (sin error)
  */
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  //indica si se ha enviado la petición y ayuda a impedir envios repetidos
  const [isSubmitting, setIsSubmitting] = useState(false);

  //guarda el token que devuelve reCAPTCHA
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  
  //crea una referencia para poder reiniciar el widget de reCAPTCHA
  const recaptchaRef = useRef(null);

  //función auxiliar para reiniciar el reCAPTCHA
  const resetRecaptcha = () => {

    //inicialmente current es null porque no se ha tocado el widget
    //si tiene algo, se resetea 
    if(recaptchaRef.current){
      recaptchaRef.current.reset();
    }

    //borra el token anterior, habra que completar el Captcha otra vez
    setRecaptchaToken(null); 
  };

  //declara una funcion handleSubmit que se ejecuta al enviar el formulario 
  const handleSubmit = async (e) => {


    e.preventDefault(); // Evita que la página se recargue

    if(isSubmitting){
      return; //ignora el envio si ya hay otro en curso
    }

    setError(null); //borra un error anterior antes de volver a enviarlo

    //comprueba si falta el token de reCAPTCHA//
    if (!recaptchaToken) {
      //mensaje que se mostrará por pantalla
      setError("Por favor, verifica que no eres un robot.");
      return;
    }

    setIsSubmitting(true);

    try {

        //hace una peticion HTTP a tu backend usando fetch
        const res = await fetch("http://localhost:5000/api/login", {
            method: "POST", //indica que enviamos datoa
            headers: { "Content-Type": "application/json" }, //especifica que el cuerpo es JSON
            body: JSON.stringify({ email, password, recaptchaToken }), //convierte el email y password a texto JSON para enviarlo al servidor 
      });

     const data = await res.json().catch(() => ({})); //extrae el cuerpo JSON de la respuesta y lo gaurda en dato 

      //detecta respuesta de error
      if (!res.ok) {
        setError(data.message || "Email o contraseña incorrectos.");
        resetRecaptcha();
        return;

      }

      //comprueba que la respuesta correcta incluye el token y el usuario
      if(!data.token || !data.user)
      {
        setError("El servidor no devolvio los datos esperados");
        resetRecaptcha();
        return;
      }

      localStorage.setItem("token", data.token);

      if (data.user.rol != null) {
        localStorage.setItem("rol", data.user.rol);
      }

      if (data.user.id != null) {
        localStorage.setItem("usuarioId", data.user.id);
      }

      setSuccess(true);
      setTimeout(() => {
                    window.location.href = "/";
        }, 2000);

    } catch (err) {
      setError("Error en el servidor");
      resetRecaptcha();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-container">
      
      <div className="login-form">
        <h1>Iniciar Sesión</h1>

        {!success ? (
          <form onSubmit={handleSubmit}> {/* Conecta el envio del formulario con la funcion que hicimos antes */}
            <label htmlFor="email">Email:</label> {/* Etiqueta para el input del email. htmlFor="email" enlaza la etiqueta con el inputo */}
            <input
              type="email"
              id="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
            />
            <br />

            <label htmlFor="password">Contraseña:</label>
            <input
              type="password"
              id="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <br />

            {/* 🔹 reCAPTCHA - CENTRADO */}
            <div className="recaptcha-container">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={SITE_KEY}
                onChange={(token) => {
                  setRecaptchaToken(token);
                  setError(null);
                }}
                onExpired= {resetRecaptcha}
              />
            </div>

            <p className="RecoverPassword-link">
              <a href="/recoverPassword">¿Has olvidado tu contraseña?</a>
            </p>

            <button type="submit" className="btn-login-submit" disabled={isSubmitting}>
              Iniciar Sesión
            </button>

            <p className="Register-link">
              ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
            </p>

          </form>
        ) : (
                    // Mostrar mensaje de éxito cuando success es true
                    <div className="success-message">
                        <div className="success-icon">✓</div>
                        <div className="success-text">
                          Login realizado con éxito<br />
                        </div>
                    </div>
                )}
        {error && <p className="error">{error}</p>}

        
      </div>
    </div>
  );
};

export default Login;
