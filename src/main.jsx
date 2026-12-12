import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App.jsx'

//1) importamos React StrictMode para detectar posibles problemas durante el desarrollo
//2) createRoot para mostrar la aplicación en el navegador
//3) estilos de Bootstrap
//4) estilos generales
//5) componente principal de la aplicación

//elemento HTML con el id root y mostramos React
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)