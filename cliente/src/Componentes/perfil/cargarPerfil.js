
export const cargarPerfil = async (setUsuario, setFotoPerfil, setError) => {
    const token = localStorage.getItem("token");

    try {
        const res = await fetch("http://localhost:5000/api/me/profile", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`, //manda el token de inicio de sesion y bearer indica que se esta enviando un token de acceso
            },
        });

        const data = await res.json(); 

        if(!res.ok)
        {
            setError("No se pudo cargar el perfil");
            return;
        }

        setUsuario(data.user);
        //encodeURIComponent --> prepara un texto para usarlo dentro de una url
        //data.user.foto solo tiene el nombre del archivo
        //el navegador necesita saber en que servidor y carpeta buscarlo
        setFotoPerfil(
            data.user.foto
                ? `http://localhost:5000/uploads/perfiles/${encodeURIComponent(data.user.foto)}`
                : null
            );

    }catch(err){
        setError(err.message || "Error al conectar con el servidor.");
    }
};

