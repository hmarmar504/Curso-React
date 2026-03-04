import React, { useState } from 'react'

export const Ejercicio = () => {
    
    const cambiarAño = (e,numero) =>{
        if(Number.isInteger(+numero)){
            setAño(numero);
        }
        else{
            getAño();
        }
    }
    function anterior(){
        setAño(año-1);
    }
    function posterior(){
        setAño(año+1);
    }
    function getAño(){
        let fecha = new Date()
        setAño(fecha.getFullYear())
    }

    const [año, setAño] = useState(0);

  return (
    <div>
        <h3>
            El año seleccionado es {año}
        </h3>
        <div>
           <ul>
                <li>
                    <button onClick={ anterior }>Año anterior</button>
                </li>
                <li>
                    <input type='text' onChange={e => cambiarAño(e, e.target.value)} placeholder='Selecciona año'/>
                </li>
                <li>
                    <button onClick={ posterior }>Año posterior</button>
                </li>
                <li>
                    <button onClick={ getAño }>Seleccionar año actual</button>
                </li>
           </ul>
        </div>
    </div>
  )
}
