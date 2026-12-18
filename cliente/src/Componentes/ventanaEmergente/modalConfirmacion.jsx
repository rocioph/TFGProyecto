
import "./modalConfirmacion.css";

export function ModalConfirmacion({
  abierto,
  accion,
  nombre,
  onConfirmar,
  onCancelar
}) {
  if (!abierto) return null;

  const activar = accion === "activar";

  return (
    <div className="modal-overlay">
      <div className="modal-confirmacion">

        <button
          className="modal-cerrar"
          onClick={onCancelar}
        >
          ×
        </button>

        <div className="modal-icono">
          {activar ? "✓" : "!"}
        </div>

        <h2>¿Estás segura?</h2>

        <p>
          ¿Quieres {activar ? "activar" : "desactivar"}
          {" "}la cuenta de <strong>{nombre}</strong>?
        </p>

        <div className="modal-botones">
          <button
            className="btn-cancelar"
            onClick={onCancelar}
          >
            Cancelar
          </button>

          <button
            className={activar ? "btn-activar" : "btn-desactivar"}
            onClick={onConfirmar}
          >
            {activar ? "Activar" : "Desactivar"}
          </button>
        </div>

      </div>
    </div>
  );
}
