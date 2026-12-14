import { useEffect, useState } from "react";
import "./voluntariado.css";
import { useNavigate } from "react-router-dom";
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';

const Voluntariado = () => {
    const navigate = useNavigate();

    const [actividades, setActividades] = useState([]);
    const [actividadSeleccionada, setActividadSeleccionada] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [turnos, setTurnos] = useState([]); // Renombrado a plural para evitar confusiones
    const [fechaSeleccionada, setFechaSeleccionada] = useState(null);
    const [horaSeleccionada, setHoraSeleccionada] = useState(null);
    const [turnoSeleccionado, setTurnoSeleccionado] = useState(null);

    const [pasoActivo, setPasoActivo] = useState(1);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [alerta, setAlerta] = useState({ visible: false, mensaje:"", tipo:""});

    const diasPasados = { before: new Date() };

    const token = localStorage.getItem("token");

    const esDiaSinTurno = (day) => {
        if (!turnos || turnos.length === 0) return true;
    
        // Convertimos la fecha del calendario a formato YYYY-MM-DD local
        const yyyy = day.getFullYear();
        const mm = String(day.getMonth() + 1).padStart(2, '0');
        const dd = String(day.getDate()).padStart(2, '0');
        const fechaCalendario = `${yyyy}-${mm}-${dd}`;

        return !turnos.some((t) => {
            const fechaTurno = t.fecha.split("T")[0];
            return fechaTurno === fechaCalendario;
        });
    };

    const actividadObjeto = actividades.find(a => a.id === actividadSeleccionada);
    const fechaFormateada = fechaSeleccionada?.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    // 1. Obtener actividades
    useEffect(() => {
        const fetchActividades = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch("http://localhost:5000/api/voluntariado");
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                setActividades(data);
            } catch (err) {
                console.error(err);
                setError("No se pudieron cargar las actividades de voluntariado");
            } finally {
                setLoading(false);
            }
        };
        fetchActividades();
    }, []);

    // 2. Obtener turnos de la actividad seleccionada
    useEffect(() => {
        if (!actividadSeleccionada) {
            setTurnos([]);
            return;
        }

        const fetchTurnos = async () => {
            try {
                const res = await fetch(`http://localhost:5000/api/voluntariado/turnos/${actividadSeleccionada}`);
                if (!res.ok) throw new Error("Sin turnos");
                const data = await res.json();
                setTurnos(data);
            } catch (err) {
                console.error("Error cargando los turnos", err);
                setTurnos([]);
            }
        };
        fetchTurnos();
    }, [actividadSeleccionada]);

    const inscribir = async() => {

        if(!token)
        {
            mostrarAlerta("Tienes que iniciar sesión para inscribirte en una actividad como voluntario", "error");
            //navigate("/login");
            return;
        }
        else{

            const idUsuario = localStorage.getItem("usuarioId");

            try{
                const res = await fetch(`http://localhost:5000/api/voluntariado/inscripciones`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ 
                        turnoId: turnoSeleccionado.id,
                        usuarioId: idUsuario,
                    }),
                });

                const data = await res.json(); 
                if(res.status === 200){
                    setMostrarModal(false);
                    mostrarAlerta(data.message, "exito");
                    //navigate("/")
                }else{
                    setMostrarModal(false);
                    mostrarAlerta(data.message, "error")
                }
                
            }catch(err){
                console.error("Error en la petición", err);
            }
        }
    };
        
    

    const mostrarAlerta = (mensaje, tipo) => {
        setAlerta({visible: true, mensaje, tipo});
    };

    if (loading) return <div className="mensaje-cargando">Cargando actividades…</div>;
    if (error) return <div className="mensaje-error">{error}</div>;
    if (!actividades.length) return <div className="mensaje-vacio">No hay actividades disponibles para ser voluntario</div>;

    return (
        <div className="quiero-ser-voluntario">
            <header className="cabecera-voluntariado">
                <h1>Quiero ser voluntario/a</h1>
                <p>Tu tiempo puede cambiar su vida. Elige la actividad que quieres realizar y completa el formulario para unirte a nuestro equipo de voluntarios.</p>
            </header>

            <div className="pasos-barra">
                <div className="paso paso-activo">
                    <div className="circulo-paso">1</div>
                    <span className="texto-paso">Elige la actividad</span>
                </div>
                <div className="linea-conectora"></div>
                <div className="paso">
                    <div className="circulo-paso">2</div>
                    <span className="texto-paso">Selecciona día y hora</span>
                </div>
            </div>

            <div className="contenedor-tarjetas-voluntariado">
                <div className="tarjeta-proceso">
                    <div className="cabecera-tarjeta">
                        <div className="badge-paso badge-rosa">1</div>
                        <div className="texto-cabecera-tarjeta">
                            <h3>Elige la actividad que quieres realizar</h3>
                            <p>Selecciona una de las actividades disponibles</p>
                        </div>
                    </div>

                    <div className="grid-actividades">
                        {actividades.map((act) => {
                            const esSeleccionada = actividadSeleccionada === act.id;
                            return (
                                <button
                                    key={act.id}
                                    type="button"
                                    className={`tarjeta-actividad ${esSeleccionada ? "actividad-activa" : ""}`}
                                    onClick={() => {
                                        setActividadSeleccionada(act.id);
                                        setPasoActivo(1);
                                        setFechaSeleccionada(null);
                                        setHoraSeleccionada(null);
                                        setTurnoSeleccionado(null);
                                    }}
                                >
                                    <img className="imagen-tarjeta-actividad" src={`/imagenes/${act.imagen}`} alt={act.nombre} />
                                    <h4>{act.nombre}</h4>
                                    <p>{act.descripcion}</p>
                                </button>
                            );
                        })}
                    </div>

                    <button
                        type="button"
                        className="btn-continuar btn-azul"
                        disabled={!actividadSeleccionada}
                        onClick={() => setPasoActivo(2)}
                    >
                        Continuar
                    </button>
                </div>

                {pasoActivo >= 2 && (
                    <div className="tarjeta-proceso">
                        <div className="cabecera-tarjeta">
                            <div className="badge-paso badge-azul">2</div>
                            <div className="texto-cabecera-tarjeta">
                                <h3>Selecciona el día y la hora</h3>
                                <p>Elige cuándo puedes venir</p>
                            </div>
                        </div>

                        <p className="titulo-calendario">Selecciona una fecha</p>

                        <div className="bloque-calendario" style={{ display: 'flex', justifyContent: 'center' }}>
                            <DayPicker
                                mode="single"
                                selected={fechaSeleccionada}
                                onSelect={(fecha) => {
                                    setFechaSeleccionada(fecha);
                                    setHoraSeleccionada(null);
                                    setTurnoSeleccionado(null);
                                }}
                                disabled={[diasPasados, esDiaSinTurno]}
                            />
                        </div>

                        {fechaSeleccionada && (
                            <div className="bloque-horas">
                                <p>Selecciona una hora:</p>
                                <div className="grid-horas">
                                    {turnos
                                        .filter((t) => {
                                            const yyyy = fechaSeleccionada.getFullYear();
                                            const mm = String(fechaSeleccionada.getMonth() + 1).padStart(2, '0');
                                            const dd = String(fechaSeleccionada.getDate()).padStart(2, '0');
                                            const fechaLocalSel = `${yyyy}-${mm}-${dd}`;
                                            
                                            return t.fecha.split("T")[0] === fechaLocalSel;
                                        })
                                        .map((t) => {
                                            const horaFormateada = `${t.hora.slice(0, 5)}`;
                                            const esHoraSeleccionada = horaSeleccionada === horaFormateada;
                                            
                                            return (
                                                <button
                                                    key={t.id}
                                                    type="button"
                                                    className={`btn-hora ${esHoraSeleccionada ? "hora-activa" : ""}`}
                                                    disabled={t.plazasLibres <= 0}
                                                    onClick={() => {
                                                        setHoraSeleccionada(horaFormateada);
                                                        setTurnoSeleccionado(t);
                                                    }}
                                                >
                                                    <span className="texto-hora">{horaFormateada}</span>
                                                    <span className="plazas-badge">
                                                        {t.plazasLibres > 0 
                                                            ? `${t.plazasLibres} ${t.plazasLibres === 1 ? 'plaza' : 'plazas'}` 
                                                            : 'Agotado'}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                </div>
                            </div>
                        )}

                        <button
                            type="button"
                            className="btn-continuar btn-azul"
                            disabled={!fechaSeleccionada || !horaSeleccionada}
                            onClick={() => {
                                if(!token)
                                {
                                    mostrarAlerta("Tienes que iniciar sesión para inscribirte en una actividad como voluntario", "error");
                                    //navigate("/login");
                                    return;
                                }
                                else{
                                    setMostrarModal(true);
                                }
                                
                            }}
                        >
                            Confirmar e inscribirme
                        </button>
                    </div>
                )}
            </div>

            {mostrarModal && (
                <div className="modal-overlay">
                    <div className="modal-contenido">
                        <h2>¿Confirmar tu voluntariado?</h2>
                        <p>
                            Estás a punto de inscribirte en la actividad: <strong>{actividadObjeto?.nombre}</strong>, el día <strong>{fechaFormateada}</strong> a las <strong>{horaSeleccionada}</strong>.
                        </p>
                        <div className="modal-acciones">
                            <button type="button" className="btn-modal-cancelar" onClick={() => setMostrarModal(false)}>Cancelar</button>
                            <button 
                                type="button" 
                                className="btn-modal-confirmar"
                                onClick={() => inscribir()}
                            >
                                Sí, inscribirme
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Alerta (Éxito / Error) */}
            {alerta.visible && (
                <div className="modal-overlay">
                    <div className={`modal-contenido modal-alerta ${alerta.tipo === "exito" ? "modal-exito" : "modal-error"}`}>
                        <div className="icono-alerta">
                            {alerta.tipo === "exito" ? "✓" : "✕"}
                        </div>
                        <h2>{alerta.tipo === "exito" ? "¡Logrado!" : "Ocurrió un problema"}</h2>
                        <p>{alerta.mensaje}</p>
                        <button
                            type="button"
                            className={alerta.tipo === "exito" ? "btn-modal-exito" : "btn-modal-error"}
                            onClick={() => {
                                setAlerta({ ...alerta, visible: false });
                                if (alerta.tipo === "exito") {
                                    navigate("/"); // Redirige tras hacer clic en Aceptar
                                }
                                else{
                                    if(!token)
                                    {
                                        navigate("/login");
                                    }
                                    else{
                                        navigate("/");
                                    }
                                    
                                }
                            }}
                        >
                            Entendido
                        </button>
                    </div>
                </div>
            )}

        </div>
    )
    
}

export default Voluntariado;