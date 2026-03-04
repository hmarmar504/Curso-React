import React from 'react'

export const EventosComponente = () => {

    const clickado = (name) => {
        alert(name)
    }
    function dobleClick(name){
        alert(name)
    }
    function entrar(){
        alert("Adentro")
    }
    function salir(){
        alert("Afuera")
    }
    function focus(){
        console.log("Focus")
    }
    function noFocus(){
        console.log("NoFocus")
    }
  return (
    <div>
        <h1>Eventos en React</h1>
        <p>
            <button onClick={ e => clickado("tuVieja")}>ElPepe</button>
        </p>

        <p>
            <button onDoubleClick={ e => clickado("tuSuperVieja")}>ElSuperPepe</button>
        </p>
        
        <div id='caja' onMouseEnter={ entrar } onMouseLeave={ salir }>Ñema</div>
        
    <p>
        <input type='text' onFocus={ focus } onBlur={ noFocus } placeholder='texto'></input>
    </p>
    </div>
  )
}
