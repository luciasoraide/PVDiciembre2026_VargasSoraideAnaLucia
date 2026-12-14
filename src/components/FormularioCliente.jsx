import { useEffect, useState } from 'react'

//datos nuevo cliente
const datosIniciales = {
    name: {
        firstname: '',
        lastname: ''
    },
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

//agregar o modificar clientes
function FormularioCliente({ cliente, onCerrar, onGuardar }) {

    //guarda los datos ingresados en el formulario
    const [datos, setDatos] = useState(datosIniciales)

    //carga los datos del cliente cuando se modifica
    //si es un cliente nuevo utiliza los campos vacíos
    useEffect(() => {
        if (cliente) {
            setDatos({
                ...datosIniciales,
                ...cliente,
                name: { ...datosIniciales.name, ...cliente.name },
                address: { ...datosIniciales.address, ...cliente.address }
            })
        } else {
            setDatos(datosIniciales)
        }
    }, [cliente])

    //actualiza los campos generales
    function actualizarCampo(campo, valor) {
        setDatos({
            ...datos,
            [campo]: valor
        })
    }

    //actualiza nombre y apellido
    function actualizarNombre(campo, valor) {
        setDatos((datos) => ({
            ...datos,
            name: {
                ...datos.name,
                [campo]: valor
            }
        }))
    }

    //actualiza los datos de dirección
    function actualizarDireccion(campo, valor) {
        setDatos((datos) => ({
            ...datos,
            address: {
                ...datos.address,
                [campo]: valor
            }
        }))
    }

    //guarda el formulario
    function guardar(e) {

        //evitamos que se recargue la página
        e.preventDefault()

        //enviamos los datos al componente principal
        onGuardar({
            ...datos,
            address: {
                ...datos.address,
                number: datos.address.number === ''
                ? ''
                : Number(datos.address.number)
            }
        })
    }

    return (
        <>
            <div className="modal-backdrop fade show"></div>

            <div className="modal fade show d-block" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                    <div className="modal-content">
                        <form onSubmit={guardar}>
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {cliente ? 'Modificar cliente' : 'Nuevo cliente'}
                                </h5>

                                <button
                                    type="button"
                                    className="btn-close btn-cerrar-icono btn-cerrar-formulario"
                                    onClick={onCerrar}
                                    aria-labeñ="Cerrar"
                                ></button>
                            </div>

                            {/* campos del formulario */}
                            <div className="modal-body">

                                <label className="form-label">Nombre</label>
                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    value={datos.name.firstname}
                                    onChange={(e) =>
                                        actualizarNombre('firstname', e.target.value)
                                    }
                                    required
                                />

                                <label className="form-label">Apellido</label>
                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    value={datos.name.lastname}
                                    onChange={(e) =>
                                        actualizarNombre('lastname', e.target.value)
                                    }
                                    required
                                />

                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control mb-3"
                                    value={datos.email}
                                    onChange={(e) =>
                                        actualizarCampo('email', e.target.value)
                                    }
                                    required
                                />

                                <label className="form-label">Teléfono</label>
                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    value={datos.phone}
                                    onChange={(e) =>
                                        actualizarCampo('phone', e.target.value)
                                    }
                                    required
                                />

                                <label className="form-label">Ciudad</label>
                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    value={datos.address.city}
                                    onChange={(e) =>
                                        actualizarDireccion('city', e.target.value)
                                    }
                                />

                            </div>

                            {/* botones del formulario */}
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary btn-accion btn-cancelar"
                                    onClick={onCerrar}
                                >
                                    Cancelar
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-success btn-accion btn-guardar"
                                    onClick={guardar}
                                >
                                    Guardar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default FormularioCliente