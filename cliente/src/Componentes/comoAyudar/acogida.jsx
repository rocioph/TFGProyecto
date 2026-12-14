import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./acogida.css"
import { provinces, cities } from "all-spanish-cities";
import { FaAmericanSignLanguageInterpreting } from "react-icons/fa";

const Acogida = () => {

    const navigate = useNavigate();

    const [paso, setPaso] = useState(1)
    const siguientPaso = () => setPaso((prev) => prev + 1);
    const anteriorPaso = () => setPaso((prev) => prev - 1);

    const [formData, setFormData] = useState({
        direccion: "",
        codPostal: "",
        provincia: "",
        ciudad: "",
        tipoVivienda: "",
        numeroPiso: "",
        ascensor: false,
        regimen: "",
        permisoCasero: "",
        tieneBalcon: false,
        tieneTerraza: false,
        tienePatio: false, 
        tieneJardin: false, 
        proteccionRedes: "",
        jardinVallado: "",
        accesoCasa: "",
        zonaRestringida: "",
        espacioAislamiento: "",
        tieneAnimales: false,
        //numPerros: 0,
        //numGatos: 0, 
        //sociableMascotas: "",
        //incompatibleCon: [],
        //detallesSociabilidad: ""
        animales: [],
        experienciaAnimales: "",
        animalesConvividos: "",
        experienciaAnimalesEspeciales: "", 
        tipoNecesidadEspecial: "",
        experienciaAnimalesConducta: "", 
        tipoConducta: "",
        solo: "",
        numPersonas: "",
        todosConformes: "",
        alergia: "",
        ninos: "",
        embarazo: "", 
        tipoAlergia: "",
        veterinario: "",
        adminMedicacion: "",
        dispuestoColaborar: "",
        horasSolo: "",
        horasCuidados: "", 
        estimulacion: "",
        paseos: "",
        entrenamiento: "", 
        comida: "", 
        adopcion: "",
        motivoAcogida: "",
        experienciaAcogida: "",
        experienciaAcogidaExplicada: "",
        tiempoAcogida: "", 
        posibleSustituto: "",
        sustituto: "",
        tipoAnimal: "",
        tamanoPreferido: "",
        numAnimales: 1,
        condicionesEspeciales: "",
        edadPreferida: "",
        personalidadPreferida: "",
        generoPreferido: "",
        castrado: ""

    });

    //Obtener todas las provincias españolas ordenadas alfabeticamente
    const listaProvincias = provinces().sort((a,b) => a.name.localeCompare(b.name));

    //Guardar la lista de ciudades, segun la provinicia elegida
    const [listaCiudades, setListaCiudades] = useState([]);

    //estado de errores
    //const [error, setError] = useState(null);
    //const [success, setSuccess] = useState(false);

    //Manejador generico para inputs de texto, select y radio 
    const handleChange = (e) => {
        //propiedades del elemento que acaban de cambiar
        const {name, value, type, checked} = e.target;
        const nuevoValor = type === "checkbox" ? checked: value; 

        setFormData((prev) => {
            const estadoActualizado = {
                ...prev,
                [name]: nuevoValor
            };

            //si cambia la provincia -> limpiamos la ciudad seleccionada
            if(name ==="provincia"){
                estadoActualizado.ciudad="";
            }
            return estadoActualizado;
        });
    };

    // Manejador específico para los checkboxes de array (incompatibilidades)
    const handleCheckboxArray = (e) => {
        const { value, checked } = e.target;
        setFormData((prev) => {
            const lista = prev.incompatibleCon;
            if (checked) {
                return { ...prev, incompatibleCon: [...lista, value] };
            } else {
                return { ...prev, incompatibleCon: lista.filter((item) => item !== value) };
            }
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
    }

    const anadirAnimal = () => {
        setFormData((prev) => ({
            ...prev, 
            animales: [
                ...prev.animales,
                {
                    nombre: "",
                    especie: "",
                    sexo: "",
                    edad: "",
                    esterilizado: false,
                    vacunado: "",
                    microchip: false,
                    enfermedad: false, 
                    detallesEnfermedad: "", 
                    medicacion: false,
                    sociabilidad: "",
                    incompatibilidades: [],
                    detallesSociabilidad: ""
                }
            ]
        }))
    }

    const eliminarAnimal = (index) => {
        setFormData((prev) => ({
            ...prev,
            animales: prev.animales.filter((_, i) => i !== index)
        }));
    };

    //cambiar un dato concreto de un animal 
    const handleAnimalChange = (index, e) => {
        const {name, value} = e.target;

        setFormData((prev) => {

            const animalesActualizados = [...prev.animales];

            animalesActualizados[index] = {
                ...animalesActualizados[index],
                [name]: value
            };

            return{
                ...prev,
                animales: animalesActualizados
            };
        });
    };

    //gestionar las incompatibilidades de cada animal 
    const handleIncompatibilidad = (animalIndex, e) => {
        const {value, checked} = e.target; 

        setFormData((prev) => {
            
            const animalesActualizados = [...prev.animales];
            const animal = animalesActualizados[animalIndex];

            if(checked){
                animal.incompatibilidades = [
                    ...animal.incompatibilidades, 
                    value
                ];
            }else{
                animal.incompatibilidades = animal.incompatibilidades.filter( (item) => item !== value ); 
            }

            return{
                ...prev, 
                animales: animalesActualizados
            };

        });
    };

    //useEffect para filtrar la lista de ciudades cuando cambie la provincia 
    useEffect(() => {
        if(formData.provincia){
            //Buscamos el objeto provincia para obtener su codigo 
            const provEncontrada = listaProvincias.find(p => p.name === formData.provincia);
            
            if(provEncontrada){
                //obtenemos las ciudades asociadas a ese codigo de provincia 
                const ciudadesProvincia = cities({ code_province: provEncontrada.code });
                //ordenar ciudades de forma alfabetica 
                setListaCiudades(ciudadesProvincia.sort((a,b) => a.name.localeCompare(b.name)));
            }
        }else{
            //si reseteamos la provincia, vaciamos el desplegable de ciudades
            setListaCiudades([]);
        }
    }, [formData.provincia])


    return(
        <div className="acogida-container">

            <h1> Rellenar cuestionario para ser casa de acogida </h1>

            {/* Indicador visual de progreso */}
            <div className="progreso-pasos">
                <span className={ paso >= 1 ? "activo" : "" }>1. Ubicación</span>
                <span className={ paso >= 2 ? "activo" : "" }>2. Vivienda</span>
                <span className={ paso >= 3 ? "activo" : "" }>3. Convivencia con otros animales</span>
                <span className={ paso >= 4 ? "activo": ""}>4. Convivencia con otras personas del hogar</span>
                <span className={ paso >= 5 ? "activo": ""}>5. Condiciones de acogida</span>
                <span className={ paso >= 5 ? "activo": ""}>6. Especificación de acogida</span>
            </div>

            <form onSubmit={handleSubmit}>

                {/* PASO 1: UBICACIÓN */}
                {paso === 1 && (
                    <div className="paso-seccion">
                        <h2>Ubicación de la vivienda</h2>

                        <label htmlFor="direccion">Dirección: </label>
                        <input
                            type = "text"
                            name = "direccion"
                            required
                            value={formData.direccion}
                            maxLength={100}
                            onChange={handleChange}
                            placeholder="Nombre y número de la calle"
                            //permite que el navegador sugiera y autorellene la dirección guardada por el usuario
                            autoComplete="street-adress"
                            //evita que envien unicamente espacios en blanco 
                            pattern=".*\S.*"
                        />
                        <br />

                        <label htmlFor="codPostal">Código Postal: </label>
                        <input
                            type = "text"
                            name = "codPostal"
                            required
                            value={formData.codPostal}
                            maxLength={5}
                            onChange={handleChange}
                            pattern="^[0-9]{5}$"
                        />
                        <br />

                        <label htmlFor="provincia">Provincia: </label>
                        <select
                            name="provincia"
                            required
                            value={formData.provincia}
                            onChange={handleChange}
                        >
                            <option value="">-- SELECCIONA UNA PROVINCIA --</option>
                            {listaProvincias.map((prov) => (
                                <option key={prov.code} value={prov.name}>
                                    {prov.name}
                                </option>
                            ))}

                        </select>
                        <br />

                        <label htmlFor="ciudad">Ciudad: </label>
                        <select
                            name="ciudad"
                            required
                            disabled={!formData.provincia}
                            value={formData.ciudad}
                            onChange={handleChange}
                        >
                            <option value="">
                                {formData.provincia ? "-- SELECCIONA UN MUNICIPIO --" : "-- ELIGE PRIMERO UNA PROVINCIA --"}
                            </option>

                            {listaCiudades.map((num) => (
                                <option key={num.code} value={num.name}>
                                    {num.name}
                                </option>
                            ))}
                        </select>
                        <br/>

                        <button type="button" onClick={siguientPaso}>Siguiente</button>

                    </div>
                )}

                {/* PASO 2: LA VIVIENDA */}
                {paso === 2 && (
                    <div className="paso-seccion">
                        <h2>Características de la vivienda</h2>

                        <div className="campo-formulario">
                            <label> Tipo de vivienda: </label>
                            <select name="tipoVivienda" value={formData.tipoVivienda} onChange={handleChange}>
                                <option value="">-- SELECCIONA UNA OPCIÓN --</option>
                                <option value="Piso"> Piso </option>
                                <option value="Casa independiente"> Casa independiente </option>
                                <option value="Chalet"> Chalet </option>
                                <option value="Casa de campo"> Casa de campo </option>
                             </select>
                        </div>

                        {formData.tipoVivienda === "Piso" && (
                            <div className="grupo-campos">
                                <div className="campo-formulario">
                                    <label> Número de piso: </label>
                                    <input
                                        type ="text"
                                        name="numeroPiso"
                                        value={formData.numeroPiso}
                                        onChange={handleChange}
                                        required
                                        placeholder="Ej: Bajo B, 3º A, etc"
                                    />
                                </div>

                                <div className="campo-formulario opcion-checkbox-unica">
                                    <label className="checkbox-label">
                                        El edificio dispone de ascesor
                                        <input
                                            type="checkbox"
                                            name="ascensor"
                                            checked={formData.ascensor}
                                            onChange={handleChange}
                                        />
                                    </label>
                                </div>
                            </div>
                        )}

                        {/* PROPIEDAD O ALQUILER */}
                        <div className="campo-formulario">
                            <label>
                                Régimen de la vivienda
                            </label>
                            <div className="opciones-radio">
                                <label>
                                    <input 
                                        type="radio"
                                        name="regimen"
                                        value="propiedad"
                                        checked={formData.regimen === "propiedad"}
                                        onChange={handleChange}
                                    />
                                    En propiedad
                                </label>
                                <br/>
                                <label>
                                    <input 
                                        type="radio"
                                        name="regimen"
                                        value="alquiler"
                                        checked={formData.regimen === "alquiler"}
                                        onChange={handleChange}
                                    />
                                    En alquiler
                                </label>
                            </div>
                        </div>

                        {formData.regimen === "alquiler" && (
                            <div className="campo-formulario">
                                <label> ¿Tienes autorización explícita del casero para tener animales?</label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="permisoCasero"
                                            value="si"
                                            checked={formData.permisoCasero === "si"}
                                            onChange={handleChange}
                                        />
                                        Sí
                                    </label>
                                    <br/>
                                    <label>
                                        <input
                                            type="radio"
                                            name="permisoCasero"
                                            value="no"
                                            checked={formData.permisoCasero === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>
                                </div>
                            </div>
                        )}

                        {/* ZONAS EXTERIORES */}
                        <div className="campo-formulario">
                            <label> Zonas exteriores (Marca las que correspondan): </label>
                            <div className="opciones-checkbox">
                                <label>
                                    <input
                                        type="checkbox"
                                        name="tieneBalcon"
                                        checked={formData.tieneBalcon}
                                        onChange={handleChange}
                                    />
                                    Balcón
                                </label>
                                <br/>
                                <label>
                                    <input
                                        type="checkbox"
                                        name="tieneTerraza"
                                        checked={formData.tieneTerraza}
                                        onChange={handleChange}
                                    />
                                    Terraza
                                </label>
                                <br/>
                                <label>
                                    <input
                                        type="checkbox"
                                        name="tienePatio"
                                        checked={formData.tienePatio}
                                        onChange={handleChange}
                                    />
                                    Patio
                                </label>
                                <br/>
                                <label>
                                    <input
                                        type="checkbox"
                                        name="tieneJardin"
                                        checked={formData.tieneJardin}
                                        onChange={handleChange}
                                    />
                                    Jardín
                                </label>
                            </div>
                        </div>

                        {/* PROTECCIONES (Solo muestra si hay Balcón o Terraza) */}
                        {(formData.tieneBalcon || formData.tieneTerraza) && (
                            <div className="campo-formulario">
                                <label>
                                    ¿Los balcones y/o terrazas cuentan con redes de protección?
                                </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="proteccionRedes"
                                            value="si"
                                            checked={formData.proteccionRedes === "si"}
                                            onChange={handleChange}
                                        />
                                        Sí
                                    </label>
                                    <br/>
                                    <label>
                                        <input
                                            type="radio"
                                            name="proteccionRedes"
                                            value="no"
                                            checked={formData.proteccionRedes === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>
                                    <br/>
                                    <label>
                                        <input
                                            type="radio"
                                            name="proteccionRedes"
                                            value="dispuesto"
                                            checked={formData.proteccionRedes === "dispuesto"}
                                            onChange={handleChange}
                                        />
                                        Dispuesto a instalarlas
                                    </label>
                                </div>
                            </div>
                        )}

                        {(formData.tienePatio || formData.tieneJardin) && (
                            <div className="campo-formulario">
                                <label>
                                    ¿El patio y/o jardín esta completamente vallado con un muro/valla alto y seguro?
                                </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="jardinVallado"
                                            value="si"
                                            checked={formData.jardinVallado === "si"}
                                            onChange={handleChange}
                                        />
                                        Sí
                                    </label>
                                    <br/>
                                    <label>
                                        <input
                                            type="radio"
                                            name="jardinVallado"
                                            value="no"
                                            checked={formData.jardinVallado === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>
                                    <br/>
                                    <label>
                                        <input
                                            type="radio"
                                            name="jardinVallado"
                                            value="dispuesto"
                                            checked={formData.jardinVallado === "dispuesto"}
                                            onChange={handleChange}
                                        />
                                        Dispuesto a adaptarlo
                                    </label>
                                </div>
                            </div>
                        )}

                        {/* ACCESO A LA CASA */}
                        <div className="campo-formulario">
                            <label>
                                ¿El animal tendrá acceso libre a toda la casa o habrá zonas prohibidas?
                            </label>
                            <div className="opciones-radio">
                                <label>
                                    <input 
                                        type="radio"
                                        name="accesoCasa"
                                        value="total"
                                        checked={formData.accesoCasa === "total"}
                                        onChange={handleChange}
                                    />
                                    Acceso libre a toda la casa
                                </label>
                                <br/>
                                <label>
                                    <input 
                                        type="radio"
                                        name="accesoCasa"
                                        value="restringidoParcial"
                                        checked={formData.accesoCasa === "restringidoParcial"}
                                        onChange={handleChange}
                                    />
                                    Habrá algunas zonas restringidas
                                </label>
                                <br/>
                                <label>
                                    <input 
                                        type="radio"
                                        name="accesoCasa"
                                        value = "restringidoTotal"
                                        checked={formData.accesoCasa === "restringidoTotal"}
                                        onChange={handleChange}
                                    />
                                    No podrá acceder dentro de casa
                                </label>
                            </div>
                        </div>

                        {formData.accesoCasa === "restringidoParcial" && (
                            <div className="campo-formulario">
                                <label>
                                    Indica que zonas estarán prohibidas por el animal y el motivo
                                </label>
                                <br/>

                                <textarea
                                    type = "text"
                                    name="zonaRestringida"
                                    placeholder="No podrá entrar a los dormitorios por alergía de algún familiar"
                                    value={formData.zonaRestringida}
                                    onChange={handleChange}
                                    rows="3"
                                >
                                </textarea>
                            </div>
                        )}

                        {/* ZONA DE AISLAMIENTO */}
                        <div className="campo-formulario">
                            <label>¿Dispones de una habitación o espacio tranquilo donde aislar al animal si fuera necesario por motivos médicos o de adaptación?</label>
                            <div className="opciones-radio">
                                <label>
                                    <input
                                        type="radio"
                                        name="espacioAislamiento"
                                        value="si"
                                        checked={formData.espacioAislamiento === "si"}
                                        onChange={handleChange}
                                    />
                                    Sí
                                </label>
                                <br/>

                                <label>
                                    <input
                                        type="radio"
                                        name="espacioAislamiento"
                                        value="no"
                                        checked={formData.espacioAislamiento === "no"}
                                        onChange={handleChange}
                                    />
                                    No
                                </label>
                            </div>
                        </div>

                        <button type="button" onClick={anteriorPaso}>Volver</button>
                        <button type="button" onClick={siguientPaso}>Siguiente</button>

                    </div>
                )}

                {/* PASO 3: FINAL Y ENVÍO */}
                {paso === 3 && (
                    <div className="paso-seccion">
                        <h2>Convivencia con otros animales</h2>
                        <div className="campo-formulario">
                            <label>¿Tienes animales en casa?</label>
                            <div className="opciones-radio">
                                <label>
                                    <input
                                        type="radio"
                                        name="tieneAnimales"
                                        value="si"
                                        checked={formData.tieneAnimales === "si"}
                                        onChange={handleChange}
                                    />
                                    Sí
                                </label>
                                <br/>

                                <label>
                                    <input
                                        type="radio"
                                        name="tieneAnimales"
                                        value="no"
                                        checked={formData.tieneAnimales === "no"}
                                        onChange={(e) => {
                                            handleChange(e);

                                            if(e.target.value === "no"){
                                                setFormData((prev) => ({
                                                    ...prev, 
                                                    animales: []
                                                }));
                                            }
                                        }}
                                    />
                                    No
                                </label>
                            </div>
                        </div>

                        {formData.tieneAnimales ==="si" && (
                            <div className="animal-formulario-container">
                                <h3> Indica los animales que viven contigo </h3>
                                
                                <p>
                                    Necesitamos conocer algunos datos de tus animales para poder valorar que animales prodian convivir adecuadamente con ellos.
                                </p>

                                {/* FICHA DE ANIMALES */}
                                {formData.animales.map((animal, index) => (
                                    
                                    <div
                                        className="animal-formulario-card"
                                        key = {index}
                                    >
                                        <div className="animal-formulario-card-header">

                                            <h3> Animal { index + 1 } </h3>

                                            <button 
                                                type = "button"
                                                onClick={() => eliminarAnimal(index)}
                                            >
                                                Eliminar
                                            </button>
                                        </div>

                                        <div className="campo-formulario">

                                            <label> Nombre: </label>

                                            <input
                                                type="text"
                                                name="nombre"
                                                value={animal.nombre}
                                                required
                                                maxLength={20}
                                                onChange={(e) => 
                                                    handleAnimalChange(index, e)
                                                }
                                            />
                                        </div>

                                        {/* ESPECIE //<div></div> */}
                                        <div className="campo-formulario">

                                            <label> Especie: </label>

                                            <select
                                                name = "especie"
                                                value = {animal.especie}
                                                onChange={(e) => 
                                                    handleAnimalChange(index, e)
                                                }
                                                required
                                            >
                                                
                                                <option value="">-- SELECCIONA UNA ESPECIE --</option>
                                                <option value="perro"> Perro </option>
                                                <option value="gato"> Gato </option>

                                            </select>

                                        </div>

                                        {/* SEXO //<div></div> */}
                                        <div className="campo-formulario">

                                            <label> Sexo: </label>

                                            <select
                                                name="sexo"
                                                value={animal.sexo}
                                                onChange={(e) => 
                                                    handleAnimalChange(index, e)
                                                }
                                                required
                                            >
                                                <option value="">-- SELECCIONA UN GÉNERO --</option>
                                                <option value="macho"> Macho </option>
                                                <option value="hembra"> Hembra </option>

                                            </select>

                                        </div>

                                        

                                        {/* EDAD //<div></div> */}
                                        <div className="campo-formulario">

                                            <label> Edad: </label>

                                            <input
                                                type="text"
                                                name="edad"
                                                value={animal.edad}
                                                onChange={(e) => 
                                                    handleAnimalChange(index, e)
                                                }
                                                placeholder="3 años/3 meses"
                                                required
                                            />

                                        </div>
                                        
                                        {/* ESTERILIZADO <div></div>*/}
                                        <div className="campo-formulario">
                                                <label> Esterilizado: </label>
                                                <input
                                                    type="checkbox"
                                                    name="esterilizado"
                                                    checked={animal.esterilizado}
                                                    onChange={(e) =>
                                                        handleAnimalChange(index, e)
                                                    }
                                                />
                                        </div>

                                        {/* VACUNACIÓN <div></div>*/}
                                        <div className="campo-formulario">

                                            <label> ¿Está correctamente vacunado/a? </label>
                                            
                                            <div className="opciones-radio">

                                                <label>
                                                    <input
                                                        type="radio"
                                                        name={`vacunado-${index}`}
                                                        value="si"
                                                        checked={animal.vacunado === "si"}
                                                        onChange={(e) =>
                                                            handleAnimalChange(index, {
                                                                target: {
                                                                    name: "vacunado",
                                                                    value: e.target.value
                                                                }
                                                            })
                                                        }
                                                    />
                                                    Sí
                                                </label>
                                                <br/>

                                                <label>
                                                    <input
                                                        type="radio"
                                                        name={`vacunado-${index}`}
                                                        value="no"
                                                        checked={animal.vacunado === "no"}
                                                        onChange={(e) =>
                                                            handleAnimalChange(index, {
                                                                target: {
                                                                    name: "vacunado",
                                                                    value: e.target.value
                                                                }
                                                            })
                                                        }
                                                    />
                                                    No
                                                </label>
                                                <br/>

                                                <label>
                                                    <input
                                                        type="radio"
                                                        name={`vacunado-${index}`}
                                                        value="parcial"
                                                        checked={animal.vacunado === "parcial"}
                                                        onChange={(e) =>
                                                            handleAnimalChange(index, {
                                                                target: {
                                                                    name: "vacunado",
                                                                    value: e.target.value
                                                                }
                                                            })
                                                        }
                                                    />
                                                    Parcial
                                                </label>

                                            </div>
                                            
                                        </div>

                                        {/* MICROCHIP <div></div>*/}
                                        <div className="campo-formularioo">

                                            <label> Microchip: </label>

                                            <input 
                                                type="checkbox"
                                                name="microchip"
                                                checked={animal.microchip}
                                                onChange={(e) => 
                                                    handleAnimalChange(index, {
                                                        target: {
                                                            name: "microchip",
                                                            value: e.target.value
                                                        }
                                                    })
                                                }
                                            />
                                            
                                        </div>
                                        
                                        {/* ENFERMEDADES <div></div>*/}
                                        <div className="campo-formulario">

                                            <label> Enfermedad, alergía y/o condición médica: </label>
                                            <input
                                                type="checkbox"
                                                name="enfermedad"
                                                checked={animal.enfermedad}
                                                onChange={(e) => 
                                                    handleAnimalChange(index, {
                                                        target: {
                                                            name: "enfermedad",
                                                            value: e.target.value
                                                        }
                                                    })
                                                }
                                            />

                                        </div>
                                            
                                        {/* DETALLES ENFERMEDAD <div></div>*/}
                                        {animal.enfermedad && (

                                            <div className="campo-formulario">

                                                <label> Describe brevemente la enfermedad o condición médica: </label>

                                                <textarea 
                                                    name="detallesEnfermedad"
                                                    value={animal.detallesEnfermedad}
                                                    onChange={(e) => 
                                                        handleAnimalChange(index, e)
                                                    }
                                                    rows={3}
                                                    required
                                                />

                                            </div>

                                        )}

                                        {/* MEDICACIÓN <div></div>*/}
                                        <div className="campo-formulario">

                                            <label> Medicación: </label>

                                            <input
                                                type="checkbox"
                                                name="medicacion"
                                                value={animal.medicacion}
                                                onChange={(e) => 
                                                    handleAnimalChange(index, e)
                                                }
                                            />
                                        </div>

                                        {/* SOCIABILIDAD <div></div>*/}
                                        <div className="campo-formulario">

                                            <label> Comportamiento con otros animales: </label>

                                            <div className="opciones-radio">

                                                <label>
                                                    <input
                                                        type="radio"
                                                        name={`sociabilidad-${index}`}
                                                        value="sociable"
                                                        checked={animal.sociabilidad === "sociable"}
                                                        onChange={(e) =>
                                                            handleAnimalChange(index, {
                                                                target: {
                                                                    name: "sociabilidad",
                                                                    value: e.target.value
                                                                }
                                                            })
                                                        }
                                                    />
                                                    Es sociable con otros animales
                                                </label>
                                                <br/>

                                                <label>
                                                    <input
                                                        type="radio"
                                                        name={`sociabilidad-${index}`}
                                                        value="depende"
                                                        checked={animal.sociabilidad === "depende"}
                                                        onChange={(e) =>
                                                            handleAnimalChange(index, {
                                                                target: {
                                                                    name: "sociabilidad",
                                                                    value: e.target.value
                                                                }
                                                            })
                                                        }
                                                    />
                                                    Presenta algunas incompatibilidades
                                                </label>
                                                <br/>

                                                <label>
                                                    <input
                                                        type="radio"
                                                        name={`sociabilidad-${index}`}
                                                        value="no"
                                                        checked={animal.sociabilidad === "no"}
                                                        onChange={(e) =>
                                                            handleAnimalChange(index, {
                                                                target: {
                                                                    name: "sociabilidad",
                                                                    value: e.target.value
                                                                }
                                                            })
                                                        }
                                                    />
                                                    No suele llevarse bien
                                                </label>

                                            </div>

                                        </div>

                                        {/* INCOMPATIBILIDADES <div></div>*/}
                                        {(animal.sociabilidad === "depende" || animal.sociabilidad === "no") && (

                                            <div className="campo-formulario">

                                                <label>
                                                    ¿Con qué animales puede presentar incompatibilidades?
                                                </label>

                                                <div className="opciones-checkbox">

                                                    <label>
                                                        <input
                                                            type="checkbox"
                                                            value="perros_machos"
                                                            checked={animal.incompatibilidades.includes("perros_machos")}
                                                            onChange={(e) =>
                                                                handleAnimalChange(index, e)
                                                            }
                                                        />
                                                        Perros macho
                                                    </label>
                                                    <br/>

                                                    <label>
                                                        <input
                                                            type="checkbox"
                                                            value="perros_hembras"
                                                            checked={animal.incompatibilidades.includes("perros_hembras")}
                                                            onChange={(e) =>
                                                                handleAnimalChange(index, e)
                                                            }
                                                        />
                                                        Perros hembras
                                                    </label>
                                                    <br/>

                                                    <label>
                                                        <input
                                                            type="checkbox"
                                                            value="gatos_macho"
                                                            checked={animal.incompatibilidades.includes("gatos_macho")}
                                                            onChange={(e) =>
                                                                handleAnimalChange(index, e)
                                                            }
                                                        />
                                                        Gatos macho
                                                    </label>
                                                    <br/>

                                                    <label>
                                                        <input
                                                            type="checkbox"
                                                            value="gatos_hembra"
                                                            checked={animal.incompatibilidades.includes("gatos_hembra")}
                                                            onChange={(e) =>
                                                                handleAnimalChange(index, e)
                                                            }
                                                        />
                                                        Gatos hembra
                                                    </label>
                                                    <br/>

                                                    <label>
                                                        <input
                                                            type="checkbox"
                                                            value="cachorros"
                                                            checked={animal.incompatibilidades.includes("cachorros")}
                                                            onChange={(e) =>
                                                                handleAnimalChange(index, e)
                                                            }
                                                        />
                                                        Cachorros y/o animales jóvenes
                                                    </label>
                                                    <br/>

                                                    <label>
                                                        <input
                                                            type="checkbox"
                                                            value="animales_mayores"
                                                            checked={animal.incompatibilidades.includes("animales_mayores")}
                                                            onChange={(e) =>
                                                                handleAnimalChange(index, e)
                                                            }
                                                        />
                                                        Animales mayores
                                                    </label>

                                                </div>

                                                <label> Explicación o detalles adiccionales sobre su comportamiento: </label>
                                                <textarea 
                                                    name="detallesSociabilidad"
                                                    value={animal.detallesSociabilidad}
                                                    onChange={(e) => 
                                                        handleAnimalChange(index, e)
                                                    }
                                                    rows="3"
                                                    placeholder="Se lleva bien con hembras pero no con machos"
                                                />
                                                
                                            </div>
                                        )}

                                        









                                    </div>
                                ))}
                               
                            </div>
                        )}
                        
                        {formData.tieneAnimales === "no" && (

                            <div className="grupo-campos">

                                <div className="campo-formulario">

                                    <span> ¿Has tenido animales anteriormente o algún tipo de experiencia cuidando animales? </span>

                                    <div className="opciones-radio">
                                        <label>
                                            <input
                                                type="radio"
                                                name="experienciaAnimales"
                                                value="si"
                                                checked={formData.experienciaAnimales === "si"}
                                                onChange={handleChange}
                                            />
                                            Si
                                        </label>
                                        <br/>

                                        <label>
                                            <input
                                                type="radio"
                                                name="experienciaAnimales"
                                                value="no"
                                                checked={formData.experienciaAnimales === "no"}
                                                onChange={handleChange}
                                            />
                                            No
                                        </label>
                                    </div>

                                </div>

                            </div>
                        )}

                        {(formData.experienciaAnimales === "si") && (
                            <div className="grupo-campos">
                                
                                <div className="campo-formulario">
                                    <label> ¿Con que animales has convivido o has tenido experiencias cuidandolos?</label>
                                    <select name="animalesConvividos" value={formData.animalesConvividos} onChange={handleChange}>
                                        <option value="">-- SELECCIONA UNA OPCIÓN --</option>
                                        <option value="perro"> Perro </option>
                                        <option value="gato"> Gato </option>
                                        <option value="ambos"> Ambos </option>
                                    </select>
                                </div>

                                <div className="campo-formulario">
                                    <label> ¿Tienes experiencia cuidando animales con necesidades especiales o algún tipo de enfermedad? </label>
                                    <div className="opciones-radio">
                                        <label>
                                            <input
                                                type="radio"
                                                name="experienciaAnimalesEspeciales"
                                                value="si"
                                                checked={formData.experienciaAnimalesEspeciales === "si"}
                                                onChange={handleChange}
                                            />
                                            Si
                                        </label>
                                        <br/>
                                        
                                        <label>
                                            <input
                                                type="radio"
                                                name="experienciaAnimalesEspeciales"
                                                value="no"
                                                checked={formData.experienciaAnimalesEspeciales === "no"}
                                                onChange={handleChange}
                                            />
                                            No
                                        </label>
                                        
                                    </div>
                                    
                                </div>

                                {(formData.experienciaAnimalesEspeciales === "si") && (
                                    <div className="campo-formulario">
                                        <label> Explica con que tipo de necesidad especial o enfermedad has tenido experiencia: </label>
                                        <br/>
                                        <textarea
                                            type="text"
                                            name="tipoNecesidadEspecial"
                                            value={formData.tipoNecesidadEspecial}
                                            onChange={handleChange}
                                            rows="4"
                                            placeholder="Tuve un perro ciego y un cachorro con la enfermedad del parvovirus"
                                        >
                                        </textarea>
                                    </div>
                                )}

                                <div className="campo-formulario">
                                    <label> ¿Has tenido perros con problemas de conducta o sociabilización ? </label>
                                    <div className="opciones-radio">
                                        <label>
                                            <input
                                                type="radio"
                                                name="experienciaAnimalesConducta"
                                                value="si"
                                                checked={formData.experienciaAnimalesConducta === "si"}
                                                onChange={handleChange}
                                            />
                                            Sí
                                        </label>
                                        <br/>

                                        <label>
                                            <input
                                                type="radio"
                                                name="experienciaAnimalesConducta"
                                                value="no"
                                                checked={formData.experienciaAnimalesConducta === "no"}
                                                onChange={handleChange}
                                            />
                                            No
                                        </label>
                                    </div>

                                </div>

                                {(formData.experienciaAnimalesConducta === "si") && (
                                    <div className="campo-formulario">
                                        <label> Explica que tipo de problemas de conducta o sociabilización: </label>
                                        <textarea
                                            type="text"
                                            name="tipoConducta"
                                            value={formData.tipoConducta}
                                            onChange={handleChange}
                                            rows="4"
                                            placeholder="Perros macho con problemas de sociabilización por dominancia"
                                        >
                                        </textarea>
                                    </div>
                                )}

                            </div>
                        )}

                        <button type="button" onClick={anadirAnimal}> Añadir otro animal</button>
                        <button type="buttonm" onClick={siguientPaso}>Siguiente</button>
                        <button type="button" onClick={anteriorPaso}>Volver</button>

                    </div>
                )}



                
                {/* PASO 4: CONVIVENCIA CON OTRAS PERSONAS DEL HOGAR */}
                {paso === 4 && (
                    <div className="paso-seccion">

                        <h2> Convivencia con otras personas del hogar</h2>

                        <div className="grupo-campos">

                            <div className="campo-formulario">
                                <label> ¿Vives solo? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="solo"
                                            value="si"
                                            checked={formData.solo === "si"}
                                            onChange={handleChange}
                                        />
                                        Si
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="solo"
                                            value="no"
                                            checked={formData.solo === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>
                                </div>
                            </div>

                            {(formData.solo === "no") && (
                                <div className="campo-formulario">
                                    <label> ¿Cuántas personas viven habitualmente en la vivienda? </label>
                                    <input
                                        type="number"
                                        name="numPersonas"
                                        value={formData.numPersonas}
                                        min={1}
                                        onChange={handleChange}
                                    />
                                </div>
                            )}

                            <div className="campo-formulario">
                                <label> ¿Todas están de acuerdo con la acogida? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="todosConformes"
                                            value="si"
                                            checked={formData.todosConformes === "si"}
                                            onChange={handleChange}
                                        />
                                        Sí
                                    </label>
                                    <br/>
                                    
                                    <label>
                                        <input
                                            type="radio"
                                            name="todosConformes"
                                            value="no"
                                            checked={formData.todosConformes === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>
                                </div>
                            </div>

                            <div className="campo-formulario">
                                <label> ¿Hay alguna persona alergica a los animales? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="alergia"
                                            value="si"
                                            checked={formData.alergia === "si"}
                                            onChange={handleChange}
                                        />
                                        Si
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="alergia"
                                            value="no"
                                            checked={formData.alergia === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>
                                </div>
                            </div>

                            {(formData.alergia === "si") && (
                                <div className="campo-formulario">
                                    <label> ¿A que animal le tiene alergia? </label>
                                    <select name="tipoAlergia" value={formData.tipoAlergia} onChange={handleChange}>
                                        <option value="">-- SELECCIONA UNA OPCIÓN --</option>
                                        <option value="perro"> Perro </option>
                                        <option value="gato"> Gato </option>
                                        <option value="noSabe"> No lo sabe </option>
                                    </select>
                                </div>
                                
                            )}
                            
                            {/* No asignar un perro con problemas de conducta a una vivienda donde viven dos adultos que a una vivienda con niños pequeños */}
                            <div className="campo-formulario">
                                <label> ¿Hay niños (menores de edad) en la vivienda? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="ninos"
                                            value="si"
                                            checked={formData.ninos === "si"}
                                            onChange={handleChange}
                                        />
                                        Si
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="ninos"
                                            value="no"
                                            checked={formData.ninos === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>
                                </div>
                            </div>

                            <div className="campo-formulario">
                                <label></label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="embarazo"
                                            value="si"
                                            checked={formData.embarazo === "si"}
                                            onChange={handleChange}
                                        />
                                        Si
                                    </label>
                                    <br/>
                                    <label>
                                        <input
                                            type="radio"
                                            name="embarazo"
                                            value="no"
                                            checked={formData.embarazo === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>
                                </div>
                            </div>
                        </div>

                        <button type="button" onClick={siguientPaso}> Siguiente </button>
                        <button type="button" onClick={anteriorPaso}> Anterior </button>

                    </div>

                )}

                {/* PASO 5: CONDICIONES DE LA ACOGIDA */}
                
                {paso === 5 && (
                    <div className="paso-seccion">

                        <h2> Condiciones de la acogida</h2>
                        
                        <div className="grupo-campos"> {/* DEBERIA REVISAR NOMBRE PORQUE CREO QUE INVENTADO --> ESTAN SOLO EN EL PASO 4 */}
                            
                            <div className="campo-formulario">

                                <label> ¿Estarias dispuesto/a a llevar al animal al veterinario cuando sea necesario? </label>

                                <label>
                                    <input
                                        type="radio"
                                        name="veterinario"
                                        value="si"
                                        checked={formData.veterinario === "si"}
                                        onChange={handleChange}
                                    />
                                    Si
                                </label>
                                <br/>

                                <label>
                                    <input 
                                        type="radio"
                                        name="veterinario"
                                        value="no"
                                        checked={formData.veterinario === "no"}
                                        onChange={handleChange}
                                    />
                                    No
                                </label>

                            </div>

                            <div className="campo-formulario"> 
                                <label> ¿Estarias dispuesto/a administrar medicación si fuera necesario? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="adminMedicacion"
                                            value="si"
                                            checked={formData.adminMedicacion === "si"}
                                            onChange={handleChange}
                                        />
                                        Si
                                    </label>
                                    <br/>
                                
                                    <label>
                                        <input
                                            type="radio"
                                            name="adminMedicacion"
                                            value="no"
                                            checked={formData.adminMedicacion === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>
                                </div>
                                
                            </div>

                            <div className="campo-formulario">
                                <label> ¿Estarias dispuesto/a a colaborar con las indicaciones de la protectora durante la acogida? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="dispuestoColaborar"
                                            value="si"
                                            checked={formData.dispuestoColaborar === "si"}
                                            onChange={handleChange}
                                        />
                                        Si
                                    </label>
                                    <br/>
                                
                                    <label>
                                        <input
                                            type="radio"
                                            name="dispuestoColaborar"
                                            value="no"
                                            checked={formData.dispuestoColaborar === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>
                                </div>
                           </div>

                           <div className="campo-formulario"> 
                                <label> ¿Cuánto tiempo pasaría aproximadamente el animal solo en casa durante un día normal? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="horasSolo"
                                            value="<2"
                                            checked={formData.horasSolo === "<2"}
                                            onChange={handleChange}
                                        />
                                        Menos de 2 horas
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="horasSolo"
                                            value="2-4"
                                            checked={formData.horasSolo === "2-4"}
                                            onChange={handleChange}
                                        />
                                        2-4 horas
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="horasSolo"
                                            value="4-6"
                                            checked={formData.horasSolo === "4-6"}
                                            onChange={handleChange}
                                        />
                                        4-6 horas
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="horasSolo"
                                            value="8"
                                            checked={formData.horasSolo === "8"}
                                            onChange={handleChange}
                                        />
                                        8 horas
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="horasSolo"
                                            value=">8"
                                            checked={formData.horasSolo === ">8"}
                                            onChange={handleChange}
                                        />
                                        Más de 8 horas
                                    </label>
                                    
                                </div>
                            </div>

                            <div className="campo-formulario"> 
                                <label> ¿Cuánto tiempo puedes dedicar diariamente al cuidado y atención del animal? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="horasCuidados"
                                            value="<1"
                                            checked={formData.horasCuidados === "<1"}
                                            onChange={handleChange}
                                        />
                                        Menos de 1 hora
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="horasCuidados"
                                            value="1-2"
                                            checked={formData.horasCuidados === "1-2"}
                                            onChange={handleChange}
                                        />
                                        Entre 1 y 2 horas
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="horasCuidados"
                                            value="2-4"
                                            checked={formData.horasCuidados === "2-4"}
                                            onChange={handleChange}
                                        />
                                        Entre 2 y 4 horas
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="horasCuidados"
                                            value=">3"
                                            checked={formData.horasCuidados === ">4"}
                                            onChange={handleChange}
                                        />
                                        Más de 4 horas
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="horasCuidados"
                                            value="depende"
                                            checked={formData.horasCuidados === "depende"}
                                            onChange={handleChange}
                                        />
                                        Depende del día
                                    </label>
                                    
                                </div>
                            </div>
                            
                            <div className="campo-formulario"> 
                                <label> ¿Qué nivel de actividad física y estimulación puedes ofrecer al animal? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="estimulacion"
                                            value="baja"
                                            checked={formData.estimulacion === "baja"}
                                            onChange={handleChange}
                                        />
                                        Baja: paseos tranquilos y juegos suaves
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="estimulacion"
                                            value="moderada"
                                            checked={formData.estimulacion === "moderada"}
                                            onChange={handleChange}
                                        />
                                        Moderada: paseos diarios y sesiones de juego
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="estimulacion"
                                            value="alta"
                                            checked={formData.estimulacion === "alta"}
                                            onChange={handleChange}
                                        />
                                        Alta: paseos largos, ejercicio y juegos frecuentes
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="estimulacion"
                                            value="muyAlta"
                                            checked={formData.estimulacion === "muyAlta"}
                                            onChange={handleChange}
                                        />
                                        Muy alta: actividad física intensa, entrenamiento y estimulación frecuente
                                    </label>
                                    
                                </div>
                            </div>

                            <div className="campo-formulario"> 
                                <label> ¿Estarías dispuesto/a a realizar actividades adicionales que pueda necesitar el animal, como entrenamientos para mejorar su socialización, estimulación mental, etc? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="entrenamiento"
                                            value="si"
                                            checked={formData.entrenamiento === "si"}
                                            onChange={handleChange}
                                        />
                                        Si
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="entrenamiento"
                                            value="no"
                                            checked={formData.entrenamiento === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>

                                </div>
                            </div>

                            <div className="campo-formulario"> 
                                <label> ¿Estarías dispuesto/a a comprarle tu la comida al animal? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="comida"
                                            value="si"
                                            checked={formData.comida === "si"}
                                            onChange={handleChange}
                                        />
                                        Si
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="comida"
                                            value="no"
                                            checked={formData.comida === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>

                                </div>
                            </div>

                            {/* La acogida con opción a adopción permite conocer al animal y valorar si existe una buena compatibilidad. La adopción estará sujeta al proceso y criterios de la protectora */}
                            <div className="campo-formulario"> 
                                <label> ¿Quieres hacer una acogida con opción a adopción? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="adopcion"
                                            value="si"
                                            checked={formData.adopcion === "si"}
                                            onChange={handleChange}
                                        />
                                        Si, sería una posibilidad
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="adopcion"
                                            value="no"
                                            checked={formData.adopcion === "no"}
                                            onChange={handleChange}
                                        />
                                        No es posible
                                    </label>

                                </div>
                            </div>

                            <div className="campo-formulario"> 
                                <label> ¿Por qué quieres ser casa de acogida? </label>
                                <textarea
                                    type = "text"
                                    name="motivoAcogida"
                                    value={formData.motivoAcogida}
                                    onChange={handleChange}
                                    rows="3"
                                >
                                </textarea>
                            </div>

                            <div className="campo-formulario"> 
                                <label> ¿Tienes experiencia como casa de acogida? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="experienciaAcogida"
                                            value="si"
                                            checked={formData.experienciaAcogida === "si"}
                                            onChange={handleChange}
                                        />
                                        Si
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="experienciaAcogida"
                                            value="no"
                                            checked={formData.experienciaAcogida === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>

                                </div>
                            </div>

                            {(formData.experienciaAcogida === "si") && (
                                <div className="campo-formulario"> 
                                    <label> ¿Cómo fue tu experiencia como casa de acogida? </label>
                                    <textarea
                                        type = "text"
                                        name="experienciaAcogidaExplicada"
                                        value={formData.experienciaAcogidaExplicada}
                                        onChange={handleChange}
                                        rows="3"
                                        maxLength={200}
                                    >
                                    </textarea>
                                </div>
                            )}

                            <div className="campo-formulario"> 
                                <label> ¿Durante cuánto tiempo podrías mantener al animal en acogida? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input 
                                            type="radio"
                                            name="tiempoAcogida"
                                            value="<1"
                                            checked={formData.tiempoAcogida === "<1"}
                                            onChange={handleChange}
                                        />
                                        Menos de un mes
                                    </label>
                                    <br/>

                                    <label>
                                        <input 
                                            type="radio"
                                            name="tiempoAcogida"
                                            value="1-3"
                                            checked={formData.tiempoAcogida === "1-3"}
                                            onChange={handleChange}
                                        />
                                        Entre 1 y 3 meses
                                    </label>
                                    <br/>

                                    <label>
                                        <input 
                                            type="radio"
                                            name="tiempoAcogida"
                                            value="3-6"
                                            checked={formData.tiempoAcogida === "3-6"}
                                            onChange={handleChange}
                                        />
                                        Entre 3 y 6 meses
                                    </label>
                                    <br/>

                                    <label>
                                        <input 
                                            type="radio"
                                            name="tiempoAcogida"
                                            value=">6"
                                            checked={formData.tiempoAcogida === ">6"}
                                            onChange={handleChange}
                                        />
                                        Más de 6 meses
                                    </label>
                                    <br/>

                                    <label>
                                        <input 
                                            type="radio"
                                            name="tiempoAcogida"
                                            value="indefinido"
                                            checked={formData.tiempoAcogida === "indefinido"}
                                            onChange={handleChange}
                                        />
                                        Indefinidamente hasta encontrar adopción
                                    </label>

                                </div>
    
                            </div>

                            <div className="campo-formulario"> 
                                <label> Si en algún momento no pudieras hacerte cargo del animal durante unos días (por ejemplo, por un viaje), ¿tendrías una alternativa para su cuidado? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input 
                                            type="radio"
                                            name="posibleSustituto"
                                            value="si"
                                            checked={formData.posibleSustituto === "si"}
                                            onChange={handleChange}
                                        />
                                        Si, una persona de confianza podría hacerse cargo
                                    </label>
                                    <br/>

                                    <label>
                                        <input 
                                            type="radio"
                                            name="posibleSustituto"
                                            value="dispuesto"
                                            checked={formData.posibleSustituto === "dispuesto"}
                                            onChange={handleChange}
                                        />
                                        Si, estaria dispuesto/a a pagar una residencia o cuidador/a de animales
                                    </label>

                                    <label>
                                        <input 
                                            type="radio"
                                            name="posibleSustituto"
                                            value="no"
                                            checked={formData.posibleSustituto === "no"}
                                            onChange={handleChange}
                                        />
                                        No, tendría que volver temporalmente a la protectora
                                    </label>
                                    
                                </div>
    
                            </div>

                            {(formData.posibleSustituto === "si") && (
                                <div className="campo-formulario"> 
                                    <label> ¿Que relación tiene contigo esa persona? </label>
                                    <div className="opciones-radio">
                                        <label>
                                            <input 
                                                type="radio"
                                                name="sustituto"
                                                value="pareja"
                                                checked={formData.sustituto === "pareja"}
                                                onChange={handleChange}
                                            />
                                            Pareja
                                        </label>
                                        <br/>

                                        <label>
                                            <input 
                                                type="radio"
                                                name="sustituto"
                                                value="familiar"
                                                checked={formData.sustituto === "familiar"}
                                                onChange={handleChange}
                                            />
                                            Familiar
                                        </label>

                                        <label>
                                            <input 
                                                type="radio"
                                                name="sustituto"
                                                value="amigo"
                                                checked={formData.sustituto === "amigo"}
                                                onChange={handleChange}
                                            />
                                            Amigo
                                        </label>
                                        <br/>
 
                                        <label>
                                            <input 
                                                type="radio"
                                                name="sustituto"
                                                value="companeroPiso"
                                                checked={formData.sustituto === "companeroPiso"}
                                                onChange={handleChange}
                                            />
                                            Compañero/a de piso
                                        </label>
                                        <br/>

                                        <label>
                                            <input 
                                                type="radio"
                                                name="sustituto"
                                                value="otro"
                                                checked={formData.sustituto === "otro"}
                                                onChange={handleChange}
                                            />
                                            Compañero/a de piso
                                        </label>
                                        
                                    </div>
        
                                </div>
                            )}
                            

                        </div>

                        <button type="button" onClick={siguientPaso}> Siguiente </button>
                        <button type="button" onClick={anteriorPaso}> Anterior </button>

                    </div>
                )}

                {/* ESPECIFICACIÓN DE LA ACOGIDA */}
                {(paso === 6) && (
                    <div className="paso-seccion">
                        <h2> Especificación de la acogida </h2>

                        <div className="grupo-campos">

                            <div className="campo-formulario">
                                <label> ¿Cuantos animales puedes acoger? </label>
                                <input
                                    type="number"
                                    name="numAnimales"
                                    value={formData.numAnimales}
                                    onChange={handleChange}
                                    min={1}
                                    required
                                />
                            </div>

                            <div className="campo-formulario">
                                <label> ¿Que tipo de animal quieres/puedes acoger? </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input 
                                            type="radio"
                                            name="tipoAnimal"
                                            value="perro"
                                            checked={formData.tipoAnimal === "perro"}
                                            onChange={handleChange}
                                        />
                                        Perro
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="tipoAnimal"
                                            value="gato"
                                            checked={formData.tipoAnimal === "gato"}
                                            onChange={handleChange}
                                        />
                                        Gato
                                    </label>
                                    <br/>

                                    <label>
                                        <input 
                                            type="radio"
                                            name="tipoAnimal"
                                            value="indiferente"
                                            checked={formData.tipoAnimal === "indiferente"}
                                            onChange={handleChange}
                                        />
                                        Indiferente, me da igual cual adoptar
                                    </label>
                                    
                                </div>
                            </div>

                            {(formData.tipoAnimal === "perro" || formData.tipoAnimal === "indiferente") && (
                                <div className="campo-formulario">
                                    <label> Tamaño del perro: </label>
                                    <div className="opciones-radio">
                                        <label>
                                            <input
                                                type="radio"
                                                name="tamanoPreferido"
                                                value="pequeno"
                                                checked={formData.tamanoPreferido === "pequeno"}
                                                onChange={handleChange}
                                            />
                                            Muy pequeño/pequeño
                                        </label>
                                        <br/>

                                        <label>
                                            <input
                                                type="radio"
                                                name="tamanoPreferido"
                                                value="mediano"
                                                checked={formData.tamanoPreferido === "mediano"}
                                                onChange={handleChange}
                                            />
                                            Mediano
                                        </label>
                                        <br/>

                                        <label>
                                            <input
                                                type="radio"
                                                name="tamanoPreferido"
                                                value="grande"
                                                checked={formData.tamanoPreferido === "grande"}
                                                onChange={handleChange}
                                            />
                                            Muy grande/Grande
                                        </label>
                                        <br/>

                                        <label>
                                            <input
                                                type="radio"
                                                name="tamanoPreferido"
                                                value="indiferente"
                                                checked={formData.tamanoPreferido === "indiferente"}
                                                onChange={handleChange}
                                            />
                                            Me da igual el tamaño
                                        </label>

                                    </div>
                                </div>
                            )}

                            <div className="campo-formulario"> 
                                <label> Condiciones de animales dispuestos a acoger: </label> 
                                <div className="opciones-radio">
                                    <label>
                                        <input 
                                            type="checkbox"
                                            name="condicionesEspeciales"
                                            checked={formData.condicionesEspeciales}
                                            onChange={handleChange}
                                        />
                                        Lactantes
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="checkbox"
                                            name="condicionesEspeciales"
                                            checked={formData.condicionesEspeciales}
                                            onChange={handleChange}
                                        />
                                        Problemas de conducta o comportamientos
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="checkbox"
                                            name="condicionesEspeciales"
                                            checked={formData.condicionesEspeciales}
                                            onChange={handleChange}
                                        />
                                        Enfermo o condiciones especiales
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="checkbox"
                                            name="condicionesEspeciales"
                                            checked={formData.condicionesEspeciales}
                                            onChange={handleChange}
                                        />
                                        Prefiero que no tenga ninguna de esas condiciones
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="checkbox"
                                            name="condicionesEspeciales"
                                            checked={formData.condicionesEspeciales}
                                            onChange={handleChange}
                                        />
                                        Me da igual cualquiera de las condiciones anteriores
                                    </label>
                                </div>
                            </div>

                            <div className="campo-formulario"> 
                                <label> Edad: </label> 
                                <div className="opciones-radio">
                                    <label>
                                        <input 
                                            type="radio"
                                            name="edadPreferida"
                                            value="cachorros"
                                            checked={formData.edadPreferida === "cachorros"}
                                            onChange={handleChange}
                                        />
                                        Cachorros
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="edadPreferida"
                                            value="jovenes"
                                            checked={formData.edadPreferida === "jovenes"}
                                            onChange={handleChange}
                                        />
                                        Jovenes
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="checkbox"
                                            name="edadPreferida"
                                            value="seniors"
                                            checked={formData.edadPreferida === "seniors"}
                                            onChange={handleChange}
                                        />
                                        Seniors
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="checkbox"
                                            name="edadPreferida"
                                            value="indiferente"
                                            checked={formData.edadPreferida === "indiferente"}
                                            onChange={handleChange}
                                        />
                                        Indiferente
                                    </label>
                                </div>
                            </div>

                            <div className="campo-formulario">
                                <label> Género: </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="generoPreferido"
                                            value="macho"
                                            checked={formData.generoPreferido === "macho"}
                                            onChange={handleChange}
                                        />
                                        Macho
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="generoPreferido"
                                            value="hembra"
                                            checked={formData.generoPreferido === "hembra"}
                                            onChange={handleChange}
                                        />
                                        Hembra
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="generoPreferido"
                                            value="indiferente"
                                            checked={formData.generoPreferido === "indiferente"}
                                            onChange={handleChange}
                                        />
                                        Indiferente
                                    </label>
                                </div>
                            </div>

                            <div className="campo-formulario">
                                <label> Castrado: </label>
                                <div className="opciones-radio">
                                    <label>
                                        <input
                                            type="radio"
                                            name="castrado"
                                            value="si"
                                            checked={formData.castrado === "si"}
                                            onChange={handleChange}
                                        />
                                        Si
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="castrado"
                                            value="no"
                                            checked={formData.castrado === "no"}
                                            onChange={handleChange}
                                        />
                                        No
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="castrado"
                                            value="indiferente"
                                            checked={formData.castrado === "indiferente"}
                                            onChange={handleChange}
                                        />
                                        Indiferente
                                    </label>
                                </div>
                            </div>

                            <div className="campo-formulario"> 
                                <label> Energía: </label> 
                                <div className="opciones-radio">
                                    <label>
                                        <input 
                                            type="radio"
                                            name="personalidadPreferida"
                                            value="baja"
                                            checked={formData.personalidadPreferida === "baja"}
                                            onChange={handleChange}
                                        />
                                        Baja
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="personalidadPreferida"
                                            value="media"
                                            checked={formData.personalidadPreferida === "media"}
                                            onChange={handleChange}
                                        />
                                        Media
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="personalidadPreferida"
                                            value="alta"
                                            checked={formData.personalidadPreferida}
                                            onChange={handleChange}
                                        />
                                        Alta
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="personalidadPreferida"
                                            value="muyAlta"
                                            checked={formData.personalidadPreferida === "muyAlta"}
                                            onChange={handleChange}
                                        />
                                        Muy alta
                                    </label>
                                    <br/>

                                    <label>
                                        <input
                                            type="radio"
                                            name="personalidadPreferida"
                                            value = "indiferente"
                                            checked={formData.personalidadPreferida === "indiferente"}
                                            onChange={handleChange}
                                        />
                                        Indiferente
                                    </label>
                                </div>
                            </div>

                        </div>

                        <button type="button" onClick={anteriorPaso}> Anterior </button>
                        <button type="button"> Confirmar </button>

                    </div>
                )}

            </form>

        </div>
    )
}

export default Acogida;