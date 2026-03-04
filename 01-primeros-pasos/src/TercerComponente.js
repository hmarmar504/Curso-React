import React from 'react';
import PropTypes from "prop-types";

export const TercerComponente = ({nombre ="ElPepe", apellido="ElPepe2", ficha}) => {


  return (
    <div>
        <h1>
            Comunicacion entre componentes
        </h1>
        <ul>
            <li>{nombre}</li>
            <li>{apellido}</li>
            <li>{ficha.alergias}</li>
        </ul>
        
    </div>
  )

}
//Esto no funciona en versiones nuevas
    TercerComponente.propTypes = {
        nombre: PropTypes.string.isRequired,
        apellido: PropTypes.string.isRequired,
        ficha: PropTypes.object
    };

    TercerComponente.defaultProps = {
        nombre: "ElPepe",
        apellido: "ElPepe2"
    }