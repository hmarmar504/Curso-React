import React, { useEffect, useState } from 'react'



export const AjaxComponent = () => {

    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setcargando] = useState(true);
    const [errores, setErrores] = useState("")

    const getUsuariosAjaxPms = () => {
        fetch("https://pokeapi.co/api/v2/pokemon")
            .then(respuesta => respuesta.json())
            .then(resultado_final => {
                    setUsuarios(resultado_final.results);
                },error => {
                    console.log(error);
                }
            )
        }
        const getUsuariosAjaxAW =  async() => {

            setTimeout(async() => {
                try{
                    const peticion = await fetch("https://pokeapi.co/api/v2/pokemon");
                    const {results} = await peticion.json();

                    setUsuarios(results);
                    setcargando(false); 
                } catch(error) {
                    console.log("Hola", error);
                    setErrores(error.toString())
                }
                           
            }, 2000)


        }
    useEffect(() => {
            //getUsuariosEstaticos();
            //getUsuariosAjaxPms();
            getUsuariosAjaxAW();
        },[])

        if(errores !== ""){
            return(
                <div className='errores'>
                    {errores}
                </div>
            )
        }
        else if(cargando == true){
            //Cuando esta todo cargando
            return(
                <div className='cargando'>
                    Cargando datos...
                </div>
            )
        } else if(cargando == false && errores === ""){
            //Cuando todo ha ido bien
            return (
                <div>
                    <h2>Listado de usuarios via Ajax</h2>
                    <ol>
                        {
                            usuarios.map(usuario => {
                                return <li>{usuario.name}</li>
                            })
                        }
                    </ol>
                </div>
            )
        }
}