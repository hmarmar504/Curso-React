import React, { useEffect, useState } from 'react'
import { AvisoComponent } from './AvisoComponent';

export const PruebasComponent = () => {

    const [usuario, setUsuario] = useState("Definitivamente no es ElPepe");
    const [fecha, setFecha] = useState("01-01-1998");
    const [contador, setContador] = useState(0);

    const modUsuario = e =>{
        setUsuario(e.target.value);
    };

    const cambiarFecha = e =>{
        setFecha(new Date().toLocaleDateString())
    }

    useEffect(() => {
        console.log("Componente cargado")
    }, [])

    useEffect(() => {
        setContador(contador+1)
        console.log("Se ha modificado el usuario " +contador);
    }, [usuario, fecha])

  return (
    <div>
        <h1>El efecto - Hook Use effect</h1>
        <strong className={contador >= 10 ? 'label label-green' : 'label'}>{ usuario }</strong>
        <strong>{ fecha }</strong>
        <p>
            <input type='text' 
            onChange={ modUsuario } 
            placeholder='Cambio nombre'
        />
        <button onClick={ cambiarFecha }>Cambiar fecha</button>
        </p>
        {usuario === "ElPepe" && <AvisoComponent/>}
    </div>
  )
}
