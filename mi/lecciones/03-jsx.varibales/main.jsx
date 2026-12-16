import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import {Practica} from `. /lecciones/02-primer-componente/Parctica.jsx`
import {Leccion} from '.lecciones/'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Leccion/>
  </StrictMode>,
)
