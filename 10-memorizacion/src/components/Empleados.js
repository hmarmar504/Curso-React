import React, { useEffect, useState } from 'react'

export const Empleados = React.memo(
    ({pagina, mensaje}) => {

    const [empleados, setEmpleados] = useState([]);

    useEffect(() => {
        console.log("Se ha vuelto a renderizar Empleados")
    },[empleados])

    

    const conseguirEmpleados = async(p) => {
        const url = "https://pokeapi.co/api/v2/pokemon?limit=10&offset="+p;
        const peticion = await fetch(url);
        const {results} = await peticion.json();
        
        setEmpleados(results);
    }

    useEffect(() => {
    conseguirEmpleados(pagina);
    mensaje()
    },[pagina])

  return (
    <div>
        <ul className='empleados'>
            {
                empleados.length >= 1  && empleados.map(empleado => (
                    <li key={empleado.url}>
                        {empleado.name}
                    </li>
                )
                )
            }
        </ul>
    </div>
  )
})
