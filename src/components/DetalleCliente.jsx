function DetalleCliente({ cliente, onCerrar }) {

    //si no hay cliente seleccionado no muestra el detalle
    if (!cliente) {
        return null
    }

    return (
        <>
            <div className="modal-backdrop fade show"></div>

            {/* datos del cliente */}
            <div 
                className="modal fade show d-block"
                tabIndex="-1"
                role="dialog"
                aria-modal="true">
                <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                    <div className="modal-content">

                        <div className="modal-header">
                            <h5 className="modal-title">
                                Datos del cliente
                            </h5>

                            <button
                                type="button"
                                className="btn-close btn-cerrar-icono btn-cerrar-detalle"
                                onClick={onCerrar}
                                aria-label="Cerrar"
                            ></button>
                        </div>

                        <div className="modal-body">
                            <p><strong>ID:</strong> {cliente.id}</p>
                            <p><strong>Nombre:</strong> {cliente.name?.firstname}</p>
                            <p><strong>Apellido:</strong> {cliente.name?.lastname}</p>
                            <p><strong>Email:</strong> {cliente.email}</p>
                            <p><strong>Teléfono:</strong> {cliente.phone}</p>
                            <p><strong>Nombre de usuario:</strong> {cliente.username}</p>
                            <p><strong>Calle:</strong> {cliente.address?.street}</p>
                            <p><strong>Número:</strong> {cliente.address?.number}</p>
                            <p><strong>Ciudad:</strong> {cliente.address?.city}</p>
                            <p><strong>Código postal:</strong> {cliente.address?.zipcode}</p>
                        </div>

                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary btn-accion btn-cerrar-detalle-texto"
                                onClick={onCerrar}
                            >
                                Cerrar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default DetalleCliente