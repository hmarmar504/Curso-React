import React, { useEffect} from 'react'

export const AvisoComponent = () => {

    //Detecta el componente cuando se monta
    useEffect(() => {
        alert("PEPEEEEEE");
        return () => {
            alert("NO TE VAYAS PEPE");
        }
    } ,[])//Se ejecuta una vez porque el array esta vacio

  return (
    <div>
        <hr/>
        <h1>Illo Pepe, un autografo</h1>
        <button onClick={ e => {
            alert("Muchas gracias")
        }}>Autografo</button>
    </div>
  )
}
