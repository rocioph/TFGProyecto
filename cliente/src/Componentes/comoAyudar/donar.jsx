import "./donar.css";
import { useNavigate } from "react-router-dom";

const Donar = () => {
    const navigate = useNavigate();

    const cantidadesUnica = [5, 10, 20, 30, 50];
    const cantidadesRecurrentes = [5, 10, 15, 20, 25];

    return (
        <div className="como-donar">
            {/* Cabecera */}
            <div className="cabecera-donar">
                <div className="titulo-donar">
                    <div className="icono-donar">
                        <img src="imagenes/donar.png" alt="DonarImg" />
                    </div>
                    <div className="texto-cabecera">
                        <h1>Haz una donación</h1>
                        <p>Tu granito de arena es muy importante en nuestra montaña.</p>
                    </div>
                </div>
            </div>

            {/* Opciones de donación */}
            <div className="opciones-donar">
                {/* TARJETA DONACIÓN ÚNICA */}
                <div className="tarjeta-donacionUnica">
                    <div className="icono-corazon">
                        <img src="imagenes/corazon.png" alt="corazonImg" />
                    </div>

                    <div className="cabecera-tarjeta-donacionUnica">
                        <h3>Donación única</h3>
                        <p>No recurrente</p>
                    </div>

                    <p>Tu aportación única marca una gran diferencia en la vida de nuestros peludos.</p>
                    <h4>Elige una cantidad</h4>
                    
                    <div className="cantidades-donaUnica">
                        {cantidadesUnica.map((cantidad) => (
                            <button
                                key={cantidad}
                                type="button"
                                className="boton-cantidad"
                            >
                                {cantidad}€
                            </button>
                        ))}

                        <div className="campo-otra-cantidad">
                            <span>€</span>
                            <input
                                type="number"
                                min="1"
                                max="1000"
                                placeholder="Otra cantidad"
                            />
                        </div>
                    </div>

                    <button type="button">Donar solo una vez</button>
                </div>

                {/* TARJETA DONACIÓN RECURRENTE */}
                <div className="tarjeta-donacionRecurrente">
                    <div className="icono-calendario">
                        <img src="imagenes/calendario.png" alt="calendarioImg" />
                    </div>

                    <div className="cabecera-tarjeta-donacionRecurrente">
                        <h3>Donación recurrente</h3>
                        <p>Cada mes</p>
                    </div>

                    <p>Tu apoyo mensual nos da estabilidad y nos ayuda a planificar un futuro mejor.</p>
                    <h4>Elige una cantidad mensual</h4>
                    
                    <div className="cantidades-donaMensual">
                        {cantidadesRecurrentes.map((cantidad) => (
                            <button
                                key={cantidad}
                                type="button"
                                className="boton-cantidad"
                            >
                                {cantidad}€
                            </button>
                        ))}

                        <div className="campo-otra-cantidad">
                            <span>€</span>
                            <input
                                type="number"
                                min="1"
                                max="500"
                                placeholder="Otra cantidad"
                            />
                        </div>
                    </div>

                    <button type="button">Donar cada mes</button>

                    <div className="mensaje-donacionRecurrente">
                        <p>Se cobrará automáticamente cada mes</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Donar;