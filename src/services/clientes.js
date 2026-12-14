//función para obtener los clientes desde la API
export async function obtenerClientes() {
      
  //solicitud a la API
  const respuesta = await fetch('https://fakestoreapi.com/users')

  //comprueba si la respuesta fue correcta
  if (!respuesta.ok) {
    throw new Error('No se pudieron obtener los clientes')
  }

  const clientes = await respuesta.json()

  //comprobamos que la API haya devuelto una lista
  if (!Array.isArray(clientes)) {
    throw new Error('La respuesta de la API no es una lista de clientes')
  }

  //clientes obtenidos
  return clientes
}