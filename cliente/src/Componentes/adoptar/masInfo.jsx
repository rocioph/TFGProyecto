import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./masInfo.css";

const MasInfo = () => {
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [animal, setAnimal] = useState(null);
    const { id } = useParams(); 

    useEffect(() => {
        const fetchInfo = async () => {
            setError(null);
            setAnimal(null);
            setCargando(true);
            try{
                const res = await fetch(`http://localhost:5000/api/masInfo/${id}`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                
                const data  = await res.json(); 
                setAnimal(data);
                
            }catch(err){
                console.error(err);
                setError("No se pudieron cargar los datos de los animales");
            }
            finally{
                setCargando(false);
            }
        };
        
        fetchInfo();
    }, [id]);

    if (cargando) {
        return <div className="cargando">Cargando...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    if (!animal) {
        return <div className="error">No se encontró el animal</div>;
    }

    return (
        <div className="masInfo-container">
            <header className="cabecera">
                <h1>{animal.nombre}</h1>
            </header>

            <div className="lista-datos">
                
                {/* COLUMNA IZQUIERDA - INFORMACIÓN */}
                <div className="fila-datos">

                    <div className="detalle-item">
                        <span className="detalle-label">Historia: </span>
                        <span className="detalle-valor">{animal.historia}</span>
                    </div>

                    <div className="detalle-item">
                        <span className="detalle-label">Enfermedades: </span>
                        <span className="detalle-valor">{ animal.enfermedades || "Ninguna"}</span>
                    </div>

                    {animal.personalidad && (
                        <div className="detalle-item">
                            <span className="detalle-label">Personalidad: </span>
                            <span className="detalle-valor">{ animal.personalidad }</span>
                        </div>
                    )}
                    

                    <div className="detalle-item">
                        <span className="detalle-label">Peso: </span>
                        <span className="detalle-valor">{ animal.peso } kg</span>
                    </div>

                    <div className="detalle-item">
                        <span className="detalle-label">Color:</span>
                        <span className="detalle-valor"> {animal.color }</span>
                    </div>

                    {animal.nivel_energia!==null && (
                        <div className="detalle-item">
                            <span className="detalle-label">Nivel de energia: </span>
                            <span className="detalle-valor">
                                {animal.nivel_energia}
                            </span>
                        </div>
                    )}

                    <div className="detalle-item">
                        <span className="detalle-label">Castrado:</span>
                        <span className="detalle-valor">
                            {animal.castrado ? "Sí" : "No"}
                        </span>
                    </div>

                    <div className="detalle-item">
                        <span className="detalle-label">Vacunado:</span>
                        <span className="detalle-valor">
                            {animal.vacunado ? "Sí" : "No"}
                        </span>
                    </div>

                    {animal.motivo && (
                        <div className="detalle-item">
                            <span className="detalle-label">Motivo:</span>
                            <span className="detalle-valor">{animal.motivo}</span>
                        </div>
                    )}
                    
                    {animal.requisitos_adopcion && (
                        <div className="detalle-item">
                            <span className="detalle-label">
                                Requisitos para la adopción:
                            </span>

                            <ul className="requisitos-lista">
                                {animal.requisitos_adopcion
                                    .split('|')
                                    .map((requisito, index) => (
                                        <li key={index}>{requisito.trim()}</li>
                                    ))}
                            </ul>
                        </div>
                    )}

                    {animal.buen_ninos!==null && (
                        <div className="detalle-item">
                            <span className="detalle-label">Apto con niños: </span>
                            <span className="detalle-valor">
                                {animal.buen_ninos ? "Sí" : "No"}
                            </span>
                        </div>
                    )}

                    {animal.buen_gatos!==null && (
                        <div className="detalle-item">
                            <span className="detalle-label">Apto con gatos: </span>
                            <span className="detalle-valor">
                                {animal.buen_gatos ? "Sí" : "No"}
                            </span>
                        </div>
                    )}
                    
                    {animal.buen_perros!==null && (
                        <div className="detalle-item">
                            <span className="detalle-label">Apto con perros: </span>
                            <span className="detalle-valor">
                                {animal.buen_perros ? "Sí" : "No"}
                            </span>
                        </div>
                    )}

                    {animal.apto_piso!==null && (
                        <div className="detalle-item">
                            <span className="detalle-label">Apto piso: </span>
                            <span className="detalle-valor">{animal.apto_piso}
                            </span>
                        </div>
                    )}

                    {animal.necesita_jardin!==null && (
                        <div className="detalle-item">
                            <span className="detalle-label">Necesita jardín: </span>
                            <span className="detalle-valor">
                                {animal.necesita_jardin ? "Sí" : "No"}
                            </span>
                        </div>
                    )}

                </div>

                {/* COLUMNA DERECHA - Foto y botón */}
                <div className="columna-derecha">
                    <div className="foto-contenedor">
                        <img
                            src={`/imagenes/${animal.fotos}`}
                            alt={animal.nombre}
                        />
                    </div>

                    <button className="btn-adoptar">
                        Adoptar
                    </button>
                </div>

            </div>
        </div>
    );
};

export default MasInfo;