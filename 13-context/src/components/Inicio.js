import React, { useContext } from 'react'
import { PruebaContext } from '../context/PruebaContext'

export const Inicio = () => {

  const {usuario,setUsuario} = useContext(PruebaContext)

  return (
    <div>
      <h1>Inicio</h1>
      <p>Nombre: {usuario.nombre}</p>
      <p>Web: {usuario.web}</p>
    </div>
  )
}
