import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export const Persona = () => {

    const {nombre, apellido} = useParams();
    const navegar = useNavigate();

    const enviar = (e) => {
        e.preventDefault();
        let nombreForm = e.target.nombre.value;
        let apellidoForm = e.target.apellido.value;
        let url = `/persona/${nombreForm}/${apellidoForm}`;

        if(nombreForm.length <= 0 && apellidoForm.length <= 0){
            navegar('/inicio');
        } else if(nombreForm === 'contacto'){
            navegar('/contacto');
        } else {
            navegar(url);
        }

        
    }

  return (
    <div>
        {!nombre && <h1>No hay persona que mostrar</h1>}
        {nombre && <h1>Pagina persona : {nombre} {apellido}</h1>}

        <form onSubmit={enviar}>
            <input type='text' name='nombre'/>
            <input type='text' name='apellido'/>
            <input type='submit' name='enviar' value='enviar'/>
        </form>
    </div>
  )
}
