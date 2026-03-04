import React, {useState} from 'react'

export const PrimerEstado = () => {
/*
    let nombre = "ElPepe"

    function cambiarNombre(){
        nombre = "ElPepe2"
    }
*/
    const cambiarNombre = (e,nombreFijo) =>{
        setNombre(nombreFijo);
    }
    const [ nombre, setNombre] = useState("ElPepe");
    
  return (
    <div>
        <h3>
            Componente: Primer Estado
        </h3>
        <strong>
            {nombre}
        </strong>

        &nbsp;

        <button onClick={ e => cambiarNombre(e,"ElPepe3") }>Cambiar ElPepe2</button>
        <input type='text' onChange={e => cambiarNombre(e, e.target.value)} placeholder='Cambia el Nombre'/>
    </div>
  )
}
