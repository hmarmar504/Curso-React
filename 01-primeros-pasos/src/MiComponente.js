import React from "react";

function MiComponente() {

    let usuario = {
        name: "ElPepe",
        web: "ElPepe.com"
    };
    return (
        <>
            <h2>Componente creado</h2>

            <h3>Datos de tu vieja</h3>
            <ul>
                <li>Nombre: <strong>{usuario.name}</strong></li>
                <li>Web: <strong>{usuario.web}</strong></li>
            </ul>
            <hr/>

            <h3>Este es mi componente</h3>
            <ul>
                <li>React</li>
                <li>Angular</li>
                <li>Vue</li>
            </ul>
        </>
    );
};

export default MiComponente;