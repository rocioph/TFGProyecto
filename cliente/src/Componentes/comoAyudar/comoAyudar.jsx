import "./comoAyudar.css";
import { useNavigate } from "react-router-dom";

const ComoAyudar = () => {
    const navigate = useNavigate();
    return (
        
        <div className="como-ayudar">
            
            {/* HUELLAS Y CORAZONES DECORATIVOS DE FONDO */}
            <svg className="decoracion-svg huella-top-left" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 11.5c-2.5 0-4.5 1.8-4.5 4 0 1.5.8 2.5 2.2 3.2.7.4 1.5.8 2.3.8s1.6-.4 2.3-.8c1.4-.7 2.2-1.7 2.2-3.2 0-2.2-2-4-4.5-4zm-5.5-3c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm11 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-8.5-4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>

            <svg className="decoracion-svg corazon-top-left" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>

            <svg className="decoracion-svg corazon-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>

            <svg className="decoracion-svg huella-bottom-right" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 11.5c-2.5 0-4.5 1.8-4.5 4 0 1.5.8 2.5 2.2 3.2.7.4 1.5.8 2.3.8s1.6-.4 2.3-.8c1.4-.7 2.2-1.7 2.2-3.2 0-2.2-2-4-4.5-4zm-5.5-3c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm11 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-8.5-4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>

            <svg className="decoracion-svg corazon-bottom-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
         
            {/* Cabecera */}
            <div className="cabecera-ayuda">
                <h1>¿Cómo puedes ayudarnos?</h1>
                <p>En Zootrópolis, cada gesto cuenta. Hay muchas formas de marcar la diferencia en la vida de nuestros animales</p>
                <h3>Descubre cómo puedes ser parte del cambio</h3>
            </div>
            
            {/*Opciones para ayudar*/}
            <div className="opciones-ayuda">
                <div className="tarjeta-donar">
                    <div className="icono-donar">
                        <img src="imagenes/donar.png" alt="DonarImg" />
                    </div>
                    <h2>Donar</h2>
                    <p>Tu donación nos ayuda a cubrir gastos veterinarios, alimentación, medicación y todo lo que nuestros animales necesitan. Cualquier cantidad suma.</p>
                    <button onClick={() => navigate("/donar")}>Hacer una donación</button>
                </div>

                <div className="tarjeta-acogida">
                    <div className="icono-acogida">
                        <img src="imagenes/casaAcogida.png" alt="CasaAcogidaImg"/>
                    </div>
                    <h2>Ser casa de acogida</h2>
                    <p>¿No puedes adoptar pero quieres ayudar?</p>
                    <p>Acoge a uno de nuestros peludos temporalmente y dale un hogar lleno de cariño.</p>
                    <button onClick={() => navigate("/acogida")}>Rellenar formulario</button>
                </div>

                <div className="tarjeta-voluntariado">
                    <div className="icono-voluntariado">
                        <img src="imagenes/voluntariado.png" alt="VoluntariadoImg"/>
                    </div>
                    <h2>Voluntariado</h2>
                    <p>Tu tiempo y dedicación son muy valiosos. Unete a nuestro equipo de voluntarios y ayúdanos.</p>
                    <button onClick={() => navigate("/voluntariado")}>Rellenar formulario</button>
                </div>
            </div>

            {/*final*/}
            <div className="target-footer">
                <div className="icono-pet-love">
                    <img src="imagenes/petLove.png" alt="petloveImg"/>
                </div>
                <div className="texto-footer">
                    <h3>Cada pequeño gesto cambia grandes vidas.</h3>
                    <p>Gracias por formar parte de la familia Zootrópolis. 🐾</p>
                </div>
            </div>

        </div>
    );
};

export default ComoAyudar;