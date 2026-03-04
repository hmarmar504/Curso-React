 import React from 'react'
 
 export const SegundoComponente = () => {

    const libros = ["ElPepe", "ElPepe2", "ElPepe3"]
    //const libros = [];
   return (
     <div className='segundo-componente'>
        <h1>Lista de libros</h1>

        {libros.length >= 1 ? (
            <ul>
                {
                    libros.map((libro, key) => {
                        return <li>key= {key}, libro= {libro}</li>
                    }) 
                }
            </ul>)
        : <p>No hay libros</p>
        }
     </div>
   )
 }
 