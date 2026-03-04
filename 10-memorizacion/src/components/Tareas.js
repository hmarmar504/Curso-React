import React, { memo, useMemo, useState } from 'react'

export const Tareas = () => {

    const[tareas, setTareas] = useState([]);
    const[contador, setContador] = useState(0);

    const guardarTareas = e =>{
        e.preventDefault();

        setTareas((tarea) =>[...tarea, e.target.descripcion.value]);
        console.log(tareas)
    }

    const borrarTarea = id => {
        //Filtrar tareas para borrar la que no quiero
        const nuevasTareas = tareas.filter((tarea, indice) => indice !== id)

        //Set State, guardar el nuevo listado de tareas en el estado
        setTareas(nuevasTareas);
    }

    const sumarAlContador = e =>{
        setContador(contador + 1);
    }

    const contadoresPasados = (acumulacion) => {

        for(let i = 0; i <= acumulacion; i++){
            console.log("Ejecutando acumulacion de contadores del pasado...")
        }
        
        return `Contador manual de tareas: ${acumulacion}`;
    }

    const memoContadores = useMemo(() => contadoresPasados(contador), [contador])
  return (
    <div className='tareasContainer'>
        <h1>Mis tareas</h1>
        <form onSubmit={guardarTareas}>
            <input type='text' name='descripcion' placeholder='Describe la tarea'/>
            <input type='submit' value="Guardar"/>
        </form>

        <h3>{memoContadores}</h3>
            <button onClick={sumarAlContador}>x</button>


        <h3>Lista de tareas</h3>
        <ul>
            {
                tareas.map((tarea, indice) => {
                    return (<li key={indice}>
                            {tarea}
                            &nbsp;
                            <button onClick={() => borrarTarea(indice)}>x</button>
                        </li>)
                })
            }
        </ul>
    </div>
  )
}
