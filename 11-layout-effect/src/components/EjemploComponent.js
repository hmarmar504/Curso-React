import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'

export const EjemploComponent = () => {

    const [mostrar, setMostrar] = useState(false);
    const caja = useRef();
    const boton = useRef();



    useEffect(() => {
        console.log("useEffect: Componente cargado !!")
        if(caja.current == null) return

        const {bottom} = boton.current.getBoundingClientRect()
        console.log(bottom)
            caja.current.style.top = `${bottom + 45}px`
            caja.current.style.left = `${bottom + 45}px`
    },[mostrar])

  return (
    <div>
        <h1>Ejemplo useEffect y useLayoutEffect</h1>

        <button ref={boton} onClick={() => setMostrar(prev => !prev)}>Mostrar mensaje</button>

        {mostrar &&(
            <div id='caja' ref={caja}>Soy un mensaje{mostrar}</div>
        )}
        

    </div>
  )
}
