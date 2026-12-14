const CLAVE = 'clientes'

//obtiene los clientes guardados en el navegador
export function obtenerClientesAlmacenados() {

    //se recuperan los datos almacenados
    const datos = localStorage.getItem(CLAVE)
    
    //si existen datos los convertimos de json a js
    //si no existen datos devuelve null
    return datos !== null ? JSON.parse(datos) : null
}

//guarda la lista de clientes en localStorage
export function guardarClientesAlmacenados(clientes) {

    //convierte los datos a json para poder almecenarlos
    localStorage.setItem(CLAVE, JSON.stringify(clientes))
}

//elimina los clientes guardados en el navegador
export function eliminarClientesAlmacenados() {
    localStorage.removeItem(CLAVE)
}