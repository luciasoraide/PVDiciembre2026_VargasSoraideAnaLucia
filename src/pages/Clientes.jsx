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
                return actuales.map((cliente) => 
                cliente.id === clienteEditar.id
                    ? { ...datos, id: clienteEditar.id}
                    : cliente
                )
            }
            const nuevo = {
                ...datos,
                id: Math.max(0, ...actuales.map((cliente) => cliente.id)) + 1,
                eliminado: false
            }
            return [nuevo, ...actuales]
        })
        setClienteEditar(null)
        setNuevoCliente(false)
    }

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
            setClientes((actuales) =>
                actuales.map((cliente) =>
                cliente.id === id
                    ? { ...cliente, eliminado: true}
                    : cliente
                )
            )
        }
    }

    //filtra los clientes por apellido o ciudad
    const clientesFiltrados = clientes.filter((cliente) => {
        const apellido = (cliente.name?.lastname || '').toLowerCase()
        const ciudad = (cliente.address?.city || '').toLowerCase()
        const texto = busqueda.trim().toLowerCase()

        return (
            !cliente.eliminado &&
            (apellido.includes(texto) || ciudad.includes(texto))
        )
    })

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
            <p className="text-danger text-center mt-5">
                {error}
            </p>
        )
    }

    return (
        <div className="container py-4">

        <h1 className="mb-4">Lista de clientes</h1>

        {/* agregar un cliente */}
        <button
            type="button"
            className="btn btn-success mb-3"
            onClick={() => setNuevoCliente(true)}
        >
            Nuevo cliente
        </button>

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