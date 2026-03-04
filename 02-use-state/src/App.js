import logo from './logo.svg';
import './App.css';
import { PrimerEstado } from './components/PrimerEstado';
import { Ejercicio } from './components/Ejercicio';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>El estado en React - Hook useState</h1>

        <PrimerEstado/>
        <Ejercicio/>
      </header>
    </div>
  );
}

export default App;
