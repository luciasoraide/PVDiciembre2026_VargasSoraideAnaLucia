function TablaClientes({ clientes, onVer, onEditar, onEliminar }) {
    return (
        <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">

                {/* encabezados de la tabla */}
                <thead className="encabezado-rosa">
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Apellido</th>
                        <th>Email</th>
                        <th>Teléfono</th>
                        <th>Ciudad</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {clientes.length > 0 ? (
                        clientes.map((cliente) => (
                            <tr key={cliente.id}>
                                <td>{cliente.id}</td>
                                <td>{cliente.name.firstname}</td>
                                <td>{cliente.name.lastname}</td>
                                <td>{cliente.email}</td>
                                <td>{cliente.phone}</td>
                                <td>{cliente.address.city}</td>

                                {/* botones de cada cliente */}
                                <td>
                                    <button
                                        type="button"
                                        className="btn btn-primary btn-sm me-2 btn-accion btn-mostrar"
                                        onClick={() => onVer(cliente)}
                                    >
                                        Mostrar
                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-warning btn-sm me-2 btn-accion btn-modificar"
                                        onClick={() => onEditar(cliente)}
                                    >
                                        Modificar
                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-danger btn-sm btn-accion btn-eliminar"
                                        onClick={() => onEliminar(cliente.id)}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center py-4">
                                No se encontraron clientes.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default TablaClientes