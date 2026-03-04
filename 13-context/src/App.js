import { useState } from 'react';
import './App.css';
import { PruebaContext } from './context/PruebaContext';
import { AppRouter } from './routing/AppRouter';

function App() {

  const[usuario,setUsuario] = useState({
      
    })

  const curso = {
    id:1,
    titulo: "Señor de la noche",
    contenido:"Ser el señor de la noche"
  }

  return (
    <div className="App">
      <PruebaContext.Provider value={{usuario, setUsuario}}>
        <AppRouter/>
      </PruebaContext.Provider>
    </div>
  );
}

export default App;
