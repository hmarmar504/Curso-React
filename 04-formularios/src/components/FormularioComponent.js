import React, { useState } from 'react'

export const FormularioComponent = () => {
  const [usuario, setUsuario] = useState({})

  const conseguirDatosFormulario = (e) => {
    e.preventDefault();
    const form = e.target;

    const usuarioNuevo = {
      nombre: form.nombre.value,
      apellido: form.apellido.value,
      sexo: form.sexo.value,
      biografia: form.biografia.value,
      enviar: form.enviar.value
    };

    setUsuario(usuarioNuevo);
  }
  const cambiarDatos = e =>{
    let nameDelInput = e.target.name;
    let usuarioParaModificar = usuario;

    //usuarioParaModificar[nameDelInput] = e.target.value;
    setUsuario(estadoPrevio => ({
        
            ...estadoPrevio,
            [nameDelInput]:e.target.value
        
    }));
  }
  return (
    <div>
      <h1>Formularios con React</h1>

      {usuario.enviar && (
        <div className="info_usuario">
          {usuario.nombre} {usuario.apellido} es {usuario.sexo} y su bio es <p>{usuario.biografia}</p>
        </div>
      )}

      <form onSubmit={conseguirDatosFormulario}>
        <input type="text" 
            name="nombre" 
            placeholder="Nombre"
            onChange={cambiarDatos}
        />
        <input type="text" 
            name="apellido"
            placeholder="Apellido"
            onChange={cambiarDatos}
         />

        <select name="sexo" onChange={cambiarDatos}>
          <option value="hombre">Hombre</option>
          <option value="mujer">Mujer</option>
          
        </select>

        <textarea placeholder="Biografia" name="biografia"  onChange={cambiarDatos}></textarea>

        <input type="submit" value="Enviar" name='enviar'/>
      </form>
    </div>
  )
}