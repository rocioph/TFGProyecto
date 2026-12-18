
export const cargarFoto = async (e, setFotoPerfil, setError) => {
    const archivos = e.target.files;

    if (!archivos || archivos.length === 0) {
        return;
    }

    const archivo = archivos[0];

    //comprueba que el tipo empiece por "image"
    if (!archivo.type.startsWith("image/")) {
        setError("Selecciona un archivo de imagen.");
        return;
    }

        //comprobar token porque necesita el token para saber que usuario quiere subir la foto
    const token = localStorage.getItem("token");
    if (!token) {
        setError("Tu sesión ha caducado. Inicia sesión de nuevo.");
        return;
    }

    //FormData porque permite subir archivos
    const formulario = new FormData();
    formulario.append("fotoPerfil", archivo);

    try {
        const res = await fetch("http://localhost:5000/api/me/profile", {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: formulario,
        });

        const data = await res.json();

        if (!res.ok) {
            setError(data.message || "No se pudo subir la foto.");
            return;
        }

        if (!data.foto) {
            setError("El servidor no devolvió el nombre de la foto.");
            return;
        }

        setFotoPerfil(
            `http://localhost:5000/uploads/perfiles/${encodeURIComponent(data.foto)}`
        );
        setError(null);
    } catch (err) {
        setError(err.message || "Error al conectar con el servidor.");
    }
}

