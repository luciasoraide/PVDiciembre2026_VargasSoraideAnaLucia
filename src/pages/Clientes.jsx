import { useEffect, useState } from 'react'
import Buscador from '../components/Buscador'
import TablaClientes from '../components/TablaClientes'
import FormularioCliente from '../components/FormularioCliente'
import DetalleCliente from '../components/DetalleCliente'
import { obtenerClientes } from '../services/clientes'
import { obtenerClientesAlmacenados } from '../utils/almacenamiento'
import { guardarClientesAlmacenados } from '../utils/almacenamiento'

function Clientes() {

    //guarda la lista de clientes
    const [clientes, setClientes] = useState([])

    //controla la carga y los posibles errores
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState('')

    //restablecimiento de los clientes
    const [restableciendo, setRestableciendo] = useState(false)
    const [mensaje, setMensaje] = useState('')
    const [errorRestablecer, setErrorRestablecer] = useState('')

    //guarda el cliente seleccionado para cada acción
    const [clienteVer, setClienteVer] = useState(null)
    const [clienteEditar, setClienteEditar] = useState(null)
    const [nuevoCliente, setNuevoCliente] = useState(false)

    //guarda el texto ingresado en el buscador
    const [busqueda, setBusqueda] = useState('')

    //carga los clientes desde localStorage o desde la API
    useEffect(() => {
        async function cargarClientes() {
            try {
                const guardados = obtenerClientesAlmacenados()

                if (guardados !== null) {
                    if (!Array.isArray(guardados)) {
                        throw new Error ('El almacenamiento no contiene una lista')
                    }
                    setClientes(guardados)
                } else {
                    const datos = await obtenerClientes()
                    setClientes(datos.map(cliente => ({
                        ...cliente,
                        eliminado: false
                    })))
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
        if (!cargando && !error) {
            guardarClientesAlmacenados(clientes)
        }
    }, [clientes, cargando, error])

    function verCliente(cliente){
        setClienteVer(cliente)
    }

    function editarCliente(cliente){
        setClienteEditar(cliente)
    }

    function guardarCliente(datos){
        setClientes((actuales) => {
            if(clienteEditar){
                return actuales.map(cliente =>
                    cliente.id === clienteEditar.id
                        ? { ...cliente, ...datos }
                        : cliente
                )
            }
            const nuevo = {
                ...datos,
                id: Math.max(0, ...actuales.map((cliente) => Number(cliente.id) || 0)) + 1,
                eliminado: false
            }
            return [nuevo, ...actuales]
        })
        setClienteEditar(null)
        setNuevoCliente(false)
    }

    //marca un cliente como eliminado sin borrarlo del array
    function eliminarCliente(id) {
        const confirmar = window.confirm('¿Desea eliminar este cliente?')
        if (confirmar) {
            setClientes((actuales) =>
                actuales.map((cliente) =>
                cliente.id === id
                    ? { ...cliente, eliminado: true}
                    : cliente
                )
            )
        }
    }

    // recupera los clientes originales desde la api
    async function restablecerClientesOriginales() {
        const confirmar = window.confirm(
            '¿Desea recuperar los clientes originales?'
        )
        if (!confirmar) return

        try {
            setRestableciendo(true)
            setErrorRestablecer('')
            setMensaje('')

            const datos = await obtenerClientes()

            setClientes(datos.map(cliente => ({
                ...cliente,
                eliminado: false
            })))

            setBusqueda('')
            setClienteEditar(null)
            setClienteVer(null)
            setNuevoCliente(false)

            setMensaje('Se recuperaron los ' + datos.length + ' clientes originales.')

        } catch (error) {
            setErrorRestablecer('No se pudieron recuperar los clientes.')
        } finally {
            setRestableciendo(false)
        }
    }

    //filtra los clientes por apellido o ciudad
    const clientesFiltrados = clientes
        .filter((cliente) => {
            const apellido = (cliente.name?.lastname || '').toLowerCase()
            const ciudad = (cliente.address?.city || '').toLowerCase()
            const texto = busqueda.trim().toLowerCase()

            return (
                !cliente.eliminado &&
                (apellido.includes(texto) || ciudad.includes(texto))
            )
        })
        .sort((clienteA, clienteB) => Number(clienteA.id) - Number(clienteB.id))

    //muestra un mensaje mientras se cargan los datos
    if (cargando) {
        return (
            <p className="text-center mt-5">
                Cargando clientes...
            </p>
        )
    }

    //muestra un mensaje si ocurre un error
    if (error) {
        return (
            <div className="text-center mt-5">
                <p className="text-danger">{error}</p>

                <button
                    className="btn btn-primary btn-accion btn-recargar"
                    onClick={restablecerClientesOriginales}
                    disabled={restableciendo}
                >
                    Volver a cargar clientes
                </button>
            </div>
        )
    }

    return (
        <div className="container py-4">

            <h1 className="mb-4">Lista de clientes</h1>

            <div className="d-flex flex-wrap gap-2 mb-3">
                {/* agregar un cliente */}
                <button
                    type="button"
                    className="btn btn-success btn-accion btn-nuevo"
                    onClick={() => setNuevoCliente(true)}
                >
                    Nuevo cliente
                </button>

                {/* recuperar los 10 clientes originales */}
                <button
                    type="button"
                    className="btn btn-secondary btn-accion btn-restablecer"
                    onClick={restablecerClientesOriginales}
                    disabled={restableciendo}
                >
                    {restableciendo ? 'Restableciendo...' : 'Restablecer clientes originales'}
                </button>
            </div>

            {/* mensajes de confirmación y error */}
            {mensaje && (
                <div className="alert alert-success">{mensaje}</div>
            )}

            {errorRestablecer && (
                <div className="alert alert-danger">{errorRestablecer}</div>
            )}

            {/* busqueda */}
            <Buscador
                busqueda={busqueda}
                onBuscar={setBusqueda}
            />

            {/* tabla clientes filtrados */}
            <TablaClientes
                clientes={clientesFiltrados}
                onVer={verCliente}
                onEditar={editarCliente}
                onEliminar={eliminarCliente}
            />

            {/* ficha cliente seleccionado */}
            <DetalleCliente
                cliente={clienteVer}
                onCerrar={() => setClienteVer(null)}
            />

            {/* formulario para crear y modificar clientes */}
            {(nuevoCliente || clienteEditar) && (
                <FormularioCliente
                    cliente={clienteEditar}
                    onCerrar={() => {
                        setClienteEditar(null)
                        setNuevoCliente(false)
                    }}
                    onGuardar={guardarCliente}
                />
            )}
        </div>
    )
}
export default Clientes