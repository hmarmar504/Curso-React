import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Empleados } from './Empleados'

export const Gestion = () => {

    const [nombre, setNombre] = useState("");
    const [ pagina, setPagina ] = useState(0)

    const gestorInput = useRef(nombre);

    const asignarGestor = e => {
        setNombre(gestorInput.current.value)
    }

    useEffect(() => {
      console.log("Vista Gestion Actualizada")
    },[nombre,pagina])

    const mostrarMensaje = useCallback(() => {
      console.log("BomDia")
    }, [pagina])

  return (
    <div>
        <h1>Nombre del gestor: {nombre}</h1>
        <input type='text' ref={gestorInput} onChange={asignarGestor} placeholder='Introduce tu nombre de gestor'/>

        <h2>Listado de empleados:</h2>
        <p>Los usuarios son gestionados por {nombre} viene de jsonplaceholder</p>
        <button onClick={() => {setPagina(0)}}>Pagina 1</button>
        <button onClick={() => {setPagina(10)}}>Pagina 2</button>
        <Empleados pagina={pagina} mensaje={mostrarMensaje}/>
    </div>
  )
}
