function Buscador({ busqueda, onBuscar }) {
    return (
        <div className="mb-3">
            {/* campo de busqueda */}
            <input
                type="search"
                className="form-control"
                placeholder="Buscar por apellido o ciudad..."
                value={busqueda}
                onChange={(e) => onBuscar(e.target.value)}
            />
        </div>
    )
}

export default Buscador