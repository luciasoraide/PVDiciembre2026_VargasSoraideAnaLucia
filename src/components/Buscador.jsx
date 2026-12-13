function Buscador({ busqueda, onBuscar }) {
    return (
        <input
            type="text"
            className="form-control mb-3"
            placeholder="Buscar por apellido o ciudad..."
            value={busqueda}
            onChange={(e) => onBuscar(e.target.value)}
        />
    )
}

export default Buscador