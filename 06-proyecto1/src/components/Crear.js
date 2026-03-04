import React, { useState } from 'react'
import { GuardarEnStorage } from '../helpers/GuardarEnStorage'

export const Crear = ({setListadoState}) => {

    const titulo = "Añadir pelicula"
    const [peliState, setPeliState] = useState({
        titulo: '',
        descripcion:''
    })

    const conseguirDatosForm = e => {
        e.preventDefault();

        //Conseguir datos del formulario
        let evento = e.target;
        let titulo = evento.titulo.value;
        let descripcion = evento.descripcion.value;

        //Crear objeto de la pelicula
        let peli = {
            id: new Date().getTime(),
            titulo,
            descripcion
        };
        //Guardar estado
        setPeliState(peli);

        //Actualizar estado del listado principal
        setListadoState(elementos => {
            let nuevoListado = [...(elementos), peli]
            return nuevoListado;
        })

        //Guardar en el almacenamiento local
        GuardarEnStorage('pelis', peli);
    }

    

  return (
    <div>
         <div className="add">
            <h3 className="title"> {titulo} </h3>
            <strong>{(peliState.titulo && peliState.descripcion) && "Has creado la pelicula: " + peliState.titulo}</strong>
            <form onSubmit={conseguirDatosForm}>
                <input type="text" id='titulo' name='titulo' placeholder="Titulo"/>
                <textarea name="descripcion" id="descripcion"  placeholder="Descripcion"/>
                <input type="submit" id='save' value='Guardar'/>
            </form>
        </div>
    </div>
  )
}
