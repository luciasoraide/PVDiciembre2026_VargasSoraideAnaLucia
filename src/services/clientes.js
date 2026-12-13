//función para obtener los clientes desde la API
export async function obtenerClientes() {
      
  //solicitud a la API
  const respuesta = await fetch('https://fakestoreapi.com/users')

  //comprueba si la respuesta fue correcta
  if (!respuesta.ok) {
    throw new Error('No se pudieron obtener los clientes')
  }

  //convierte la respuesta a formato JSON
  const clientes = await respuesta.json()

  //devuelve la lista de clientes
  return clientes
}