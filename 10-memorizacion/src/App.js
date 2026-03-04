import './App.css';
import { Gestion } from './components/Gestion';
import { Tareas } from './components/Tareas';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        {/*Ejercicio con metodo memo para componentes*/}
        <Gestion/>

        {/*Ejercicio con hook UseMemo */}
        {/*<Tareas/>*/}
      </header>
    </div>
  );
}

export default App;
