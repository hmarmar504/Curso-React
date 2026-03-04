import React from 'react';
import { Routes, Route, NavLink, BrowserRouter, Navigate } from 'react-router-dom';
import { Inicio } from '../components/Inicio';
import { Articulos } from '../components/Articulos';
import { Contacto } from '../components/Contacto';
import { Error } from '../components/Error';
import { Persona } from '../components/Persona';
import { PanelControl } from '../components/PanelControl';
import { InicioPanel } from '../components/panel/InicioPanel';
import { Acerca } from '../components/panel/Acerca';
import { Gestion } from '../components/panel/Gestion';
import { Crear } from '../components/panel/Crear';


export const RouterPrincipal = () => {
  return (
    <BrowserRouter>
        <h1>Cabecera</h1>
        <hr/>

        <nav>
            <ul>
                <li>
                    <NavLink
                        to='/inicio'
                        className={({isActive}) => isActive ? 'activado' : ''}
                        >Inicio</NavLink>
                </li>
                <li>
                    <NavLink
                        to='/contacto'
                        className={({isActive}) => isActive ? 'activado' : ''}
                     >contacto</NavLink>
                </li>
                <li>
                    <NavLink
                        to='/articulos'
                        className={({isActive}) => isActive ? 'activado' : ''}
                    >articulos</NavLink>
                </li>
                <li>
                    <NavLink
                        to='/panel'
                        className={({isActive}) => isActive ? 'activado' : ''}
                    >panel de control</NavLink>
                </li>
            </ul>
        </nav>
        <hr/>

        <section>
                <Routes>
                    <Route path='/' element={<Inicio/>}/>
                    <Route path='/inicio' element={<Inicio/>}/>
                    <Route path='/articulos' element={<Articulos/>}/>
                    <Route path='/contacto' element={<Contacto/>}/>
                    <Route path='/persona/:nombre/:apellido' element={<Persona/>}/>
                    <Route path='/persona/:nombre/' element={<Persona/>}/>
                    <Route path='/persona' element={<Persona/>}/>
                    <Route path='/redirigir' element={<Navigate to='/persona/El/Pepe'/>}/>
                    <Route path='/panel/*' element={<PanelControl/>}>
                        <Route index element={<InicioPanel/>}/>
                        <Route path='acerca' element={<Acerca/>}/>
                        <Route path='gestion' element={<Gestion/>}/>
                        <Route path='crear' element={<Crear/>}/>
                    </Route>
                        
                    <Route path='*' element={<Error/>}/>
                </Routes>
        </section>

        <hr/>
        <footer>
            Este es el pie de pagina
        </footer>
    </BrowserRouter>
        
  )
}
