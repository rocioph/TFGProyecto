
export const eliminarFoto = async (setError, setFotoPerfil) => {
    const token = localStorage.getItem("token");
    
    try{
        const res = await fetch("http://localhost:5000/api/me/profile", {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const data = await res.json();

         if (!res.ok) {
            setError(data.message || "No se pudo eliminar la foto.");
            return;
        }

        setFotoPerfil(null);
        setError(null);
    }catch (error) {
        setError("Error al conectar con el servidor.");
    }

}