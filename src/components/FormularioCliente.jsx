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
        setDatos({
            ...datos,
            name: {
                ...datos.name,
                [campo]: valor
            }
        })
    }

    //actualiza los datos de dirección
    function actualizarDireccion(campo, valor) {
        setDatos({
            ...datos,
            address: {
                ...datos.address,
                [campo]: valor
            }
        })
    }

    //valida los campos obligatorios y envía los datos
    function guardar() {
        if (
            !datos.name.firstname.trim() ||
            !datos.name.lastname.trim() ||
            !datos.email.trim() ||
            !datos.phone.trim()
        ) {
            alert('Complete los campos obligatorios.')
            return
        }

        onGuardar(datos)
    }

    return (
        <>
            <div className="modal-backdrop fade show"></div>

            <div className="modal fade show d-block" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">
                                {cliente ? 'Modificar cliente' : 'Nuevo cliente'}
                            </h5>

                            <button
                                className="btn-close"
                                onClick={onCerrar}
                            ></button>
                        </div>

                        <div className="modal-body">

                            <label className="form-label">Nombre</label>
                            <input
                                className="form-control mb-3"
                                value={datos.name.firstname}
                                onChange={(e) =>
                                    actualizarNombre('firstname', e.target.value)
                                }
                            />

                            <label className="form-label">Apellido</label>
                            <input
                                className="form-control mb-3"
                                value={datos.name.lastname}
                                onChange={(e) =>
                                    actualizarNombre('lastname', e.target.value)
                                }
                            />

                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-control mb-3"
                                value={datos.email}
                                onChange={(e) =>
                                    actualizarCampo('email', e.target.value)
                                }
                            />

                            <label className="form-label">Teléfono</label>
                            <input
                                className="form-control mb-3"
                                value={datos.phone}
                                onChange={(e) =>
                                    actualizarCampo('phone', e.target.value)
                                }
                            />

                            <label className="form-label">Ciudad</label>
                            <input
                                className="form-control mb-3"
                                value={datos.address.city}
                                onChange={(e) =>
                                    actualizarDireccion('city', e.target.value)
                                }
                            />

                        </div>

                        <div className="modal-footer">
                            <button
                                className="btn btn-secondary"
                                onClick={onCerrar}
                            >
                                Cancelar
                            </button>

                            <button
                                className="btn btn-success"
                                onClick={guardar}
                            >
                                Guardar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default FormularioCliente