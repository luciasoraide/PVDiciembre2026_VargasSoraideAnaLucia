const CLAVE = 'clientes'

//obtiene los clientes guardados en el navegador
export function obtenerClientesAlmacenados() {
    const datos = localStorage.getItem(CLAVE)
    
    //si no existen datos devuelve null
    return datos ? JSON.parse(datos) : null
}

//guarda la lista de clientes en localStorage
export function guardarClientesAlmacenados(clientes) {
    localStorage.setItem(CLAVE, JSON.stringify(clientes))
}

//elimina los clientes guardados en el navegador
export function eliminarClientesAlmacenados() {
    localStorage.removeItem(CLAVE)
}