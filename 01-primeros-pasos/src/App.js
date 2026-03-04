import logo from './logo.svg';
import './App.css';
import MiComponente from './MiComponente';
import { SegundoComponente } from './SegundoComponente';
import { TercerComponente } from './TercerComponente';
import { EventosComponente } from './EventosComponente';

function App() {

  const ficha_medica= {
    altura:"5",
    nombre:"ElPepe69",
    alergias:"Nada"
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Bom dia
        </p>

        {/*Cargar mi componente*/}
        <div className='Componentes'>
          <TercerComponente 
          ficha={ficha_medica}
          />
          <hr/>
          <MiComponente/>
          <hr/>
          <SegundoComponente/>
          <hr/>
          <EventosComponente/>
        </div>

      </header>
    </div>
  );
}

export default App;
