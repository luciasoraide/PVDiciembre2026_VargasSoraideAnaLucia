import { useEffect, useState } from 'react'

import Buscador from '../components/Buscador'
import TablaClientes from '../components/TablaClientes'

import { obtenerClientes } from '../services/clientes'

function Clientes() {

    //guarda la lista de clientes
    const [clientes, setClientes] = useState([])

    //controla la carga y los posibles errores
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState('')

    //guarda el cliente seleccionado para cada acción
    const [clienteVer, setClienteVer] = useState(null)
    const [clienteEditar, setClienteEditar] = useState(null)
    const [nuevoCliente, setNuevoCliente] = useState(false)

    //guarda el texto ingresado en el buscador
    const [busqueda, setBusqueda] = useState('')

    //datos iniciales del formulario para agregar clientes
    const datosIniciales = {
        name: { firstname: '', lastname: '' },
        email: '',
        phone: '',
        username: '',
        address: {
            street: '',
            number: '',
            city: '',
            zipcode: ''
        }
    }

    const [datosNuevos, setDatosNuevos] = useState(datosIniciales)

    //carga los clientes desde localStorage o desde la API
    useEffect(() => {
        async function cargarClientes() {
            try {
                const guardados = localStorage.getItem('clientes')

                if (guardados !== null) {
                    setClientes(JSON.parse(guardados))
                } else {
                    const datos = await obtenerClientes()
                    setClientes(datos)
                }
            } catch (error) {
                setError('No se pudieron cargar los clientes.')
            } finally {
                setCargando(false)
            }
        }

        cargarClientes()
    }, [])

    //guarda los cambios cada vez que se modifica la lista
    useEffect(() => {
        if (!cargando) {
            localStorage.setItem('clientes', JSON.stringify(clientes))
        }
    }, [clientes, cargando])

    //guarda los cambios realizados en un cliente
    function guardarCambios() {
        if (
            !clienteEditar.name.firstname.trim() ||
            !clienteEditar.name.lastname.trim() ||
            !clienteEditar.email.trim() ||
            !clienteEditar.phone.trim()
        ) {
            alert('Complete los campos obligatorios.')
            return
        }

        const clientesActualizados = clientes.map((cliente) =>
            cliente.id === clienteEditar.id ? clienteEditar : cliente
        )

        setClientes(clientesActualizados)
        setClienteEditar(null)
    }

    //marca un cliente como eliminado sin borrarlo del array
    function eliminarCliente(id) {
        const confirmar = window.confirm('¿Desea eliminar este cliente?')

        if (confirmar) {
            const clientesActualizados = clientes.map((cliente) =>
                cliente.id === id
                ? { ...cliente, eliminado: true }
                : cliente
            )
            setClientes(clientesActualizados)
        }
    }

    //agrega un cliente nuevo a la lista
    function agregarCliente() {
        if (
            !datosNuevos.name.firstname.trim() ||
            !datosNuevos.name.lastname.trim() ||
            !datosNuevos.email.trim() ||
            !datosNuevos.phone.trim()
        ) {
            alert('Complete los campos obligatorios.')
            return
        }

        const nuevo = {
            ...datosNuevos,
            id: Math.max(0, ...clientes.map((cliente) => cliente.id)) + 1,
            eliminado: false
        }

        setClientes([nuevo, ...clientes])
        setNuevoCliente(false)
        setDatosNuevos(datosIniciales)
    }

    //filtra los clientes por apellido o ciudad
    const clientesFiltrados = clientes.filter((cliente) => {
        const apellido = cliente.name.lastname.toLowerCase()
        const ciudad = cliente.address.city.toLowerCase()
        const texto = busqueda.toLowerCase()

        return (
            !cliente.eliminado &&
            (apellido.includes(texto) || ciudad.includes(texto))
        )
    })

    //muestra un mensaje mientras se cargan los datos
    if (cargando) {
        return <p className="text-center mt-5">Cargando clientes...</p>
    }

    //muestra un mensaje si ocurre un error
    if (error) {
        return <p className="text-danger text-center mt-5">{error}</p>
    }

    return (
        <div className="container py-4">

        <h1 className="mb-4">Lista de clientes</h1>

        {/* agregar un cliente */}
        <button
            className="btn btn-success mb-3"
            onClick={() => setNuevoCliente(true)}
        >
            Nuevo cliente
        </button>

        {/* buscador por apellido y ciudad */}
        <input
            type="text"
            className="form-control mb-3"
            placeholder="Buscar por apellido o ciudad..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
        />

        {/* tabla de clientes */}
        <div className="table-responsive">
            <table className="table table-striped table-hover">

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
                {clientesFiltrados.length > 0 ? (
                clientesFiltrados.map((cliente) => (
                    <tr key={cliente.id}>
                        <td>{cliente.id}</td>
                        <td>{cliente.name.firstname}</td>
                        <td>{cliente.name.lastname}</td>
                        <td>{cliente.email}</td>
                        <td>{cliente.phone}</td>
                        <td>{cliente.address.city}</td>
                        <td>
                            {/* consultar cliente */}
                            <button
                                className="btn btn-primary btn-sm me-2"
                                onClick={() => setClienteVer(cliente)}
                            >
                                Ver
                            </button>

                            {/* modificar cliente */}
                            <button
                                className="btn btn-warning btn-sm me-2"
                                onClick={() => setClienteEditar(cliente)}
                            >
                                Modificar
                            </button>

                            {/* eliminar cliente */}
                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => eliminarCliente(cliente.id)}
                            >
                                Eliminar
                            </button>
                        </td>
                    </tr>
                ))
                ) : (
                <tr>
                    <td colSpan="7" className="text-center">
                        No se encontraron clientes.
                    </td>
                </tr>
                )}
            </tbody>
            </table>
        </div>

        {/* consultar los datos del cliente */}
        {clienteVer && (
            <>
            <div className="modal-backdrop fade show"></div>

            <div className="modal fade show d-block" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                    <h5 className="modal-title">Datos del cliente</h5>
                    <button
                        className="btn-close"
                        onClick={() => setClienteVer(null)}
                    ></button>
                    </div>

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
                    <button
                        className="btn btn-secondary"
                        onClick={() => setClienteVer(null)}
                    >
                        Cerrar
                    </button>
                    </div>

                </div>
                </div>
            </div>
            </>
        )}

        {/* modificar un cliente */}
        {clienteEditar && (
            <>
            <div className="modal-backdrop fade show"></div>

            <div className="modal fade show d-block" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                    <h5 className="modal-title">Modificar cliente</h5>
                    <button
                        className="btn-close"
                        onClick={() => setClienteEditar(null)}
                    ></button>
                    </div>

                    <div className="modal-body">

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

                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        className="form-control mb-3"
                        value={clienteEditar.email}
                        onChange={(e) =>
                        setClienteEditar({
                            ...clienteEditar,
                            email: e.target.value
                        })
                        }
                    />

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
                    <button
                        className="btn btn-secondary"
                        onClick={() => setClienteEditar(null)}
                    >
                        Cancelar
                    </button>

                    <button
                        className="btn btn-success"
                        onClick={guardarCambios}
                    >
                        Guardar cambios
                    </button>
                    </div>

                </div>
                </div>
            </div>
            </>
        )}

        {/* Ventana para agregar un cliente nuevo. */}
        {nuevoCliente && (
            <>
            <div className="modal-backdrop fade show"></div>

            <div className="modal fade show d-block" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                    <h5 className="modal-title">Nuevo cliente</h5>
                    <button
                        className="btn-close"
                        onClick={() => setNuevoCliente(false)}
                    ></button>
                    </div>

                    <div className="modal-body">

                    <label className="form-label">Nombre</label>
                    <input
                        className="form-control mb-3"
                        value={datosNuevos.name.firstname}
                        onChange={(e) =>
                        setDatosNuevos({
                            ...datosNuevos,
                            name: {
                            ...datosNuevos.name,
                            firstname: e.target.value
                            }
                        })
                        }
                    />

                    <label className="form-label">Apellido</label>
                    <input
                        className="form-control mb-3"
                        value={datosNuevos.name.lastname}
                        onChange={(e) =>
                        setDatosNuevos({
                            ...datosNuevos,
                            name: {
                            ...datosNuevos.name,
                            lastname: e.target.value
                            }
                        })
                        }
                    />

                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        className="form-control mb-3"
                        value={datosNuevos.email}
                        onChange={(e) =>
                        setDatosNuevos({
                            ...datosNuevos,
                            email: e.target.value
                        })
                        }
                    />

                    <label className="form-label">Teléfono</label>
                    <input
                        className="form-control mb-3"
                        value={datosNuevos.phone}
                        onChange={(e) =>
                        setDatosNuevos({
                            ...datosNuevos,
                            phone: e.target.value
                        })
                        }
                    />

                    <label className="form-label">Usuario</label>
                    <input
                        className="form-control mb-3"
                        value={datosNuevos.username}
                        onChange={(e) =>
                        setDatosNuevos({
                            ...datosNuevos,
                            username: e.target.value
                        })
                        }
                    />

                    <label className="form-label">Calle</label>
                    <input
                        className="form-control mb-3"
                        value={datosNuevos.address.street}
                        onChange={(e) =>
                        setDatosNuevos({
                            ...datosNuevos,
                            address: {
                                ...datosNuevos.address,
                                street: e.target.value
                            }
                        })
                        }
                    />

                    <label className="form-label">Número</label>
                    <input
                        type="number"
                        className="form-control mb-3"
                        value={datosNuevos.address.number}
                        onChange={(e) =>
                        setDatosNuevos({
                            ...datosNuevos,
                            address: {
                                ...datosNuevos.address,
                                number: e.target.value
                            }
                        })
                        }
                    />

                    <label className="form-label">Ciudad</label>
                    <input
                        className="form-control mb-3"
                        value={datosNuevos.address.city}
                        onChange={(e) =>
                        setDatosNuevos({
                            ...datosNuevos,
                            address: {
                                ...datosNuevos.address,
                                city: e.target.value
                            }
                        })
                        }
                    />

                    <label className="form-label">Código postal</label>
                    <input
                        className="form-control"
                        value={datosNuevos.address.zipcode}
                        onChange={(e) =>
                        setDatosNuevos({
                            ...datosNuevos,
                            address: {
                                ...datosNuevos.address,
                                zipcode: e.target.value
                            }
                        })
                        }
                    />

                    </div>

                    <div className="modal-footer">
                    <button
                        className="btn btn-secondary"
                        onClick={() => {
                            setNuevoCliente(false)
                            setDatosNuevos(datosIniciales)
                        }}
                    >
                        Cancelar
                    </button>

                    <button
                        className="btn btn-success"
                        onClick={agregarCliente}
                    >
                        Guardar cliente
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