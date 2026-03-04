import React, { useEffect, useRef, useState } from 'react'

export const Ejemplo = () => {

    const [numeroSaludos, setNumeroSaludos] = useState(0);
    const [saludo, setSaludo] = useState()
    const saludosEnCola = useRef(numeroSaludos);

    useEffect(() =>{
        console.log("Hay: "+saludo+" saludos");
    },[saludo])

    useEffect(() =>{
        saludosEnCola.current = numeroSaludos;
        setTimeout(() => {
            //console.log("Mensajes en cola: " + saludosEnCola.current)
            setSaludo(saludosEnCola.current)
        },2000)
    },[numeroSaludos])

    const enviarSaludo = e =>{
        console.log("Saludo enviado")
        setNumeroSaludos(numeroSaludos + 1)
    }
  return (
    <div>
        <hr/>
        <h1>Ejemplo con useRef</h1>

        <h2>Saludos enviados {numeroSaludos}</h2>
        <button onClick={enviarSaludo}>Enviar saludo</button>
    </div>
  )
}
