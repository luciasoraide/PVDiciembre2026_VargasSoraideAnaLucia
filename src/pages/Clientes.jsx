import { useEffect, useState } from 'react'
import { obtenerClientes } from '../services/clientes'

//muestra y gestiona la lista de clientes
function Clientes() {
    
    //useState guarda la información y permite actualizarla
    const [clientes, setClientes] = useState([])
    
    //indica si los clientes todavía se están cargando
    const [cargando, setCargando] = useState(true)

    //guarda un mensaje si ocurre algún error
    const [error, setError] = useState('')

    //guarda el cliente seleccionado para consultar sus datos
    const [clienteVer, setClienteVer] = useState(null)

    //guarda el cliente seleccionado para modificarlo
    const [clienteEditar, setClienteEditar] = useState(null)

    //actualiza los datos del cliente seleccionado
    function guardarCambios() {

        //recorre los clientes para encontrar el que fue modificado
        const clientesActualizados = clientes.map((cliente) => {

            //compara los id para identificar al cliente
            if (cliente.id === clienteEditar.id) {

                //reemplaza sus datos por los datos modificados
                return clienteEditar
            }

            //si no es el cliente seleccionado lo deja igual
            return cliente
        })

        //actualiza la lista de clientes
        setClientes(clientesActualizados)

        //cierra formulario
        setClienteEditar(null)
    }
    
    //marca un cliente como eliminado sin borrarlo del array
    function eliminarCliente(id) {

        //preguntamos si el usuario confirma la eliminación
        const confirmar = window.confirm('¿Desea eliminar este cliente?')

        if (confirmar) {

            //creamos una nueva lista modificando el estado del cliente
            const clientesActualizados = clientes.map((cliente) => {

            if (cliente.id === id) {
                return { ...cliente, eliminado: true }
            }

            return cliente
            })

            //actualizamos la lista de clientes
            setClientes(clientesActualizados)
        }
    }

    //useEffect ejecuta la consulta cuando se carga el componente
    useEffect(() => {

        //función asíncrona para obtener los clientes
        async function cargarClientes() {
            try {
                //espera la respuesta de la API
                const datos = await obtenerClientes()

                //guarda los clientes en el estado
                setClientes(datos)

            } catch (error) {
                //si ocurre un error muestra un mensaje
                setError('No se pudieron cargar los clientes.')

            } finally {
                //finaliza el estado de carga
                setCargando(false)
            }
        }

        //ejecuta la función de consulta
        cargarClientes()

    }, []) //el array vacío indica que se ejecuta al montar el componente

    //si los datos todavía se cargan muestra un mensaje
    if (cargando) {
        return <p className="text-center mt-5">Cargando clientes...</p>
    }

    //si ocurre un error muestra su mensaje
    if (error) {
        return <p className="text-danger text-center mt-5">{error}</p>
    }

    //renderizamos la tabla y las ventanas de consulta y edición
    return (
        <div className="container py-4">

            <h1 className="mb-4">Lista de clientes</h1>

            {/* tabla que muestra los clientes obtenidos desde la API */}
            <div className="table-responsive">
                <table className="table table-striped table-hover">

                {/* encabezados de las columnas */}
                <thead className="table-dark">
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
                    {/* map recorre el array y genera una fila por cada cliente */}
                    {clientes.map((cliente) => (
                        <tr key={cliente.id}>
                            <td>{cliente.id}</td>
                            <td>{cliente.name.firstname}</td>
                            <td>{cliente.name.lastname}</td>
                            <td>{cliente.email}</td>
                            <td>{cliente.phone}</td>
                            <td>{cliente.address.city}</td>

                            {/* botones de acciones sobre cada cliente */}
                            <td>

                                {/* guarda el cliente seleccionado para consultar sus datos */}
                                <button
                                className="btn btn-primary btn-sm me-2"
                                onClick={() => setClienteVer(cliente)}>
                                    Ver
                                </button>

                                {/* guarda el cliente seleccionado para modificarlo */}
                                <button
                                className="btn btn-warning btn-sm me-2"
                                onClick={() => setClienteEditar(cliente)}>
                                    Modificar
                                </button>

                                {/* en proceso */}
                                <button className="btn btn-danger btn-sm">
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        {/* ventana para consultar cliente */}
        {clienteVer && (
            <>
                <div className="modal-backdrop fade show"></div>

                {/* datos del cliente seleccionado */}
                <div className="modal fade show d-block" tabIndex="-1">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">

                            <div className="modal-header">
                                <h5 className="modal-title">Datos del cliente</h5>

                                {/* cierra la ventana y limpia el estado */}
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setClienteVer(null)}
                                ></button>
                            </div>

                            {/* muestra los datos del cliente seleccionado */}
                            <div className="modal-body">
                                <p><strong>ID:</strong> {clienteVer.id}</p>
                                <p><strong>Nombre:</strong> {clienteVer.name.firstname}</p>
                                <p><strong>Apellido:</strong> {clienteVer.name.lastname}</p>
                                <p><strong>Usuario:</strong> {clienteVer.username}</p>
                                <p><strong>Email:</strong> {clienteVer.email}</p>
                                <p><strong>Teléfono:</strong> {clienteVer.phone}</p>
                                <p><strong>Calle:</strong> {clienteVer.address.street}</p>
                                <p><strong>Número:</strong> {clienteVer.address.number}</p>
                                <p><strong>Ciudad:</strong> {clienteVer.address.city}</p>
                                <p><strong>Código postal:</strong> {clienteVer.address.zipcode}</p>
                            </div>

                            <div className="modal-footer">
                                {/* boton cerrar la ventana */}
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setClienteVer(null)}>
                                        Cerrar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        )}

        {/* ventana para modificar el cliente */}
        {clienteEditar && (
            <>
                <div className="modal-backdrop fade show"></div>

                {/* formulario de modificación */}
                <div className="modal fade show d-block" tabIndex="-1">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">

                            <div className="modal-header">
                                <h5 className="modal-title">Modificar cliente</h5>

                                {/* cierra el formulario sin guardar los cambios */}
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setClienteEditar(null)}
                                ></button>
                            </div>

                            <div className="modal-body">

                                {/* modifica el nombre */}
                                <label className="form-label">Nombre</label>
                                <input
                                    className="form-control mb-3"
                                    value={clienteEditar.name.firstname}
                                    onChange={(e) =>
                                        setClienteEditar({
                                            ...clienteEditar,
                                            name: {
                                                ...clienteEditar.name,
                                                firstname: e.target.value
                                            }
                                        })
                                    }
                                />

                                {/* modifica el apellido */}
                                <label className="form-label">Apellido</label>
                                <input
                                    className="form-control mb-3"
                                    value={clienteEditar.name.lastname}
                                    onChange={(e) =>
                                        setClienteEditar({
                                            ...clienteEditar,
                                            name: {
                                                ...clienteEditar.name,
                                                lastname: e.target.value
                                            }
                                        })
                                    }
                                />

                                {/* modifica el correo electrónico */}
                                <label className="form-label">Email</label>
                                <input
                                    className="form-control mb-3"
                                    value={clienteEditar.email}
                                    onChange={(e) =>
                                        setClienteEditar({
                                            ...clienteEditar,
                                            email: e.target.value
                                        })
                                    }
                                />

                                {/* modifica el teléfono */}
                                <label className="form-label">Teléfono</label>
                                <input
                                    className="form-control"
                                    value={clienteEditar.phone}
                                    onChange={(e) =>
                                        setClienteEditar({
                                            ...clienteEditar,
                                            phone: e.target.value
                                        })
                                    }
                                />

                            </div>

                            <div className="modal-footer">

                                {/* cancela la edición y cierra el formulario */}
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setClienteEditar(null)}>
                                        Cancelar
                                </button>

                                {/* pendiente */}
                                <button
                                    className="btn btn-success"
                                    onClick={guardarCambios}>
                                        Guardar cambios
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        )}
    </div>
  )
}

export default Clientes