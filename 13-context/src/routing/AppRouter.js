import React, { useContext, useEffect} from 'react';
import {Routes, Route, NavLink, BrowserRouter} from 'react-router-dom';
import { Inicio } from '../components/Inicio';
import { Articulos } from '../components/Articulos';
import { Acerca } from '../components/Acerca';
import { Contacto } from '../components/Contacto';
import { Login } from '../components/Login';
import { PruebaContext } from '../context/PruebaContext';

export const AppRouter = () => {

    const {usuario,setUsuario} = useContext(PruebaContext);

    useEffect(()=>{
        //Cada vez que se actualice el estado usuario
        localStorage.setItem("usuario",JSON.stringify(usuario));
    },[usuario])

    useEffect(()=>{
        let usuarioLocal = JSON.parse(localStorage.getItem("usuario"));

        setUsuario(usuarioLocal);
    },[])

  return (
    <BrowserRouter>
    
        {/*MENU NAVEGACION*/}
        <header className='header'>
            <nav>
                <div className='logo'>
                <   h2>Aprendiendo React</h2>
                </div>
                <ul>
                    <li>
                        <NavLink to="/">Inicio</NavLink>
                    </li>
                    <li>
                        <NavLink to="/articulos">Articulos</NavLink>
                    </li>
                    <li>
                        <NavLink to="/acerca-de">Acerca</NavLink>
                    </li>
                    <li>
                        <NavLink to="/contacto">Contacto</NavLink>
                    </li>
                        {usuario.hasOwnProperty("nick") && usuario.nick !== null ? (
                            <>
                                <li>
                                    <NavLink to="/">{usuario.nick}</NavLink>
                                </li>
                                <li>
                                    <a href='#' onClick={ e => {
                                        e.preventDefault()
                                        setUsuario({})
                                    }}>Cerrar sesion</a>
                                </li>
                            </>
                        ):(
                            <li>
                                <NavLink to="/login">Login</NavLink>
                            </li>
                            
                        )}
                        
                </ul>
            </nav>
        </header>
        {/*CONFIGURAR RUTAS*/}
        <section className='content'>
            <Routes>
                <Route path='/' element={<Inicio/>}/>
                <Route path='/inicio' element={<Inicio/>}/>
                <Route path='/articulos' element={<Articulos/>}/>
                <Route path='/acerca-de' element={<Acerca/>}/>
                <Route path='/contacto' element={<Contacto/>}/>
                <Route path='/login' element={<Login/>}/>
                <Route path='*' element={(
                    <div>
                        <h1>ERROR ESTA PAGINA NO EXISTE</h1>
                    </div>
                )}/>
            </Routes>
        </section>
    
    </BrowserRouter>
  )
}
